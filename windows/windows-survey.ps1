# windows-survey.ps1 - READ-ONLY survey of this Windows machine for Luno fleet parity (HomeSetup Chapter 8).
# Changes nothing. Prints no secrets: SSH key FILE NAMES only, credentials stripped from Git remotes.
# Usage: powershell -ExecutionPolicy Bypass -File windows-survey.ps1 [-MacBase http://10.0.0.226:8080]
param([string]$MacBase = 'http://10.0.0.226:8080')

$ErrorActionPreference = 'SilentlyContinue'
$L = New-Object System.Collections.Generic.List[string]
function Say([string]$s) { $L.Add($s) }
function Head([string]$s) { $L.Add(''); $L.Add('## ' + $s) }

function Probe([string]$name, [string[]]$verArgs) {
  $c = Get-Command $name -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $c) { Say ('- ' + $name + ': NOT FOUND'); return }
  $v = ''
  try { $v = (& $c.Source @verArgs 2>&1 | Select-Object -First 1 | Out-String).Trim() } catch { $v = '(version check failed)' }
  Say ('- ' + $name + ': ' + $v + '  [' + $c.Source + ']')
}

function Reach([string]$h, [int]$p) {
  $r = Test-NetConnection -ComputerName $h -Port $p -WarningAction SilentlyContinue
  if ($r.TcpTestSucceeded) { return 'OPEN' } else { return 'CLOSED or UNREACHABLE' }
}

