class HomeSummaries {

  static getAll() {
      return {
        topology: {
          title: '0. Hardware Topology & Fleet Matrix',
          tldr: 'Inventories the physical fleet: Mac Mini living-room desktop (10.0.0.226), tethered Windows 10 full Luno peer (LAPTOP-PE807GEK, 10.0.0.246), standby Ubuntu HP ZBook (10.0.0.247), and two phones.',
          whatsNext: 'Chapter 1 details how these nodes communicate dynamically over the Port 8080 LAN mesh.'
        },
        network: {
          title: '1. Local Network & Connection Mesh',
          tldr: 'Documents dynamic Luno v3.8.0 HTTP federation on Port 8080 across Mac Mini, Windows (Private Wi-Fi + LunoPort8080 firewall + 127.0.0.1 IPv4 note), and Ubuntu, plus SSH/GitHub push resilience.',
          whatsNext: 'Chapter 2 covers portable external storage and Git remote parity across all repositories.'
        },
        storage: {
          title: '2. Shared Storage & Portable Drive',
          tldr: 'Maps exFAT external drive mount paths across Linux/Mac/Windows, rsync workflows, and GitHub remote parity across tracked repositories.',
          whatsNext: 'Chapter 3 outlines Luno directory conventions, keeping Luno machine-agnostic, honest Git deploy status, and 1-tap Pages publishing.'
        },
        nodes: {
          title: '3. Machine Workspaces & Luno Nodes',
          tldr: 'Defines Mac, Windows (C:\\Users\\rob\\source\\LunoProjects\\), and Linux workspace layouts, 1-tap Pages deployment, and keeping Luno core machine-agnostic.',
          whatsNext: 'Chapter 4 explains programmatic cross-wire LLM orchestration via server runners and runner.mjs.'
        },
        orchestration: {
          title: '4. Cross-Wire LLM Orchestration',
          tldr: 'Specifies scope invariants for RUN: SERVER scripts (no __dirname/__filename), Port 8080 Luno-to-Luno HTTP automation, and the file-based background task queue (runner.mjs).',
          whatsNext: 'Chapter 5 locks down the zero-leak credential boundary protecting secrets from AI prompts.'
        },
        secrets: {
          title: '5. Credentials & Safe Key Storage',
          tldr: 'Enforces the Reference & Indirection Pattern: tokens and SSH keys live strictly in local config/keychain paths and are never pasted into prompts or git.',
          whatsNext: 'Chapter 6 acts as the living session state ledger, Portal Wonderland changelog, and active fresh-thread handoff deck.'
        },
        handoff: {
          title: '6. Thread Continuity & Active Handoff Ledger',
          tldr: 'Records active workspace milestones, Portal v1.3 Wonderland modules, and next-thread engineering handoff checklists.',
          whatsNext: 'Chapter 7 audits the speech-to-text dictation codebase and universal Chrome extension roadmap.'
        },
        dictation: {
          title: '7. Dictation Architecture & Universal Speech Engine',
          tldr: 'Compares production DictationWidget.js against Scratchy precursor features, explains the DictationLattice Two Cursors model, and blueprints the 1-line attach() and Chrome extension.',
          whatsNext: 'Chapter 8 logs the completed Windows node bring-up and parity verification.'
        },
        windows: {
          title: '8. Windows Node Bring-Up & Fleet Parity',
          tldr: 'Complete bring-up ledger for LAPTOP-PE807GEK (10.0.0.246:8080): toolchain, SSH karmatics auth, LunoServer Windows fixes, two-way Mac↔Windows Port 8080 mesh, and synchronized GitHub repos.',
          whatsNext: 'End of HomeSetup dossier; use Comments Hub or Export MD to compile notes into your next prompt.'
        }
      };
    }
  static get(pageId) {
    return this.getAll()[pageId] || null;
  }

  static toMarkdown() {
    const all = this.getAll();
    const lines = ['# HomeSetup — Fleet Executive Summaries (Tier 0)', ''];
    for (const [id, s] of Object.entries(all)) {
      lines.push(`## ${s.title} (\`${id}\`)`);
      lines.push(`- **Summary:** ${s.tldr}`);
      lines.push(`- **What Follows:** ${s.whatsNext}`);
      lines.push('');
    }
    return lines.join('\n').trim();
  }
}

globalThis.HomeSummaries = HomeSummaries;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeSummaries;