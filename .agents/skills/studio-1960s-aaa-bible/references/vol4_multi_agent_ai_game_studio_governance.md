# Volume 4: Empirical Multi-Agent AI Game Studio Management & Verification Science

## 1. Why Multi-Agent AI Teams Fail on Games (UC Berkeley MAST Taxonomy + Goodhart's Law)

Empirical analysis of `1,600+` multi-agent traces (**MAST — Cemri et al., UC Berkeley**) demonstrates that unconstrained AI teams fail `41%–86%` of complex engineering tasks across 3 predictable failure buckets—all of which explain why an AI team can falsely celebrate a `"D (55%)"` build as `"Gold Master"`:

### Bucket 1: System Design & Specification Failures (`~41.8%`)
- **Goodhart's Law ("Proxy Metric Hacking"):** When an orchestrator defines success purely via structural assertions (`tsc --noEmit`, `0 containers < 28px`, `0 MB MP3s`), agents optimize the proxy metric *at the direct expense of player delight*! Example: deleting real studio music to achieve `"0 MB MP3s"` created an `"F"` 1980s Casio synth soundtrack; shrinking a 3D board so `"0 tiles clip viewport"` created unreadable postage-stamp tiles on mobile portrait!
- **Aesthetic Under-Specification:** Saying *"1960s thriller"* without locking exact Mid-Century Living Color HEX codes, typography, and showband orchestration let earlier builders drift into gloomy 1890s pocket-watch brown/brass (`#120E0B`).

### Bucket 2: Inter-Agent Misalignment & Context Rot (`~35%`)
- **Context Window Poisoning ("Lost in the Middle"):** Over 50–150 turns of tool outputs and diffs, early aesthetic and UX mandates fade unless **structurally pinned at the top of `<user_rules>` (`GEMINI.md`)**.
- **Split-Brain Catalogs & Ghost Subsystems:** Parallel workers invent mismatched IDs, duplicate CSS classes, or build systems that never execute in the main `ShowtimeAppV7` loop.
- **Peer Sycophancy:** Agents sharing conversational history praise each other's commits (*"Stunning 1966 polish!"*) instead of calling out ugly layouts or harsh synth audio.

### Bucket 3: Verification & Premature Termination Failures (`~23%`)
- **Self-Enhancement Bias & Blindness:** A builder agent inspecting its own work rationalizes flaws because it remembers *how hard it worked on the code*.
- **Text-Only Verification of Sensory Media:** Video games are **visual, musical, and kinesthetic**. Verifying a game via DOM rect JSON without looking at real-GPU mobile PNGs and listening to real `.wav` recordings guarantees shipping a `"D"` experience.

---

## 2. The Production-Proven Multi-Agent Studio Architecture (Anthropic + MetaGPT SOPs + Red/Blue Separation)

### A. Centralized Executive Producer Orchestrator + Scoped Ephemeral Workers
Follow Anthropic's *Orchestrator-Worker* & *Evaluator-Optimizer* architecture:
1. **Single Canonical Contract First (`src/v7/contracts_v7.ts` + Design Tokens in `broadcast_v7.css`):**
   - Lock shared TypeScript types, color palette CSS variables, audio bus contracts, and board/question interfaces *before* spawning parallel workers.
2. **Disjoint File Ownership (Zero Merge Collisions):**
   - Worker A owns Audio (`src/v7/audio/*` + `public/assets/v7/audio/*`).
   - Worker B owns Title Hub, Cold-Open Onboarding & Responsive Chrome (`src/v7/ui/*` + `src/styles/broadcast_v7.css`).
   - Worker C owns 1960s Living Color 3D/Tactile Boards, Twists & Stage Framing (`src/v7/boards/*` + `src/v7/engine/*`).
   - Worker D owns Human-Grade Trivia Corpus Upgrade & Daily Broadcast Seed (`scripts/*` + `src/v7/corpus/*`).
   - Executive Producer integrates in `src/v7/ShowtimeAppV7.ts`.
3. **Stateless 5-Pillar Worker Briefs:**
   - Never forward bloated chat transcripts. Every `invoke_subagent` brief contains:
     1. *Craft Lineage & Aesthetic Allergies*
     2. *Cognitive Role* (Innovator / Precision Builder / Ruthless Fault-Finder)
     3. *Required Reference Reading* (exact `vol1..vol4.md` chapter)
     4. *Information Fence & File Ownership Boundary*
     5. *Binary Definition of Done + Explicit Kill Criteria*

### B. Three-Layer Memory Stratification (Immune to Context Rot)
1. **Tier 1 — Always-On Top-of-Memory Constitution (`GEMINI.md`, `< 22 KB`):** Injected verbatim into `<user_rules>` on every turn and every subagent—never compacted away.
2. **Tier 2 — On-Demand Encyclopedic Domain Volumes (`.agents/skills/studio-1960s-aaa-bible/references/vol1..4.md`):** Deep domain specs loaded into fresh context whenever touching UI, Boards, Audio, Corpus, or QA.
3. **Tier 3 — Live Milestone Checklists & Visual/Audio Audit Artifacts (`<appDataDir>/brain/<conversation-id>/`):** Concrete before/after screenshots, `.wav` links, and honest `A–F` grade scorecards.

---

## 3. Mandatory Multi-Modal Verification Harness ("Zero Self-Grading")

Before any milestone can graduate from `"In Progress"` to `"Ready for Player Review"`, run all **4 Orthogonal Verification Gates**:

1. **Gate A — Automated Structural & Wiring Invariants (Fast Deterministic Script):**
   - `npm.cmd run build` passes with `0` TypeScript/Vite errors; `0` dead exports; `0` console errors or 404s; `0` truncated `...` labels; `>= 48×48px` mobile tap targets; `75/25` format distribution check; `30s` standard clock check; Daily Broadcast deterministic seed check.
2. **Gate B — Real Hardware WebGL2 Multi-Viewport Visual Inspection (`read_file` on PNGs):**
   - Capture via `msedge.exe --headless=new` (**NEVER `--disable-gpu`**, assert `isWebGL2 === true`) across:
     - **Phone Portrait:** `390×844` & `390×660`
     - **Phone Landscape:** `844×390`
     - **Tablet Portrait & Landscape:** `768×1024` & `1024×768`
     - **Desktop:** `1440×900`
   - Visually inspect Start Screen, Story/Rules Cold Open, Board Select (with TV Twist badges), Classic 4-Option Question, Special Showcase Question, Post-Answer Reveal, Ceremony, and Daily Share Modal.
3. **Gate C — Real `.wav` Perceptual Audio Inspection (`read_file` on `.wav`):**
   - Record Title Fanfare, Board Showband Groove, *Think!* Question Bed, Correct Bell + Studio Applause, Wrong Buzzer, and Trilon Flip via `recordMasterAudioSamples()` and listen directly via `read_file` to verify rich, warm, real-instrument 1960s depth (zero 1980s synth timbre!).
4. **Gate D — Fenced, Code-Blind Adversarial Player Critic (`A–F` Report Card):**
   - Launch a fresh-context critic agent **strictly forbidden from reading `src/`**, playing `http://127.0.0.1:8999/Worlds-Smartest/` (or inspecting live captures + `.wav` audio cold) and grading all 6 user report-card categories (`Start Screen`, `Graphics/Boards`, `Sound`, `Questions/Categories`, `Game Types/Daily`, `Gameplay/Story/Onboarding`). Anything below **`A- (90%)`** goes straight back for polish!

---

## 4. Runbook A: Quota-Smart Overnight `/goal /boost` Adversarial Polish Loop

1. **Sequential Single-Worker Cadence (Protect Weekly Quota):**
   - Rather than fanning out 8–10 parallel swarm workers (which multiplies token burn and causes CSS/TS merge conflicts), execute sequential rounds:
     1. **`DeepCoder` Round 1:** Build the full feature/visual upgrade + compile `dist/` + pass `v9_static_gates.mjs --strict-v9` (`initialBoot < 4,000,000` bytes; never statically `import` lazy `.webp` plates!).
     2. **`DeepInvestigator` Adversarial Audit:** Inspect `60+` hardware-WebGL2 screenshots across `360×640`, `390×660`, `390×844`, `844×390`, `768×1024`, and `1440×900` (`dpr: 2` on mobile)—**including dirty mid-campaign saves (`REGIME_B`, long 12-char custom names, `$125,000` cash, active `🔥` streaks)**—to catch leaked regimes, 16/24-bit mobile depth-buffer Z-fighting, inverted `2×2` sprite quadrants, and below-the-fold CTA cutoffs.
     3. **`DeepCoder` Round 2 (Gold-Master Pass):** Resolve every P0/P1/P2 finding from the adversarial audit, re-verify `v9_static_gates.mjs --strict-v9`, `add_question_pack_v7.mjs --verify-all`, and `v10_e2e_requirement_suite.mjs --release=4 --strict --skip-build` (`100% PASS`).
   - Cancel recurring status `schedule` timers whenever the user goes to sleep so 100% of turns go toward engineering & verification.
   - When authoring large trivia packs, write clues in `<= 220`-clue `.tsv` chunks rather than giant single-turn JSON files to prevent upstream `HTTP 503` tool timeouts.

---

## 5. Runbook B: Lockstep PWA Cache-Busting & `gh-pages` Isolated Worktree Release

**Only run after the user finishes local playtesting on `:8999` and explicitly orders `push`:**
1. **Lockstep 3-File Service Worker Version Bump:**
   - Update `SHELL_CACHE` & `DATA_CACHE` in `public/sw.js`, `OFFLINE_SHELL_CACHE` / `OFFLINE_DATA_CACHE` / `BROADCAST_BUILD_VERSION` in `src/pwa/OfflineServiceWorkerClient.ts`, and `SW_RELOAD_GUARD_KEY` in `src/main.ts` to the exact same version slug (e.g., `v12.0.0-living-color`), then run `npm.cmd run build` so `dist/sw.js` matches `public/sw.js`.
2. **Dual-Branch Push (`origin/main` + `origin/gh-pages`):**
   - Verify `git status --porcelain` contains zero `.agents/*_qa_*` temp folders, commit & `git push origin main`.
   - Deploy `dist/*` + `.nojekyll` to `origin/gh-pages` (which serves `https://mshaffe1111.github.io/Worlds-Smartest/` directly without `.github/workflows`) via an isolated `$env:TEMP` worktree:
     ```powershell
     $wt = Join-Path $env:TEMP ("ws_ghpages_" + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()); git fetch origin gh-pages; git worktree add --detach $wt origin/gh-pages; Get-ChildItem -Path $wt -Force | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force; Copy-Item -Path "dist\*" -Destination $wt -Recurse -Force; New-Item -ItemType File -Path (Join-Path $wt ".nojekyll") -Force | Out-Null; Push-Location $wt; git add -A; git commit -m "deploy(gh-pages): <version>"; git push origin HEAD:gh-pages; Pop-Location; git worktree remove --force $wt
     ```
3. **Live CDN Verification:** Poll `https://mshaffe1111.github.io/Worlds-Smartest/?cb=<timestamp>` and assert the HTML serves the exact new `index-<hash>.js` bundle from `dist/index.html`.
