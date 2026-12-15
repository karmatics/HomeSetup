class HomeWindowsContent {
  static getMeta() {
    return {
      kicker: 'Windows Node • Fleet Parity Project',
      title: '8. Windows Node Bring-Up & Fleet Parity',
      subtitle: 'Making the Windows laptop a full Luno peer: same repos, same Git auth, same Port 8080 workspace as the Mac, tracked step by step so any thread can resume.'
    };
  }

  static manifest() {
    return [
      {
        section: 'win_status',
        partLabel: 'Chapter 8 • Live Ledger',
        title: 'Where We Are Right Now',
        blocks: [
          { id: 'p_win_status_1', type: 'p' },
          { id: 'sidebar_win_checklist', type: 'sidebar', kicker: 'Bring-Up Ledger', title: 'Phase Checklist (Update After Every Step)' },
          { id: 'sidebar_win_session_log', type: 'sidebar', kicker: 'Session Log', title: 'What Happened, Newest First' }
        ]
      },
      {
        section: 'win_plan',
        partLabel: 'Chapter 8 • Strategy',
        title: 'The Parity Plan',
        blocks: [
          { id: 'p_win_plan_1', type: 'p' },
          { id: 'sidebar_win_decisions', type: 'sidebar', kicker: 'Decisions', title: 'Target Layout & Standing Decisions' }
        ]
      },
      {
        section: 'win_recon',
        partLabel: 'Chapter 8 • Recon',
        title: 'Windows Survey & Mac Recon Findings',
        blocks: [
          { id: 'p_win_recon_1', type: 'p' },
          { id: 'sidebar_win_survey_cmd', type: 'sidebar', kicker: 'Run On Windows', title: 'The Read-Only Survey' },
          { id: 'sidebar_win_recon_mac', type: 'sidebar', kicker: 'Mac Findings', title: 'Mac Recon Results' },
          { id: 'sidebar_win_recon_windows', type: 'sidebar', kicker: 'Windows Findings', title: 'Windows Survey Results' }
        ]
      },
      {
        section: 'win_gotchas',
        partLabel: 'Chapter 8 • Known Risks',
        title: 'Windows-Specific Gotchas',
        blocks: [
          { id: 'p_win_gotchas_1', type: 'p' },
          { id: 'sidebar_win_gotchas', type: 'sidebar', kicker: 'Neutralize Early', title: 'Ten Things That Commonly Break Mac-To-Windows Parity' }
        ]
      },
      {
        section: 'win_questions',
        partLabel: 'Chapter 8 • Open Items',
        title: 'Open Questions',
        blocks: [
          { id: 'sidebar_win_open_questions', type: 'sidebar', kicker: 'Ask, Do Not Guess', title: 'Open Questions For The Owner' }
        ]
      }
    ];
  }

  static p_win_status_1() {
    return [
      "**Project opened Dec 14, 2026.** Goal: make the Windows laptop a full peer of the Mac Mini, so everything that can be done on the Mac can be done on Windows: Luno running locally on Port 8080, every project cloned and editable, Git push and pull through GitHub, Fleet Sync, and a live link to the Mac and Linux nodes, with all machines kept in sync.",
      "**How this chapter works:** it is the single source of truth for this project. Each step ends by updating the checklist, the session log and the recon findings below. A fresh thread reads this chapter first (the Fresh-Thread Handoff prompt points here) and resumes at the first unchecked item.",
      "**Right now:** Step 1 of 6. The plan is registered, a Mac-side recon and a read-only Windows survey script have been dispatched, and the Windows machine is being booted next to the Mac. Nothing has been installed or changed on the Windows machine yet."
    ];
  }

  static sidebar_win_checklist() {
    return [
      "Status key: ☑ done • ▶ in progress • ☐ to do. Update this list at the end of every step.\n\n" +
      "**Phase 0 — Register & Recon (Step 1)**\n" +
      "• ☑ Chapter 8 created; the fresh-thread handoff prompt now points here\n" +
      "• ▶ Mac recon dispatched; waiting for the Outbox result to be sent back\n" +
      "• ☐ Windows survey script run on the Windows machine; report brought back\n" +
      "• ☐ Skeletons of `LunoServer.js` and `LunoDeployEngine.js` reviewed for Windows path and shell assumptions\n\n" +
      "**Phase 1 — Windows Toolchain (Step 2)**\n" +
      "• ☐ Git for Windows installed with LF settings (`core.autocrlf input`, `core.longpaths true`)\n" +
      "• ☐ Node.js 22 LTS installed\n" +
      "• ☐ Chrome or Edge chosen as the Luno browser\n\n" +
      "**Phase 2 — GitHub Authentication (Step 2)**\n" +
      "• ☐ ed25519 SSH key created and its public half added to the `karmatics` GitHub account\n" +
      "• ☐ `ssh -T git@github.com` answers with the karmatics greeting\n\n" +
      "**Phase 3 — Workspace Clone (Step 3)**\n" +
      "• ☐ Mac has pushed everything (no unpushed or dirty repos), so clones are current\n" +
      "• ☐ `LunoProjects` folder created outside OneDrive\n" +
      "• ☐ `Luno`, `Library`, `HomeSetup` cloned first, then every other repo from the Mac manifest\n\n" +
      "**Phase 4 — Luno Running On Windows (Step 4)**\n" +
      "• ☐ Luno server starts on Port 8080 (start command to be confirmed from the Mac recon)\n" +
      "• ☐ One Private-profile firewall rule added for Port 8080\n" +
      "• ☐ Container round trip: paste a test container on Windows and see the file land on disk\n" +
      "• ☐ Any Windows path or shell issue found in Luno core fixed with a small patch\n\n" +
      "**Phase 5 — Fleet Mesh & Sync (Step 5)**\n" +
      "• ☐ Mac sees the Windows peer and Windows sees the Mac peer\n" +
      "• ☐ Test commit made on Windows appears on the Mac after a Fleet Sync, and the reverse\n" +
      "• ☐ Router DHCP reservations set for all machines\n\n" +
      "**Phase 6 — Parity Audit (Step 6)**\n" +
      "• ☐ Daily Mac tasks repeated on Windows and differences listed\n" +
      "• ☐ Mac-only tools (ScreenFlow) mapped to Windows substitutes\n" +
      "• ☐ Chapter 0 topology, Chapter 3 nodes, summaries and the prompt bundler updated to include Windows"
    ];
  }

  static sidebar_win_session_log() {
    return [
      "Session Log (newest first):\n" +
      "• **Dec 14, 2026 — Step 1, project opened.** Plan proposed: Windows becomes a full peer node (own Node.js server, own clones, synced through GitHub), with browsing the Mac's Luno as an instant stopgap. Dispatched the Mac recon, which writes `HomeSetup/state/mac_fleet_manifest.json`, and added `HomeSetup/windows/windows-survey.ps1`. Requested skeletons of `Luno/core/LunoServer.js` and `Luno/app/LunoDeployEngine.js` to check for Windows assumptions. The Windows machine is being booted next to the Mac. No changes made on Windows."
    ];
  }

  static p_win_plan_1() {
    return [
      "**Two stages.** Stage A is an instant stopgap: any browser on the LAN can open the Mac's Luno at `http://10.0.0.226:8080` (confirm the current IP with the Mac recon). That is enough to read this document and copy commands onto the Windows machine. Writes still land on the Mac's disk, so it is not parity. Stage B is the real goal: Windows becomes a full peer with its own Node.js Luno server and its own clone of every repository.",
      "**Git over GitHub is the sync backbone.** Each machine owns a complete set of clones, GitHub is the exchange point, and Luno's Fleet Sync buttons drive it. Nothing depends on `rsync` (Windows has none by default), so the rsync recipes in Chapter 2 apply to Mac and Linux only. Large assets already live in Git repos such as `Assets`, so no separate file copying should be needed.",
      "**Same shape on every machine.** The Windows workspace mirrors the others: a `LunoProjects` folder with one folder per project, with `Luno`, `Library` and `HomeSetup` cloned first. Luno core stays machine-agnostic. Windows-specific facts (paths, IPs, account name) live in this chapter and in gitignored local config, never in Luno source."
    ];
  }

  static sidebar_win_decisions() {
    return [
      "Standing Decisions & Target Layout (change only with the owner's approval):\n" +
      "• **Role (proposed, awaiting confirmation):** full peer node with its own Node.js Luno server on Port 8080 and its own clone of every repo, synced through GitHub.\n" +
      "• **Workspace root:** `C:\\Users\\YOURNAME\\source\\LunoProjects`, outside OneDrive (mirrors `/Users/rob/source/LunoProjects` on the Mac).\n" +
      "• **Node.js:** major version 22 LTS, matching the Linux peer.\n" +
      "• **Git:** Git for Windows with `core.autocrlf input`, `core.longpaths true`, default branch `main`; remotes as on the other nodes under `github.com/karmatics`.\n" +
      "• **GitHub auth:** ed25519 SSH key authenticated as `karmatics`. No tokens in files, prompts or remotes (Chapter 5 rules apply; Windows secrets live in `%USERPROFILE%\\.config\\credentials\\`).\n" +
      "• **Ports:** 8080 only, with one inbound firewall rule on the Private profile.\n" +
      "• **Shells:** PowerShell for setup; Git Bash for bash helpers such as `HomeSetup/fleet-git.sh`.\n" +
      "• **Source of truth:** this chapter. Update it at the end of every step."
    ];
  }

  static p_win_recon_1() {
    return [
      "Two recons feed the plan. The **Mac recon** is a server script that inspects the Mac's Node and Git setup, Luno start command and dependencies, and every repo (branch, remote with credentials stripped, unpushed or dirty work). It also writes a machine-readable repo manifest that the Windows bootstrap script will be generated from. The **Windows survey** is a read-only PowerShell script that reports what the Windows machine already has and whether it can reach the Mac.",
      "Results are recorded in the two Findings sidebars below as soon as they come back. Until then they say PENDING."
    ];
  }

  static sidebar_win_survey_cmd() {
    return [
      "Run the Windows survey (read-only; nothing is installed or changed):\n" +
      "1. On the Mac, paste the Step 1 response into Luno so the script lands in `HomeSetup/windows/`.\n" +
      "2. On Windows open PowerShell (a normal window, not administrator) and run these two lines. If the Mac's IP is not 10.0.0.226, use its current IP from the Mac recon:\n" +
      "• `Invoke-WebRequest -UseBasicParsing http://10.0.0.226:8080/HomeSetup/windows/windows-survey.ps1 -OutFile $env:TEMP\\windows-survey.ps1`\n" +
      "• `powershell -ExecutionPolicy Bypass -File $env:TEMP\\windows-survey.ps1`\n" +
      "3. The script prints a report, copies it to the clipboard, saves it in the temp folder, and tries to hand it to the Mac's Luno so it lands as `HomeSetup/state/windows_survey.md` (that save path is unverified).\n" +
      "4. Bring the report back into the thread. It contains no secrets.\n\n" +
      "If the first line fails, that is itself a finding (usually the Mac firewall, a changed Mac IP, or the Windows network profile). Fallback: open the same URL in the Windows browser, save the text as `windows-survey.ps1`, and run the second line."
    ];
  }

  static sidebar_win_recon_mac() {
    return [
      "Mac Recon Findings: PENDING (dispatched in Step 1).\n" +
      "• Will record: hostname and current LAN IP, Node and Git versions, Git identity, SSH key file names, GitHub auth result, Luno start command and dependencies, repo count, repos with unpushed or dirty work, remotes with embedded credentials, folder and remote name mismatches, and case-collision risks.\n" +
      "• Machine-readable copy: `HomeSetup/state/mac_fleet_manifest.json`, written by the recon script with credentials stripped from remote URLs."
    ];
  }

  static sidebar_win_recon_windows() {
    return [
      "Windows Survey Findings: PENDING.\n" +
      "• Will record: Windows edition and build, user name, free disk space, Wi-Fi network profile (must be Private), reachability of the Mac on Port 8080, what is already installed (Git, Node, SSH, browsers), OneDrive folder redirection, whether Port 8080 is free, and any old `LunoProjects` clones with unpushed work that must be preserved."
    ];
  }

  static p_win_gotchas_1() {
    return [
      "These are the usual reasons a Mac-and-Linux setup misbehaves on Windows. Each one is cheap to prevent now and expensive to debug later. The recons check as many as they can."
    ];
  }

  static sidebar_win_gotchas() {
    return [
      "Windows Gotchas To Neutralize Before They Bite:\n" +
      "• **OneDrive:** Windows often redirects Desktop and Documents into OneDrive. Git repos inside OneDrive get slow syncs and damaged `.git` folders. Keep `LunoProjects` at `C:\\Users\\YOURNAME\\source\\LunoProjects`.\n" +
      "• **Line endings:** Git for Windows can convert LF to CRLF, which would make every file look modified against the Mac. Set `core.autocrlf input` and keep editors on LF.\n" +
      "• **Long paths:** Windows paths cap at 260 characters unless `core.longpaths true` and the long-paths registry switch are on. Keep the workspace root shallow.\n" +
      "• **Case collisions:** NTFS and the Mac are case-insensitive by default, Linux is not. The Nov 9 fleet report listed a folder named `assets` and the Dec 3 cleanup created `Assets`; two folders that differ only by case cannot coexist on Windows or Mac. The Mac recon checks for this.\n" +
      "• **Shell assumptions:** Luno server code or helper scripts may call Unix-only tools (`ls`, `cat`, `which`, `rsync`, `/bin/sh`) or hard-code `/` in paths. The skeleton review of `LunoServer.js` and `LunoDeployEngine.js` looks for these. Any hit becomes a small `path` or `child_process` fix that also helps every other node.\n" +
      "• **Git authentication:** Git for Windows bundles Git Credential Manager, which can pop a browser login that hangs when Luno runs `git push` non-interactively. Match the Linux peer instead: an ed25519 SSH key authenticated as `karmatics`.\n" +
      "• **Firewall and network profile:** the first run of Node.js triggers a Windows Defender Firewall prompt. Allow it on Private networks only, and make sure the Wi-Fi network is marked Private, or the Mac and phones cannot reach Port 8080 on Windows.\n" +
      "• **Script policy:** PowerShell may refuse to run `.ps1` files. The survey command uses `-ExecutionPolicy Bypass` for that one run without changing any system setting.\n" +
      "• **Names and IPs:** `.local` names usually resolve on current Windows but not always. DHCP already moved the Linux laptop from `10.0.0.245` to `10.0.0.247`; reserving fixed addresses for all machines in the router ends that churn.\n" +
      "• **Power:** the Windows laptop has a dead battery and shares the HP charger with the Linux laptop. Set the power plan to never sleep while plugged in, or the node drops off the mesh."
    ];
  }

  static sidebar_win_open_questions() {
    return [
      "Open Questions (record answers here, then move them into the plan):\n" +
      "1. **Role:** full peer node (proposed default) or mostly a window into the Mac's Luno?\n" +
      "2. **Old work on the Windows machine:** does it hold clones or edits that exist nowhere else? The survey lists any unpushed work before anything is overwritten.\n" +
      "3. **Windows edition:** Home or Pro? This matters only if the Mac should ever SSH into Windows; the default plan uses Port 8080 only.\n" +
      "4. **Mac-only tools:** ScreenFlow has no Windows version. Is a substitute needed for screencasts and video editing, or does that stay on the Mac?\n" +
      "5. **Fixed IPs:** is the owner willing to set DHCP reservations in the router for the Mac, Linux and Windows machines?\n" +
      "6. **Editor:** which editor or terminal does the owner want on Windows (the plan assumes only a browser, PowerShell and Git Bash)?"
    ];
  }
}

globalThis.HomeWindowsContent = HomeWindowsContent;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeWindowsContent;