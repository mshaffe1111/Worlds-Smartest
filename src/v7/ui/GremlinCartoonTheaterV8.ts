/// <reference types="vite/client" />
// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v8.0 — SWEEPS WEEK DELUXE)
// `src/v7/ui/GremlinCartoonTheaterV8.ts`
//
// Sleek 1966 Hanna-Barbera / UPA "In Living Color" Studio Gremlin Slapstick
// Broadcast Monitor Proscenium & Spring-Loaded Podium Gremlin Standee:
//   - All 8 genuine hand-painted 16:9 cel-gouache Studio Gremlin illustrations
//     (`./assets/v7/gremlins/skit_<slug>.jpg`) with 3-beat Ken-Burns + slapstick
//     camera jolt choreography, warm CRT glass sheen, and golden coin/confetti
//     bezel burst!
//   - Sculpted sunlit American Walnut (`#6E3B23` -> `#4A2513`), Brushed Spun-Brass
//     & Champagne-Aluminum (`#E6DEC8`) RCA "Living Color" TV cabinet with chasing
//     `#11` 2700K tungsten marquee crown, rotary brass VHF/UHF turret knobs, and
//     Warm Broadcast Cream (`#FAF2DF`, `#141B29` ink) split-flap scoreboard apron!
//   - Die-cut gold-and-cream Spring-Loaded Podium Gremlin Standee medallion
//     (`./assets/v7/gremlins/gremlin_podium_badge.jpg`, `transform-origin: bottom center`
//     elastic `*BOING!*` + brushed-brass `GREMLIN HIT #N` ribbon).
// ============================================================================

import {
  ALL_GREMLIN_SKIT_IDS_V8,
  type GremlinSkitIdV8,
  type GremlinSkitPlayInputV8,
  type StudioVoiceCueIdV8,
} from '../contracts_v7';
import GREMLIN_THEATER_CSS_V8 from '../../styles/gremlin_theater_v8.css?inline';

export const GREMLIN_PODIUM_BADGE_ASSET_V8 =
  './assets/v7/gremlins/gremlin_podium_badge.jpg' as const;

export const GREMLIN_CEL_SHEET_PATHS_V14 = {
  REEL_MOWER: './assets/v14/gremlin_cel_reel_mower.webp',
  TNT_PLUNGER: './assets/v14/gremlin_cel_tnt_plunger.webp',
  TIN_UFO: './assets/v14/gremlin_cel_tin_ufo.webp',
  CANISTER_VAC: './assets/v14/gremlin_cel_canister_vac.webp',
} as const satisfies Partial<Record<GremlinSkitIdV8, string>>;

export const GREMLIN_SKIT_ARTWORK_PATHS_V8 = {
  REEL_MOWER: './assets/v7/gremlins/skit_reel_mower.jpg',
  CANISTER_VAC: './assets/v7/gremlins/skit_canister_vac.jpg',
  JACKHAMMER_SANDBAG: './assets/v7/gremlins/skit_jackhammer_sandbag.jpg',
  TNT_PLUNGER: './assets/v7/gremlins/skit_tnt_plunger.jpg',
  CABLE_SHEARS: './assets/v7/gremlins/skit_cable_shears.jpg',
  WATUSI_BROOM: './assets/v7/gremlins/skit_watusi_broom.jpg',
  CATWALK_MAGNET: './assets/v7/gremlins/skit_catwalk_magnet.jpg',
  TIN_UFO: './assets/v7/gremlins/skit_tin_ufo.jpg',
} as const satisfies Readonly<Record<GremlinSkitIdV8, string>>;

export interface GremlinSkitSpecV8 {
  readonly id: GremlinSkitIdV8;
  readonly reelCode: string;
  readonly kicker: string;
  readonly headline: string;
  readonly gagSummary: string;
  readonly captionBeat1: string;
  readonly captionBeat2: string;
  readonly captionBeat3: string;
  readonly captionBeat4: string;
  readonly comicBurstLabel: string;
  readonly voiceCueId: StudioVoiceCueIdV8;
  readonly stageAccentHex: string;
  readonly artworkSrc: string;
  readonly celSheetSrc?: string;
}

export const GREMLIN_SKIT_SPECS_V8: Readonly<Record<GremlinSkitIdV8, GremlinSkitSpecV8>> = {
  REEL_MOWER: {
    id: 'REEL_MOWER',
    reelCode: 'S01 · REEL 01',
    kicker: 'STAGE 6A GROUNDSKEEPING GAG',
    headline: 'LAWN CARE AT EIGHT SHARP!',
    gagSummary: 'Green-visor Gremlin mulches your live bankroll with a chattering 1966 reel mower!',
    captionBeat1: 'Green eyeshade on—the Studio Gremlin sizes up your Stage 6A cash pile!',
    captionBeat2: 'CHUG-CHUG-CHUG! He charges forward shoving the spinning 1966 reel mower!',
    captionBeat3: 'SHRED-O-RAMA! Steel blades mulch your live bills into flying greenback confetti!',
    captionBeat4: 'Freshly trimmed winnings! Never leave loose dollars on the soundstage floor!',
    comicBurstLabel: 'SHRED-O-RAMA!',
    voiceCueId: 'VO_GREMLIN_REEL_MOWER',
    stageAccentHex: '#1F9D55',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.REEL_MOWER,
    celSheetSrc: GREMLIN_CEL_SHEET_PATHS_V14.REEL_MOWER,
  },
  CANISTER_VAC: {
    id: 'CANISTER_VAC',
    reelCode: 'S01 · REEL 02',
    kicker: 'JANITORIAL SUCTION HAZARD',
    headline: 'TURBO CANISTER CLEAN-SWEEP!',
    gagSummary: 'A turbo-charged 1966 turquoise canister vac whirls your cash into a suction tornado!',
    captionBeat1: 'Between Cameras 1 & 2, the Gremlin lines up a turquoise 1966 canister vac!',
    captionBeat2: 'VOOM-SUCK! He cranks the dial to MAX—unleashing a roaring cash cyclone!',
    captionBeat3: 'SHHHWOOOP! Bills and gold coins spiral straight down the whistling chrome hose!',
    captionBeat4: 'POOF! The overstuffed canister pops its lid in a puff of studio dust!',
    comicBurstLabel: 'VOOM-SUCK!',
    voiceCueId: 'VO_GREMLIN_CANISTER_VAC',
    stageAccentHex: '#008B94',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.CANISTER_VAC,
    celSheetSrc: GREMLIN_CEL_SHEET_PATHS_V14.CANISTER_VAC,
  },
  JACKHAMMER_SANDBAG: {
    id: 'JACKHAMMER_SANDBAG',
    reelCode: 'S01 · REEL 03',
    kicker: 'SOUNDSTAGE CONSTRUCTION ZONE',
    headline: 'JACKHAMMER & STAGE 6A SANDBAG!',
    gagSummary: 'Hardhat Gremlin jackhammers your golden plinth—right under a falling stage sandbag!',
    captionBeat1: 'Yellow hardhat crooked, the Gremlin plants a pneumatic jackhammer on your prize plinth!',
    captionBeat2: 'RAT-A-TAT-TAT! Studio floorboards rattle as he pounds broadcast dollars to rubble!',
    captionBeat3: 'THWOMP! A knotted Stage 6A counterweight sandbag plummets straight from the grid!',
    captionBeat4: 'Dust clouds and spinning stars—Stage 6A Maintenance sends its regards!',
    comicBurstLabel: 'THWOMP!',
    voiceCueId: 'VO_GREMLIN_JACKHAMMER',
    stageAccentHex: '#D9880F',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.JACKHAMMER_SANDBAG,
  },
  TNT_PLUNGER: {
    id: 'TNT_PLUNGER',
    reelCode: 'S01 · REEL 04',
    kicker: 'SPECIAL EFFECTS PYROTECHNICS',
    headline: 'PROP DEPT. PLUNGER KABOOM!',
    gagSummary: 'A wooden FX plunger box blasts coins sky-high and leaves two bent smoking antennas!',
    captionBeat1: 'Trailing blasting cord across the deck, the Gremlin eyes a wooden FX plunger box!',
    captionBeat2: 'LEAP & SLAM! Both paws come down hard on the brass T-handle plunger!',
    captionBeat3: 'KA-BLAM! Smoke rings billow while greenbacks and coins blast sky-high!',
    captionBeat4: 'Soot-smudged grin and bent smoking antennas—courtesy of Special Effects 6A!',
    comicBurstLabel: 'KA-BLAM!',
    voiceCueId: 'VO_GREMLIN_TNT_PLUNGER',
    stageAccentHex: '#FF6B35',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.TNT_PLUNGER,
    celSheetSrc: GREMLIN_CEL_SHEET_PATHS_V14.TNT_PLUNGER,
  },
  CABLE_SHEARS: {
    id: 'CABLE_SHEARS',
    reelCode: 'S01 · REEL 05',
    kicker: 'CAMERA 1 TRUNK SABOTAGE',
    headline: 'CAM\u00A01 CABLE SHEARS SHORT-OUT!',
    gagSummary: 'Peeking from crimson velvet drapes, insulated shears snip the live studio camera trunk!',
    captionBeat1: 'Peeking through the crimson velvet drape with giant red-handled studio cable shears!',
    captionBeat2: 'CHOMP! Brass blades bite clean through the high-voltage Camera 1 trunk line!',
    captionBeat3: 'SNIP-BZZZT! Copper sparks and cyan lightning arcs erupt across the studio floor!',
    captionBeat4: 'Twin rabbit-ear antennas smoking wildly while your live bankroll shorts out!',
    comicBurstLabel: 'SNIP-BZZZT!',
    voiceCueId: 'VO_GREMLIN_CABLE_SHEARS',
    stageAccentHex: '#1746A2',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.CABLE_SHEARS,
  },
  WATUSI_BROOM: {
    id: 'WATUSI_BROOM',
    reelCode: 'S01 · REEL 06',
    kicker: 'CARNABY GO-GO CLEAN SWEEP',
    headline: 'MOD SHADES WATUSI SWEEP!',
    gagSummary: 'Carnaby sunglasses on, the Gremlin dances the Watusi while sweeping cash into his pan!',
    captionBeat1: 'White-rimmed mod shades on—the Gremlin hits the Watusi under the go-go lights!',
    captionBeat2: 'SWEEP! Fast broomstrokes launch dust clouds and sweeping arcs of greenbacks!',
    captionBeat3: 'SWISH-GROOVE! Crisp dollars and gold coins whirl straight into his brass dustpan!',
    captionBeat4: 'One smooth prime-time shuffle and your cash dances right out the stage door!',
    comicBurstLabel: 'SWEEP!',
    voiceCueId: 'VO_GREMLIN_WATUSI_BROOM',
    stageAccentHex: '#E6397A',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.WATUSI_BROOM,
  },
  CATWALK_MAGNET: {
    id: 'CATWALK_MAGNET',
    reelCode: 'S01 · REEL 07',
    kicker: 'FRESNEL RIGGING AERIAL HEIST',
    headline: 'STICKY FINGERS FROM GRID B!',
    gagSummary: 'Dangling upside-down from the spotlight truss with a giant red horseshoe magnet!',
    captionBeat1: 'Dangling upside-down by his ankles from the spotlight grid with a giant U-magnet!',
    captionBeat2: 'THRRUM! Turquoise magnetic field arcs lock onto your podium hardware!',
    captionBeat3: 'YOINK! Brass coins, bolts, and gold plaques snap skyward to the poles!',
    captionBeat4: 'Hoisting back into the studio rafters with your winnings stuck fast!',
    comicBurstLabel: 'YOINK!',
    voiceCueId: 'VO_GREMLIN_CATWALK_MAGNET',
    stageAccentHex: '#D93829',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.CATWALK_MAGNET,
  },
  TIN_UFO: {
    id: 'TIN_UFO',
    reelCode: 'S01 · REEL 08',
    kicker: 'PROP DEPT. SCI-FI SPECIAL',
    headline: 'TIN SAUCER TRACTOR-BEAM HEIST!',
    gagSummary: 'A 1966 tin flying saucer on a visible prop wire beams your bankroll into orbit!',
    captionBeat1: 'Wobbling in on a visible studio wire inside a riveted 1966 tin-toy flying saucer!',
    captionBeat2: 'ZAP-BEAM! He flips the chrome toggle—activating a shimmering turquoise tractor cone!',
    captionBeat3: 'WOO-OOO-WOO! Levitating dollars and coins spiral upward through glowing rings!',
    captionBeat4: 'Zooming stage-right in a trail of stardust—your bankroll just entered orbit!',
    comicBurstLabel: 'ZAP-BEAM!',
    voiceCueId: 'VO_GREMLIN_TIN_UFO',
    stageAccentHex: '#008B94',
    artworkSrc: GREMLIN_SKIT_ARTWORK_PATHS_V8.TIN_UFO,
    celSheetSrc: GREMLIN_CEL_SHEET_PATHS_V14.TIN_UFO,
  },
};

export interface PodiumGremlinStandeeOptionsV8 {
  readonly compact?: boolean;
  readonly justAdded?: boolean;
  readonly hitNumber?: number;
  readonly ribbonLabel?: string;
}

export interface MountPodiumGremlinStandeeOptionsV8 {
  readonly hitNumber?: number;
  readonly count?: number;
  readonly compact?: boolean;
  readonly animateBoing?: boolean;
  readonly reducedMotion?: boolean;
  readonly ribbonText?: string;
  readonly onPlayBoing?: () => void;
}

export interface PodiumGremlinStandeeHandleV8 {
  readonly element: HTMLElement;
  triggerBoing(): void;
  updateCount(newCount: number, animateBoing?: boolean): void;
  dispose(): void;
}

const STYLE_ELEMENT_ID_V8 = 'ws8-sleek-gremlin-theater-css';
const preloadedUrls = new Set<string>();
const loadedImageCacheV14 = new Map<string, HTMLImageElement>();
const activeContainerCleanups = new WeakMap<HTMLElement, () => void>();
let rollingUnseededSkitBag: GremlinSkitIdV8[] = [];

export function resolveGremlinSkitArtworkV8(skitId: GremlinSkitIdV8): string {
  const spec = GREMLIN_SKIT_SPECS_V8[skitId];
  return (
    spec?.celSheetSrc ??
    GREMLIN_SKIT_ARTWORK_PATHS_V8[skitId] ??
    GREMLIN_SKIT_ARTWORK_PATHS_V8.REEL_MOWER
  );
}

export function preloadGremlinTheaterArtV8(
  skitIds: readonly GremlinSkitIdV8[] = ALL_GREMLIN_SKIT_IDS_V8,
): void {
  if (typeof Image === 'undefined') return;
  const targets: string[] = [GREMLIN_PODIUM_BADGE_ASSET_V8];
  for (const id of skitIds) {
    const spec = GREMLIN_SKIT_SPECS_V8[id];
    if (spec?.celSheetSrc) targets.push(spec.celSheetSrc);
    targets.push(GREMLIN_SKIT_ARTWORK_PATHS_V8[id] ?? GREMLIN_SKIT_ARTWORK_PATHS_V8.REEL_MOWER);
  }
  for (const src of targets) {
    if (preloadedUrls.has(src)) continue;
    preloadedUrls.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    loadedImageCacheV14.set(src, img);
  }
}

function chooseGremlinSkitId(input: GremlinSkitPlayInputV8): GremlinSkitIdV8 {
  if (input.skitId && ALL_GREMLIN_SKIT_IDS_V8.includes(input.skitId)) {
    return input.skitId;
  }
  if (typeof input.seed === 'number' && Number.isFinite(input.seed)) {
    const idx =
      (((Math.floor(input.seed) >>> 0) * 2654435761) >>> 0) % ALL_GREMLIN_SKIT_IDS_V8.length;
    return ALL_GREMLIN_SKIT_IDS_V8[idx] ?? 'REEL_MOWER';
  }
  if (rollingUnseededSkitBag.length === 0) {
    rollingUnseededSkitBag = [...ALL_GREMLIN_SKIT_IDS_V8];
    for (let i = rollingUnseededSkitBag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = rollingUnseededSkitBag[i];
      rollingUnseededSkitBag[i] = rollingUnseededSkitBag[j];
      rollingUnseededSkitBag[j] = tmp;
    }
  }
  return rollingUnseededSkitBag.pop() ?? 'REEL_MOWER';
}

function escapeHtml(raw: string): string {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clampInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

function formatLossBadgeCopy(scoreBefore: number, cashLost: number): string {
  if (cashLost <= 0) return '$0 (0%)';
  if (scoreBefore > 0) {
    const pct = Math.max(1, Math.min(100, Math.round((cashLost / scoreBefore) * 100)));
    return `-$${cashLost.toLocaleString()} (-${pct}%)`;
  }
  return `-$${cashLost.toLocaleString()}`;
}

// ============================================================================
// 1. Authoritative Sleek 1966 RCA "Living Color" Walnut, Brass & Cream CSS
// ============================================================================

export function ensureGremlinTheaterStylesV8(doc?: Document): void {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : null);
  if (!targetDoc || targetDoc.getElementById(STYLE_ELEMENT_ID_V8)) {
    return;
  }

  const styleEl = targetDoc.createElement('style');
  styleEl.id = STYLE_ELEMENT_ID_V8;
  styleEl.textContent = GREMLIN_THEATER_CSS_V8;

  targetDoc.head.appendChild(styleEl);
}

// ============================================================================
// 2. Spring-Loaded Podium Gremlin Standee (`./assets/v7/gremlins/gremlin_podium_badge.jpg`)
// ============================================================================

function renderSingleStandeePinHTML(hitIndex: number, animateBoing: boolean): string {
  const boingCls = animateBoing ? ' ws8gt-standee-unit--boing' : '';
  return `
    <span class="ws8gt-standee-unit${boingCls}"
          data-gremlin-slot="${hitIndex}"
          title="Studio Gremlin Hit #${hitIndex}">
      <span class="ws8gt-standee-medallion">
        <img class="ws8gt-standee-img"
             src="${GREMLIN_PODIUM_BADGE_ASSET_V8}"
             alt="Studio Gremlin Standee #${hitIndex}"
             decoding="async"
             draggable="false" />
      </span>
      <span class="ws8gt-standee-spring" aria-hidden="true"></span>
      <span class="ws8gt-standee-foot" aria-hidden="true"></span>
    </span>
  `;
}

/**
 * Renders `1..4` die-cut gold-and-cream spring-loaded Podium Gremlin medallions
 * using `./assets/v7/gremlins/gremlin_podium_badge.jpg` + a brushed-brass
 * `GREMLIN HIT #N` ribbon (`transform-origin: bottom center` boing animation).
 */
export function renderPodiumGremlinStandeesHTMLV8(
  count: number,
  opts?: PodiumGremlinStandeeOptionsV8,
): string {
  ensureGremlinTheaterStylesV8();
  const clamped = clampInt(count, 0, 4);
  if (clamped <= 0) {
    return '';
  }

  const compact = Boolean(opts?.compact);
  const justAdded = Boolean(opts?.justAdded);
  const hitNumber = clampInt(opts?.hitNumber ?? clamped, 1, 4);
  const isLockout = clamped >= 4;

  const pins: string[] = [];
  for (let i = 0; i < clamped; i += 1) {
    const isNewest = i === clamped - 1;
    pins.push(renderSingleStandeePinHTML(i + 1, justAdded && isNewest));
  }

  const defaultRibbon = isLockout
    ? compact
      ? 'GREMLIN HIT #4 · LOCKOUT!'
      : 'GREMLIN HIT #4 · 4× LOCKOUT!'
    : `GREMLIN HIT #${hitNumber}`;
  const ribbonText = escapeHtml(opts?.ribbonLabel?.trim() || defaultRibbon);

  const rackClasses = [
    'ws8gt-standee-rack',
    compact ? 'ws8gt-standee-rack--compact' : '',
    isLockout ? 'ws8gt-standee-rack--lockout' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <span class="${rackClasses}"
          data-gremlin-count="${clamped}"
          data-lockout="${isLockout}"
          role="status"
          aria-label="${ribbonText}">
      ${compact ? '' : `<span class="ws8gt-standee-pins">${pins.join('')}</span>`}
      <span class="ws8gt-brass-ribbon">${ribbonText}</span>
    </span>
  `.trim();
}

export function renderPodiumGremlinMarkersHTMLV8(count: number): string {
  return renderPodiumGremlinStandeesHTMLV8(count, {
    compact: true,
    justAdded: true,
    hitNumber: clampInt(count, 1, 4),
  });
}

/**
 * Imperatively mounts a Spring-Loaded Podium Gremlin Standee medallion
 * (`./assets/v7/gremlins/gremlin_podium_badge.jpg` + `GREMLIN HIT #N` brass ribbon)
 * into `container`, returning a live handle for re-triggering `*BOING!*` or updating count.
 */
export function mountPodiumGremlinStandee(
  container: HTMLElement,
  opts?: MountPodiumGremlinStandeeOptionsV8,
): PodiumGremlinStandeeHandleV8 {
  const ownerDoc =
    container?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined);
  ensureGremlinTheaterStylesV8(ownerDoc);

  let currentCount = clampInt(opts?.count ?? opts?.hitNumber ?? 1, 1, 4);
  const compact = Boolean(opts?.compact);
  const reduced = Boolean(opts?.reducedMotion);
  const shouldAnimateInitial = (opts?.animateBoing ?? true) && !reduced;

  const host = (ownerDoc ?? document).createElement('span');
  host.className = 'ws8gt-standee-mount';
  if (reduced) {
    host.dataset.reducedMotion = 'true';
  }

  const renderIntoHost = (animate: boolean): void => {
    host.innerHTML = renderPodiumGremlinStandeesHTMLV8(currentCount, {
      compact,
      justAdded: animate && !reduced,
      hitNumber: clampInt(opts?.hitNumber ?? currentCount, 1, 4),
      ribbonLabel: opts?.ribbonText,
    });
    if (reduced) {
      host.querySelector<HTMLElement>('.ws8gt-standee-rack')?.setAttribute(
        'data-reduced-motion',
        'true',
      );
    }
  };

  renderIntoHost(shouldAnimateInitial);
  container.appendChild(host);
  if (shouldAnimateInitial) {
    opts?.onPlayBoing?.();
  }

  return {
    element: host,
    triggerBoing(): void {
      renderIntoHost(true);
      opts?.onPlayBoing?.();
    },
    updateCount(newCount: number, animateBoing = true): void {
      currentCount = clampInt(newCount, 0, 4);
      if (currentCount <= 0) {
        host.innerHTML = '';
        return;
      }
      renderIntoHost(animateBoing);
      if (animateBoing) {
        opts?.onPlayBoing?.();
      }
    },
    dispose(): void {
      host.remove();
    },
  };
}

export const mountPodiumGremlinStandeeV8 = mountPodiumGremlinStandee;

/**
 * Legacy-compatible export preserved for strict TypeScript callers:
 * Returns the real painted Studio Gremlin medallion (`./assets/v7/gremlins/gremlin_podium_badge.jpg`)
 * with zero programmer-drawn SVG cartoon stick-figures!
 */
export function buildStudioGremlinCharacterRigSvgV8(_opts?: {
  expression?: 'GLEEFUL' | 'STRAINING' | 'MOD_SHADES' | 'SINGED' | 'XRAY';
  hatKind?: 'NONE' | 'GROUNDSKEEPER' | 'HARDHAT' | 'SFX_VISOR' | 'SPACE_BUBBLE';
  holdingProp?: 'NONE' | 'BROOM';
}): string {
  return `<img class="ws8gt-standee-img" src="${GREMLIN_PODIUM_BADGE_ASSET_V8}" alt="Studio 6A Broadcast Gremlin" decoding="async" draggable="false" />`;
}

// ============================================================================
// 3. Hand-Painted 16:9 Hanna-Barbera CRT Stage + Golden Coin/Confetti Burst
// ============================================================================

function renderGoldenBezelCoinBurstSvg(): string {
  // Pure geometric 24k gold broadcast coins, Mid-Century 4-point sparkles & festive confetti ribbons
  // framing the outer CRT corners on Beat 2/3 impact (ZERO cartoon character doodles!).
  return `
    <svg class="ws8gt-coin-burst-svg" viewBox="0 0 640 360" fill="none" aria-hidden="true">
      <!-- Top-Left & Bottom-Left Festive Gold Coins + Atomic Starbursts -->
      <g>
        <ellipse cx="46" cy="58" rx="15" ry="11" transform="rotate(-24 46 58)" fill="#FFD166" stroke="#6E3B23" stroke-width="2.2"/>
        <ellipse cx="46" cy="58" rx="9" ry="6" transform="rotate(-24 46 58)" fill="#F2A922"/>
        <ellipse cx="86" cy="34" rx="12" ry="9" transform="rotate(18 86 34)" fill="#FFE599" stroke="#6E3B23" stroke-width="2"/>
        <rect x="64" y="82" width="14" height="6" rx="2" transform="rotate(-36 64 82)" fill="#2ECC71" stroke="#4A2513" stroke-width="1.4"/>
        <rect x="30" y="102" width="12" height="5" rx="2" transform="rotate(28 30 102)" fill="#FF6B35"/>
        <path d="M114,48 L117,57 L126,60 L117,63 L114,72 L111,63 L102,60 L111,57 Z" fill="#FFFDF5"/>
        <ellipse cx="54" cy="312" rx="14" ry="10" transform="rotate(22 54 312)" fill="#FFD166" stroke="#6E3B23" stroke-width="2.2"/>
        <rect x="88" y="322" width="15" height="6" rx="2" transform="rotate(-20 88 322)" fill="#E6397A"/>
      </g>
      <!-- Top-Right & Bottom-Right Festive Gold Coins + Atomic Starbursts -->
      <g>
        <ellipse cx="590" cy="54" rx="15" ry="11" transform="rotate(26 590 54)" fill="#FFD166" stroke="#6E3B23" stroke-width="2.2"/>
        <ellipse cx="590" cy="54" rx="9" ry="6" transform="rotate(26 590 54)" fill="#F2A922"/>
        <ellipse cx="548" cy="32" rx="12" ry="8.5" transform="rotate(-19 548 32)" fill="#FFE599" stroke="#6E3B23" stroke-width="2"/>
        <rect x="568" y="88" width="15" height="6" rx="2" transform="rotate(32 568 88)" fill="#2ECC71" stroke="#4A2513" stroke-width="1.4"/>
        <rect x="602" y="108" width="12" height="5" rx="2" transform="rotate(-24 602 108)" fill="#00A8B5"/>
        <path d="M522,52 L525,61 L534,64 L525,67 L522,76 L519,67 L510,64 L519,61 Z" fill="#FFFDF5"/>
        <ellipse cx="584" cy="310" rx="14" ry="10" transform="rotate(-20 584 310)" fill="#FFD166" stroke="#6E3B23" stroke-width="2.2"/>
        <rect x="542" y="322" width="15" height="6" rx="2" transform="rotate(18 542 322)" fill="#FF6B35"/>
      </g>
    </svg>
  `;
}

const CEL_QUADRANT_ORDER_V14: readonly (readonly [0 | 1, 0 | 1])[] = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];

/**
 * Draws 1 clean quadrant (`[0,0] -> [1,0] -> [0,1] -> [1,1]`) from a 2x2 cel sheet
 * with a ~5px seam-safety inset so zero cross-seam hairline divider ever bleeds.
 */
function drawCelQuadrantOnCanvasV14(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | null,
  beatIndex0to3: number,
): boolean {
  if (!img || !img.complete || img.naturalWidth < 16 || img.naturalHeight < 16) {
    return false;
  }
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || 640));
  const h = Math.max(180, Math.round(rect.height || 360));
  const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const [col, row] = CEL_QUADRANT_ORDER_V14[Math.max(0, Math.min(3, beatIndex0to3))];
  const halfW = img.naturalWidth / 2;
  const halfH = img.naturalHeight / 2;
  const inset = 5;
  const sx = col * halfW + inset;
  const sy = row * halfH + inset;
  const sw = Math.max(4, halfW - inset * 2);
  const sh = Math.max(4, halfH - inset * 2);

  // Cover-fit into 16:9 CRT canvas
  const srcAspect = sw / sh;
  const dstAspect = targetW / targetH;
  let drawW = targetW;
  let drawH = targetH;
  let dx = 0;
  let dy = 0;
  if (srcAspect > dstAspect) {
    drawW = targetH * srcAspect;
    dx = (targetW - drawW) * 0.5;
  } else {
    drawH = targetW / srcAspect;
    dy = (targetH - drawH) * 0.5;
  }

  ctx.clearRect(0, 0, targetW, targetH);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);
  return true;
}

function drawDollarBill2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rot: number,
  scale = 1,
  alpha = 1,
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#4ADE80';
  ctx.strokeStyle = '#14532D';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-13, -7, 26, 14, 2.5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#DCFCE7';
  ctx.beginPath();
  ctx.ellipse(0, 0, 5.5, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#14532D';
  ctx.font = '900 9px "Jost", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$', 0, 0.5);
  ctx.restore();
}