Say '# Windows Survey Report'
Say ('Generated: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + '  |  Script: windows-survey.ps1 (read-only)')

Head 'Machine'
$os = Get-CimInstance Win32_OperatingSystem
$cs = Get-CimInstance Win32_ComputerSystem
Say ('- Computer: ' + $env:COMPUTERNAME + '   User: ' + $env:USERNAME)
Say ('- OS: ' + $os.Caption + ' ' + $os.Version + ' (build ' + $os.BuildNumber + ', ' + $os.OSArchitecture + ')')
Say ('- Model: ' + $cs.Manufacturer + ' ' + $cs.Model)
Say ('- RAM: ' + [math]::Round($cs.TotalPhysicalMemory / 1GB, 1) + ' GB')
Say ('- PowerShell: ' + $PSVersionTable.PSVersion.ToString() + '   ExecutionPolicy: ' + (Get-ExecutionPolicy))
$bat = Get-CimInstance Win32_Battery
if ($bat) { Say ('- Battery: present, status code ' + $bat.BatteryStatus + ', charge ' + $bat.EstimatedChargeRemaining + ' percent') } else { Say '- Battery: none detected' }
Say ('- Power plan: ' + ((powercfg /getactivescheme) -join ' '))
Get-PSDrive -PSProvider FileSystem | ForEach-Object {
  if ($_.Used -ne $null) { Say ('- Drive ' + $_.Name + ': ' + [math]::Round($_.Free / 1GB, 1) + ' GB free of ' + [math]::Round(($_.Used + $_.Free) / 1GB, 1) + ' GB') }
}

Head 'Network'
Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object {
  Say ('- ' + $_.InterfaceAlias + ': ' + $_.IPAddress + '/' + $_.PrefixLength)
}
Get-NetConnectionProfile | ForEach-Object { Say ('- Network profile "' + $_.Name + '": ' + $_.NetworkCategory + ' (' + $_.InterfaceAlias + ')') }
$macUri = [uri]$MacBase
Say ('- Mac Luno ' + $macUri.Host + ':' + $macUri.Port + ' -> ' + (Reach $macUri.Host $macUri.Port))
Say ('- Linux peer 10.0.0.247:8080 -> ' + (Reach '10.0.0.247' 8080) + '  (expected closed while the Linux laptop is off)')
Say ('- github.com:443 -> ' + (Reach 'github.com' 443))
Say ('- github.com:22 (SSH) -> ' + (Reach 'github.com' 22))
$mdns = 'NO'
try { if ([System.Net.Dns]::GetHostAddresses('mac-mini-rob.local')) { $mdns = 'YES' } } catch { }
Say ('- mac-mini-rob.local resolves from here: ' + $mdns)

Head 'Port 8080 on this machine'
$lst = Get-NetTCPConnection -LocalPort 8080 -State Listen
if ($lst) {
  $lst | ForEach-Object { $p = Get-Process -Id $_.OwningProcess; Say ('- LISTENING: ' + $p.ProcessName + ' (pid ' + $_.OwningProcess + ') on ' + $_.LocalAddress) }
} else { Say '- Nothing is listening on 8080 (good: Luno can claim it)' }

Head 'Tools'
Probe 'git' @('--version')
Probe 'node' @('--version')
Probe 'npm' @('--version')
Probe 'ssh' @('-V')
Probe 'ssh-keygen' @()
Probe 'winget' @('--version')
Probe 'pwsh' @('--version')
Probe 'code' @('--version')
$chrome = (Test-Path "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") -or (Test-Path "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe") -or (Test-Path "$env:LocalAppData\Google\Chrome\Application\chrome.exe")
$edge = Test-Path "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
Say ('- Chrome installed: ' + $chrome + '   Edge installed: ' + $edge)

Head 'Git configuration (global)'
if (Get-Command git -ErrorAction SilentlyContinue) {
  foreach ($k in @('user.name', 'user.email', 'core.autocrlf', 'core.longpaths', 'core.eol', 'credential.helper', 'init.defaultBranch')) {
    $v = (git config --global --get $k)
    if (-not $v) { $v = '(unset)' }
    Say ('- ' + $k + ' = ' + $v)
  }
} else { Say '- git is not installed yet' }

Head 'SSH and GitHub authentication'
$sshDir = Join-Path $env:USERPROFILE '.ssh'
if (Test-Path $sshDir) { Say ('- .ssh file names only: ' + ((Get-ChildItem $sshDir -File | Select-Object -ExpandProperty Name) -join ', ')) } else { Say '- No .ssh folder yet' }
$agent = Get-Service ssh-agent
if ($agent) { Say ('- ssh-agent service: ' + $agent.Status + ' / start type ' + $agent.StartType) } else { Say '- ssh-agent service: not present' }
if (Get-Command ssh -ErrorAction SilentlyContinue) {
  $t = (& ssh -o BatchMode=yes -o ConnectTimeout=8 -o UserKnownHostsFile=NUL -o StrictHostKeyChecking=no -T git@github.com 2>&1 | Out-String).Trim()
  Say ('- ssh -T git@github.com says: ' + $t)
}

Head 'Folders, OneDrive and path limits'
Say ('- User profile: ' + $env:USERPROFILE)
if ($env:OneDrive) { Say ('- OneDrive: ' + $env:OneDrive) } else { Say '- OneDrive: not signed in' }
Say ('- Desktop folder: ' + [Environment]::GetFolderPath('Desktop'))
Say ('- Documents folder: ' + [Environment]::GetFolderPath('MyDocuments'))
$lp = (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem' -Name LongPathsEnabled).LongPathsEnabled
Say ('- Windows long paths enabled: ' + $lp)

Head 'Existing Luno workspaces and repositories'
$cands = @("$env:USERPROFILE\source\LunoProjects", "$env:USERPROFILE\LunoProjects", 'C:\LunoProjects', "$env:USERPROFILE\Documents\LunoProjects", "$env:USERPROFILE\Desktop\LunoProjects")
$found = New-Object System.Collections.Generic.List[string]
foreach ($c in $cands) { if (Test-Path $c) { $found.Add($c) } }
Get-ChildItem -Path $env:USERPROFILE -Directory -Recurse -Depth 3 -Filter 'LunoProjects' -ErrorAction SilentlyContinue | Where-Object { $_.FullName -notlike '*\AppData\*' } | ForEach-Object {
  if (-not $found.Contains($_.FullName)) { $found.Add($_.FullName) }
}
if ($found.Count -eq 0) { Say '- No LunoProjects folder found in the usual places (clean slate).' }
foreach ($root in $found) {
  Say ('- FOUND workspace: ' + $root)
  Get-ChildItem $root -Directory | ForEach-Object {
    $d = $_.FullName
    $n = $_.Name
    if (Test-Path (Join-Path $d '.git')) {
      $st = @(git -C $d status -sb --porcelain 2>$null)
      $head = ''
      if ($st.Count -gt 0) { $head = $st[0] }
      $dirty = [math]::Max(0, $st.Count - 1)
      $rem = (git -C $d remote get-url origin 2>$null)
      $rem = [regex]::Replace([string]$rem, '//[^/@\s]+@', '//')
      Say ('  - ' + $n + ' | ' + $head + ' | dirty files: ' + $dirty + ' | ' + $rem)
    } else { Say ('  - ' + $n + ' | (not a git repo)') }
  }
}

$report = [string]::Join([Environment]::NewLine, $L)
$tmp = Join-Path $env:TEMP 'windows-survey-report.md'
Set-Content -Path $tmp -Value $report -Encoding UTF8
try { Set-Clipboard -Value $report } catch { }
Write-Host $report
Write-Host ''
Write-Host ('Report saved to ' + $tmp + ' and copied to the clipboard.') -ForegroundColor Green

# Best effort: hand the report to the Mac's Luno so it lands in HomeSetup/state/ (save path semantics unverified).
try {
  $payload = @{ files = @(@{ path = 'HomeSetup/state/windows_survey.md'; content = $report }) } | ConvertTo-Json -Depth 5
  $resp = Invoke-RestMethod -Uri ($MacBase.TrimEnd('/') + '/api/save?project=HomeSetup') -Method Post -ContentType 'application/json; charset=utf-8' -Body ([System.Text.Encoding]::UTF8.GetBytes($payload)) -TimeoutSec 15 -ErrorAction Stop
  Write-Host ('Sent to Mac Luno: ' + ($resp | ConvertTo-Json -Compress -Depth 3)) -ForegroundColor Green
} catch {
  Write-Host ('Could not hand the report to the Mac automatically (' + $_.Exception.Message + '). Use the clipboard copy instead.') -ForegroundColor Yellow
}