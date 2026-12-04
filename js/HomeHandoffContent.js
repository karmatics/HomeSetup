class HomeHandoffContent {
  static getMeta() {
    return {
      kicker: 'Session State & Thread Migration',
      title: '6. Thread Continuity & Active Handoff Ledger',
      subtitle: 'The living state ledger: current session milestones, fleet status, incoming AI directives, and zero-loss thread-hopping.'
    };
  }

  static manifest() {
        return [
          {
            section: 'ecosystem_cleanup_dec2026',
            partLabel: 'Chapter 6 • Dec 3, 2026 Ecosystem Cleanup',
            title: 'LunoProjects Inventory, Assets Hub, Lego Modularization & Continuation Ledger',
            blocks: [
              { id: 'p_cleanup_dec2026_summary', type: 'p' },
              { id: 'sidebar_cleanup_dec2026_queue', type: 'sidebar', kicker: 'Continuation Queue', title: 'Completed Batches (#1–#17) & Remaining Loose Ends' }
            ]
          },
          {
            section: 'handoff_deck',
            partLabel: 'Chapter 6 • State Ledger',
            title: 'Active Session State & Fresh-Thread Deck',
            blocks: [
              { id: 'comp_handoff_deck', type: 'component', component: 'HomeHandoffComponent' },
              { id: 'p_handoff_intro_1', type: 'p' },
              { id: 'p_handoff_intro_2', type: 'p' },
              { id: 'sidebar_thread_hopping_mandate', type: 'sidebar', kicker: 'Thread-Hopping Protocol', title: 'Why The Document Holds Session State' }
            ]
          },
          {
            section: 'portal_wonderland_nov18',
            partLabel: 'Chapter 6 • Portal Wonderland (Nov 18, 2026)',
            title: 'Portal v1.3 Wonderland: Spatial SVG, Themes, Prompt Cart, Apps Arcade & .GLB AccuDraw Showroom',
            blocks: [
              { id: 'p_wonderland_status_1', type: 'p' },
              { id: 'sidebar_wonderland_files', type: 'sidebar', kicker: 'Portal v1.3 Manifest', title: 'Installed Portal Wonderland Modules & .GLB Assets' },
              { id: 'sidebar_wonderland_next', type: 'sidebar', kicker: 'Active Build Queue', title: 'Next Steps for Incoming Threads (GlowTunes & Presenter Polish)' }
            ]
          },
          {
            section: 'portal_frontpage_plan',
            partLabel: 'Chapter 6 • Public Front Page',
            title: 'The Public Front Page Project: Portal',
            blocks: [
              { id: 'p_handoff_portal_1', type: 'p' },
              { id: 'sidebar_portal_fork_spec', type: 'sidebar', kicker: 'Portal Architecture', title: 'Forking Workflow, Summary JSON & Sensitive Layer' }
            ]
          },
          {
            section: 'next_actions',
            partLabel: 'Chapter 6 • Action Items',
            title: 'Immediate Next Engineering Priorities',
            blocks: [
              { id: 'p_handoff_tasks_1', type: 'p' },
              { id: 'sidebar_next_thread_checklist', type: 'sidebar', kicker: 'Handoff Checklist', title: 'Actionable Next-Thread Checklist' }
            ]
          },
          {
            section: 'wip_comments_and_portal_spa',
            partLabel: 'Chapter 6 • Work in Progress (Nov 17, 2026)',
            title: 'WIP Ledger: Unified Inline Comments, Partial Documents, Portal SPA & Next Project Spec',
            blocks: [
              { id: 'p_wip_status_1', type: 'p' },
              { id: 'sidebar_wip_changed_files', type: 'sidebar', kicker: 'Change Manifest', title: 'All Files Modified & Created (Nov 17, 2026)' },
              { id: 'p_wip_testing_and_audit', type: 'p' },
              { id: 'sidebar_next_project_hover_comments', type: 'sidebar', kicker: 'Next Major Project', title: 'Universal Hover-Anywhere Inline Comments ("Comment on Anything, Everywhere")' }
            ]
          }
        ];
      }
  static p_cleanup_dec2026_summary() {
    return [
      "**Dec 3, 2026 Ecosystem Overhaul Complete (Batches #1–#17):** Starting from 88 directories / 1,379 JS files / 579,520 raw JS lines, the workspace has been audited, deduplicated, and restructured around the **Luno-Sized Lego Architecture**.",
      "• **Central `Assets/` Hub:** Consolidated canonical GLBs (`Assets/models/microphone.glb` [Shure SH55], `guitar.glb`, `officechair.glb`), `Assets/hdr/venice_sunset_1k.hdr` (eliminating 27 duplicates), and shared `JobsAndAI`/`situation` imagery (~80.9 MB duplicate folders removed). Removed unused/ugly root GLBs (`retro_microphone.glb`, `vintage_microphone.glb`, `couch.glb`, `office_chair.glb`).",
      "• **`Library/` & `Basic3D/` Starter Template:** Split `Library/AccuDrawManipulator.js` (5,254L -> 2,755L + 7 submodules in `Library/manipulator/`), synced all 14 diverged CAD modules from `accuCad/js/` into `Library/cad/` and removed 39 duplicate CAD files from `accuCad/js/` (12,417L), and promoted `ModelLoader.js`, `Simple3dShapes.js`, and `JogShuttleWheel.js` into `Library/` with `Basic3D/` upgraded as the forkable starter template.",
      "• **`Workshop/` Shell & Parametric Fireplace Wall Cutout:** Removed 10 pre-split leftovers + 3 GLBs from `Workshop/`, initialized git in `Assets/` and `WorkshopAssets/`, and added real-time `getFireplaceCutout()`, `setFireplaceCutout()`, `moveFireplaceCutout()`, `resizeFireplaceCutout()`, and `setFireplaceWall()` (`front`/`right`/`left`) coupled live to `WorkshopRaycaster` dragging."
    ];
  }

  static sidebar_cleanup_dec2026_queue() {
    return [
      "Completed & Next Steps for Incoming Threads:\n" +
      "• Done: Stripped 3 leaked GitHub PATs from Gears/Workshop/human .git/config (revoke token on GitHub).\n" +
      "• Done: Removed _quarantine_commentsdocs (43,962L), Comments dead subfolders (29,363L), 23 runner.mjs clones, 12 unreferenced 3D src/ dirs (8,648L), dead files in Luno (457L) & Library (3,070L), and fixed CadPlan/luno.json.\n" +
      "• Done: Archived 12 retired/clone dirs (vibes, LunoParser, House1-4, SteamCyberPunk, LegoCubesPuzzle, FireplaceClaude, FunInFourD, junk, PromptDumps) into _archive/.\n" +
      "• Next 1: Further split AccuDrawManipulator.attach() inline 3D HUD into Library/manipulator/AccuDrawWidgetHud.js.\n" +
      "• Next 2: Slim Workshop/Workshop.js (1,603L) by moving remaining exhibit glue into AssetCatalog adapters & CyberpunkWorkshop into a Basic3D-forked building shell.\n" +
      "• Next 3: Review temp/cadcraft/ (Rust) and asdfasdf/ (4 JPGs), and clean remaining Comments/js/CadPlan* local duplicates."
    ];
  }

  static p_handoff_intro_1() {
    return [
      "In standard software development, AI chat conversations hit usage limits or context fatigue, stranding unfinished thoughts inside closed browser tabs. In our architecture, **the document itself preserves the active session state, recent accomplishments, and exact next steps.**",
      "This dossier acts as the **Fleet Cockpit & Continuity Router** within the 4-Quadrant Opus:",
      "• **Quadrant I: Inventions & Technical Moat (`CadPlan`, `accudraw`, `accuCad`):** 30-year proven spatial CAD constraint engine, SmartLine chaining, on-curve splines, and expired US Patent #5,754,182.",
      "• **Quadrant II: Personal Narrative & Economic Reality (`situation`, `ValuationOfAccudraw`):** The documented contrast between creating $1.2B–$5.54B+ in corporate enterprise value versus personal hardship and ongoing daughter court matters (living situation stabilized Nov 2026; sensitive family context gated in `Opus`).",
      "• **Quadrant III: Post-Labor Macro-Economics (`EconomicsOfAutomation`, `JobsAndAI`):** A first-principles economic framework for surviving automation through the Robot Dividend and capital saturation.",
      "• **Quadrant IV: Fleet & Operational Cockpit (`HomeSetup`, `Luno`, `Library`):** The live multi-node computational environment on Port 8080 (`v3.8.0`) connecting Mac Mini and Ubuntu Linux with zero-token clipboard container execution."
    ];
  }
  static p_handoff_intro_2() {
    return [
      "**The Universal Ground-Truth Mandate for the AI:** The incoming AI assistant must treat this document as the living single source of truth. When the AI solves a task or architects a new cross-machine workflow, it must write the solution directly into the HomeSetup files (`HomeSetup/js/*.js` and `HomeSetup/content/*.html`) using surgical HTML containers, keeping the specification perpetually up to date."
    ];
  }

  static sidebar_thread_hopping_mandate() {
    return [
      "Thread Continuity Mandates for Incoming AI:\n" +
      "• 1. Always Update the Document: Never just output answers in chat. Reflect all new paths, runner scripts, and setup details into HomeSetup files.\n" +
      "• 2. Maintain Zero-Leak Security: Never place plaintext passwords or tokens into the document or prompts.\n" +
      "• 3. Respect the Host Environment: The current host is the Linux box running Node.js on port 8080 with Luno Workspace.\n" +
      "• 4. Use Surgical Containers: Default to `<script data-file=\"...\" data-method=\"...\" data-action=\"patch\">` for class edits."
    ];
  }

  static p_handoff_tasks_1() {
    return [
      "The multi-machine fleet is organized under a **Unified Git & Fleet Deck**:",
      "1. **Current Project Checkpoint (Single Target):** Displays live modified-file status for the active project (`HomeSetup`, `Opus`, etc.). Tap **\"📸 Checkpoint & Deploy\"** to commit and publish directly to its GitHub Pages site.",
      "2. **Fleet-Wide Multi-Machine Sync (All 50+ Repos):** When sitting down at either Mac or Linux, tap **\"⬇️ Catch Up Fleet\"** to pull all updates with automatic local snapshot safety. When finishing work, tap **\"🚀 Sync Fleet to Peer\"** to push all repos to GitHub and signal your peer over Port 8080."
    ];
  }

  static sidebar_next_thread_checklist() {
        return [
          "Active Next-Thread Action Checklist (Updated Nov 30, 2026):\n" +
          "• [Step 1 • Verify Deploy & UX] Test Luno 1-tap Checkpoint & Deploy across sibling projects (confirming unpushed `ahead` commit detection, visible push output, SSH fallback on Linux, header `↗ Open <Project>` button, non-auto-iframe switching, and top-level `🍴 Fork` in Projects + `.ZIP` download).\n" +
          "• [Step 2 • Linux ↔ Mac Parity] Run Git Sync on Ubuntu ZBook (`rob-HP-ZBook-15-G6`, `10.0.0.247`) and Mac Mini (`mac-mini-rob.local`) via `🔄 Git Sync` -> `🔍 Scan LAN Peers`.\n" +
          "• [Step 3 • AccuDraw Modularization] Split `accuCad` into composable slices (Compass, SmartLine, ViewManipulator, Snapping, ModelLoader) for embedding inside `CadPlan` and `Portal`, keeping `Basic3D` and `Library/ThreeJSLoader.js` lean.\n" +
          "• [Step 4 • Cloud & Deploy] Verify Supabase `'live'` mode parity for inline `Comments` and deploy updated `Portal`, `HomeSetup`, `Luno`, and `Library` sites to GitHub Pages."
        ];
      }
  static p_handoff_portal_1() {
      const pUrl = typeof HomeHandoffComponent !== 'undefined' ? HomeHandoffComponent.resolveAppUrl('Portal') : '../Portal/index.html';
      const qUrl = typeof HomeHandoffComponent !== 'undefined' ? HomeHandoffComponent.resolveAppUrl('QuoraToys') : '../QuoraToys/index.html';
      const aUrl = typeof HomeHandoffComponent !== 'undefined' ? HomeHandoffComponent.resolveAppUrl('accuCad') : '../accuCad/index.html';
      const eUrl = typeof HomeHandoffComponent !== 'undefined' ? HomeHandoffComponent.resolveAppUrl('EconomicsOfAutomation') : '../EconomicsOfAutomation/index.html';
      return [
        `**The Public Front Page ([Portal](${pUrl})):** While \`Opus\` serves as the internal 4-quadrant developer router and \`HomeSetup\` documents the fleet, **[Portal](${pUrl})** is the welcoming, visitor-ready front page application for the entire ecosystem.`,
        `It promotes two public Tip-of-the-Spear initiatives—the **[Kinetic Curve & Image Markup Studio](${qUrl})** (modern Pen-tool replacement with broad Aardvark-like reach) and the accessible **[Economics of Automation](${eUrl})** visual essay—alongside **[AccuCAD 3D Studio](${aUrl})**, Luno, HomeSetup, Financial Valuation, and Family Stability, with live \`summaries.json\` generation and AI export keys.`
      ];
    }
  static sidebar_portal_fork_spec() {
      return [
        "Portal Front Page Specification:\n" +
        "• Project & Class Name: `Portal` (`Portal/Portal.js`, URL: `../Portal/index.html`).\n" +
        "• Forking Origin: Forked from `BasicsWithDialogBox` (simple dialog-ready shell) and upgraded with `DocumentReader`, `GlowingTooltip`, `SensitiveContextGate`, and `PortalSummaryEngine`.\n" +
        "• Live Summary JSON Generator: `Portal/js/PortalSummaryEngine.js` scans sibling `luno.json` and `*Summaries.js` files to emit `Portal/state/summaries.json`.\n" +
        "• Tone & Privacy Balance: Public front page stays calm, factual, and non-inflammatory; deeper family/POA administrative details reside behind `SensitiveContextGate` (`family` / `poa` / `rob`) and remain inspectable in source."
      ];
    }

  static p_wip_status_1() {
        return [
          "**Work in Progress Status (Updated Nov 17, 2026):** Major architectural work is now wired and syntax-verified across `Library/`, `Comments/`, `Portal/`, `TouchController/`, `accuCad/`, and sibling apps to unify comments onto `Comments` + `MockServerAPI.getSharedInstance()`, enable 4-level partial documents (`Project → Chapter → Section → Block`), support **Universal Hover-Anywhere Inline Comments**, and synchronize `Portal`'s circular SVG Constellation Ring with the drill-down Tree Prompt Builder.",
          "**Ready for Live Browser Walkthrough & Deployment:** All 8 core modified `.js` files passed server-side syntax verification (`0` errors). Remaining checks: live browser testing across each app (including inline hover comments on headings, images, captions, and Portal cards, plus Supabase cloud sync parity for `threadMeta`) and 1-tap Pages deployment."
        ];
      }

  static sidebar_wip_changed_files() {
        return [
          "Files Created or Updated on Nov 17, 2026 (All Core JS Syntax-Verified):\n" +
          "1. `Library/UniversalCommentsOverlay.js` (NEW, 304 lines):\n" +
          "   • Hover-anywhere corner `💬` pill on headings, paragraphs, images, captions, cards, list items, and sidebars with deterministic root-relative XPath addressing (`./...`) and automatic inline `Comments` mounting.\n" +
          "2. `Library/LunoLoader.js` (470 lines):\n" +
          "   • Auto-loads `UniversalCommentsOverlay.js` in `ensureCommentsLoaded()` and honors `\"universalComments\": true` in `loadApp()`.\n" +
          "3. `Library/DocumentReader.js` (3,815 lines):\n" +
          "   • Enabled `UniversalCommentsOverlay` in `init()` and `decorateContainer()`; improved `mountInlineCommentSlot()` for `<li>`, `<img>`, `<figure>`, and flex parents; upgraded `openCommentsHub()` for in-place `Portal` SPA jumping & bulk resolve.\n" +
          "4. `Comments/luno.json`, `Comments/js/Comments.js`, `CommentThreadView.js`:\n" +
          "   • Centralized `Comments` on `/Library/` modules and added an auto-disconnecting `ResizeObserver` for inline reflow.\n" +
          "5. `Portal/Portal.js`, `PortalContentExtractor.js`, `PortalPromptBuilder.js`:\n" +
          "   • Upgraded the 12-node circular SVG Constellation Ring with live inclusion badges (`SUM/CORE/FULL/PART`) + comment counts (`💬`), click-to-drill-down `PortalPromptBuilder.focusProject()`, and added `Comments`, `accuCad` docs, `TouchController` docs, and `JobsAndAI/GraphicsVideoPage` to the tree.\n" +
          "6. `accuCad/docs.html`, `TouchController/index.html`, `TouchController/docs.html`, `GameTheoryStory/luno.json`, `Voting/luno.json`, `Community/luno.json`, `DictationExperiment/luno.json`:\n" +
          "   • Standardized on `LunoLoader.js` and `universalComments`."
        ];
      }
  static p_wip_testing_and_audit() {
      return [
        "**What Must Be Audited & Tested Next Across All Sibling Directories:**",
        "Many sibling directories live under `LunoProjects/`—some already referenced by `Portal` (`Opus`, `HomeSetup`, `CadPlan`, `EconomicsOfAutomation`, `QuoraToys`, `situation`, `ValuationOfAccudraw`, `accudraw`, `JobsAndAI`) and others that use the same documentation system or `DocumentReader` / `CadPlanAardvark` / `CadPlanItemNotes` / `LunoLoader` that may **not yet be referenced in `Portal`** (for example `Comments`, `Voting`, `GameTheoryStory`, `Community`, `TouchController`, `BookmarkletWorkshop`, `LunoParser`, `vibes`, etc.).",
        "**Mandatory First Action for Incoming AI (`RUN: SERVER` Recon):** Before editing any code, run a `<script data-file=\"RUN: SERVER\" data-action=\"run-server\">` scan across ALL subdirectories of `LunoServer.getWebRootDir()` (`LunoProjects/*`) to: (1) syntax-check all 11 recently updated files in `Library/`, `Portal/`, and `Luno/`; (2) inventory EVERY project that includes `DocumentReader`, `CadPlanAardvark`, `CadPlanItemNotes`, `Comments`, or `*Content.js`/`*Page.js` files; (3) verify whether each app loads `LunoLoader.js`, mounts `Comments` inline properly, has any conflicting CSS/globals when loaded in-place inside `Portal`, and whether it should be registered in `PortalData` and `PortalContentExtractor`; and (4) check for any stale copies of `CadPlanItemNotes.js`, `DocumentReader.js`, or `CadPlanAardvark.js` sitting inside `Comments/js/` or other sibling folders so shared logic stays centralized in `Library/` and `Comments/`."
      ];
    }

  static sidebar_next_project_hover_comments() {
      return [
        "NEXT MAJOR PROJECT SPEC — Universal Hover-Anywhere Inline Comments (\"Comment on Anything, Everywhere\"):\n" +
        "• Core Requirement: Comments must work on EVERYTHING across the entire ecosystem—including the Portal Front Page, DocumentReader pages, and all standalone/custom documentation apps (`situation`, `ValuationOfAccudraw`, `accudraw`, `JobsAndAI`, `Comments`, `Voting`, etc.)—even on elements that were NOT explicitly given a `data-block-id` or note button.\n" +
        "• Targetable Elements: Titles, headings (`h1`, `h2`, `h3`, `h4`), subtitles, paragraphs, images, image captions, list items, table rows, cards, sidebars, and callouts.\n" +
        "• Quiet Hover-Indicator UX (Zero Visual Clutter):\n" +
        "  1. When NOT hovered and when no comments exist yet, the page looks 100% clean (no permanent buttons or borders cluttering headings, images, or captions).\n" +
        "  2. On hover over any semantic element, display a single lightweight floating micro-indicator (e.g. a subtle `💬` pill anchored neatly at the top-right/corner of that hovered element, without shifting page layout or blocking clicks).\n" +
        "  3. Clicking that hover `💬` pill immediately expands the real `Comments` box **inline directly beneath that element** (NOT a floating modal dialog!) with voice dictation ready.\n" +
        "  4. Once at least one comment exists on that element, the inline `Comments` thread renders automatically below it on page load (no click needed to read), controlled globally by the `👁️ Comments: On / Off` toggle.\n" +
        "• Deterministic Element Addressing (Even Without Explicit IDs):\n" +
        "  - If the element has an explicit `data-block-id` / `data-block` / semantic `id`, key the thread on it (`doc_<dossier>_<page>_<id>`).\n" +
        "  - Otherwise, generate a deterministic structural locator (stable XPath + tag + short content hash via `CadPlanItemNotes.generateElementLocator()`), store it in `Comments` `threadMeta`, and auto-reattach inline on reload.\n" +
        "• Global JavaScript Architecture (Zero Per-App Copy-Paste):\n" +
        "  - Build one shared controller in `Library/` (e.g., `Library/UniversalCommentsOverlay.js` or static `DocumentReader.enableUniversalHoverComments(rootEl, { dossierId, pageId })`).\n" +
        "  - Auto-enable it inside `DocumentReader.init()`, `DocumentReader.decorateContainer()`, `Portal._renderFrontPageMode()`, and any app booted via `LunoLoader.loadApp()` (or `DomBasics` / `LunoLoader` hook) so EVERY documentation app gets \"hover-to-comment on anything\" automatically with minimal or zero per-app wiring.\n" +
        "• Things to Check & Fix During Rollout:\n" +
        "  - Ensure Portal Front Page cards/hero/headings/builder items support hover-to-comment cleanly without conflicting with card click handlers (`e.stopPropagation()`).\n" +
        "  - Ensure `CommentThreadView` recalculates height cleanly whenever inline comment containers expand inside flex/grid layouts (images/captions/cards) and never clips `CommentNode` action menus.\n" +
        "  - Ensure Central `Comments Hub` collects, displays, jumps to, and combines comments from ALL targets (both `data-block-id` blocks and arbitrary XPath-addressed headings/images/captions) across every project.\n" +
        "  - Ensure Supabase `'live'` mode (`ServerAPI.js`) also persists/reads `threadMeta` (or reconstructs `dossierId/pageId/blockId/xpath` from `page_id` + `locator`) so cloud sync matches local mode."
      ];
    }

  static p_wonderland_status_1() {
      return [
        "**Portal Wonderland Progress (Nov 18, 2026):** `Portal` (`v1.3.0`) has been upgraded into a cohesive public Wonderland designed for both YouTube video walkthroughs and instant AI consumption:",
        "• **Full-Width Dynamic Spatial Constellation SVG (`PortalConstellationStage.js`):** Displays full descriptive node titles (`Family, Situation & Stella`, `Financial Valuation`, `CadPlan Spec + 3D`, etc.), inline `+4` subcategory expansion, animated cross-links, FLIP morphing onto a higher glass workspace, Orbit & Expand-All Blueprint modes, Side-by-Side Split Frame previews, tethered `SupabaseCommentsAdapter` threads, and a 30-second guided demo.",
        "• **Saved Themes & Live Tweaks (`PortalThemeStudio.js`):** 5 cohesive themes (`Obsidian Telemetry`, `Drafting Blueprint`, `Archival Daylight`, `GlowTunes Synth`, `Phosphor CRT`) plus saved text scale, glow, corner radius, and grid toggles (`pt_theme_studio_v1`).",
        "• **Multi-Step AI Prompt Cart (`PortalPromptCart.js`):** Lets visitors pick L1 Summary / L2 Full Chapter / L3 Source Code per topic with live token budget metering (`~chars/4`), smart presets, and future-proof `Portal/llms.txt` + `summaries.json` generation.",
        "• **Apps Wonderland & `.GLB` + AccuDraw Showroom (`PortalAppArcade.js`, `PortalGlbShowroom.js`):** Showcases **GlowTunes (`AardvarkPlaylist`)** and 12+ sibling apps with lazy inline embeds, plus a direct-mount Three.js HDR `.GLB` Showroom hosting Rob's real `ferrari.glb` and `entrega-1.0-dremel.glb` models in `Portal/assets/models/` with interactive AccuDraw axis locking, `T`/`F`/`S` plane switching, key-in distance moves, and pad-surface snapping.",
        "• **YouTube Presenter Mode (`PortalPresenterMode.js`):** Provides a keyboard-navigated (`←`/`→`) 7-beat walkthrough rail plus a 'Build Your Own Living Portal' guide."
      ];
    }

  static sidebar_wonderland_files() {
      return [
        "Portal Wonderland Files Added / Updated (Nov 18, 2026):\n" +
        "• `Portal/js/PortalConstellationStage.js` (Hero SVG + Morphing Workspace + 30s Demo)\n" +
        "• `Portal/js/PortalThemeStudio.js` (5 Saved Themes + Live Tweaks)\n" +
        "• `Portal/js/PortalPromptCart.js` (L1/L2/L3 Context Picker + Token Budget + llms.txt)\n" +
        "• `Portal/js/PortalGlbShowroom.js` (ThreeJSLoader GLTFLoader/DRACOLoader + AccuDraw Mover)\n" +
        "• `Portal/js/PortalAppArcade.js` (GlowTunes & 13-App Inline Showcase)\n" +
        "• `Portal/js/PortalPresenterMode.js` (YouTube 7-Beat Presenter Rail + Clone Guide)\n" +
        "• `Portal/assets/models/` (`ferrari.glb`, `entrega-1.0-dremel.glb`, `models.json`)\n" +
        "• `Portal/docs/WonderlandRoadmap.md` & `PortalDocContent` Chapter 11\n" +
        "• `HomeSetup/state/portal_wonderland_handoff.json`"
      ];
    }

  static sidebar_wonderland_next() {
      return [
        "Active Next Build Steps (Continue Seamlessly in Any Fresh Thread):\n" +
        "1. **Split & Modularize `accuCad` (`AccuDraw`) — NEW THREAD FOCUS:** Do NOT reinvent AccuDraw or duplicate 3D environments. Split `accuCad` into composable slices (Compass, Drawing/SmartLine, `ViewManipulator`, Snapping, `ModelLoader`/.GLB Mover) for embedding inside `CadPlan` and `Portal`. Keep `Library/ThreeJSLoader.js` and `Basic3D` ultra-lean with only a tiny opt-in lazy hook (e.g. a *Load AccuDraw* button in `Basic3D`, never loaded by default). Bundle `Basic3D`, `accuCad`, `CadPlan`, `Library/ThreeJSLoader.js`, and `Portal` together when starting that thread.\n" +
        "2. **GlowTunes Direct Spotlight (`AardvarkPlaylist`):** Add `?mode=glowtunes` / playlist preset deep-links (`pianoSongs.txt`, `robsMixTape.txt`) so Portal opens straight into GlowTunes visualizer mode.\n" +
        "3. **Digital Twin Contact & Accountability:** Portal v1.4 includes the Open Contact & Note for Stella doorway (`SupabaseCommentsAdapter` inbox + configurable email). Continue refining free GitHub Pages + Supabase live sync.\n" +
        "4. **Deploy Updated Repos:** 1-Tap Checkpoint & Deploy `Portal`, `HomeSetup`, and `Models3D` (for larger `.glb` assets) to GitHub Pages."
      ];
    }
}

globalThis.HomeHandoffContent = HomeHandoffContent;
if (typeof module !== 'undefined' && module.exports) module.exports = HomeHandoffContent;