function drawGoldCoin2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rot: number,
  r = 7,
  alpha = 1,
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#FFD166';
  ctx.strokeStyle = '#6E3B23';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F2A922';
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.56, r * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCartoonStar2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rot: number,
  fillHex: string,
  alpha = 1,
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fillHex;
  ctx.strokeStyle = '#4A2513';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? outerR : outerR * 0.36;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawUpaComicBurstBadgeV14(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  label: string,
  accentHex: string,
  progress01: number,
  reduced: boolean,
): void {
  // Show tilted 1966 UPA comic burst cleanly from Beat 2 -> Beat 4
  if (progress01 < 0.24) return;
  const localT = reduced ? 1 : Math.min(1, (progress01 - 0.24) / 0.16);
  const pop = reduced ? 1 : localT < 0.7 ? (localT / 0.7) * 1.12 : 1.12 - ((localT - 0.7) / 0.3) * 0.12;
  const cx = w * 0.81;
  const cy = h * 0.22;
  const rx = Math.min(92, w * 0.175);
  const ry = Math.min(40, h * 0.125);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.14);
  ctx.scale(pop, pop);

  // Drop shadow
  ctx.fillStyle = 'rgba(42, 18, 8, 0.55)';
  ctx.beginPath();
  const spikes = 14;
  for (let i = 0; i < spikes * 2; i += 1) {
    const a = (i * Math.PI) / spikes;
    const mult = i % 2 === 0 ? 1.18 : 0.78;
    const px = Math.cos(a) * rx * mult + 4;
    const py = Math.sin(a) * ry * mult + 5;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Jagged 1966 UPA starburst badge
  const grad = ctx.createLinearGradient(-rx, -ry, rx, ry);
  grad.addColorStop(0, '#FFF8D6');
  grad.addColorStop(0.45, '#FFD166');
  grad.addColorStop(1, accentHex);
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#3B1C0D';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i += 1) {
    const a = (i * Math.PI) / spikes;
    const mult = i % 2 === 0 ? 1.16 : 0.78;
    const px = Math.cos(a) * rx * mult;
    const py = Math.sin(a) * ry * mult;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const fontSize = Math.max(13, Math.round(Math.min(20, w * 0.036)));
  ctx.font = `900 ${fontSize}px "Caprasimo", "Jost", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#FFFDF5';
  ctx.strokeText(label, 0, 1);
  ctx.fillStyle = '#B81D2C';
  ctx.fillText(label, 0, 1);
  ctx.restore();
}

/**
 * 60fps Canvas2D bespoke slapstick gag FX overlay across all 8 Studio Gremlin skits.
 */
function renderGremlinSlapstickGagFrameV14(
  canvas: HTMLCanvasElement,
  skitId: GremlinSkitIdV8,
  progress01: number,
  reduced: boolean,
): void {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || 640));
  const h = Math.max(180, Math.round(rect.height || 360));
  const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const u = reduced ? 0.65 : Math.max(0, Math.min(1, progress01));
  const spec = GREMLIN_SKIT_SPECS_V8[skitId] ?? GREMLIN_SKIT_SPECS_V8.REEL_MOWER;

  if (skitId === 'REEL_MOWER') {
    // Spinning reel-mower blades + shredded flying dollar bills & confetti strips
    const bx = w * 0.34;
    const by = h * 0.78;
    const bladeSpin = u * Math.PI * 16;
    if (u > 0.15) {
      ctx.save();
      ctx.translate(bx, by);
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.78)';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 6; i += 1) {
        const a = bladeSpin + (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(0, 0, 26, a, a + 0.65);
        ctx.stroke();
      }
      ctx.restore();
    }
    const count = 14;
    for (let i = 0; i < count; i += 1) {
      const f = ((u * 1.45 - i * 0.045) + 1) % 1;
      const spread = ((i % 7) - 3) * 28;
      const px = bx + spread * f * 1.9;
      const py = by - Math.sin(f * Math.PI) * (h * 0.64) + f * 30;
      const alpha = u > 0.18 ? Math.sin(f * Math.PI) : 0;
      if (i % 3 === 0) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(u * 10 + i);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = i % 2 === 0 ? '#22C55E' : '#FFD166';
        ctx.fillRect(-8, -3, 16, 6);
        ctx.restore();
      } else {
        drawDollarBill2D(ctx, px, py, u * 9 + i * 0.7, 0.75, alpha);
      }
    }
  } else if (skitId === 'CANISTER_VAC') {
    // Swirling spiral vacuum tornado pulling swirling $ bills & coins into nozzle
    const nx = w * 0.68;
    const ny = h * 0.7;
    if (u > 0.16) {
      ctx.save();
      for (let ring = 0; ring < 7; ring += 1) {
        const frac = ring / 6;
        const rx = 18 + frac * 76;
        const ry = 8 + frac * 22;
        const ryPos = ny - frac * (h * 0.48);
        const rxPos = nx + Math.sin(u * 12 + ring) * 10;
        ctx.strokeStyle = `rgba(112, 251, 255, ${(0.7 - frac * 0.35).toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(rxPos, ryPos, rx, ry, 0.08 * Math.sin(u * 10), u * 14 + ring, u * 14 + ring + Math.PI * 1.45);
        ctx.stroke();
      }
      ctx.restore();
    }
    for (let i = 0; i < 12; i += 1) {
      const f = (u * 1.4 + i / 12) % 1;
      const inv = 1 - f;
      const angle = u * 11 + i * 1.1;
      const rad = 14 + inv * 125;
      const px = nx + Math.cos(angle) * rad;
      const py = ny - inv * h * 0.42 + Math.sin(angle) * (rad * 0.34);
      const alpha = u > 0.16 ? Math.min(1, inv * 1.5) : 0;
      if (i % 2 === 0) {
        drawDollarBill2D(ctx, px, py, angle, 0.55 + inv * 0.35, alpha);
      } else {
        drawGoldCoin2D(ctx, px, py, angle, 5 + inv * 4, alpha);
      }
    }
  } else if (skitId === 'JACKHAMMER_SANDBAG') {
    // Falling heavy sandbag impact dust clouds + spinning cartoon stars
    const dropU = Math.min(1, Math.max(0, (u - 0.25) / 0.25));
    const impactX = w * 0.48;
    const impactY = h * 0.62;
    if (dropU > 0 && dropU < 1) {
      const bagY = -36 + dropU * dropU * (impactY + 24);
      ctx.save();
      ctx.translate(impactX, bagY);
      ctx.fillStyle = '#C99E67';
      ctx.strokeStyle = '#4A2513';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-22, -26, 44, 50, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5C301B';
      ctx.font = '900 10px "Jost", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('100 LB', 0, 4);
      ctx.restore();
    }
    if (u >= 0.42) {
      const puffU = Math.min(1, (u - 0.42) / 0.52);
      for (let i = 0; i < 8; i += 1) {
        const dir = i % 2 === 0 ? -1 : 1;
        const px = impactX + dir * (18 + i * 14) * puffU;
        const py = impactY + 18 - Math.sin(puffU * Math.PI) * (16 + (i % 3) * 14);
        const r = 12 + puffU * 22;
        ctx.fillStyle = `rgba(250, 242, 223, ${(0.72 * (1 - puffU * 0.7)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let s = 0; s < 6; s += 1) {
        const sa = u * 8 + (s * Math.PI) / 3;
        const sx = impactX + Math.cos(sa) * (44 + puffU * 24);
        const sy = impactY - 36 + Math.sin(sa) * 18;
        drawCartoonStar2D(ctx, sx, sy, 10, sa, s % 2 === 0 ? '#FFD166' : '#FFFDF5', 1 - puffU * 0.4);
      }
    }
  } else if (skitId === 'TNT_PLUNGER') {
    // Expanding concentric TNT smoke rings + radial flash burst + flying bills
    const cx = w * 0.44;
    const cy = h * 0.64;
    if (u >= 0.28) {
      const blastU = Math.min(1, (u - 0.28) / 0.56);
      // Radial flash burst
      if (blastU < 0.45) {
        const flashR = 35 + (blastU / 0.45) * 130;
        const flashA = 1 - blastU / 0.45;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = `rgba(255, 224, 102, ${(flashA * 0.82).toFixed(2)})`;
        ctx.beginPath();
        for (let i = 0; i < 16; i += 1) {
          const a = (i * Math.PI) / 8;
          const r = i % 2 === 0 ? flashR : flashR * 0.45;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      // Concentric smoke rings
      for (let rIdx = 0; rIdx < 3; rIdx += 1) {
        const ru = Math.max(0, Math.min(1, blastU * 1.2 - rIdx * 0.18));
        if (ru <= 0) continue;
        ctx.strokeStyle = `rgba(255, 248, 231, ${((1 - ru) * 0.78).toFixed(2)})`;
        ctx.lineWidth = 5 - ru * 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy - ru * 95, 22 + ru * 76, 10 + ru * 26, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let b = 0; b < 10; b += 1) {
        const ang = -Math.PI * 0.85 + (b / 9) * Math.PI * 0.7;
        const dist = blastU * 180;
        const bx = cx + Math.cos(ang) * dist;
        const by = cy + Math.sin(ang) * dist + blastU * blastU * 52;
        if (b % 2 === 0) {
          drawDollarBill2D(ctx, bx, by, blastU * 9 + b, 0.82, 1 - blastU * 0.55);
        } else {
          drawGoldCoin2D(ctx, bx, by, blastU * 8 + b, 7, 1 - blastU * 0.55);
        }
      }
    }
  } else if (skitId === 'CABLE_SHEARS') {
    // Snapping copper sparks + jagged cyan/gold arcing electric bolts
    const sx = w * 0.52;
    const sy = h * 0.62;
    if (u >= 0.2) {
      for (let b = 0; b < 4; b += 1) {
        const phase = Math.floor(u * 24) + b * 7;
        ctx.save();
        ctx.strokeStyle = b % 2 === 0 ? '#70FBFF' : '#FFD166';
        ctx.lineWidth = b % 2 === 0 ? 3 : 2;
        ctx.shadowColor = '#00E5FF';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        let px = sx;
        let py = sy;
        ctx.moveTo(px, py);
        const dirA = -Math.PI * 0.8 + b * 0.65;
        for (let seg = 1; seg <= 5; seg += 1) {
          const jitter = Math.sin(phase * 3.1 + seg * 2.7) * 18;
          px = sx + Math.cos(dirA) * seg * 24 + jitter;
          py = sy + Math.sin(dirA) * seg * 20 - seg * 4 + Math.cos(phase + seg) * 12;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }
      for (let sp = 0; sp < 14; sp += 1) {
        const f = (u * 1.8 + sp / 14) % 1;
        const ang = -Math.PI * 0.95 + (sp / 13) * Math.PI * 0.95;
        const px = sx + Math.cos(ang) * f * 145;
        const py = sy + Math.sin(ang) * f * 120 + f * f * 65;
        drawCartoonStar2D(ctx, px, py, 5.5, u * 12 + sp, sp % 2 === 0 ? '#FF8A54' : '#FFD166', 1 - f);
      }
    }
  } else if (skitId === 'WATUSI_BROOM') {
    // Brisk dust-cloud puffs + sweeping dollar arcs + motion speed lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 243, 181, 0.55)';
    ctx.lineWidth = 2.5;
    for (let l = 0; l < 6; l += 1) {
      const ly = h * (0.28 + l * 0.1);
      const lx = ((u * 2.4 + l * 0.2) % 1) * w * 0.7;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + 72, ly - 6);
      ctx.stroke();
    }
    ctx.restore();
    for (let d = 0; d < 7; d += 1) {
      const f = (u * 1.4 + d * 0.14) % 1;
      const px = w * 0.25 + f * w * 0.55;
      const py = h * 0.8 - Math.sin(f * Math.PI) * 32;
      ctx.fillStyle = `rgba(250, 242, 223, ${(0.58 * (1 - f)).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, 10 + f * 16, 0, Math.PI * 2);
      ctx.fill();
      drawDollarBill2D(ctx, px, py - 24, f * 8 + d, 0.8, Math.sin(f * Math.PI));
    }
  } else if (skitId === 'CATWALK_MAGNET') {
    // Magnetic field arcs + flying brass coins/bolts snapping upward + electric sparks
    const mx = w * 0.5;
    const my = h * 0.26;
    if (u >= 0.18) {
      for (let arc = 0; arc < 4; arc += 1) {
        const f = (u * 2.2 + arc * 0.25) % 1;
        ctx.strokeStyle = `rgba(112, 251, 255, ${((1 - f) * 0.8).toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(mx, my + 24, 34 + (1 - f) * 95, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
      }
      for (let i = 0; i < 10; i += 1) {
        const f = (u * 1.5 + i * 0.1) % 1;
        const sx = w * (0.22 + (i / 9) * 0.56);
        const sy = h * 0.84;
        const px = sx + (mx - sx) * (f * f);
        const py = sy + (my + 30 - sy) * (f * f);
        if (i % 3 === 0) {
          drawDollarBill2D(ctx, px, py, f * 7 + i, 0.78, 1 - f * 0.35);
        } else {
          drawGoldCoin2D(ctx, px, py, f * 9 + i, 7.5, 1 - f * 0.35);
        }
      }
    }
  } else if (skitId === 'TIN_UFO') {
    // Shimmering teal/cyan UFO tractor beam cone + levitating dollar bills & ring ripples
    const ux = w * (u > 0.78 ? 0.5 + ((u - 0.78) / 0.22) * 0.28 : 0.5);
    const uy = h * 0.34;
    if (u >= 0.18 && u <= 0.84) {
      const beamAlpha = u < 0.28 ? (u - 0.18) / 0.1 : u > 0.72 ? (0.84 - u) / 0.12 : 1;
      const beamGrad = ctx.createLinearGradient(ux, uy, ux, h * 0.9);
      beamGrad.addColorStop(0, `rgba(112, 251, 255, ${(0.34 * beamAlpha).toFixed(2)})`);
      beamGrad.addColorStop(1, `rgba(0, 168, 181, ${(0.08 * beamAlpha).toFixed(2)})`);
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(ux - 26, uy + 10);
      ctx.lineTo(ux + 26, uy + 10);
      ctx.lineTo(ux + 96, h * 0.92);
      ctx.lineTo(ux - 96, h * 0.92);
      ctx.closePath();
      ctx.fill();

      for (let r = 0; r < 4; r += 1) {
        const f = (u * 2.1 + r * 0.25) % 1;
        const ry = h * 0.88 - f * (h * 0.5);
        const rx = 68 - f * 44;
        ctx.strokeStyle = `rgba(112, 251, 255, ${(0.75 * beamAlpha * (1 - f * 0.4)).toFixed(2)})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(ux, ry, rx, rx * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let b = 0; b < 9; b += 1) {
        const f = (u * 1.45 + b * 0.11) % 1;
        const px = ux + Math.sin(u * 9 + b * 1.4) * (42 * (1 - f * 0.6));
        const py = h * 0.86 - f * (h * 0.48);
        if (b % 2 === 0) {
          drawDollarBill2D(ctx, px, py, Math.sin(u * 8 + b) * 0.5, 0.8, beamAlpha);
        } else {
          drawGoldCoin2D(ctx, px, py, u * 6 + b, 6.5, beamAlpha);
        }
      }
    }
  }

  drawUpaComicBurstBadgeV14(ctx, w, h, spec.comicBurstLabel, spec.stageAccentHex, u, reduced);
}

/**
 * Renders the curved 16:9 1966 RCA "Living Color" CRT stage displaying the genuine
 * 2x2 cel-animated Hanna-Barbera sheet (`./assets/v14/gremlin_cel_*.webp`) or
 * cel-gouache illustration (`./assets/v7/gremlins/skit_<slug>.jpg`) + 60fps
 * Canvas2D slapstick gag FX, warm CRT glass sheen, reel corner bug, and bezel burst!
 */
export function renderGremlinSkitStageSvgV8(
  skitId: GremlinSkitIdV8,
  _scoreBefore: number,
  _cashLost: number,
  victimName: string,
): string {
  const spec = GREMLIN_SKIT_SPECS_V8[skitId] ?? GREMLIN_SKIT_SPECS_V8.REEL_MOWER;
  const cleanVictim = escapeHtml((victimName || 'CONTESTANT').trim().toUpperCase().slice(0, 18));
  const hasCelSheet = Boolean(spec.celSheetSrc);
  const backingCls = hasCelSheet ? 'ws8gt-cel-art ws8gt-cel-art--sheet-backing' : 'ws8gt-cel-art';
  const imgSrc = spec.celSheetSrc ?? spec.artworkSrc;

  return `
    <div class="ws8gt-stage-wrap"
         data-skit-stage="${escapeHtml(spec.id)}"
         data-cel-sheet="${escapeHtml(spec.celSheetSrc ?? 'none')}"
         data-cel-beat="1"
         data-cel-quadrant="0,0"
         data-gag-fps="60">
      <img class="${backingCls}"
           src="${escapeHtml(imgSrc)}"
           alt="${escapeHtml(`${spec.headline} — 1966 Hanna-Barbera Studio Gremlin hits ${cleanVictim}`)}"
           decoding="sync"
           loading="eager"
           draggable="false" />
      ${hasCelSheet ? '<canvas class="ws8gt-cel-canvas" aria-hidden="true"></canvas>' : ''}
      <canvas class="ws8gt-gag-canvas" aria-hidden="true"></canvas>
      ${renderGoldenBezelCoinBurstSvg()}
      <div class="ws8gt-crt-sheen" aria-hidden="true"></div>
      <span class="ws8gt-crt-corner-tag">${escapeHtml(spec.reelCode)} · CH 6A COLOR</span>
    </div>
  `;
}

export const renderGremlinSkitStageHTMLV8 = renderGremlinSkitStageSvgV8;

/**
 * Deterministic 4-Beat Hybrid Cel + Slapstick Camera Jolt + Mechanical Split-Flap
 * Bankroll Updater (`progress01` in `0..1`):
 *   - Beat 1 (`0.00..0.24`): Cel `[0,0]` setup + Ken-Burns framing
 *   - Beat 2 (`0.24..0.52`): Cel `[1,0]` windup/action + slapstick jolt + split-flap drain start
 *   - Beat 3 (`0.52..0.76`): Cel `[0,1]` peak impact + UPA comic burst + live drain completion
 *   - Beat 4 (`0.76..1.00`): Cel `[1,1]` punchline settle + Spring-Loaded Podium Medallion *BOING!*
 */
export function applyGremlinSkitFrameAtProgressV8(
  root: HTMLElement,
  skitId: GremlinSkitIdV8,
  progress01: number,
  scoreBefore: number,
  cashLost: number,
): void {
  const u = Math.max(0, Math.min(1, progress01));
  const spec = GREMLIN_SKIT_SPECS_V8[skitId] ?? GREMLIN_SKIT_SPECS_V8.REEL_MOWER;
  const safeBefore = Math.max(0, Math.round(scoreBefore));
  const safeLost = Math.max(0, Math.round(cashLost));

  const beatIdx: 0 | 1 | 2 | 3 = u < 0.24 ? 0 : u < 0.52 ? 1 : u < 0.76 ? 2 : 3;
  const beat = String(beatIdx + 1) as '1' | '2' | '3' | '4';
  const [qCol, qRow] = CEL_QUADRANT_ORDER_V14[beatIdx];
  root.dataset.beat = beat;
  root.dataset.celBeat = beat;
  const stageWrapEl = root.querySelector<HTMLElement>('.ws8gt-stage-wrap');
  if (stageWrapEl) {
    stageWrapEl.dataset.celBeat = beat;
    stageWrapEl.dataset.celQuadrant = `${qCol},${qRow}`;
  }

  const captionEl = root.querySelector<HTMLElement>('.ws8gt-caption-line');
  if (captionEl) {
    captionEl.textContent =
      beat === '1'
        ? spec.captionBeat1
        : beat === '2'
          ? spec.captionBeat2
          : beat === '3'
            ? spec.captionBeat3
            : spec.captionBeat4;
  }

  // Live Mechanical Split-Flap Bankroll Drain Across Beats 2–3 (`u = 0.24 .. 0.74`)
  const drainFrac = u <= 0.24 ? 0 : u >= 0.74 ? 1 : (u - 0.24) / 0.5;
  const shownAfter = Math.max(0, Math.round(safeBefore - safeLost * drainFrac));
  const afterFlapEl = root.querySelector<HTMLElement>('.ws8gt-flap-card--after');
  if (afterFlapEl) {
    afterFlapEl.textContent = `$${shownAfter.toLocaleString()}`;
  }

  // Render active 2x2 cel quadrant onto `.ws8gt-cel-canvas` + 60fps Canvas2D slapstick gag FX
  const reduced = root.dataset.reducedMotion === 'true';
  const celCanvas = root.querySelector<HTMLCanvasElement>('.ws8gt-cel-canvas');
  const backingImg = root.querySelector<HTMLImageElement>('.ws8gt-cel-art');
  if (celCanvas && spec.celSheetSrc) {
    const cached = loadedImageCacheV14.get(spec.celSheetSrc) ?? backingImg ?? null;
    const drew = drawCelQuadrantOnCanvasV14(celCanvas, cached, reduced ? 3 : beatIdx);
    if (!drew && cached) {
      cached.addEventListener(
        'load',
        () => {
          drawCelQuadrantOnCanvasV14(celCanvas, cached, reduced ? 3 : beatIdx);
        },
        { once: true },
      );
    }
  }

  const gagCanvas = root.querySelector<HTMLCanvasElement>('.ws8gt-gag-canvas');
  if (gagCanvas) {
    renderGremlinSlapstickGagFrameV14(gagCanvas, skitId, u, reduced);
  }

  // Subtle Ken-Burns Pan/Zoom + Beat 2-3 Slapstick Camera Motion + VHF Turret Click
  if (reduced) {
    root.style.setProperty('--ws8gt-cam-x', '0px');
    root.style.setProperty('--ws8gt-cam-y', '0px');
    root.style.setProperty('--ws8gt-cam-scale', '1.02');
    root.style.setProperty('--ws8gt-cam-rot', '0deg');
    root.style.setProperty('--ws8gt-knob-deg', '18deg');
    return;
  }

  let camX = 0;
  let camY = 0;
  let camScale = 1.03;
  let camRot = 0;
  let knobDeg = -24;

  if (beat === '1') {
    const t1 = u / 0.24;
    camScale = 1.01 + t1 * 0.04;
    camX = (1 - t1) * -4;
    camY = (1 - t1) * 2;
    knobDeg = -24;
  } else if (beat === '2') {
    const t2 = (u - 0.24) / 0.28;
    const shakeWave = Math.sin(t2 * Math.PI * 6) * (1 - t2 * 0.35);
    camScale = 1.05 + t2 * 0.025;
    camX = shakeWave * 3.5;
    camY = Math.cos(t2 * Math.PI * 5) * 2.2;
    camRot = shakeWave * 0.45;
    knobDeg = 6;
  } else if (beat === '3') {
    const t3 = (u - 0.52) / 0.24;
    const shakeWave = Math.sin(t3 * Math.PI * 9) * (1 - t3 * 0.4);
    camScale = 1.08 - t3 * 0.025;
    camX = shakeWave * 4.8;
    camY = Math.cos(t3 * Math.PI * 7) * 3.0;
    camRot = shakeWave * 0.7;
    knobDeg = 24;
  } else {
    const t4 = (u - 0.76) / 0.24;
    camScale = 1.045 - t4 * 0.025;
    camX = 0;
    camY = 0;
    camRot = 0;
    knobDeg = 12;
  }

  root.style.setProperty('--ws8gt-cam-x', `${camX.toFixed(1)}px`);
  root.style.setProperty('--ws8gt-cam-y', `${camY.toFixed(1)}px`);
  root.style.setProperty('--ws8gt-cam-scale', camScale.toFixed(3));
  root.style.setProperty('--ws8gt-cam-rot', `${camRot.toFixed(2)}deg`);
  root.style.setProperty('--ws8gt-knob-deg', `${knobDeg}deg`);
}

// ============================================================================
// 4. Main Theater Player (`playGremlinCartoonSkitV8`)
// ============================================================================

/**
 * Plays 1 of the 8 genuine hand-painted 1966 Hanna-Barbera Studio Gremlin Skits inside
 * a Sleek American Walnut, Spun-Brass & Warm Broadcast Cream (`#FAF2DF`) RCA "Living Color"
 * Studio Monitor Proscenium (`~2.60s` normal, `~0.92s` if `reducedMotion`).
 */
export function playGremlinCartoonSkitV8(
  container: HTMLElement,
  inputOrSkitId: GremlinSkitPlayInputV8 | GremlinSkitIdV8,
  maybeInput?: Partial<GremlinSkitPlayInputV8>,
): Promise<GremlinSkitIdV8> {
  const input: GremlinSkitPlayInputV8 =
    typeof inputOrSkitId === 'string'
      ? ({
          victimName: maybeInput?.victimName ?? 'YOU',
          isPlayerVictim: maybeInput?.isPlayerVictim ?? true,
          scoreBefore: maybeInput?.scoreBefore ?? 0,
          cashLost: maybeInput?.cashLost ?? 0,
          newGremlinCount: maybeInput?.newGremlinCount ?? 1,
          ...maybeInput,
          skitId: inputOrSkitId,
        } as GremlinSkitPlayInputV8)
      : inputOrSkitId;
  const ownerDoc =
    container?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined);
  ensureGremlinTheaterStylesV8(ownerDoc);

  const prevCleanup = container ? activeContainerCleanups.get(container) : undefined;
  if (prevCleanup) {
    prevCleanup();
  }

  const chosenSkit = chooseGremlinSkitId(input);
  preloadGremlinTheaterArtV8([chosenSkit]);
  const spec = GREMLIN_SKIT_SPECS_V8[chosenSkit];

  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const reduced = Boolean(input.reducedMotion ?? prefersReduced);
  const totalDurationMs = reduced ? 920 : 2600;
  const boingAtMs = reduced ? 360 : 1680;

  const scoreBefore = Math.max(0, Math.round(input.scoreBefore || 0));
  const rawCashLost = Math.max(0, Math.round(input.cashLost || 0));
  const cashLost = Math.min(scoreBefore, rawCashLost);
  const scoreAfter = Math.max(0, scoreBefore - cashLost);
  const clampedGremlins = clampInt(input.newGremlinCount || 1, 1, 4);
  const initialGremlins = Math.max(1, clampedGremlins - 1);
  const victimLabel = (
    input.victimName?.trim() || (input.isPlayerVictim ? 'YOU' : 'CHAMPION')
  ).toUpperCase();
  const deltaBadgeText = formatLossBadgeCopy(scoreBefore, cashLost);
  const bulbsHtml = Array.from({ length: 18 }, () => '<span class="ws8gt-bulb"></span>').join('');

  return new Promise<GremlinSkitIdV8>((resolve) => {
    if (!ownerDoc) {
      input.onPlayFoghorn?.();
      input.onPlayVoiceSting?.(chosenSkit);
      input.onPlayBoing?.();
      resolve(chosenSkit);
      return;
    }

    let finished = false;
    let boingFired = false;
    let rafId: number | null = null;
    let heartbeatIntervalId: number | null = null;
    const timers: number[] = [];
    const openedAtMs = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const overlay = ownerDoc.createElement('section');
    overlay.className = 'ws8gt-overlay';
    overlay.dataset.skitId = chosenSkit;
    overlay.dataset.beat = reduced ? '4' : '1';
    overlay.dataset.celBeat = reduced ? '4' : '1';
    overlay.dataset.reducedMotion = reduced ? 'true' : 'false';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', `Studio Gremlin Strike: ${spec.headline}`);

    overlay.innerHTML = `
      <div class="ws8gt-cabinet">
        <header class="ws8gt-crown">
          <div class="ws8gt-bulb-strip" aria-hidden="true">${bulbsHtml}</div>
          <div class="ws8gt-crown-bar">
            <div class="ws8gt-crown-left">
              <span class="ws8gt-strike-badge">
                <svg class="ws8gt-bolt-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M9.5 1L3 9.2H8L6.5 15L13 6.8H8L9.5 1Z" fill="#FFD166" stroke="#4A2513" stroke-width="1.1" stroke-linejoin="round"/>
                </svg>
                <span>STUDIO GREMLIN STRIKE!</span>
              </span>
              <span class="ws8gt-crown-reel">S01 SLAPSTICK REEL · ${escapeHtml(spec.kicker)}</span>
            </div>
            <span class="ws8gt-victim-pill" data-victim-kind="${input.isPlayerVictim ? 'player' : 'rival'}">
              <span class="ws8gt-tally-dot" aria-hidden="true"></span>
              <span>TARGET: ${escapeHtml(victimLabel)}</span>
            </span>
          </div>
        </header>

        <div class="ws8gt-bezel-deck">
          <div class="ws8gt-crt-mask">
            ${renderGremlinSkitStageSvgV8(chosenSkit, scoreBefore, cashLost, victimLabel)}
          </div>

          <aside class="ws8gt-vhf-strip" aria-hidden="true">
            <div class="ws8gt-knob-unit">
              <span class="ws8gt-knob-lbl">VHF 6A</span>
              <div class="ws8gt-rotary-knob">
                <span class="ws8gt-knob-bar"></span>
              </div>
            </div>
            <div class="ws8gt-knob-unit">
              <span class="ws8gt-knob-lbl">UHF</span>
              <div class="ws8gt-rotary-knob ws8gt-rotary-knob--uhf">
                <span class="ws8gt-knob-bar"></span>
              </div>
            </div>
            <div class="ws8gt-speaker-grille">
              <span class="ws8gt-louver"></span>
              <span class="ws8gt-louver"></span>
              <span class="ws8gt-louver"></span>
              <span class="ws8gt-louver"></span>
            </div>
            <div class="ws8gt-color-jewel">
              <span class="ws8gt-color-jewel-lamp"></span>
              <span>COLOR</span>
            </div>
          </aside>
        </div>

        <footer class="ws8gt-apron">
          <div class="ws8gt-copy-block">
            <h2 class="ws8gt-headline">${escapeHtml(spec.headline)}</h2>
            <p class="ws8gt-caption-line">${escapeHtml(
              reduced ? spec.captionBeat4 : spec.captionBeat1,
            )}</p>
          </div>

          <div class="ws8gt-flap-strip" aria-live="polite" aria-label="Bankroll drop">
            <span class="ws8gt-flap-card ws8gt-flap-card--before">$${scoreBefore.toLocaleString()}</span>
            <span class="ws8gt-flap-arrow" aria-hidden="true">→</span>
            <span class="ws8gt-flap-delta">${escapeHtml(deltaBadgeText)}</span>
            <span class="ws8gt-flap-arrow" aria-hidden="true">→</span>
            <strong class="ws8gt-flap-card ws8gt-flap-card--after">$${(reduced
              ? scoreAfter
              : scoreBefore
            ).toLocaleString()}</strong>
          </div>

          <div class="ws8gt-apron-foot">
            <div class="ws8gt-podium-slot" data-stamped="${reduced ? 'true' : 'false'}">
              ${renderPodiumGremlinStandeesHTMLV8(reduced ? clampedGremlins : initialGremlins, {
                compact: true,
                justAdded: false,
                hitNumber: clampedGremlins,
              })}
            </div>

            <button type="button"
                    class="ws8gt-skip-btn"
                    data-action="skip-gremlin-skit"
                    aria-label="Skip Studio Gremlin reel">
              <span>SKIP</span>
              <svg class="ws8gt-skip-tri" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 1.5L10.5 6L2 10.5V1.5Z" fill="#141B29"/>
              </svg>
            </button>
          </div>
        </footer>
      </div>
    `;

    const podiumSlotEl = overlay.querySelector<HTMLElement>('.ws8gt-podium-slot');
    const skipBtn = overlay.querySelector<HTMLButtonElement>('.ws8gt-skip-btn');

    const cleanup = (): void => {
      if (rafId !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (heartbeatIntervalId !== null && typeof window !== 'undefined') {
        window.clearInterval(heartbeatIntervalId);
        heartbeatIntervalId = null;
      }
      for (const t of timers) {
        if (typeof window !== 'undefined') window.clearTimeout(t);
      }
      timers.length = 0;
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
      }
      if (container && activeContainerCleanups.get(container) === finish) {
        activeContainerCleanups.delete(container);
      }
      overlay.remove();
    };

    const finish = (): void => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve(chosenSkit);
    };

    const triggerPodiumBoingStamp = (): void => {
      if (boingFired || finished) return;
      boingFired = true;
      if (podiumSlotEl) {
        podiumSlotEl.dataset.stamped = 'true';
        podiumSlotEl.innerHTML = renderPodiumGremlinStandeesHTMLV8(clampedGremlins, {
          compact: true,
          justAdded: !reduced,
          hitNumber: clampedGremlins,
        });
      }
      input.onPlayBoing?.();
    };

    const onKeyDown = (ev: KeyboardEvent): void => {
      if (ev.key === 'Escape' || ev.key === ' ' || ev.key === 'Enter') {
        ev.preventDefault();
        finish();
      }
    };

    skipBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      finish();
    });

    overlay.addEventListener('click', (ev) => {
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (now - openedAtMs < 120) return;
      ev.stopPropagation();
      finish();
    });

    if (container && typeof container.appendChild === 'function') {
      activeContainerCleanups.set(container, finish);
      container.appendChild(overlay);
    }

    // Initial Beat 1 pose + t=0ms Foghorn SFX
    applyGremlinSkitFrameAtProgressV8(
      overlay,
      chosenSkit,
      reduced ? 0.92 : 0.02,
      scoreBefore,
      cashLost,
    );
    input.onPlayFoghorn?.();

    if (typeof window === 'undefined') {
      input.onPlayVoiceSting?.(chosenSkit);
      triggerPodiumBoingStamp();
      finish();
      return;
    }

    window.addEventListener('keydown', onKeyDown);
    skipBtn?.focus({ preventScroll: true });

    // t=140ms Raspy Studio Gremlin Voice Sting
    timers.push(
      window.setTimeout(() => {
        if (!finished) {
          input.onPlayVoiceSting?.(chosenSkit);
        }
      }, 140),
    );

    // Spring-Loaded Podium Gremlin Standee Medallion Stamp (*BOING!*)
    timers.push(
      window.setTimeout(() => {
        triggerPodiumBoingStamp();
      }, boingAtMs),
    );

    const startTs = performance.now();
    const advanceAtNow = (now: number): boolean => {
      if (finished) return false;
      if (!overlay.isConnected && container?.isConnected) {
        finish();
        return false;
      }
      const elapsed = Math.max(0, now - startTs);
      const progress01 = Math.min(1, elapsed / totalDurationMs);
      applyGremlinSkitFrameAtProgressV8(overlay, chosenSkit, progress01, scoreBefore, cashLost);
      if (elapsed >= boingAtMs && !boingFired) {
        triggerPodiumBoingStamp();
      }
      if (progress01 >= 1) {
        finish();
        return false;
      }
      return true;
    };

    if (!reduced) {
      const tick = (now: number): void => {
        if (advanceAtNow(now)) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
      heartbeatIntervalId = window.setInterval(() => {
        advanceAtNow(performance.now());
      }, 45);
    }

    timers.push(
      window.setTimeout(() => {
        if (!finished) overlay.dataset.exiting = 'true';
      }, Math.max(0, totalDurationMs - 110)),
    );
    timers.push(window.setTimeout(finish, totalDurationMs + 60));
  });
}
