class HomeNodesContent {
  static getMeta() {
    return {
      kicker: 'Luno Workspace Nodes',
      title: '3. Machine Workspaces & Luno Nodes',
      subtitle: 'Where Luno runs on each machine, filesystem layouts, and directory conventions.'
    };
  }

  static manifest() {
      return [
        {
          section: 'workspace_locations',
          partLabel: 'Chapter 3 • Workspaces',
          title: 'Luno Installations & Directory Structures',
          blocks: [
            { id: 'p_nodes_layout_1', type: 'p' },
            { id: 'p_nodes_layout_2', type: 'p' },
            { id: 'sidebar_path_directory', type: 'sidebar', kicker: 'Directory Map', title: 'Luno Root Paths & Deployment Model' }
          ]
        },
        {
          section: 'luno_decoupling',
          partLabel: 'Chapter 3 • Public Portability & UX Aims',
          title: 'Keeping Luno Machine-Agnostic (Separate from HomeSetup)',
          blocks: [
            { id: 'p_nodes_decoupling_1', type: 'p' },
            { id: 'sidebar_luno_portability', type: 'sidebar', kicker: 'Design Mandate', title: 'What Lives in Luno vs. HomeSetup & Local Config' }
          ]
        },
        {
          section: 'node_capabilities',
          partLabel: 'Chapter 3 • Capabilities',
          title: 'Machine-Specific Workloads & Strengths',
          blocks: [
            { id: 'p_nodes_roles_1', type: 'p' },
            { id: 'p_nodes_roles_2', type: 'p' },
            { id: 'sidebar_workload_matrix', type: 'sidebar', kicker: 'Task Distribution', title: 'Optimal Task Distribution' }
          ]
        }
      ];
    }
  static p_nodes_layout_1() {
    return [
      "Luno Workspace is designed to run locally on each machine. A Luno instance consists of the Node.js server (`LunoServer.js`) and client web interface. On the Linux box where you are currently running, the server serves the project files and provides API endpoints for disk writes (`/api/save`), server runners (`<script data-file=\"RUN: SERVER\">`), and git checkpoints."
    ];
  }

  static p_nodes_layout_2() {
      return [
        "**1-Tap GitHub Pages Management in Luno:** A major design feature of Luno is that each project can be deployed as an independent GitHub Pages site with a single button click in the UI. You never need to wrestle with command-line git, branch switching, or merge conflicts.",
        "**Supabase Integration for Public Pages:** Because GitHub Pages are static and public, dynamic features—such as community comments, author annotations, and persistent notes—require an external database. We are integrating **Supabase** (PostgreSQL with instant REST/realtime APIs) so users can leave comments and query data securely without exposing home server ports to the public internet."
      ];
    }

  static sidebar_path_directory() {
      return [
        "Luno Root Paths & Deployment Architecture:\n" +
        "• Mac Mini Root: `/Users/rob/source/LunoProjects/` (Luno at `.../Luno`)\n" +
        "• Windows Root: `C:\\Users\\rob\\source\\LunoProjects\\` (Luno at `...\\Luno`, local browser `http://127.0.0.1:8080`)\n" +
        "• Ubuntu ZBook Root: `/home/rob/source/LunoProjects/` (Luno at `.../Luno`)\n" +
        "• Gitignored Local Config: `Luno/.luno-local.json` & `Luno/.luno-peers.json`\n" +
        "• 1-Tap Pages Deployment: Commits changes, pushes to `origin/<branch>`, and verifies push success before marking clean.\n" +
        "• Supabase Data Layer: Secure cloud database storing public comments and living spec threads."
      ];
    }
  static p_nodes_roles_1() {
    return [
      "**Linux Workstation Role:** Best suited for high-concurrency Node.js tasks, continuous background runners, database experiments, and server-side compilation."
    ];
  }

  static p_nodes_roles_2() {
      return [
        "**Mac Role:** Living room dual-monitor hub, Safari web testing, iOS/macOS builds, and **ScreenFlow** screencasting/video production. **Windows Role:** Full Luno peer node (`LAPTOP-PE807GEK`) synced across all GitHub repos, plus Windows-only engineering/CAD desktop tools and secondary desk workstation."
      ];
    }

  static sidebar_workload_matrix() {
      return [
        "Fleet Workload Matrix:\n" +
        "• Mac Mini: Dual-monitor primary desk, ScreenFlow video editing, Safari verification.\n" +
        "• Windows (`LAPTOP-PE807GEK`): Full Luno Port 8080 peer, GitHub SSH sync, Windows CAD/BIM & Chrome testing.\n" +
        "• Linux (`rob-HP-ZBook-15-G6`, standby): Portable battery demo rig, Node.js server benchmarks.\n" +
        "• Phones: Mobile testing, two-handed gesture controller, voice dictation & couch review."
      ];
    }
  static p_nodes_decoupling_1() {
      return [
        "**Separating Public `Luno` from Personal `HomeSetup`:** `Luno` is meant to be a clean, general-purpose workspace that anyone can clone and run on their own machine or GitHub account—not an app hardwired to Rob's home LAN IPs (`10.0.0.226`, `10.0.0.247`) or personal repository names.",
        "Accordingly, `Luno` keeps zero personal IPs, hostnames, or hardcoded repo maps in tracked source files. Instead: (1) local peer overrides and discovered nodes live in gitignored `Luno/.luno-local.json`, `Luno/.luno-peers.json`, and browser `localStorage`; (2) GitHub account & repo names are read dynamically from each repository's `git remote get-url origin` and active branch; and (3) `HomeSetup` serves as the dedicated personal infrastructure notebook documenting Rob's specific Mac Mini, HP ZBook Ubuntu laptop, Windows rig, and phones.",
        "**Luno UX & Deploy Aims:** (1) **Honest Deploy Status** — `handleDeploy` never reports success if `git push` fails, and status checks track both uncommitted files AND unpushed `ahead` commits (`origin/<branch>..HEAD`) so Luno never falsely says \"Clean & up to date\" when GitHub Pages is behind; (2) **Intentional Previews** — selecting a target project updates the top bar without hijacking the screen with an iframe until the user clicks the `📱` tab, while a prominent `↗ Open <Project>` button in the top header launches standalone tabs in 1 click; and (3) **1-Tap Forking** — `🍴 Fork` sits directly on every project card and in a top Quick Fork bar inside `🚀 Projects`."
      ];
    }

  static sidebar_luno_portability() {
      return [
        "Separation of Concerns (Luno vs. HomeSetup):\n" +
        "• Luno (Generic Public Tool):\n" +
        "  - Discovers sibling apps dynamically from disk & `git remote` origin.\n" +
        "  - Tracks unpushed `ahead` commits alongside working-tree changes.\n" +
        "  - Auto-rebases on non-fast-forward push rejections & falls back to SSH when HTTPS remotes lack a PAT.\n" +
        "  - Stores discovered LAN peers in gitignored `Luno/.luno-peers.json`.\n" +
        "• HomeSetup (Personal Fleet Dossier):\n" +
        "  - Documents Rob's specific hardware (`mac-mini-rob.local`, `rob-HP-ZBook-15-G6`, Windows rig, phones), SSH keys, storage mounts, and WIP handoff notes."
      ];
    }
}

globalThis.HomeNodesContent = HomeNodesContent;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeNodesContent;