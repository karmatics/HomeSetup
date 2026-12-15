# Read-only Windows environment survey for HomeSetup Chapter 8
# Makes zero system changes and outputs no private keys or tokens.

$ErrorActionPreference = 'SilentlyContinue'
$lines = New-Object System.Collections.Generic.List[string]
function Add-Line([string]$s = '') { $lines.Add($s) }

Add-Line '# Windows Survey Report'
Add-Line ("Generated: " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz'))
Add-Line ''

# 1. OS & Hardware
$os = Get-CimInstance Win32_OperatingSystem
$cs = Get-CimInstance Win32_ComputerSystem
$disk = Get-PSDrive -Name C
$freeGb = if ($disk) { [math]::Round($disk.Free / 1GB, 1) } else { 'unknown' }
Add-Line '## System'
Add-Line ("- ComputerName: " + $env:COMPUTERNAME)
Add-Line ("- UserName: " + $env:USERNAME)
Add-Line ("- UserProfile: " + $env:USERPROFILE)
Add-Line ("- OS: " + $os.Caption + " (Build " + $os.BuildNumber + ", " + $os.OSArchitecture + ")")
Add-Line ("- RAM_GB: " + [math]::Round($cs.TotalPhysicalMemory / 1GB, 1))
Add-Line ("- C_Free_GB: " + $freeGb)
Add-Line ''

# 2. OneDrive & Folder Redirection
$docsPath = [Environment]::GetFolderPath('MyDocuments')
$deskPath = [Environment]::GetFolderPath('Desktop')
Add-Line '## OneDrive & Standard Paths'
Add-Line ("- OneDrive Env: " + $(if ($env:OneDrive) { $env:OneDrive } else { '(none)' }))
Add-Line ("- Documents: " + $docsPath)
Add-Line ("- Desktop: " + $deskPath)
Add-Line ("- Recommended Workspace: " + (Join-Path $env:USERPROFILE 'source\LunoProjects'))
Add-Line ''

# 3. Network Profiles, IPs & Mac Reachability
Add-Line '## Network & Mac Reachability'
$profiles = Get-NetConnectionProfile
foreach ($p in $profiles) {
  Add-Line ("- Profile [" + $p.InterfaceAlias + "]: " + $p.Name + " | Category=" + $p.NetworkCategory + " | IPv4=" + $p.IPv4Connectivity)
}
$ips = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' }
foreach ($ip in $ips) {
  Add-Line ("- IPv4 [" + $ip.InterfaceAlias + "]: " + $ip.IPAddress)
}
$port8080 = Get-NetTCPConnection -LocalPort 8080 -ErrorAction SilentlyContinue
Add-Line ("- Local Port 8080 In Use: " + $(if ($port8080) { 'YES (PID ' + ($port8080.OwningProcess -join ',') + ')' } else { 'NO (free)' }))

foreach ($target in @('10.0.0.226', 'mac-mini-rob.local')) {
  try {
    $resp = Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 -Uri ("http://" + $target + ":8080/api/ping")
    Add-Line ("- Mac Luno http://" + $target + ":8080/api/ping -> HTTP " + $resp.StatusCode + " " + $resp.Content)
  } catch {
    Add-Line ("- Mac Luno http://" + $target + ":8080/api/ping -> UNREACHABLE (" + $_.Exception.Message + ")")
  }
}
Add-Line ''

# 4. Toolchain
Add-Line '## Installed Toolchain'
function Check-Cmd([string]$name, [string]$verArg = '--version') {
  $cmd = Get-Command $name -ErrorAction SilentlyContinue
  if (-not $cmd) { return "NOT FOUND" }
  $ver = (& $cmd.Source $verArg 2>&1 | Select-Object -First 1)
  return ("FOUND (" + $cmd.Source + ") -> " + $ver)
}
Add-Line ("- git: " + (Check-Cmd 'git' '--version'))
Add-Line ("- node: " + (Check-Cmd 'node' '-v'))
Add-Line ("- npm: " + (Check-Cmd 'npm' '-v'))
Add-Line ("- ssh: " + (Check-Cmd 'ssh' '-V'))
Add-Line ("- gh: " + (Check-Cmd 'gh' '--version'))
Add-Line ("- winget: " + (Check-Cmd 'winget' '--version'))
Add-Line ("- pwsh: " + (Check-Cmd 'pwsh' '-v'))
Add-Line ("- PSVersion: " + $PSVersionTable.PSVersion.ToString())
$gitBash = 'C:\Program Files\Git\bin\bash.exe'
Add-Line ("- Git Bash: " + $(if (Test-Path $gitBash) { "FOUND ($gitBash)" } else { 'NOT FOUND' }))
$chromePaths = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ }
Add-Line ("- Chrome: " + $(if ($chromePaths) { $chromePaths[0] } else { 'NOT FOUND in standard paths' }))
Add-Line ''

# 5. Git & SSH (file names only)
Add-Line '## Git Config & SSH Files (Names Only)'
if (Get-Command git -ErrorAction SilentlyContinue) {
  Add-Line ("- git user.name: " + (git config --global user.name))
  Add-Line ("- git user.email: " + (git config --global user.email))
  Add-Line ("- git core.autocrlf: " + (git config --global core.autocrlf))
  Add-Line ("- git core.longpaths: " + (git config --global core.longpaths))
  Add-Line ("- git init.defaultBranch: " + (git config --global init.defaultBranch))
  Add-Line ("- git credential.helper: " + (git config --global credential.helper))
}
$sshDir = Join-Path $env:USERPROFILE '.ssh'
if (Test-Path $sshDir) {
  $sshFiles = Get-ChildItem $sshDir -Force | Select-Object -ExpandProperty Name
  Add-Line ("- ~/.ssh files: " + ($sshFiles -join ', '))
} else {
  Add-Line '- ~/.ssh: (does not exist)'
}
Add-Line ''

# 6. Power Plan
Add-Line '## Power Scheme'
Add-Line ("- " + (powercfg /getactivescheme 2>&1))
Add-Line ''

# 7. Existing Luno / LunoProjects Folders
Add-Line '## Existing LunoProjects / Luno Folders'
$searchRoots = @(
  (Join-Path $env:USERPROFILE 'source'),
  (Join-Path $env:USERPROFILE 'source\LunoProjects'),
  $docsPath,
  $deskPath,
  'C:\source',
  'C:\dev'
) | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique

$foundDirs = New-Object System.Collections.Generic.List[string]
foreach ($r in $searchRoots) {
  if ((Split-Path $r -Leaf) -eq 'LunoProjects') {
    $foundDirs.Add($r)
  } else {
    Get-ChildItem -Path $r -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -match 'Luno|HomeSetup|CadPlan|Portal' } | ForEach-Object {
      $foundDirs.Add($_.FullName)
    }
  }
}

$foundDirs = $foundDirs | Select-Object -Unique
if ($foundDirs.Count -eq 0) {
  Add-Line '- No existing LunoProjects / Luno folders detected in common locations.'
} else {
  foreach ($d in $foundDirs) {
    Add-Line ("- Found: " + $d)
    $subRepos = Get-ChildItem -Path $d -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName '.git') }
    if ((Test-Path (Join-Path $d '.git')) -and -not $subRepos) { $subRepos = @(Get-Item $d) }
    foreach ($repo in $subRepos) {
      Push-Location $repo.FullName
      $br = git rev-parse --abbrev-ref HEAD 2>$null
      $st = (git status --porcelain 2>$null | Measure-Object).Count
      $ah = git rev-list --count '@{u}..HEAD' 2>$null
      Pop-Location
      Add-Line ("  - " + $repo.Name + " [branch=" + $br + ", dirty=" + $st + ", ahead=" + $(if ($ah) { $ah } else { 'n/a' }) + "]")
    }
  }
}

$report = $lines -join "`r`n"
$outPath = Join-Path $env:TEMP 'windows_survey.md'
$report | Out-File -FilePath $outPath -Encoding utf8
try { $report | Set-Clipboard } catch {}

Write-Output $report
Write-Output ''
Write-Output ("Saved to: " + $outPath + " (and copied to clipboard).")