# WORLD'S SMARTEST — TOP-OF-MEMORY STUDIO CONSTITUTION & 1960s AAA BIBLE

> **MEMORY PIN (ALWAYS INLINE IN `<user_rules>` ON EVERY TURN & SUBAGENT):**
> Keep this file strictly `< 22,000 bytes` so Antigravity inlines 100% of it at the top of `<user_rules>` even after 150+ turns or `/compact`. Full deep-dive chapters live in `.agents/skills/studio-1960s-aaa-bible/references/vol1..vol4.md`.

---

## 0. EXECUTIVE MANDATE: FROM "D (55%)" TO "A (>90%)" MOBILE & TABLET SHOWPIECE

Every design, visual, audio, question, and code decision must directly solve the Player/Executive Report Card—built **first for Mobile Phones (`360×640`..`430×932` Portrait & Landscape) and Tablets (`768×1024`, `820×1180`, `1024×768`)**, scaling cleanly to Desktop:

1. **Start Screen Hub (`F` -> `A+`):**
   - Must feel like an iconic **1966 "IN LIVING COLOR" Network TV Title Sequence** (Saul Bass / Morton Goldsholl / Goodson-Todman kaleidoscope & starburst flair): animated kinetic title reveal, chasing `#11` incandescent marquee bulbs, NBC/CBS Mid-Century color energy, clean uncluttered hierarchy, and big mobile-friendly buttons (`PLAY CAMPAIGN`, `DAILY BROADCAST`, `QUICK PLAY`, `HOW TO PLAY`), plus top-rafter 1-tap `[⛶ FULL]` (with standalone iOS PWA detection), `[↻ UPDATE]`, `[🔊]`, `[⚙ OPTIONS]`, and the `[🪪 CONTESTANT]` Studio Pass. Always force `setCoupRegime('NONE')` on `HUB_WIDE` so mid-campaign saves never leak UHF scan bars onto the Start Screen.
2. **Graphics, Vibe & Game Boards (`D-` -> `A`):**
   - **Kill gloomy 1890s dark-brown watchmaker/horological mud (`#120E0B` / `#171310`).** Embrace authentic **1965–1969 American Color TV Pop-Modernism** (*Hollywood Squares*, *Concentration*, *Jeopardy! '64*, *The Dating Game*, *Sale of the Century*, *Laugh-In*): radiant Peacock Teal (`#008B94`), Harvest Gold (`#F2A922`), Atomic Tangerine (`#FF6B35`), Broadcast Cobalt (`#1746A2`), Carnaby Cerise (`#E6397A`), Warm TV Cream (`#F7EEDB`—never clipping `>85%` pure white), sunlit American Walnut (`#6E3B23`), spun anodized aluminum, and glowing backlit Acrylite panels.
   - **THE BOARD AND THE QUESTION ARE THE UNDISPUTED STARS (`75–85%` of viewport focus):** On Mobile Portrait & Tablet, frame the 3D/tactile board up close, bright, bold, and effortlessly readable at arm's length (`>= 48×48px` tap targets, bold `16px–24px` category & dollar typography, zero tiny faraway tables).
   - **100% Sub-Game & Contraption Visual Parity (`v12` Standard):** Starburst Plinko (`plinko_backlit_cabinet.webp` + high-DPI Canvas2D brass pegs/sparks), Prize Showroom & 3-Curtain Theater (`prize_showroom_stage.webp`), *Hollywood Squares* VIP Bluff (`vip_celebrity_cubby.webp` + RGBA VIP cutouts), Big Wheel (upright radial labels over live 3D `LEFT_APPARATUS`), Prop Shop `$222K` Wheel, Sweeps Week (`sweeps_championship_set.webp`), and all 14 Showcase Contraptions must match core Studio 6A craft—lazy-loading `./assets/v12/*.webp` at runtime so Cold Boot stays `< 4,000,000` bytes (`S2_BUNDLE_SIZE_BUDGET`).
3. **Soundtrack, Studio Orchestra & Board Foley (`F` -> `A`):**
   - **BANNED FOREVER:** Both pure `OscillatorNode` synths AND 1-second General-MIDI one-shot JS step-sequencers!
   - **REQUIRED (`v11/v12` Live Broadcast Standard):** `LiveBigBandStreamerV10` streaming `20+` full-length public-domain (`17 U.S.C. § 105` / CC0) 1960s Big-Band, Mambo & Cool-Jazz recordings with mid-song resume bookmarking, Studio 6A Bandstand Jukebox (`Now Playing` + `⏭ Next Chart`), `276+` ribbon-mastered spoken VO lines with user-selectable Chatter Frequency (`Lively TV` / `Key Moments` / `Off`), plus sampled physical solenoid bells, AC buzzers, Solari split-flaps, and warm studio crowd reactions.
4. **Questions & Categories (`C-` -> `A`):**
   - **Zero dry encyclopedia/database/AI-sounding trivia.** Every question must read like a human writer from ***Trivial Pursuit*, *Who Wants to Be a Millionaire*, *Jeopardy!*, or *You Don't Know Jack*** wrote it for a fun game night: conversational hook, ironic twist or "Aha!" two-path clue pin, parallel plausible distractors (plus occasional witty wrong choices), and crisp category names players instantly recognize.
   - **Two-Tone Question Ribbon & Warm-Up Ramp:** Split multi-clause stems via `CluePresentationFormatterV10` into warm-cream setup context above + a high-contrast Peacock/Cobalt Question Ribbon (`?`) with a zero-scroll `"WHY IT'S RIGHT + $CASH"` post-answer drawer. Lock Episodes 1–4 (including Turn-10 Final Broadcast Wagers: `Ep 1–3` `D2–D3`, `Ep 4–7` `D3–D4`) to welcoming Easy/Medium crowd-pleasers across the `20,200+` verified corpus.
5. **Game Types & Shareable Daily Broadcast (`C+` -> `A`):**
   - Beyond Campaign and Quick Show, ship a **Daily 1966 Broadcast Challenge** (`YYYY-MM-DD` deterministic global seed so every player plays the exact same daily board, streak tracking, and 1-tap spoiler-free *Wordle/NYT Connections*-style retro TV emoji share card via `navigator.share` + clipboard copy).
6. **Gameplay Pacing, 75/25 Split & TV Board Twists (`C` -> `A`):**
   - **Generous Clock:** Standard clue timer is **`30–35 seconds`** (never a rushed 15–18s panic clock while reading on mobile; Blitz/Lightning rounds `18–20s`), with calm *Think!* groove and urgent ticks only in the final `5s`.
   - **Strict `75% / 25%` Question Input Split:** **`75%` Classic 4-Option (`A / B / C / D`) TV Monitor Cards** (fast, clean, big 1-tap mobile buttons) and **`25%` Signature Special Showcase Formats** (tactile estimation dial, missing-vowel/word wheel, 3D globe, picture plate—max `2–3` per 10-turn episode so they feel like exciting TV bonus moments, not exhausting gimmicks).
   - **Authentic TV Board Twists:** Every board features clear, fun, iconic TV mechanics right on the tiles: **🔒 Locked Vault Tiles** (unlock via adjacent win or 2-streak), **🎭 Opponent's Choice** (rival picks or you force a category), **❓ Mystery Curtain / Wild Spin** (*Let's Make a Deal* / *Concentration* `TAKE`, `DOUBLE`, `BONUS`, or cheeky swap), **⭐ Secret Square / Daily Double** (hidden wager/multiplier chime), and **🔔 Instant Bargain** (*Sale of the Century* mid-show cash-for-perk temptation).
7. **Story Cold-Open & 30-Second Rules Onboarding (Beginning of Campaign):**
   - When Campaign begins, **immediately start the story AND clearly explain what is happening, why you are on the show, and the 3 simple rules of the game** (modeled on the classic 1960s Don Pardo / Johnny Olson Cold Open + 30-second Host Explainer)—before throwing any backstage menus or jargon at the player!

---

## 1. 1960s TV GAME SHOW ENCYCLOPEDIC DESIGN LAWS ("IN LIVING COLOR", 1963–1969)

1. **Broadcast Camera & Color Physics (RCA TK-41 / Norelco PC-70 Look):**
   - 1960s color shows flooded sets with `300+` footcandles and celebrated saturated Mid-Century hues against **deep Peacock Navy (`#0D2238`), Warm Walnut (`#5C301B`), or Charcoal Slate (`#16202A`)** studio surrounds so translucent backlit **Acrylite/Plexiglas** lightboxes and spinning **Trilon** tiles popped off the screen.
   - Avoid dead `#FFFFFF` backgrounds (causes NTSC halation); use **Warm Broadcast Cream (`#F7EEDB` / `#FFF6E3`)** with crisp dark ink (`#141B29`) for supreme mobile legibility (`>= 7:1` contrast).
2. **Authentic 1960s Broadcast Typography (Ban Coding Fonts in Player UI):**
   - **Show Logos & Big Splash Headers:** Chunky Mid-Century display faces (*Cooper Black* -> `Caprasimo` / `Fraunces` Black; *Broadway/Lubalin* kinetic caps).
   - **Tote Boards, Dollar Values, Category Headers & Clocks:** Squared-off 1962 *Eurostile / Microgramma* (`Michroma` / `Chakra Petch`) and geometric *Futura / Avant Garde* (`Jost` / `League Spartan` ExtraBold, `ALL CAPS`, `+0.04em..0.08em` tracking).
   - **Question Clues & 4-Option Answers:** Clean, high-x-height humanist/geometric sans or sturdy slab (`Plus Jakarta Sans` SemiBold/Bold or `Zilla Slab`) at **`18px–22px` on mobile** and **`22px–28px` on tablet/desktop**. Never use developer monospace (`JetBrains Mono`) for main game chrome!
3. **Physical Scenic Grammar:**
   - **Motorized 3-Sided Trilons** (*Concentration*): Tiles physically rotate `120°/180°` on brass/aluminum spindles with a crisp mechanical clack (`Category/Dollar Face -> Twist/Reveal Face -> Claimed Color Badge`).
   - **Chasing `#11` Incandescent Marquee Bulbs:** Warm `2700K` tungsten bulbs (`#FFD166` core + soft amber halo) chasing sequentially around title frames, Secret Squares, and winning rows.
   - **1960s Cold-Open Formula (Under 30 Seconds, Skippable Anytime):**
     1. *Teaser Hook (5s):* Who you are & the stakes (*"Live from Studio 6A in Living Color—50 million Americans are watching..."*).
     2. *Core Loop (15s):* Tap a tile on the Tote Board -> answer before the studio clock expires -> stack dollars & trigger board twists.
     3. *Win Condition (10s):* Outbank the reigning Champion across 10 turns to claim the Purse and advance the backstage mystery!

---

## 2. MOBILE & TABLET-FIRST ERGONOMICS LAWS (APPLE HIG + MATERIAL 3 + *MARVEL SNAP* / *BALATRO*)

1. **Portrait (`9:16`) Vertical Budget (`390×844` / `390×660` Baseline):**
   - **Top `10–12%` (`<= 68px`):** Symmetrical **Dual Split-Flap Scoreboard** (`flex: 1 1 0; min-width: 0`, `0px` pod width diff, `>= 13px` Pale Cyan `#b8faff` custom contestant name + unclipped `$125,000` cash + non-overlapping corner streak badge). Persist chosen Female/Male 4-pose Contestant (`ContestantProfileV12`: *Evelyn*, *Clara*, *Arthur*, *Marcus*, verified `0% 100%` `VICTORY!` vs `100% 100%` `SURPRISED` quadrants) + custom name (`<= 12` chars) across 3D Podium Standee & Nameplate, Scoreboard, Intro/Credits, PiP, Showroom Style, Sweeps, Couch Party, Final Wager, and Winner's Check.
   - **Center `74–80%`:** **THE GAME BOARD** (in `BOARD_SELECT`) OR **THE QUESTION MONITOR + 4 BIG OPTIONS** (in `QUESTION_OPEN`).
     - In Portrait `BOARD_SELECT`, a 3-column × 4-row (or 3×5) tote rack must fill **`90–96%` of screen width** and **`68–76%` of screen height** so every single tile is **`>= 108px` wide × `>= 88px` tall** with **`>= 15px` category text** and **`>= 22px` dollar values**—zero squinting or mandatory pinch-zooming!
   - **Bottom `8–12%`:** Context pill / active TV Twist banner / single thumb-zone action bar respecting `env(safe-area-inset-bottom)`.
2. **Tablet (`768×1024` Portrait & `1024×768` Landscape):**
   - Scale typography, board framing, and card max-widths fluidly (`clamp()`) so tablets look like a deluxe prime-time control desk—neither stretched thin nor tiny floating phone cards.
3. **Touch & Affordance Standards:**
   - Minimum touch target **`48×48px`** (`>= 8px` gap between interactive targets).
   - **1-Tap Direct Action:** Tap a 3D/tactile board tile -> opens question immediately. Tap option `A/B/C/D` -> locks in with studio chime, highlights true answer (`~1.8s` Post-Answer Theater with 1-line "Aha!" factoid + animated `+$Cash` tally), and visibly plays the Rival's turn (`~1.2s`).
   - Zero `text-overflow: ellipsis` (`...`), zero word-chopping, zero `< 13px` gameplay labels, zero bottom tile-selection scrollbars.

---

## 3. AAA EXECUTIVE PRODUCTION & MULTI-AGENT AI GOVERNANCE LAWS

1. **Concentric Circles of Polish & Vertical Slice Gate (Blizzard / Supergiant / Nintendo EPD):**
   - Never spread mediocre work thin across 10 stages before **1 complete Vertical Slice** (Title Screen -> Campaign Story/Rules Cold Open -> Stage 1 Living Color Board + TV Twists -> Real Sampled 1960s Showband Audio + Studio SFX -> 75/25 Questions -> Rival Turn -> Ceremony -> Daily Broadcast Share) plays at an undeniable **92%+ ("A")** on Mobile Portrait, Tablet, and Desktop.
2. **Defeating Goodhart's Law & MAST Multi-Agent Failures:**
   - *Why structural scripts previously passed a "D (55%)" game:* Measuring only `"0 errors"` and `"height >= 28px"` is **Goodhart's Law**—it ignores ugliness, 80s-Casio synth timbre, tiny unreadable boards, rushed timers, and missing story onboarding!
   - **Mandatory Perceptual & Player-Empathy Gates (Along With Structural Sweeps):**
     - **Visual Inspection Gate:** Capture real hardware WebGL2 (`msedge.exe --headless=new`, **NEVER `--disable-gpu`**, assert `isWebGL2 === true`) screenshots at Mobile Portrait (`390×844`), Mobile Compact (`390×660`), Tablet (`768×1024` & `1024×768`), and Desktop (`1440×900`), and visually inspect every PNG via `read_file` asking: *"Does this instantly scream joyful 1960s Living Color TV? Can I read every board tile on a phone without zooming?"*
     - **Real Audio Listening Gate:** Record live `.wav` clips (`recordMasterAudioSamples()`) and listen via `read_file` asking: *"Does this sound like real brass, upright bass, brushed drums, Hammond organ, mechanical bells, and studio applause—or a synthetic 1980s keyboard?"* (If synthetic/Casio, **FAIL IMMEDIATELY**.)
     - **First-Time Player Blind Gate:** Spawn fresh-context, code-blind critic agents with zero access to `src/` to play cold and grade Start Screen, Story/Rules clarity, Board readability, Fun of Twists, Audio warmth, and Question quality on an honest `A–F` scale (sycophancy forbidden).
3. **Orchestrator-Worker & Anti-Bias Execution Rules:**
   - **Rule of 5 + Pre-Mortem + Kill Criteria** before major design builds.
   - **Stateless Scoped Worker Briefs:** Every delegated worker gets explicit 5-pillar specs, file boundaries, shared contracts (`contracts_v7.ts`), anti-goals, and binary DoD—never noisy chat dumps.
   - **Shell & GitHub Pages Release Discipline:** Windows PowerShell uses `;` (never `&&`) and `npm.cmd`. Never touch `.github/workflows/*.yml`. **ZERO `git commit` or `git push` until the user tests locally at `http://127.0.0.1:8999/Worlds-Smartest/` and explicitly orders release.** When ordered to push, sync `SHELL_CACHE`/`DATA_CACHE`/`BROADCAST_BUILD_VERSION` across `public/sw.js`, `OfflineServiceWorkerClient.ts`, and `src/main.ts`, push source to `origin/main`, deploy `dist/*` + `.nojekyll` to `origin/gh-pages` via isolated temporary `git worktree`, and verify the new hashed `index-*.js` bundle live on `https://mshaffe1111.github.io/Worlds-Smartest/?cb=...`.
   - **Always-On Visible "Messy Chain-of-Thought":** Think out loud candidly in every response—sharing tradeoffs, doubts, self-corrections, and *why* choices were made.
