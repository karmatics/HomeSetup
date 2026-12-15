class HomeNetworkContent {
  static getMeta() {
    return {
      kicker: 'Networking & Protocols',
      title: '1. Local Network & Connection Mesh',
      subtitle: 'How machines communicate over the wire: LAN discovery, SSH tunneling, WebRTC data channels, and HTTP APIs.'
    };
  }

  static manifest() {
      return [
        {
          section: 'mesh_architecture',
          partLabel: 'Chapter 1 • Wire Protocols',
          title: 'Communication Channels & Wire Topology',
          blocks: [
            { id: 'p_net_mesh_1', type: 'p' },
            { id: 'p_net_mesh_2', type: 'p' },
            { id: 'sidebar_network_ports', type: 'sidebar', kicker: 'Ports & Protocols', title: 'Local Network Service Directory' }
          ]
        },
        {
          section: 'mac_recon_protocol',
          partLabel: 'Chapter 1 • Reconnaissance',
          title: 'Mac Reconnaissance & Git Repository Discovery',
          blocks: [
            { id: 'p_net_recon_1', type: 'p' },
            { id: 'p_net_recon_2', type: 'p' },
            { id: 'sidebar_recon_checklist', type: 'sidebar', kicker: 'Recon Execution', title: 'Mac Git & Directory Audit Checklist' }
          ]
        },
        {
          section: 'remote_access',
          partLabel: 'Chapter 1 • Access',
          title: 'SSH & Remote Command Dispatch',
          blocks: [
            { id: 'p_net_ssh_1', type: 'p' },
            { id: 'p_net_webrtc_1', type: 'p' },
            { id: 'sidebar_ssh_mesh', type: 'sidebar', kicker: 'SSH Architecture', title: 'Key-Based Cross-Node Dispatch' }
          ]
        }
      ];
    }

  static p_net_mesh_1() {
      return [
        "All devices communicate through native Luno services standardized exclusively on **Port 8080** over local LAN and authenticated Git protocols:",
        "1. **Mac Workstation (`mac-mini-rob.local` / `10.0.0.226:8080`):** Running Luno on Apple Silicon at `/Users/rob/source/LunoProjects/`, serving sibling projects live over HTTP.",
        "2. **Windows Laptop (`LAPTOP-PE807GEK` / `10.0.0.246:8080`):** Running Luno on Windows 10 Home (`v24.14.1`) at `C:\\Users\\rob\\source\\LunoProjects\\Luno`, with Wi-Fi set to `Private`, inbound rule `LunoPort8080`, and SSH (`id_ed25519`) as `karmatics`. Note: PowerShell scripts should target `127.0.0.1:8080` rather than `localhost:8080` because Windows tries IPv6 `::1` first while Luno binds IPv4 `0.0.0.0`.",
        "3. **Ubuntu Laptop (`rob-HP-ZBook-15-G6` / `10.0.0.247:8080` via DHCP • currently standby):** Hosts the portable Luno development server at `/home/rob/source/LunoProjects/Luno/server.js`.",
        "4. **Dynamic LAN Subnet Discovery (Zero Hardcoding):** Machines do not bake static IPs into `Luno` core. `/api/peer/discover` scans the active `/24` subnet on Port 8080 and caches live peers in gitignored `Luno/.luno-peers.json`."
      ];
    }
  static p_net_mesh_2() {
    return [
      "Because every machine has a known LAN hostname or static IP reservation on your local router, automation scripts can ping, check service availability, or push data buffers between endpoints deterministically."
    ];
  }

  static sidebar_network_ports() {
      return [
        "Local Fleet Network Port Directory:\n" +
        "• Port 8080: Universal Luno Workspace Standard (Mac Mini, Windows, & Ubuntu)\n" +
        "• Mac Mini Host: `mac-mini-rob.local` (observed IP: `10.0.0.226:8080`)\n" +
        "• Windows Host: `LAPTOP-PE807GEK` (observed IP: `10.0.0.246:8080`, Wi-Fi `Private`, firewall `LunoPort8080`)\n" +
        "• Ubuntu Host: `rob-HP-ZBook-15-G6.local` (observed DHCP IP: `10.0.0.247:8080`, standby)\n" +
        "• Dynamic Discovery: `/api/peer/discover` scans active `/24` LAN subnet on Port 8080\n" +
        "• GitHub Auth: Ed25519 SSH authenticated as `karmatics` on Mac, Windows, and Linux"
      ];
    }
  static p_net_ssh_1() {
    return [
      "**Key-Based SSH Connectivity:** Between the Linux host, Mac, and Windows machine, passwordless public-key authentication is configured using Ed25519 or RSA keys. This allows Node.js runner scripts on the Linux box to execute remote commands seamlessly—such as telling the Mac to run a build or telling Windows to verify an executable—without manual password prompts."
    ];
  }

  static p_net_webrtc_1() {
    return [
      "**Mobile Pairing (Phones):** The two phones connect without installation by opening the browser to the local Luno server. Scanning a dynamic QR code pairs the phone's WebRTC channel to the active desktop session, turning the smartphone into a low-latency touch controller or telemetry HUD."
    ];
  }

  static sidebar_ssh_mesh() {
    return [
      "SSH Configuration Best Practices:\n" +
      "• ~/.ssh/config defines friendly aliases (e.g. `Host macbook`, `Host win-box`).\n" +
      "• Identity files point to local keys (`~/.ssh/id_ed25519`).\n" +
      "• No passwords ever passed to LLM prompts: automation uses `ssh -i <path> <user>@<host>`."
    ];
  }

  static p_net_recon_1() {
      return [
        "**The Active Mac ↔ Linux Reconnaissance Protocol:** To verify repository and Git parity between the Ubuntu ZBook and the Mac Mini workstation, we run cross-wire fleet audits over Port 8080.",
        "The live fleet audit verifies:",
        "1. **Mac Mini Workstation:** `mac-mini-rob.local` (`10.0.0.226:8080`), Darwin ARM64.",
        "2. **Ubuntu HP ZBook (`rob-HP-ZBook-15-G6`):** Node `v22.23.4`, `/home/rob/source/LunoProjects`, DHCP IP `10.0.0.247:8080` (previously `10.0.0.245`).",
        "3. **Git Auth Parity:** SSH key `~/.ssh/id_ed25519` is authenticated on GitHub as `karmatics`, while some Linux clones originally used HTTPS `origin` URLs without a PAT (`LunoServer` automatically falls back to SSH push when HTTPS lacks a token).",
        "4. **GitHub Pages Ready:** `.nojekyll` is ensured automatically across repositories before deployment."
      ];
    }

  static p_net_recon_2() {
        return [
          "**Luno-to-Luno Federation Confirmed:** Either node can relay commands to its discovered peer over Port 8080 (`POST /api/peer/relay` or `POST /api/save?project=...`), executing natively inside Node.js without manual terminal SSH.",
          "Discovered peer addresses are cached locally in gitignored `Luno/.luno-peers.json` (and optional `Luno/.luno-local.json`) so DHCP IP rotations never require code edits to `Luno`."
        ];
      }

  static sidebar_recon_checklist() {
        return [
          "Live Cross-Machine Recon Checklist:\n" +
          "• 1. Mac Mini Host: `mac-mini-rob.local` / `10.0.0.226:8080` (`/Users/rob/source/LunoProjects`)\n" +
          "• 2. Ubuntu HP ZBook: `rob-HP-ZBook-15-G6` / `10.0.0.247:8080` (`/home/rob/source/LunoProjects`, Node v22.23.4)\n" +
          "• 3. Peer Registry: Stored in gitignored `Luno/.luno-peers.json` (zero hardcoding in Luno core)\n" +
          "• 4. Git Push Resilience: Tracks unpushed `ahead` commits & auto-falls back from HTTPS to SSH on Linux\n" +
          "• 5. State Snapshot: Full recon stored in `HomeSetup/state/linux_diag_report.json`"
        ];
      }
}

globalThis.HomeNetworkContent = HomeNetworkContent;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeNetworkContent;