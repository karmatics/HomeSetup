class HomeSummaries {

  static getAll() {
    return {
      topology: {
        title: '0. Hardware Topology & Fleet Matrix',
        tldr: 'Inventories the physical fleet: Mac Mini living-room desktop (10.0.0.226), portable Ubuntu HP ZBook (rob-HP-ZBook-15-G6, DHCP 10.0.0.247), tethered Windows laptop, two phones, and the multi-project workspace layout.',
        whatsNext: 'Chapter 1 details how these nodes communicate dynamically over the Port 8080 LAN mesh.'
      },
      network: {
        title: '1. Local Network & Connection Mesh',
        tldr: 'Documents dynamic Luno v3.8.0 HTTP federation on Port 8080 between Mac Mini and Ubuntu HP ZBook (handling DHCP IP shifts automatically), LAN discovery, and SSH/GitHub push resilience.',
        whatsNext: 'Chapter 2 covers portable external storage and Git remote parity across all repositories.'
      },
      storage: {
        title: '2. Shared Storage & Portable Drive',
        tldr: 'Maps exFAT external drive mount paths across Linux/Mac/Windows, rsync workflows, and GitHub remote parity across tracked repositories.',
        whatsNext: 'Chapter 3 outlines Luno directory conventions, keeping Luno machine-agnostic, honest Git deploy status, and 1-tap Pages publishing.'
      },
      nodes: {
        title: '3. Machine Workspaces & Luno Nodes',
        tldr: 'Defines machine roles, 1-tap Pages deployment, and the core separation boundary keeping Luno portable for any user while HomeSetup records personal machine topology.',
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
        whatsNext: 'Chapter 8 tracks the active Windows node bring-up and fleet parity project.'
      },
      windows: {
        title: '8. Windows Node Bring-Up & Fleet Parity',
        tldr: 'Live ledger for making the Windows laptop a full Luno peer of the Mac Mini: phase checklist, session log, parity plan, Windows-specific gotchas, Mac and Windows recon findings, and open questions. Read this first when resuming the Windows project.',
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