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
          section: 'win_sync_playbook',
          partLabel: 'Chapter 8 • Daily Workflow',
          title: 'Keeping Mac & Windows In Sync (Zero Command Line)',
          blocks: [
            { id: 'p_win_sync_playbook_1', type: 'p' },
            { id: 'sidebar_win_sync_playbook', type: 'sidebar', kicker: '1-Tap Luno Workflow', title: 'Daily Sync Playbook & Emergency-Only Fallbacks' }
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
        "**Project opened Dec 14, 2026 — Core Bring-Up Complete (Dec 15, 2026).** The Windows laptop (`LAPTOP-PE807GEK`, `10.0.0.246:8080`) is now a full Luno peer of the Mac Mini (`10.0.0.226:8080`), with Luno running locally on Port 8080, clean SSH clones in `C:\\Users\\rob\\source\\LunoProjects`, two-way GitHub Fleet Sync, and live LAN peer discovery.",
        "**How this chapter works:** it is the single source of truth for the Windows node. Any remaining optional preferences (router DHCP reservations, ScreenFlow Windows substitute, or cleaning `Desktop\\Luno`) are tracked in the checklist and open questions below.",
        "**Current state:** Step 6 of 6 (Parity Audit & Doc Finalization). Two-way Git sync succeeded with zero dirty repos on Windows (`winDirtyAfter: []`) and zero conflicts; Chapters 0, 1, 3, 6, and 8 are updated to include Windows."
      ];
    }

  static sidebar_win_checklist() {
      return [
        "Status key: ☑ done • ▶ in progress • ☐ to do.\n\n" +
        "**Phase 0 — Register & Recon (Step 1)**\n" +
        "• ☑ Chapter 8 created and owner decisions recorded (full peer node; clean workspace at `C:\\Users\\rob\\source\\LunoProjects`)\n" +
        "• ☑ Mac recon completed (`10.0.0.226:8080`, Node `v22.14.0`, Git `2.49.0`, `68` repos in `mac_fleet_manifest.json`)\n" +
        "• ☑ Windows survey completed (`LAPTOP-PE807GEK`, Win 10 Home Build `19045`, `10.0.0.246`)\n" +
        "• ☑ `LunoServer.js` & `LunoDeployEngine.js` audited for Windows path/shell assumptions\n\n" +
        "**Phase 1 — Windows Toolchain (Step 2)**\n" +
        "• ☑ Git for Windows (`2.28.0`) configured (`core.autocrlf input`, `core.longpaths true`, `init.defaultBranch main`)\n" +
        "• ☑ Node.js `v24.14.1`, `npm 11.11.0`, Chrome, VS Code (`1.150.0`), Git Bash, and `gh` (`2.97.0`) verified\n\n" +
        "**Phase 2 — GitHub Authentication (Step 2)**\n" +
        "• ☑ Existing `id_ed25519` SSH key verified as `karmatics` (`ssh -T git@github.com`)\n" +
        "• ☑ Windows clones strictly use SSH (`git@github.com:karmatics/...`), avoiding `gh`'s `RecursiveSelfImprovement` HTTPS login\n\n" +
        "**Phase 3 — Workspace Clone (Step 3)**\n" +
        "• ☑ `C:\\Users\\rob\\source\\LunoProjects` created outside OneDrive; `59/60` healthy repos cloned (`teacup` empty/no-HEAD; `DrawingApp`/`Es6Converter`/`Penrose` Mac-local only; `ChristmasTree copy` & `assets` skipped)\n" +
        "• ☑ Mac's pending repos (`12` modified + `Community` & `DictationExperiment` ahead) committed/pushed from Mac and pulled to Windows\n\n" +
        "**Phase 4 — Luno Running On Windows (Step 4)**\n" +
        "• ☑ Luno server running on Port `8080` (`http://127.0.0.1:8080`, `v3.8.0`)\n" +
        "• ☑ All `LunoServer.js` Windows `2>/dev/null` & `HOME` fixes applied and pushed\n" +
        "• ☑ Wi-Fi set to `Private` + Port `8080` inbound firewall rule (`LunoPort8080`) added + AC power set to never-sleep\n" +
        "• ☑ Container write + `RUN: SERVER` round trip verified on Windows\n\n" +
        "**Phase 5 — Fleet Mesh & Sync (Step 5)**\n" +
        "• ☑ Two-way Port `8080` LAN reachability & `/api/peer/discover` verified (`10.0.0.226` ↔ `10.0.0.246`)\n" +
        "• ☑ Two-way Windows ↔ Mac Git sync round trip succeeded (`0` conflicts, `0` dirty repos on Windows)\n" +
        "• ☐ Optional: set router DHCP reservations for Mac (`10.0.0.226`), Windows (`10.0.0.246`), and Linux (`10.0.0.247`)\n\n" +
        "**Phase 6 — Parity Audit (Step 6)**\n" +
        "• ☑ Head-to-head commit parity & local app serving verified on Windows\n" +
        "• ☑ Chapter 0 topology, Chapter 1 network, Chapter 3 nodes, Chapter 6 handoff, Fleet Visualizer, and summaries updated for Windows\n" +
        "• ☐ Optional: choose ScreenFlow Windows substitute (if video editing is done off-Mac) & clean up `C:\\Users\\rob\\Desktop\\Luno`"
      ];
    }

  static sidebar_win_session_log() {
      return [
        "Session Log (newest first):\n" +
        "• **Dec 15, 2026 — `Skateboard` deployed & synced (`60` matching repos) + Daily Sync Playbook added.** Deployed `Skateboard` from Mac Luno (`git-credential-fill` auto-created `karmatics/Skateboard`), cloned onto Windows, cataloged remaining `21` un-deployed Mac Luno apps in `nonGit`, and added the zero-CLI Daily Sync Playbook to Chapter 8.\n" +
        "• **Dec 15, 2026 — Parity verified (`59/59` shared repos match commit-for-commit).** Confirmed identical HEAD SHAs across all shared GitHub repos (`teacup` external `Lunocracy/teacup.git`; `8` Mac-local repos without GitHub remotes).\n" +
        "• **Dec 15, 2026 — Step 5 & 6 complete: Full two-way sync & documentation parity.** Removed remaining `2>/dev/null` calls in `LunoServer.handleGitFileDiff` and `getLinuxSetupScript`, synced all 12 Mac WIP repos, and updated Chapters 0, 1, 3, 6, 8, `HomeFleetVisualizer`, `HomeHandoffComponent`, and `HomeSummaries`.\n" +
        "• **Dec 15, 2026 — 59/60 Windows repos cloned & two-way Port 8080 mesh verified.** Switched Wi-Fi to `Private`, opened `LunoPort8080` firewall rule, set AC sleep to Never, and verified `/api/peer/discover` on both nodes.\n" +
        "• **Dec 15, 2026 — Windows Luno live & `LunoServer.js` audited.** Started at `http://127.0.0.1:8080` (`v3.8.0`, `Node v24.14.1`) and patched `handleDeploy`, `handleGitPull`, `handleGitConflicts`, and `resolveGithubToken`.\n" +
        "• **Dec 14, 2026 — Mac & Windows recon complete; role confirmed.**"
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
        "Windows Survey Findings (verified Dec 14–15, 2026):\n" +
        "• **System:** `LAPTOP-PE807GEK`, user `rob` (`C:\\Users\\rob`), `Microsoft Windows 10 Home` Build `19045` (64-bit), `405.2 GB` free on `C:`.\n" +
        "• **OneDrive & Paths:** `OneDrive` is `C:\\Users\\rob\\OneDrive`, `Documents` is `C:\\Users\\rob\\Documents` (outside OneDrive). Workspace created at `C:\\Users\\rob\\source\\LunoProjects`. Old stale copy `C:\\Users\\rob\\Desktop\\Luno` left untouched on Desktop.\n" +
        "• **Network:** Wi-Fi `rockys place`, IPv4 `10.0.0.246`, **Category=`Public`** (must switch to `Private` + allow Port `8080` for Mac inbound access). Can ping Mac at both `10.0.0.226:8080` and `mac-mini-rob.local:8080`. Note: PowerShell `localhost:8080` times out (IPv6 `::1` vs `0.0.0.0`); use `127.0.0.1:8080`.\n" +
        "• **Toolchain:** Git `2.28.0.windows.1`, Node `v24.14.1`, npm `11.11.0`, OpenSSH, `gh 2.97.0`, `winget 1.30.320`, VS Code `1.150.0`, Git Bash, Chrome.\n" +
        "• **Git & SSH:** Set `core.autocrlf=input`, `core.longpaths=true`, `init.defaultBranch=main`; `user.name=Rob`, `user.email=rob@karmatics.com`. `~/.ssh/id_ed25519` authenticates as `karmatics`. `gh` CLI is logged into `RecursiveSelfImprovement` over HTTPS — avoid HTTPS/gh pushes and use `git@github.com:karmatics/...`.\n" +
        "• **Power Scheme:** `HP Recommended` (must set AC sleep to Never)."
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
        "1. **Mac-only tools:** ScreenFlow has no Windows version. Is a substitute needed for screencasts and video editing on Windows, or does that stay on the Mac?\n" +
        "2. **Fixed IPs:** are you willing to set DHCP reservations in the router for the Mac (`10.0.0.226`), Windows (`10.0.0.246`), and Linux (`10.0.0.247`) machines?\n" +
        "3. **Git identity alignment:** Windows currently has `Rob <rob@karmatics.com>` while Mac has `Rob Brown <rjbrown@gmail.com>`. Keep both as-is or unify them?\n" +
        "4. **Old `Desktop\\Luno`:** leave `C:\\Users\\rob\\Desktop\\Luno` alone or archive/delete it once parity is confirmed?"
      ];
    }

  static p_win_sync_playbook_1() {
      return [
        "**Day-to-day syncing requires zero terminal commands.** Both your Mac (`http://10.0.0.226:8080`) and Windows (`http://127.0.0.1:8080`) run Luno v3.8.0 with SSH (`karmatics`) and two-way Port 8080 peer discovery already wired up. Use Luno's built-in **🔄 Git Sync** dialog (or the **HomeSetup Chapter 6** Fleet Sync bar) to move work back and forth in 1 click.",
        "**How parity works:** whenever you finish editing on either machine, push from Luno so GitHub holds the latest commit and Luno signals the peer over Port 8080 to pull. When switching to the other machine after sleep or reboot, tap **Pull All** once inside Luno before editing. Note that **Pull All** only updates folders that already exist locally—a brand-new project created on the Mac needs **Checkpoint & Deploy** on the Mac first (which auto-creates the GitHub repo), followed by a first-time pull/clone on Windows."
      ];
    }

  static sidebar_win_sync_playbook() {
      return [
        "Zero-Command-Line Daily Sync Routine:\n" +
        "• **1. Bookmarks to use:** Open **`http://127.0.0.1:8080`** on Windows (avoid `localhost:8080` in scripts due to IPv6) and **`http://10.0.0.226:8080`** on the Mac.\n" +
        "• **2. Finishing work on Machine A (Mac or Windows):** In Luno, open **🔄 Git Sync** -> click **Sync Everything / Push & Signal Peer** (or in `HomeSetup` Ch. 6 click **🌐 Sync Mac ➔ Peer (1-Tap)**). This commits modified repos, pushes via SSH (`karmatics`), and tells the other Luno node over Port 8080 to pull.\n" +
        "• **3. Single-project publish:** Use Luno's **📸 Checkpoint & Deploy** button to commit + push + update GitHub Pages for just the active project.\n" +
        "• **4. Waking up on Machine B:** If Machine B was asleep or off when Machine A pushed, open Luno on Machine B -> **🔄 Git Sync** -> **⬇️ Pull All** (or **⬇️ Pull All (Local)** in Ch. 6) before making new edits.\n" +
        "• **5. Bringing over a brand-new Mac project (like `Skateboard`):** First click **📸 Checkpoint & Deploy** on the Mac (Mac Luno auto-creates the GitHub repo via `git-credential-fill`), then pull/clone it onto Windows via Luno (`/api/git/pull?project=<Name>`) and reload Luno (`Ctrl+R`) so it appears in the dropdown.\n" +
        "• **Mac-only apps not yet on GitHub (as of Dec 15, 2026):** `21` non-Git Luno apps (`PianoMidiController`, `WordPrediction`, `SvgFontMaker`, `Blah`, `ModernHome`, `NewModernHome`, `SVGDuck`, `DNABases`, `PageBorderSvg`, `ElfHouse`, `Ergoman`, `FallingWater`, `FourDFun`, `Hypercube`, `TrainSet`, `Trippy`, `Truck`, `LegoPuzzle`, `CurriculumExample`, `AlphaChannelMagic`, `BirdHumanClades`) plus `7` local-only `.git` folders (`DrawingApp`, `Es6Converter`, `Penrose`, `SvgStudio`, `TriBlob`, `aardvarkBookmarklet`, `assets`).\n\n" +
        "Emergency-Only Command Line (rare):\n" +
        "• **If Windows rebooted and Luno isn't running:** run `node C:\\Users\\rob\\source\\LunoProjects\\Luno\\server.js` in PowerShell, then open `http://127.0.0.1:8080`.\n" +
        "• **If a merge conflict ever blocks Luno Pull:** try Luno's built-in conflict resolver first; only open a shell for `git rebase --abort` / `git status` if Git gets wedged.\n" +
        "• **Never push via `gh` CLI on Windows:** `gh` is logged into `RecursiveSelfImprovement` over HTTPS; Luno and all clones use SSH (`karmatics`)."
      ];
    }
}

globalThis.HomeWindowsContent = HomeWindowsContent;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeWindowsContent;