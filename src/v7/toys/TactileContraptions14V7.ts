/// <reference types="vite/client" />
// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v7.6 Gold Master — Wave 7 Polish)
// `src/v7/toys/TactileContraptions14V7.ts`
//
// 1966 "In Living Color" Question Console Visual Variety & 14 Tactile Props:
//  - `TOY_01_KNIFE_SWITCH` (75% Primary Trivia Input): 5 Unmistakable 1966 TV
//    Visual Card Presentations (`QuestionCardStyleV7`):
//      1. `CLASSIC_CUE`     — Radiant Backlit Acrylite Studio Push-Button Pads
//      2. `HEADLINE_BLANK`  — 1966 AP Teletype / Front-Page Press Clipping Slugs
//      3. `PICTURE_MONITOR` — Bespoke Mid-Century 20-Category Vector TV Monitor
//      4. `SPOT_THE_MYTH`   — Cerise/Vermilion Klaxon Alert Studio Frame
//      5. `BINARY_SPLIT`    — Giant 2-Paddle 50/50 Left-vs-Right TV Showdown
//  - Dynamic 2-Beat Studio Desk Lock-In & True-Answer Tally Reveal:
//      • Beat 1: Warm 2700K Amber Lock-In (`160ms` normal / `600ms` pulsing
//        heartbeat amber glow + `LOCKED IN...` badge when `isClutchMoment`)
//      • Beat 2 (`290ms` / `300ms`): Radiant Emerald (`✓`) true answer +
//        Broadcast Vermilion (`✗`) wrong pick flash right on the pads BEFORE
//        emitting `onResolve(...)`!
//      • Price-Is-Right Range Game Reveal (`420ms`) on `TOY_03_VERNIER_DIAL` &
//        `TOY_10_CLIFFHANGERS_THROTTLE`: Glowing Gold Exact-Answer Marker +
//        Green Tolerance Band animated right onto the dial arc & mountain slope!
//  - Live Studio Lifeline Hooks on `MountedTactileContraptionV7`:
//      • `applyFiftyFiftyPrune()` across all 14 contraptions (`[50/50 CUT]`)
//      • `showAudiencePollOverlay(percentages)` Solari Tote `%` bar badges
//  - Full `v7.5.1` `220ms` fresh-`pointerdown` capture input-arming safety,
//    `>= 48x48px` touch targets, `>= 14.5px` typography floor, ZERO `...`
//    truncation, and ZERO scrollbars across `390x660`..`1440x900`!
// ============================================================================

import {
  isTwoPaddleCardStyleV7,
  type BalanceScalePayloadV7,
  type CategoryIdV7,
  type ChronologyPayloadV7,
  type ClueRecordV7,
  type ConspiracyLassoPayloadV7,
  type CyanotypePlatePayloadV7,
  type DayJobIdV7,
  type GeoTargetPayloadV7,
  type MailSorterPayloadV7,
  type MissingVowelsPayloadV7,
  type NumericDialPayloadV7,
  type PatchbayPayloadV7,
  type QuestionCardStyleV7,
  type ToyIdV7,
  type ToyResolutionV7,
} from '../contracts_v7';
import {
  getCategoryPlateImageUrlV8,
  renderCyanotypePlateSVG,
  type CyanotypeZoneIndexV7,
} from './CyanotypePlates20V7';
import { mountReliefGlobeContraptionV7 } from './ReliefGlobeContraptionV7';
import { renderPictureMonitorPlateV10 } from '../../v10/PictureMonitorPlatesV10';
import TACTILE_CONTRAPTIONS_CSS_V7 from '../../styles/tactile_contraptions_v7.css?inline';

export interface ShutterToyResolutionV8 extends ToyResolutionV7 {
  readonly shutterSolvedAtCount?: number;
  readonly detail?: string;
}

export type TactileSfxEventV7 =
  | 'TICK'
  | 'DETENT'
  | 'THROW_SNAP'
  | 'PNEUMATIC_THUNK'
  | 'WIRE_SNIP'
  | 'SHUTTER_CLACK'
  | 'PIN_PLANT'
  | 'IRIS_FLASH'
  | 'CHUTE_SWOOSH'
  | 'TWINE_TAUT';

export interface TactileContraptionContextV7 {
  /** Stamps Vermilion VOID / KLAXON BAIT on clue.waiverPruneIdx. */
  readonly pruneActive?: boolean;
  /** Canary studio grease-pencil tick on choice index (0..3) or zone (0..7). */
  readonly canaryTickIdx?: number | null;
  /** Shows Blacklight-Indigo RIGGED TRAP UV badge on clue.poisonedFixIdx. */
  readonly uvLoupeActive?: boolean;
  /** Contestant Waiver DayJob (PATENT_CLERK chamfer hint, MONOLOGUE_WRITER free shutter, VEGAS_ACTUARY EV tag). */
  readonly dayJob?: DayJobIdV7 | null;
  /** True when `relic_patent_cyanotype_tube` is equipped (grants TOY_13 Cyanotype chamfer hint alongside PATENT_CLERK). */
  readonly hasPatentCyanotypeTube?: boolean;
  /** Optional equipped relic IDs list (also grants TOY_13 Cyanotype chamfer hint when `relic_patent_cyanotype_tube` is present). */
  readonly equippedRelicIds?: readonly string[];
  /** Explicit 1966 TV Visual Card Style override (defaults to clue.cardStyle ?? deterministic qid fallback). */
  readonly cardStyle?: QuestionCardStyleV7;
  /** Match-point / high-stakes suspense mode: 950ms dramatic hush + 'LOCKED IN...' badge! */
  readonly isClutchMoment?: boolean;
  /** Turbo AI/pacing toggle: keeps lock-in snappy (`160ms + 240ms`) even on clutch tiles. */
  readonly turboMode?: boolean;
  /** Accessibility reduced-motion toggle. */
  readonly reducedMotion?: boolean;
  /** Accessibility high-contrast badge border boost. */
  readonly highContrastBadges?: boolean;
  /** Optional stage metallic trim accent hex. */
  readonly brassAccentHex?: string;
  /** Optional live studio micro-SFX callback. */
  readonly onTactileSfx?: (event: TactileSfxEventV7) => void;
  /** Optional callback fired at Beat 1 when player locks in an answer (ideal for Showband lock-in sting). */
  readonly onLockInStart?: (isClutch: boolean) => void;
  /** Optional callback fired at Beat 2 when Emerald/Vermilion on-pad true-answer tally flashes. */
  readonly onRevealFlash?: (isCorrect: boolean) => void;
}

export interface MountedTactileContraptionV7 {
  readonly toyId: ToyIdV7;
  readonly cardStyle: QuestionCardStyleV7;
  /**
   * Studio Lifeline #1 — 50/50 Studio Cut:
   * Visibly dims & disables 2 wrong choice pads (or narrows range/weights/cards on showcase toys)
   * with a crisp `[50/50 CUT]` stamp and returns the pruned indices.
   */
  applyFiftyFiftyPrune(): readonly number[];
  /**
   * Studio Lifeline #2 — Studio Audience Poll:
   * Renders sleek, non-blocking 1966 Solari Tote Percentage Bar Badges (e.g. `64%`)
   * right onto each live option pad (or audience consensus overlay on showcase toys).
   */
  showAudiencePollOverlay(percentages: readonly number[]): void;
  /**
   * Re-arms the capture-phase input gate (e.g. after dismissing a Coach modal),
   * resetting `sawFreshPointerDown`, clearing any half-thrown drag state, and
   * enforcing a fresh `ms` (default 320ms) anti-bleed window.
   */
  rearmInputWindow?(ms?: number): void;
  dispose(): void;
}

export type MountedContraptionV7 = MountedTactileContraptionV7;

export interface ToyContraptionMetaV7 {
  readonly toyId: ToyIdV7;
  readonly name: string;
  readonly verbCue: string;
  readonly isBlitzLegal: boolean;
}

export const ALL_QUESTION_CARD_STYLES_V7: readonly QuestionCardStyleV7[] = [
  'CLASSIC_CUE',
  'HEADLINE_BLANK',
  'PICTURE_MONITOR',
  'SPOT_THE_MYTH',
  'BINARY_SPLIT',
  'HIGHER_OR_LOWER',
  'ODD_ONE_OUT',
  'FINISH_THE_LINE',
  'WHO_WHAT_AM_I',
  'BEFORE_OR_AFTER',
] as const;

const LEGACY_UNTAGGED_CARD_STYLES_V7: readonly QuestionCardStyleV7[] = [
  'CLASSIC_CUE',
  'HEADLINE_BLANK',
  'PICTURE_MONITOR',
  'SPOT_THE_MYTH',
  'BINARY_SPLIT',
] as const;

export const ALL_TOY_IDS_V7: readonly ToyIdV7[] = [
  'TOY_01_KNIFE_SWITCH',
  'TOY_02_CONFIDENCE_PNEUMATIC',
  'TOY_03_VERNIER_DIAL',
  'TOY_04_BALANCE_SCALE',
  'TOY_05_RELIEF_GLOBE_3D',
  'TOY_06_FUSE_WIRE_SNIPPER',
  'TOY_07_MAIL_SORTER',
  'TOY_08_CHRONOLOGY_RAIL',
  'TOY_09_SWITCHBOARD_PATCHBAY',
  'TOY_10_CLIFFHANGERS_THROTTLE',
  'TOY_11_MISSING_VOWELS_WHEEL',
  'TOY_12_CONSPIRACY_LASSO',
  'TOY_13_CYANOTYPE_LOUPE',
  'TOY_14_FOUR_SHUTTER_REEL',
] as const;

export const TOY_CONTRAPTION_META_V7: Record<ToyIdV7, ToyContraptionMetaV7> = {
  TOY_01_KNIFE_SWITCH: {
    toyId: 'TOY_01_KNIFE_SWITCH',
    name: '1966 Studio Push-Button Desk',
    verbCue: 'Tap A, B, C, or D to lock in!',
    isBlitzLegal: true,
  },
  TOY_02_CONFIDENCE_PNEUMATIC: {
    toyId: 'TOY_02_CONFIDENCE_PNEUMATIC',
    name: 'Double-or-Safe Wager Desk',
    verbCue: 'Tap SAFE 0.75× or BOLD 1.25×!',
    isBlitzLegal: false,
  },
  TOY_03_VERNIER_DIAL: {
    toyId: 'TOY_03_VERNIER_DIAL',
    name: 'Studio Range Dial',
    verbCue: 'Spin the Range Dial & tap LOCK IN!',
    isBlitzLegal: true,
  },
  TOY_04_BALANCE_SCALE: {
    toyId: 'TOY_04_BALANCE_SCALE',
    name: 'Golden Twin-Pan Scale',
    verbCue: 'Tap 2 Gold Weights to match Target!',
    isBlitzLegal: false,
  },
  TOY_05_RELIEF_GLOBE_3D: {
    toyId: 'TOY_05_RELIEF_GLOBE_3D',
    name: '1966 World Atlas Globe',
    verbCue: 'Tap the spot on the World Globe!',
    isBlitzLegal: true,
  },
  TOY_06_FUSE_WIRE_SNIPPER: {
    toyId: 'TOY_06_FUSE_WIRE_SNIPPER',
    name: 'Studio Cable Cutout',
    verbCue: 'Cut wrong cables or tap BANK CASH!',
    isBlitzLegal: false,
  },
  TOY_07_MAIL_SORTER: {
    toyId: 'TOY_07_MAIL_SORTER',
    name: 'Studio Mailbag Twin-Chute',
    verbCue: 'Tap Chute A or B to sort all 4 cards!',
    isBlitzLegal: false,
  },
  TOY_08_CHRONOLOGY_RAIL: {
    toyId: 'TOY_08_CHRONOLOGY_RAIL',
    name: 'Time-Tunnel Timeline',
    verbCue: 'Tap plaques from Earliest to Latest!',
    isBlitzLegal: false,
  },
  TOY_09_SWITCHBOARD_PATCHBAY: {
    toyId: 'TOY_09_SWITCHBOARD_PATCHBAY',
    name: 'Network Control Patchboard',
    verbCue: 'Match all 3 Left Lines to Right Jacks!',
    isBlitzLegal: false,
  },
  TOY_10_CLIFFHANGERS_THROTTLE: {
    toyId: 'TOY_10_CLIFFHANGERS_THROTTLE',
    name: 'Alpine Mountain Range Slider',
    verbCue: 'Slide Mountain Pointer & tap LOCK IN!',
    isBlitzLegal: true,
  },
  TOY_11_MISSING_VOWELS_WHEEL: {
    toyId: 'TOY_11_MISSING_VOWELS_WHEEL',
    name: 'Illuminated Vowel Board',
    verbCue: 'Tap the Vowel Strip to solve the board!',
    isBlitzLegal: true,
  },
  TOY_12_CONSPIRACY_LASSO: {
    toyId: 'TOY_12_CONSPIRACY_LASSO',
    name: '3-Pin Red-Yarn Corkboard',
    verbCue: 'Pin red yarn across the 3 connected Studio Cards!',
    isBlitzLegal: false,
  },
  TOY_13_CYANOTYPE_LOUPE: {
    toyId: 'TOY_13_CYANOTYPE_LOUPE',
    name: 'Studio Clue Blueprint',
    verbCue: 'Inspect Studio Clue Blueprint — tap Zone A–D!',
    isBlitzLegal: false,
  },
  TOY_14_FOUR_SHUTTER_REEL: {
    toyId: 'TOY_14_FOUR_SHUTTER_REEL',
    name: 'Pop-Art 4-Shutter Wall',
    verbCue: 'Answer for 2.0× or open next Shutter!',
    isBlitzLegal: false,
  },
};

const STUDIO_LETTERS_V7 = ['A', 'B', 'C', 'D'] as const;

const PICTURE_MONITOR_CHANNEL_LABELS_V7: Record<CategoryIdV7, string> = {
  MEDICINE: 'BODY & MEDICINE',
  CHEMISTRY: 'CHEMISTRY LAB',
  PHYSICS: 'SCIENCE & SPACE',
  GADGETS: 'INVENTIONS',
  ENGINES: 'MACHINES & FLIGHT',
  LITERATURE: 'BOOKS & AUTHORS',
  LEXICON: 'WORDS & WIT',
  'FINE ARTS': 'ART & STAGE',
  SCREEN: 'SILVER SCREEN',
  JUKEBOX: 'HIT PARADE',
  FINANCE: 'MONEY & MARKETS',
  PRICING: 'PRICE TAG',
  ODDS: 'LUCK & ODDS',
  ATLAS: 'WORLD ATLAS',
  SPORTS: 'WIDE WORLD SPORTS',
  DYNASTIES: 'EMPIRES & KINGS',
  HEADLINES: 'FRONT PAGE NEWS',
  FOLKLORE: 'MYTHS & LEGENDS',
  FALLACIES: 'BRAIN TWISTERS',
  CUISINE: 'FOOD & FLAVOR',
};

/**
 * Resolves the 1966 Visual TV Card Presentation Style deterministically:
 *  `context.cardStyle ?? clue.cardStyle ?? semantic/qid fallback`.
 */
export function resolveQuestionCardStyleV7(
  clue: ClueRecordV7,
  context: TactileContraptionContextV7 = {},
): QuestionCardStyleV7 {
  if (context.cardStyle) return context.cardStyle;
  if (clue.cardStyle) return clue.cardStyle;

  if (
    clue.isKlaxonMyth ||
    /\b(myth|bogus|fake|hoax|never happened|odd one out|false claim|not true)\b/i.test(clue.stem)
  ) {
    return 'SPOT_THE_MYTH';
  }
  if (/_{2,}|\[\s*_+\s*\]|fill in the blank/i.test(clue.stem)) {
    return 'HEADLINE_BLANK';
  }

  const bucket = Math.abs(clue.qid * 7 + clue.category.length * 3 + clue.answerIdx) % 5;
  const candidate = LEGACY_UNTAGGED_CARD_STYLES_V7[bucket] ?? 'CLASSIC_CUE';
  // Avoid fallback 2-paddle cut if the stem explicitly counts "four" options
  if (candidate === 'BINARY_SPLIT' && /\b(four|4)\b/i.test(clue.stem)) {
    return 'PICTURE_MONITOR';
  }
  return candidate;
}

/**
 * Renders the genuine hand-painted 1966 Mid-Century gouache & serigraph
 * category specimen board (`viewBox="0 0 160 100"`) for ALL 20 categories
 * inside the curved walnut RCA Color CRT aperture. Zero text spoilers!
 */
export function renderCategoryMonitorSvg(category: CategoryIdV7): string {
  const plateImgUrl = getCategoryPlateImageUrlV8(category);
  return `
    <svg class="ws7-pic-emblem-svg" viewBox="0 0 160 100" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id="ws7CrtScan" width="4" height="4" patternUnits="userSpaceOnUse">
          <line x1="0" y1="2" x2="4" y2="2" stroke="#1A0E06" stroke-opacity="0.06" stroke-width="1"/>
        </pattern>
        <radialGradient id="ws7CrtColorBloom" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#FFFDF5" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="ws7CrtPillowMask">
          <path d="M12,2 Q80,0 148,2 Q158,2 158,12 Q160,50 158,88 Q158,98 148,98 Q80,100 12,98 Q2,98 2,88 Q0,50 2,12 Q2,2 12,2 Z"/>
        </clipPath>
      </defs>
      <g clip-path="url(#ws7CrtPillowMask)">
        <rect width="160" height="100" fill="#FAF2DF"/>
        <image href="${plateImgUrl}" x="0" y="0" width="160" height="100" preserveAspectRatio="xMidYMid slice"/>
        <rect width="160" height="100" fill="url(#ws7CrtColorBloom)"/>
        <rect width="160" height="100" fill="url(#ws7CrtScan)"/>
        <path d="M16,8 Q80,3 144,8" fill="none" stroke="#FFFFFF" stroke-opacity="0.36" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <path d="M12,2 Q80,0 148,2 Q158,2 158,12 Q160,50 158,88 Q158,98 148,98 Q80,100 12,98 Q2,98 2,88 Q0,50 2,12 Q2,2 12,2 Z" fill="none" stroke="#D9A441" stroke-opacity="0.9" stroke-width="2"/>
    </svg>
  `;
}

function renderCategoryPictureEmblemSvgV7(category: CategoryIdV7): string {
  return renderCategoryMonitorSvg(category);
}

/**
 * Generates an SVG arc path centered at (cx, cy) of radius r from startDeg to endDeg,
 * where 0deg is 12 o'clock top, -140deg is lower-left, and +140deg is lower-right.
 */
function describeDialArcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
): string {
  const s = Math.max(-140, Math.min(140, startDeg));
  const e = Math.max(-140, Math.min(140, endDeg));
  const a0 = Math.min(s, e);
  const a1 = Math.max(s, e);
  const spanDeg = Math.max(2, a1 - a0);
  const rad0 = ((a0 - 90) * Math.PI) / 180;
  const rad1 = ((a0 + spanDeg - 90) * Math.PI) / 180;
  const x0 = cx + Math.cos(rad0) * r;
  const y0 = cy + Math.sin(rad0) * r;
  const x1 = cx + Math.cos(rad1) * r;
  const y1 = cy + Math.sin(rad1) * r;
  const largeArc = spanDeg > 180 ? 1 : 0;
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
}

const STYLES_ID_V7 = 'ws7-tactile-contraptions-styles';

function ensureTactileContraptionsStylesV7(): void {
  if (typeof document === 'undefined') return;
  let style = document.getElementById(STYLES_ID_V7) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = STYLES_ID_V7;
    document.head.appendChild(style);
  }
  if (style.dataset.version === '1966-living-color-v8-shutter-ladder') {
    return;
  }
  style.dataset.version = '1966-living-color-v8-shutter-ladder';
  style.textContent = TACTILE_CONTRAPTIONS_CSS_V7;
}

// ----------------------------------------------------------------------------
// HTML Escaping, Prompt Helper, Lifeline Renderers & Diegetic Badges
// ----------------------------------------------------------------------------

function escHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderDomainCrestMicroSvgV7(domain: ClueRecordV7['domain']): string {
  const glyphs: Record<ClueRecordV7['domain'], string> = {
    SCI_TECH:
      '<ellipse cx="9" cy="9" rx="7" ry="3.2" transform="rotate(-32 9 9)" fill="none" stroke="#00B4C7" stroke-width="1.5"/><ellipse cx="9" cy="9" rx="7" ry="3.2" transform="rotate(32 9 9)" fill="none" stroke="#D48806" stroke-width="1.5"/><circle cx="9" cy="9" r="2.2" fill="#141B29"/>',
    POP_LIT:
      '<polygon points="9,1.5 11,6.8 16.5,7 12.2,10.5 13.7,16 9,12.8 4.3,16 5.8,10.5 1.5,7 7,6.8" fill="#F4A91F" stroke="#141B29" stroke-width="1.1"/>',
    NUM_GEO:
      '<circle cx="9" cy="9" r="7" fill="#0096A6" stroke="#141B29" stroke-width="1.3"/><ellipse cx="9" cy="9" rx="3.3" ry="7" fill="none" stroke="#FFFDF7" stroke-width="1.1"/><line x1="2" y1="9" x2="16" y2="9" stroke="#FFFDF7" stroke-width="1.1"/>',
    HIST_FACT:
      '<polygon points="9,1 10.8,7.2 17,9 10.8,10.8 9,17 7.2,10.8 1,9 7.2,7.2" fill="#E6397A" stroke="#141B29" stroke-width="1"/><circle cx="9" cy="9" r="2.3" fill="#FFD166"/>',
  };
  return `<svg width="15" height="15" viewBox="0 0 18 18" style="flex:0 0 auto;display:inline-block;" aria-hidden="true">${glyphs[domain] ?? glyphs.SCI_TECH}</svg>`;
}

function renderScissorsIconMicroSvgV7(): string {
  return '<svg width="15" height="15" viewBox="0 0 18 18" fill="none" style="flex:0 0 auto;display:inline-block;vertical-align:-2px;" aria-hidden="true"><circle cx="4.6" cy="4.8" r="2.3" stroke="currentColor" stroke-width="1.8"/><circle cx="4.6" cy="13.2" r="2.3" stroke="currentColor" stroke-width="1.8"/><path d="M6.6,6.1 L15.5,12.8 M6.6,11.9 L15.5,5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
}

function renderPollIconMicroSvgV7(): string {
  return '<svg width="15" height="15" viewBox="0 0 18 18" fill="currentColor" style="flex:0 0 auto;display:inline-block;vertical-align:-2px;" aria-hidden="true"><rect x="2" y="9" width="3.6" height="7" rx="1"/><rect x="7.2" y="3" width="3.6" height="13" rx="1"/><rect x="12.4" y="6.2" width="3.6" height="9.8" rx="1"/></svg>';
}

const PREFIX_NUMERIC_UNIT_RE =
  /^(?:u\.?\s*s\.?\s*(?:highway|hwy|route|rte)|interstate|i-|highway|hwy|route|rte|state\s+route|sr|channel|ch\.?|apollo|studio|stage|floor|pier|no\.?|#|flight|sts-|episode|ep\.?|season|act|round|turn|level|tier|grade|class|mark|mk\.?|type|model|room|suite|deck|gate|track|line|platform|exit|milepost|ward|district|precinct|station|base|zone|sector|box|curtain|door|vault|safe|number)\b/i;

function formatNumericWithUnitV7(valueStr: string, rawUnit: string): string {
  const unit = rawUnit.trim();
  if (!unit) return valueStr;
  if (/^[$£€¥]$/.test(unit)) {
    return `${unit}${valueStr}`;
  }
  if (/^(?:%|¢|°[FC]?|′|″)$/.test(unit)) {
    return `${valueStr}${unit}`;
  }
  if (unit === '#' || /^i-$/i.test(unit) || /^sts-$/i.test(unit)) {
    return `${unit}${valueStr}`;
  }
  if (PREFIX_NUMERIC_UNIT_RE.test(unit)) {
    return `${unit} ${valueStr}`;
  }
  return `${valueStr} ${unit}`;
}

function formatNumericRangeWithUnitV7(
  minVal: number,
  maxVal: number,
  rawUnit: string,
  sep = ' – ',
): string {
  const unit = rawUnit.trim();
  if (!unit) return `${minVal}${sep}${maxVal}`;
  if (/^[$£€¥]$/.test(unit) || unit === '#' || /^i-$/i.test(unit) || /^sts-$/i.test(unit)) {
    return `${unit}${minVal}${sep}${unit}${maxVal}`;
  }
  if (/^(?:%|¢|°[FC]?|′|″)$/.test(unit)) {
    return `${minVal}${unit}${sep}${maxVal}${unit}`;
  }
  if (PREFIX_NUMERIC_UNIT_RE.test(unit)) {
    return `${unit} ${minVal}${sep}${maxVal}`;
  }
  return `${minVal}${sep}${maxVal} ${unit}`;
}

function enhanceMountedQuestionChassisV7(
  container: HTMLElement,
  cardStyle?: QuestionCardStyleV7,
): void {
  const chassis = container.closest('.ws7-question-chassis');
  if (!chassis) return;

  const resolvedStyle =
    cardStyle ??
    ((container.querySelector('.ws7-toy-root') as HTMLElement | null)?.dataset.cardStyle as
      | QuestionCardStyleV7
      | undefined);

  // 1. Keep `[ _____ ]` fill-in-the-blank tokens non-breaking inside the Two-Tone
  //    `[data-role="core-question-ribbon"]` (without wiping the Two-Tone DOM!),
  //    and on BEFORE_OR_AFTER cards visually highlight FIRST/EARLIER/BEFORE vs LATER/AFTER/LAST.
  const ribbonEl =
    (chassis.querySelector('[data-role="core-question-ribbon"]') as HTMLElement | null) ??
    (chassis.querySelector('.ws7-balanced-copy') as HTMLElement | null);
  if (ribbonEl) {
    const rawText = ribbonEl.textContent ?? '';
    const hasBlanks = /(\[\s*_+\s*\])/.test(rawText);
    const isBeforeAfter = resolvedStyle === 'BEFORE_OR_AFTER';
    if (
      (hasBlanks && !ribbonEl.querySelector('.ws7-blank-nowrap')) ||
      (isBeforeAfter && !ribbonEl.querySelector('.ws7-time-emphasis'))
    ) {
      const tokenRe = isBeforeAfter
        ? /(\[\s*_+\s*\]|\b(?:FIRST|EARLIER|BEFORE|LATER|AFTER|LAST)\b)/g
        : /(\[\s*_+\s*\])/g;
      const hasCapsTemporal =
        isBeforeAfter && /\b(?:FIRST|EARLIER|BEFORE|LATER|AFTER|LAST)\b/.test(rawText);
      const effectiveRe =
        isBeforeAfter && !hasCapsTemporal
          ? /(\[\s*_+\s*\]|\b(?:first|earlier|before|later|after|last)\b(?!\s+or\s+(?:after|before)\??))/gi
          : tokenRe;

      if (effectiveRe.test(rawText)) {
        effectiveRe.lastIndex = 0;
        const frag = document.createDocumentFragment();
        let cursor = 0;
        let match: RegExpExecArray | null;
        while ((match = effectiveRe.exec(rawText)) !== null) {
          if (match.index > cursor) {
            frag.appendChild(document.createTextNode(rawText.slice(cursor, match.index)));
          }
          const tok = match[1];
          if (/^\[\s*_+\s*\]$/.test(tok)) {
            const span = document.createElement('span');
            span.className = 'ws7-blank-nowrap ws11-ribbon-blank';
            span.textContent = tok.replace(/\s+/g, '\u00A0');
            frag.appendChild(span);
          } else {
            const span = document.createElement('span');
            const isEarly = /^(FIRST|EARLIER|BEFORE)$/i.test(tok);
            span.className = `ws7-time-emphasis ${isEarly ? 'ws7-time-emphasis--early' : 'ws7-time-emphasis--late'}`;
            span.textContent = tok;
            frag.appendChild(span);
          }
          cursor = match.index + match[0].length;
        }
        if (cursor < rawText.length) {
          frag.appendChild(document.createTextNode(rawText.slice(cursor)));
        }
        ribbonEl.textContent = '';
        ribbonEl.appendChild(frag);
      }
    }
  }

  // 2. Replace raw OS emojis (`✂️`, `📊`) on Lifeline buttons with crisp 1966 vector SVG icons!
  const lifelineBtns = chassis.querySelectorAll<HTMLButtonElement>('.ws7-lifeline-btn');
  lifelineBtns.forEach((btn) => {
    if (btn.querySelector('.ws7-lifeline-copy-stack')) return;
    const txt = (btn.textContent ?? '').trim();
    if (!txt) return;
    if (btn.dataset.lifeline === 'fifty-fifty' || /✂/.test(txt)) {
      const clean = txt.replace(/✂\uFE0F?\s*/g, '').trim();
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${renderScissorsIconMicroSvgV7()}<span>${escHtml(clean)}</span></span>`;
    } else if (btn.dataset.lifeline === 'audience-poll' || /📊/.test(txt)) {
      const clean = txt.replace(/📊\s*/g, '').trim();
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${renderPollIconMicroSvgV7()}<span>${escHtml(clean)}</span></span>`;
    }
  });
}

function appendShowcasePromptBanner(root: HTMLElement, text: string): HTMLDivElement {
  const banner = document.createElement('div');
  banner.className = 'ws7-showcase-prompt';
  const starburstSvg = `<svg width="15" height="15" viewBox="0 0 18 18" style="flex:0 0 auto;vertical-align:-2px;" aria-hidden="true"><polygon points="9,0.5 11,6.2 17.5,5 12.6,9 17.5,13 11,11.8 9,17.5 7,11.8 0.5,13 5.4,9 0.5,5 7,6.2" fill="#FFD166"/><circle cx="9" cy="9" r="2.2" fill="#FFFDF7"/></svg>`;
  banner.innerHTML = `<span class="ws7-showcase-star" style="display:inline-flex;align-items:center;gap:4px;">${starburstSvg}TV BONUS</span><span>${escHtml(text)}</span>`;
  root.appendChild(banner);
  return banner;
}

const preloadedV14PlateUrls = new Set<string>();

function resolveV14PlateUrl(filename: string): string {
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './';
  const root = base.endsWith('/') ? base : `${base}/`;
  return `${root}assets/v14/${filename}`;
}

function preloadV14Plate(filename: string): string {
  const url = resolveV14PlateUrl(filename);
  if (typeof Image !== 'undefined' && !preloadedV14PlateUrls.has(url)) {
    preloadedV14PlateUrls.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }
  return url;
}

function wrapInStudioConsolePlate(root: HTMLElement, contentEl: HTMLElement, toyId: string): HTMLDivElement {
  const shell = document.createElement('div');
  shell.className = 'ws7-v14-console-plate-shell';
  shell.dataset.v14PlateToy = toyId;

  const img = document.createElement('img');
  img.className = 'ws7-v14-plate-img ws7-v14-console-plate-img';
  img.src = preloadV14Plate('studio_instrument_console_1966.webp');
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.loading = 'eager';
  img.decoding = 'async';

  const scrim = document.createElement('div');
  scrim.className = 'ws7-v14-console-scrim';
  scrim.setAttribute('aria-hidden', 'true');

  const contentWrap = document.createElement('div');
  contentWrap.className = 'ws7-v14-console-content';
  contentWrap.appendChild(contentEl);

  shell.append(img, scrim, contentWrap);
  root.appendChild(shell);
  return shell;
}

function renderPollBarBadgeHtml(pct: number, isLeader: boolean): string {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  return `
    <div class="ws7-poll-badge" data-leader="${isLeader ? 'true' : 'false'}">
      <span class="ws7-poll-track"><span class="ws7-poll-fill" style="width:${clamped}%"></span></span>
      <span class="ws7-poll-pct">${isLeader ? '★ ' : ''}${clamped}%</span>
    </div>
  `;
}

function pickTwoWrongChoiceIndices(
  correctIdx: number,
  clue: ClueRecordV7,
  alreadyExcluded: ReadonlySet<number> = new Set(),
): number[] {
  const candidates: number[] = [];
  // Prefer waiverPruneIdx and non-poisoned decoy first so remaining showdown stays tense!
  const preferredOrder = [
    clue.waiverPruneIdx,
    clue.anchorIdx,
    (correctIdx + 1) % 4,
    (correctIdx + 2) % 4,
    (correctIdx + 3) % 4,
    clue.poisonedFixIdx,
  ];
  for (const idx of preferredOrder) {
    if (
      idx >= 0 &&
      idx < 4 &&
      idx !== correctIdx &&
      !alreadyExcluded.has(idx) &&
      !candidates.includes(idx)
    ) {
      candidates.push(idx);
      if (candidates.length === 2) break;
    }
  }
  return candidates;
}

function normalizeLivePollPercentages(
  rawPercentages: readonly number[],
  liveIndices: readonly number[],
): Map<number, number> {
  const out = new Map<number, number>();
  if (liveIndices.length === 0) return out;

  // Support either full 4-slot arrays indexed by choiceIdx or compact live-length arrays
  const rawByLive = liveIndices.map((choiceIdx, pos) => {
    const val =
      rawPercentages.length === liveIndices.length && liveIndices.length < 4
        ? rawPercentages[pos]
        : rawPercentages[choiceIdx];
    return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
  });

  const sum = rawByLive.reduce((a, b) => a + b, 0);
  if (sum <= 0) {
    const equal = Math.floor(100 / liveIndices.length);
    let rem = 100 - equal * liveIndices.length;
    liveIndices.forEach((idx) => {
      out.set(idx, equal + (rem > 0 ? 1 : 0));
      if (rem > 0) rem -= 1;
    });
    return out;
  }

  let running = 0;
  let maxPos = 0;
  const rounded = rawByLive.map((v, pos) => {
    const pct = Math.round((v / sum) * 100);
    running += pct;
    if (v > rawByLive[maxPos]) maxPos = pos;
    return pct;
  });
  // Ensure sum equals exact 100%
  if (running !== 100) {
    rounded[maxPos] = Math.max(0, rounded[maxPos] + (100 - running));
  }
  liveIndices.forEach((idx, pos) => {
    out.set(idx, rounded[pos]);
  });
  return out;
}

function appendFiftyStampToMeta(hostEl: HTMLElement): void {
  let meta = hostEl.querySelector('.ws7-meta-row') as HTMLDivElement | null;
  if (!meta) {
    meta = document.createElement('div');
    meta.className = 'ws7-meta-row';
    const body = hostEl.querySelector('.ws7-pad-body') ?? hostEl;
    body.appendChild(meta);
  }
  // Remove redundant VOID / ELIMINATED stamp when 50/50 CUT claims the same decoy pad
  meta.querySelector('.ws7-stamp-void')?.remove();
  if (!meta.querySelector('.ws7-stamp-fifty')) {
    const stamp = document.createElement('span');
    stamp.className = 'ws7-stamp-fifty';
    stamp.textContent = '50/50 CUT';
    meta.appendChild(stamp);
  }
}

/**
 * Renders the 3 diegetic metadata overlays on Warm TV Cream choices (>= 14.5px):
 *  1. `#B51722` Vermilion rubber-stamped `VOID` (or slate `ELIMINATED` on `SPOT_THE_MYTH` clues!)
 *  2. `#005A9C` Studio Canary grease-pencil `CANARY TIP`
 *  3. `#5B189A` Blacklight-Indigo `RIGGED TRAP` UV badge
 */
function renderDiegeticChoiceOverlaysHtml(
  clue: ClueRecordV7,
  choiceIdx: number,
  context: TactileContraptionContextV7,
): string {
  const badges: string[] = [];

  if (context.pruneActive && choiceIdx === clue.waiverPruneIdx) {
    const isMythCard =
      Boolean(clue.isKlaxonMyth) ||
      context.cardStyle === 'SPOT_THE_MYTH' ||
      clue.cardStyle === 'SPOT_THE_MYTH';
    const label = isMythCard ? 'ELIMINATED' : 'VOID';
    badges.push(
      `<span class="ws7-stamp-void"${isMythCard ? ' data-myth-elim="true"' : ''}>${label}</span>`,
    );
  }

  if (typeof context.canaryTickIdx === 'number' && choiceIdx === context.canaryTickIdx) {
    badges.push(
      `<span class="ws7-canary-tick"><svg width="14" height="13" viewBox="0 0 14 12" fill="none" aria-hidden="true"><path d="M1.5 6.5L5.2 10L12.5 1.8" stroke="#005A9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>CANARY TIP</span>`,
    );
  }

  if (context.uvLoupeActive && choiceIdx === clue.poisonedFixIdx) {
    badges.push(`<span class="ws7-uv-poison">RIGGED TRAP</span>`);
  }

  return `<div class="ws7-meta-row">${badges.join('')}</div>`;
}

function buildChoiceResolution(
  clue: ClueRecordV7,
  chosenIdx: number,
  chipMultiplier: number,
  chosenPrefix = '',
): ToyResolutionV7 {
  const isCorrect = chosenIdx === clue.answerIdx;
  const rawChoice = clue.choices[chosenIdx] ?? '';
  const trueAnswerDisplay = clue.choices[clue.answerIdx];
  return {
    isCorrect,
    accuracyRatio: isCorrect ? 1.0 : 0.0,
    chipMultiplier,
    chosenSummary: chosenPrefix ? `${chosenPrefix} ${rawChoice}` : rawChoice,
    trueAnswerDisplay,
    triggeredKlaxon: !isCorrect && Boolean(clue.isKlaxonMyth),
    fellForPoisonedFix: !isCorrect && chosenIdx === clue.poisonedFixIdx,
  };
}

// ----------------------------------------------------------------------------
// Safe Deterministic Payload Fallbacks (Zero Undefined Crashes!)
// ----------------------------------------------------------------------------

function resolveNumericPayload(clue: ClueRecordV7): NumericDialPayloadV7 {
  if (clue.numeric) return clue.numeric;
  const parsed = Number.parseFloat(clue.choices[clue.answerIdx].replace(/[^0-9.-]/g, ''));
  const target = Number.isFinite(parsed) ? parsed : 50;
  const span = Math.max(20, Math.abs(target) * 0.8);
  const min = Math.round(target - span * 0.5);
  const max = Math.round(target + span * 0.5);
  return { target, min, max: Math.max(min + 10, max), step: 1, unit: '' };
}

function resolveBalancePayload(clue: ClueRecordV7): BalanceScalePayloadV7 {
  if (clue.balance) return clue.balance;
  return {
    unit: 'G',
    targetSum: 100,
    weights: [
      { label: clue.choices[clue.answerIdx], value: 60 },
      { label: 'Counterweight', value: 40 },
      { label: clue.choices[(clue.answerIdx + 1) % 4], value: 25 },
      { label: clue.choices[(clue.answerIdx + 2) % 4], value: 55 },
      { label: clue.choices[(clue.answerIdx + 3) % 4], value: 85 },
    ],
    validPair: [0, 1],
  };
}

function resolveGeoPayload(clue: ClueRecordV7): GeoTargetPayloadV7 {
  if (clue.geo) return clue.geo;
  return {
    lat: 37.9715,
    lng: 23.7257,
    landmarkLabel: clue.choices[clue.answerIdx],
    regionHint: 'MEDITERRANEAN BASIN',
  };
}

function resolveSorterPayload(clue: ClueRecordV7): MailSorterPayloadV7 {
  if (clue.sorter && clue.sorter.items.length >= 4) return clue.sorter;
  return {
    chuteALabel: 'TRUE FACT',
    chuteBLabel: 'FALSE CLAIM',
    items: [
      { label: clue.choices[clue.answerIdx], chute: 0 },
      { label: clue.choices[(clue.answerIdx + 1) % 4], chute: 1 },
      { label: clue.choices[(clue.answerIdx + 2) % 4], chute: 1 },
      { label: clue.choices[(clue.answerIdx + 3) % 4], chute: 1 },
    ],
  };
}

function resolveChronologyPayload(clue: ClueRecordV7): ChronologyPayloadV7 {
  if (clue.chronology && clue.chronology.events.length >= 3) return clue.chronology;
  return {
    events: [
      { label: clue.choices[0], year: 1850, displayYear: '1850' },
      { label: clue.choices[1], year: 1905, displayYear: '1905' },
      { label: clue.choices[2], year: 1957, displayYear: '1957' },
      { label: clue.choices[3], year: 1989, displayYear: '1989' },
    ],
  };
}

function resolvePatchbayPayload(clue: ClueRecordV7): PatchbayPayloadV7 {
  if (clue.patchbay) return clue.patchbay;
  return {
    callers: ['CHANNEL 1', 'CHANNEL 2', 'CHANNEL 3'],
    jacks: clue.choices,
    correctMapping: [
      clue.answerIdx,
      (clue.answerIdx + 1) % 4,
      (clue.answerIdx + 2) % 4,
    ],
  };
}

function resolveMissingVowelsPayload(clue: ClueRecordV7): MissingVowelsPayloadV7 {
  if (clue.vowels) return clue.vowels;
  const full = clue.choices[clue.answerIdx].toUpperCase();
  const vowelsExtracted: string[] = [];
  const maskedChars = Array.from(full).map((ch) => {
    if ('AEIOU'.includes(ch)) {
      vowelsExtracted.push(ch);
      return '_';
    }
    return ch;
  });
  const baseVowels = vowelsExtracted.length > 0 ? vowelsExtracted : ['A', 'E', 'I'];
  const trueCluster = baseVowels.join('-');
  const ring = ['A', 'E', 'I', 'O', 'U'] as const;
  const distractors: string[] = [];
  const used = new Set<string>([trueCluster]);
  for (let shift = 1; shift <= 8 && distractors.length < 3; shift++) {
    const cand = baseVowels
      .map((v, idx) => {
        const pos = Math.max(0, ring.indexOf(v as (typeof ring)[number]));
        return ring[(pos + shift + (idx % 2)) % 5];
      })
      .join('-');
    if (!used.has(cand)) {
      used.add(cand);
      distractors.push(cand);
    }
  }
  while (distractors.length < 3) {
    distractors.push(`A-O-U-${distractors.length + 1}`);
  }
  const drums: [string, string, string, string] = ['', '', '', ''];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    drums[i] = i === clue.answerIdx ? trueCluster : distractors[dIdx++];
  }
  return {
    maskedDisplay: maskedChars.join(''),
    fullAnswer: full,
    vowelChoices: drums,
    correctChoiceIdx: clue.answerIdx,
  };
}

function resolveLassoPayload(clue: ClueRecordV7): ConspiracyLassoPayloadV7 {
  if (clue.lasso && clue.lasso.cards.length >= 9) return clue.lasso;
  const ans = clue.choices[clue.answerIdx];
  return {
    connectionPrompt: 'Tap the 3 connected Studio Cards!',
    cards: [
      ans,
      clue.choices[(clue.answerIdx + 1) % 4],
      `${ans} II`,
      clue.choices[(clue.answerIdx + 2) % 4],
      `${ans} III`,
      clue.choices[(clue.answerIdx + 3) % 4],
      'Studio Decoy A',
      'Studio Decoy B',
      'Studio Decoy C',
    ],
    triadIndices: [0, 2, 4],
  };
}

function resolveCyanotypePayload(clue: ClueRecordV7): CyanotypePlatePayloadV7 {
  if (clue.cyanotype) return clue.cyanotype;
  return {
    plateId: clue.category,
    targetZoneIdx: (Math.abs(clue.qid) % 8) as CyanotypeZoneIndexV7,
    targetZoneName: clue.choices[clue.answerIdx],
  };
}

// ============================================================================
// MAIN ENTRYPOINT: `mountTactileContraptionV7`
// ============================================================================

export function mountTactileContraptionV7(
  container: HTMLElement,
  clue: ClueRecordV7,
  toyId: ToyIdV7,
  context: TactileContraptionContextV7 = {},
  onResolve: (res: ToyResolutionV7) => void = () => {},
): MountedTactileContraptionV7 {
  ensureTactileContraptionsStylesV7();
  container.innerHTML = '';
  enhanceMountedQuestionChassisV7(container);

  const resolvedCardStyle: QuestionCardStyleV7 =
    toyId === 'TOY_01_KNIFE_SWITCH'
      ? resolveQuestionCardStyleV7(clue, context)
      : 'CLASSIC_CUE';
  const isClutch = Boolean(context.isClutchMoment);

  const root = document.createElement('div');
  root.className = `ws7-toy-root ws7-toy-${toyId.toLowerCase()} ws7-style-${resolvedCardStyle.toLowerCase()}`;
  root.dataset.toyId = toyId;
  root.dataset.cardStyle = resolvedCardStyle;
  root.dataset.reducedMotion = context.reducedMotion ? 'true' : 'false';
  container.appendChild(root);
  enhanceMountedQuestionChassisV7(container, resolvedCardStyle);

  let resolved = false;
  let locking = false;
  let disposed = false;
  const nowMs = (): number =>
    typeof performance !== 'undefined' ? performance.now() : Date.now();
  let armDeadlineMs = nowMs() + 320;
  let sawFreshPointerDown = false;
  const timers: number[] = [];
  const cleanups: Array<() => void> = [];
  const dragResetHandlers: Array<() => void> = [];

  // --------------------------------------------------------------------------
  // v7.5.1 / R1 Capture-Phase Input-Arming Safety (320ms + fresh pointerdown gate!)
  // Preserves keyboard Enter/Space & synthetic `.click()` (`ev.detail === 0`)
  // after `armDeadlineMs` while 100% blocking stale tile-tap/coach click/pointerup/key bleed!
  // --------------------------------------------------------------------------
  const onRootPointerDownCapture = (ev: PointerEvent): void => {
    if (nowMs() < armDeadlineMs) {
      sawFreshPointerDown = false;
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      return;
    }
    sawFreshPointerDown = true;
  };
  const onRootPointerUpCapture = (ev: PointerEvent): void => {
    if (nowMs() < armDeadlineMs || !sawFreshPointerDown) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
    }
  };
  const onRootClickCapture = (ev: MouseEvent): void => {
    if (nowMs() < armDeadlineMs || (ev.detail > 0 && !sawFreshPointerDown)) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
    }
  };
  const onRootKeyDownCapture = (ev: KeyboardEvent): void => {
    if (nowMs() < armDeadlineMs) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
    }
  };
  root.addEventListener('pointerdown', onRootPointerDownCapture, true);
  root.addEventListener('pointerup', onRootPointerUpCapture, true);
  root.addEventListener('click', onRootClickCapture, true);
  root.addEventListener('keydown', onRootKeyDownCapture, true);
  cleanups.push(() => {
    root.removeEventListener('pointerdown', onRootPointerDownCapture, true);
    root.removeEventListener('pointerup', onRootPointerUpCapture, true);
    root.removeEventListener('click', onRootClickCapture, true);
    root.removeEventListener('keydown', onRootKeyDownCapture, true);
  });

  const isInputArmed = (): boolean => nowMs() >= armDeadlineMs;

  const schedule = (fn: () => void, ms: number): void => {
    const delay = context.reducedMotion ? Math.min(80, ms) : ms;
    const id = window.setTimeout(() => {
      if (!disposed) fn();
    }, delay);
    timers.push(id);
  };

  /** Keeps Beat 1/Beat 2 lock-in & Range Game reveal clearly visible even in reduced-motion mode. */
  const scheduleReveal = (fn: () => void, ms: number, reducedFloorMs = 140): void => {
    const delay = context.reducedMotion ? Math.min(ms, reducedFloorMs) : ms;
    const id = window.setTimeout(() => {
      if (!disposed) fn();
    }, delay);
    timers.push(id);
  };

  const emitOnce = (res: ToyResolutionV7): void => {
    if (resolved || disposed) return;
    resolved = true;
    onResolve(res);
  };

  /**
   * Shared 2-Beat Studio Desk Lock-In & True-Answer Tally Flash orchestrator:
   *  - Beat 1: Warm 2700K Amber Lock-In (`160ms` normal; `600ms` pulsing heartbeat + `LOCKED IN...` when Clutch)
   *  - Beat 2: Radiant Emerald (`✓`) on true answer + Broadcast Vermilion (`✗`) on wrong pick (`290ms` / `300ms`)
   *  - Emits `emitOnce(res)` cleanly right at `~450ms` normal / `~900ms` clutch!
   */
  const runTwoBeatChoiceReveal = (opts: {
    containerEl: HTMLElement;
    chosenEl: HTMLElement;
    correctEl: HTMLElement | null;
    chosenTailSlot: HTMLElement | null;
    correctTailSlot: HTMLElement | null;
    isCorrect: boolean;
    sfx: TactileSfxEventV7;
    resolution: ToyResolutionV7;
    onBeat2Extra?: () => void;
  }): void => {
    if (resolved || locking || disposed) return;
    locking = true;
    opts.containerEl.classList.add('is-console-locked');
    opts.containerEl.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
      btn.disabled = true;
    });

    // Beat 1: Warm 2700K Amber Lock-In
    opts.chosenEl.classList.add('is-thrown', 'is-amber-lock');
    if (isClutch && !context.reducedMotion) {
      opts.chosenEl.classList.add('is-clutch-lock');
    }

    let lockBadgeEl: HTMLSpanElement | null = null;
    if (isClutch && opts.chosenTailSlot) {
      lockBadgeEl = document.createElement('span');
      lockBadgeEl.className = 'ws7-lock-badge';
      lockBadgeEl.textContent = 'LOCKED IN...';
      opts.chosenTailSlot.prepend(lockBadgeEl);
    }

    context.onLockInStart?.(isClutch);
    context.onTactileSfx?.(opts.sfx);

    const dramaticClutch = isClutch && !context.turboMode && !context.reducedMotion;
    const beat1Ms = dramaticClutch ? 950 : isClutch ? 160 : 160;
    const beat2Ms = dramaticClutch ? 280 : isClutch ? 240 : 290;

    scheduleReveal(
      () => {
        if (disposed || resolved) return;
        opts.chosenEl.classList.remove('is-amber-lock', 'is-clutch-lock');
        if (lockBadgeEl && lockBadgeEl.parentElement) {
          lockBadgeEl.remove();
        }

        const placeTallyBadge = (
          slot: HTMLElement | null,
          kind: 'correct' | 'wrong',
          label: string,
        ): void => {
          if (!slot) return;
          slot.querySelectorAll('.ws7-tally-badge, .ws7-lock-badge').forEach((n) => n.remove());
          const badge = document.createElement('span');
          badge.className = `ws7-tally-badge ${kind === 'correct' ? 'is-correct' : 'is-wrong'}`;
          badge.textContent = label;
          slot.prepend(badge);
        };

        if (opts.isCorrect) {
          opts.chosenEl.classList.add('is-reveal-correct');
          placeTallyBadge(opts.chosenTailSlot, 'correct', '✓');
        } else {
          opts.chosenEl.classList.add('is-reveal-wrong');
          placeTallyBadge(opts.chosenTailSlot, 'wrong', '✗');
          if (opts.correctEl && opts.correctEl !== opts.chosenEl) {
            opts.correctEl.classList.add('is-reveal-correct');
            placeTallyBadge(opts.correctTailSlot, 'correct', '✓');
          }
        }

        opts.onBeat2Extra?.();
        context.onRevealFlash?.(opts.isCorrect);

        scheduleReveal(
          () => {
            emitOnce(opts.resolution);
          },
          beat2Ms,
          160,
        );
      },
      beat1Ms,
      isClutch ? 220 : 100,
    );
  };

  // Lifeline handler hooks populated by each toy case below
  let fiftyFiftyPruned: readonly number[] | null = null;
  let applyFiftyFiftyImpl: () => readonly number[] = () => [];
  let showAudiencePollImpl: (percentages: readonly number[]) => void = () => {};

  const upsertLifelineRibbon = (kind: 'fifty' | 'poll', html: string): void => {
    const existing = root.querySelector(`.ws7-lifeline-ribbon[data-kind="${kind}"]`) as HTMLDivElement | null;
    if (existing) {
      existing.innerHTML = html;
      return;
    }
    const ribbon = document.createElement('div');
    ribbon.className = 'ws7-lifeline-ribbon';
    ribbon.dataset.kind = kind;
    ribbon.innerHTML = html;
    const prompt = root.querySelector('.ws7-showcase-prompt');
    if (prompt && prompt.nextSibling) {
      root.insertBefore(ribbon, prompt.nextSibling);
    } else if (prompt) {
      prompt.after(ribbon);
    } else {
      root.prepend(ribbon);
    }
  };

  const isInsideMonitorChassis = Boolean(container.closest('.ws7-question-chassis'));

  switch (toyId) {
    // ------------------------------------------------------------------------
    // 1. TOY_01_KNIFE_SWITCH — 10 DISTINCT 1966 VISUAL TV CARD STYLES!
    //    `CLASSIC_CUE` | `HEADLINE_BLANK` | `PICTURE_MONITOR` |
    //    `SPOT_THE_MYTH` | `BINARY_SPLIT` | `HIGHER_OR_LOWER` |
    //    `ODD_ONE_OUT` | `FINISH_THE_LINE` | `WHO_WHAT_AM_I` | `BEFORE_OR_AFTER`
    // ------------------------------------------------------------------------
    case 'TOY_01_KNIFE_SWITCH': {
      const cutIndices = new Set<number>();
      const padByChoiceIdx = new Map<number, HTMLButtonElement>();
      const tailByChoiceIdx = new Map<number, HTMLSpanElement>();
      const pollSlotByChoiceIdx = new Map<number, HTMLDivElement>();
      const visibleChoiceIndices: number[] = [];
      const twoPaddleMode = isTwoPaddleCardStyleV7(resolvedCardStyle);

      let optionsHostEl: HTMLElement;

      if (twoPaddleMode) {
        const isHighLow = resolvedCardStyle === 'HIGHER_OR_LOWER';
        const isBeforeAfter = resolvedCardStyle === 'BEFORE_OR_AFTER';
        const arena = document.createElement('div');
        arena.className = 'ws7-binary-arena ws7-knife-grid';
        root.appendChild(arena);
        optionsHostEl = arena;

        const foilIdx =
          clue.poisonedFixIdx !== clue.answerIdx
            ? clue.poisonedFixIdx
            : (((clue.answerIdx + 1) % 4) as 0 | 1 | 2 | 3);
        const trueOnLeft = (Math.abs(clue.qid) + clue.answerIdx) % 2 === 0;
        const pairIndices: readonly [number, number] = trueOnLeft
          ? [clue.answerIdx, foilIdx]
          : [foilIdx, clue.answerIdx];

        const sides: readonly ('left' | 'right')[] = ['left', 'right'];
        const leftLabel = isHighLow ? 'SIDE A' : isBeforeAfter ? 'PICK A' : 'CHOICE A';
        const rightLabel = isHighLow ? 'SIDE B' : isBeforeAfter ? 'PICK B' : 'CHOICE B';
        const centerToken = isHighLow ? 'OR' : 'VS';

        pairIndices.forEach((choiceIdx, pos) => {
          visibleChoiceIndices.push(choiceIdx);
          const side = sides[pos];
          const choiceText = clue.choices[choiceIdx];
          const leftTriSvg = '<svg width="9" height="10" viewBox="0 0 10 12" fill="currentColor" style="flex:0 0 auto;" aria-hidden="true"><polygon points="9,1 1,6 9,11"/></svg>';
          const rightTriSvg = '<svg width="9" height="10" viewBox="0 0 10 12" fill="currentColor" style="flex:0 0 auto;" aria-hidden="true"><polygon points="1,1 9,6 1,11"/></svg>';
          const sideTagHtml =
            side === 'left'
              ? `<span style="display:inline-flex;align-items:center;gap:5px;">${leftTriSvg}<span>${leftLabel}</span></span>`
              : `<span style="display:inline-flex;align-items:center;gap:5px;"><span>${rightLabel}</span>${rightTriSvg}</span>`;

          const pad = document.createElement('button');
          pad.type = 'button';
          pad.className = 'ws7-studio-pad ws7-knife-bay ws7-binary-paddle';
          pad.dataset.choiceIdx = String(choiceIdx);
          pad.dataset.padTone = side === 'left' ? '0' : '3';
          pad.dataset.side = side;
          if (/\S{13,}/.test(choiceText)) {
            pad.dataset.longWord = 'true';
          }
          if (!context.reducedMotion) {
            pad.dataset.animated = 'true';
            pad.style.animationDelay = `${pos * 45}ms`;
          }
          pad.setAttribute('aria-label', `${side === 'left' ? 'Left' : 'Right'} Choice: ${choiceText}`);
          pad.innerHTML = `
            <span class="ws7-binary-cap" aria-hidden="true">
              ${sideTagHtml}
            </span>
            <span class="ws7-pad-body">
              <span class="ws7-pad-label">${escHtml(choiceText)}</span>
              ${renderDiegeticChoiceOverlaysHtml(clue, choiceIdx, context)}
              <div class="ws7-poll-slot"></div>
            </span>
            <span class="ws7-pad-tail"><span class="ws7-pad-lamp" aria-hidden="true"></span></span>
          `;

          const tailEl = pad.querySelector('.ws7-pad-tail') as HTMLSpanElement;
          const pollSlot = pad.querySelector('.ws7-poll-slot') as HTMLDivElement;
          padByChoiceIdx.set(choiceIdx, pad);
          tailByChoiceIdx.set(choiceIdx, tailEl);
          pollSlotByChoiceIdx.set(choiceIdx, pollSlot);

          pad.addEventListener('pointerenter', (e: PointerEvent) => {
            if (e.pointerType === 'mouse' && !resolved && !locking && !disposed) {
              context.onTactileSfx?.('TICK');
            }
          });

          pad.addEventListener('click', (ev: MouseEvent) => {
            if (
              resolved ||
              locking ||
              disposed ||
              cutIndices.has(choiceIdx) ||
              !isInputArmed() ||
              (ev.detail > 0 && !sawFreshPointerDown)
            ) {
              return;
            }
            const res = buildChoiceResolution(clue, choiceIdx, 1.0);
            runTwoBeatChoiceReveal({
              containerEl: arena,
              chosenEl: pad,
              correctEl: padByChoiceIdx.get(clue.answerIdx) ?? null,
              chosenTailSlot: tailEl,
              correctTailSlot: tailByChoiceIdx.get(clue.answerIdx) ?? null,
              isCorrect: res.isCorrect,
              sfx: 'THROW_SNAP',
              resolution: res,
            });
          });

          arena.appendChild(pad);
          if (pos === 0) {
            const vsBadge = document.createElement('div');
            vsBadge.className = 'ws7-binary-vs';
            vsBadge.setAttribute('aria-hidden', 'true');
            vsBadge.textContent = centerToken;
            arena.appendChild(vsBadge);
          }
        });
      } else {
        // v11 Zero-Clutter Monitor: redundant STUDIO WIRE / FILL BLANK / ODD ONE OUT / FINISH THE LINE
        // divider bars purged above A/B/C/D; only Picture Monitor CRT renders its visual plate!
        let padsParent: HTMLElement = root;

        if (resolvedCardStyle === 'PICTURE_MONITOR') {
          const shell = document.createElement('div');
          shell.className = 'ws7-picture-shell';

          const plateResult = renderPictureMonitorPlateV10({
            qid: clue.qid,
            category: clue.category,
            stem: clue.stem,
            cardStyle: clue.cardStyle,
            choices: [...clue.choices],
            answer: clue.choices[clue.answerIdx],
          });
          const crt = document.createElement('div');
          crt.className = 'ws7-picture-crt';
          const chLabel = plateResult.isBespokeVisualPlate
            ? plateResult.deskLabel
            : (plateResult.deskSubtitle ?? PICTURE_MONITOR_CHANNEL_LABELS_V7[clue.category] ?? clue.category);
          const screenBadgeText = plateResult.isBespokeVisualPlate
            ? 'CH 6 · VISUAL PLATE'
            : 'CATEGORY DESK MONITOR';
          crt.innerHTML = `
            <div class="ws7-picture-screen">${plateResult.html}</div>
            <div class="ws7-picture-meta">
              <span class="ws7-picture-ch-tag"><span class="ws7-picture-onair-led" aria-hidden="true"></span>${escHtml(screenBadgeText)}<span class="ws7-picture-color-dots" aria-hidden="true"><i style="background:#00C4D4;"></i><i style="background:#FFD166;"></i><i style="background:#FF6B35;"></i><i style="background:#E6397A;"></i></span></span>
              <span class="ws7-picture-sub">${escHtml(chLabel)}</span>
            </div>
            <div class="ws7-picture-dials" aria-hidden="true">
              <span class="ws7-crt-knob"></span>
              <span class="ws7-crt-knob"></span>
            </div>
          `;
          shell.appendChild(crt);
          root.appendChild(shell);
          padsParent = shell;
        }

        const grid = document.createElement('div');
        grid.className = 'ws7-classic-pads-grid ws7-knife-grid';
        padsParent.appendChild(grid);
        optionsHostEl = grid;

        const hasLongUnbrokenWord = clue.choices.some((c) => /\S{15,}/.test(c));

        clue.choices.forEach((choiceText, idx) => {
          visibleChoiceIndices.push(idx);
          const letter = STUDIO_LETTERS_V7[idx] ?? String(idx + 1);
          const pad = document.createElement('button');
          pad.type = 'button';
          pad.className = 'ws7-studio-pad ws7-knife-bay';
          pad.dataset.choiceIdx = String(idx);
          pad.dataset.padTone = String(idx % 4);
          if (hasLongUnbrokenWord || /\S{15,}/.test(choiceText)) {
            pad.dataset.longWord = 'true';
          }
          if (!context.reducedMotion) {
            pad.dataset.animated = 'true';
            pad.style.animationDelay = `${idx * 32}ms`;
          }
          pad.setAttribute('aria-label', `Option ${letter}: ${choiceText}`);
          pad.innerHTML = `
            <span class="ws7-pad-medallion" aria-hidden="true">${letter}</span>
            <span class="ws7-pad-body">
              <span class="ws7-pad-label">${escHtml(choiceText)}</span>
              ${renderDiegeticChoiceOverlaysHtml(clue, idx, context)}
              <div class="ws7-poll-slot"></div>
            </span>
            <span class="ws7-pad-tail"><span class="ws7-pad-lamp" aria-hidden="true"></span></span>
          `;

          const tailEl = pad.querySelector('.ws7-pad-tail') as HTMLSpanElement;
          const pollSlot = pad.querySelector('.ws7-poll-slot') as HTMLDivElement;
          padByChoiceIdx.set(idx, pad);
          tailByChoiceIdx.set(idx, tailEl);
          pollSlotByChoiceIdx.set(idx, pollSlot);

          pad.addEventListener('pointerenter', (e: PointerEvent) => {
            if (e.pointerType === 'mouse' && !resolved && !locking && !disposed) {
              context.onTactileSfx?.('TICK');
            }
          });

          pad.addEventListener('click', (ev: MouseEvent) => {
            if (
              resolved ||
              locking ||
              disposed ||
              cutIndices.has(idx) ||
              !isInputArmed() ||
              (ev.detail > 0 && !sawFreshPointerDown)
            ) {
              return;
            }
            const res = buildChoiceResolution(clue, idx, 1.0);
            runTwoBeatChoiceReveal({
              containerEl: optionsHostEl,
              chosenEl: pad,
              correctEl: padByChoiceIdx.get(clue.answerIdx) ?? null,
              chosenTailSlot: tailEl,
              correctTailSlot: tailByChoiceIdx.get(clue.answerIdx) ?? null,
              isCorrect: res.isCorrect,
              sfx: 'THROW_SNAP',
              resolution: res,
            });
          });

          grid.appendChild(pad);
        });
      }

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const toCut = twoPaddleMode
          ? visibleChoiceIndices.filter((i) => i !== clue.answerIdx).slice(0, 1)
          : pickTwoWrongChoiceIndices(clue.answerIdx, clue, cutIndices);

        for (const idx of toCut) {
          cutIndices.add(idx);
          const pad = padByChoiceIdx.get(idx);
          if (pad) {
            pad.classList.add('is-fifty-cut');
            pad.disabled = true;
            pad.setAttribute('aria-disabled', 'true');
            appendFiftyStampToMeta(pad);
            const slot = pollSlotByChoiceIdx.get(idx);
            if (slot) {
              slot.classList.remove('is-visible');
              slot.innerHTML = '';
            }
          }
        }
        context.onTactileSfx?.('SHUTTER_CLACK');
        return toCut;
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const live = visibleChoiceIndices.filter((i) => !cutIndices.has(i));
        const normalized = normalizeLivePollPercentages(percentages, live);
        let maxPct = -1;
        normalized.forEach((v) => {
          if (v > maxPct) maxPct = v;
        });

        visibleChoiceIndices.forEach((idx) => {
          const slot = pollSlotByChoiceIdx.get(idx);
          if (!slot) return;
          if (cutIndices.has(idx)) {
            slot.classList.remove('is-visible');
            slot.innerHTML = '';
            return;
          }
          const pct = normalized.get(idx) ?? 0;
          slot.innerHTML = renderPollBarBadgeHtml(pct, pct === maxPct && maxPct > 0);
          slot.classList.add('is-visible');
        });
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 2. TOY_02_CONFIDENCE_PNEUMATIC: 1966 Double-or-Safe Wager Desk
    // ------------------------------------------------------------------------
    case 'TOY_02_CONFIDENCE_PNEUMATIC': {
      const pneuBanner = appendShowcasePromptBanner(
        root,
        'Pick SAFE 0.75× or BOLD 1.25×!',
      );
      const gaugeWrap = document.createElement('span');
      gaugeWrap.className = 'ws7-pneumatic-gauge';
      gaugeWrap.setAttribute('aria-hidden', 'true');
      gaugeWrap.innerHTML = `
        <svg width="42" height="22" viewBox="0 0 42 22">
          <path d="M5,19 A16,16 0 0,1 37,19" fill="#4F2917" stroke="#FFD166" stroke-width="2"/>
          <path d="M7,19 A14,14 0 0,1 21,5" fill="none" stroke="#00C2D6" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M21,5 A14,14 0 0,1 35,19" fill="none" stroke="#FF6738" stroke-width="3.2" stroke-linecap="round"/>
          <line class="ws7-pneumatic-gauge-needle" x1="21" y1="19" x2="21" y2="7" stroke="#FFFDF7" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="21" cy="19" r="3" fill="#FFD166"/>
        </svg>
      `;
      pneuBanner.appendChild(gaugeWrap);
      const gaugeNeedleEl = gaugeWrap.querySelector('.ws7-pneumatic-gauge-needle') as SVGLineElement | null;

      const rack = document.createElement('div');
      rack.className = 'ws7-pneumatic-rack';
      root.appendChild(rack);

      const actuaryBonusHint = context.dayJob === 'VEGAS_ACTUARY' ? ' +EV' : '';
      const cutIndices = new Set<number>();
      const rowEls: HTMLDivElement[] = [];
      const slipTailEls: HTMLDivElement[] = [];
      const pollSlots: HTMLDivElement[] = [];

      clue.choices.forEach((choiceText, idx) => {
        const row = document.createElement('div');
        row.className = 'ws7-pneumatic-row';
        row.dataset.choiceIdx = String(idx);

        const insuredBtn = document.createElement('button');
        insuredBtn.type = 'button';
        insuredBtn.className = 'ws7-pneumatic-port ws7-port-insured';
        insuredBtn.dataset.portKind = 'INSURED';
        insuredBtn.dataset.choiceIdx = String(idx);
        insuredBtn.innerHTML = `<span style="white-space:nowrap;">0.75×</span><span style="white-space:nowrap;">SAFE</span>`;

        const slip = document.createElement('div');
        slip.className = 'ws7-pneumatic-slip';
        slip.innerHTML = `
          <div class="ws7-choice-copy">${escHtml(choiceText)}</div>
          ${renderDiegeticChoiceOverlaysHtml(clue, idx, context)}
          <div class="ws7-poll-slot"></div>
          <div class="ws7-pneumatic-tail"></div>
        `;

        const spikeBtn = document.createElement('button');
        spikeBtn.type = 'button';
        spikeBtn.className = 'ws7-pneumatic-port ws7-port-spike';
        spikeBtn.dataset.portKind = 'SPIKE';
        spikeBtn.dataset.choiceIdx = String(idx);
        spikeBtn.innerHTML = `<span style="white-space:nowrap;">1.25×</span><span style="white-space:nowrap;">BOLD${actuaryBonusHint}</span>`;

        const slipTail = slip.querySelector('.ws7-pneumatic-tail') as HTMLDivElement;
        const pollSlot = slip.querySelector('.ws7-poll-slot') as HTMLDivElement;
        rowEls.push(row);
        slipTailEls.push(slipTail);
        pollSlots.push(pollSlot);

        const dispatch = (mult: 0.75 | 1.25, tag: string): void => {
          if (resolved || locking || disposed || cutIndices.has(idx) || !isInputArmed()) return;
          if (gaugeNeedleEl) {
            gaugeNeedleEl.style.transform = mult === 0.75 ? 'rotate(-50deg)' : 'rotate(54deg)';
          }
          const res = buildChoiceResolution(clue, idx, mult, `[${tag}]`);
          runTwoBeatChoiceReveal({
            containerEl: rack,
            chosenEl: row,
            correctEl: rowEls[clue.answerIdx] ?? null,
            chosenTailSlot: slipTail,
            correctTailSlot: slipTailEls[clue.answerIdx] ?? null,
            isCorrect: res.isCorrect,
            sfx: 'PNEUMATIC_THUNK',
            resolution: res,
          });
        };

        insuredBtn.addEventListener('click', () => dispatch(0.75, '0.75x SAFE'));
        spikeBtn.addEventListener('click', () => dispatch(1.25, '1.25x BOLD'));

        row.append(insuredBtn, slip, spikeBtn);
        rack.appendChild(row);
      });

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const toCut = pickTwoWrongChoiceIndices(clue.answerIdx, clue, cutIndices);
        for (const idx of toCut) {
          cutIndices.add(idx);
          const row = rowEls[idx];
          if (row) {
            row.classList.add('is-fifty-cut');
            row.querySelectorAll('button').forEach((b) => {
              b.disabled = true;
            });
            appendFiftyStampToMeta(row);
            pollSlots[idx].classList.remove('is-visible');
            pollSlots[idx].innerHTML = '';
          }
        }
        context.onTactileSfx?.('SHUTTER_CLACK');
        return toCut;
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const live = [0, 1, 2, 3].filter((i) => !cutIndices.has(i));
        const normalized = normalizeLivePollPercentages(percentages, live);
        let maxPct = -1;
        normalized.forEach((v) => {
          if (v > maxPct) maxPct = v;
        });
        [0, 1, 2, 3].forEach((idx) => {
          const slot = pollSlots[idx];
          if (cutIndices.has(idx)) {
            slot.classList.remove('is-visible');
            slot.innerHTML = '';
            return;
          }
          const pct = normalized.get(idx) ?? 0;
          slot.innerHTML = renderPollBarBadgeHtml(pct, pct === maxPct && maxPct > 0);
          slot.classList.add('is-visible');
        });
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 3. TOY_03_VERNIER_DIAL: *The Price Is Right* Living Color Range Dial
    //    60fps Spring-Damper Rotor + #11 Bulbs + 420ms Range Game Exact Reveal!
    // ------------------------------------------------------------------------
    case 'TOY_03_VERNIER_DIAL': {
      appendShowcasePromptBanner(root, 'Spin the Range Dial & tap LOCK IN!');

      const num = resolveNumericPayload(clue);
      const span = Math.max(1e-6, num.max - num.min);
      const step = num.step > 0 ? num.step : 1;
      const decimals = step < 1 ? (String(step).split('.')[1]?.length ?? 1) : 0;

      let currentVal = num.min + span * 0.5;
      currentVal = Math.min(num.max, Math.max(num.min, Math.round(currentVal / step) * step));

      const formatVal = (v: number): string =>
        formatNumericWithUnitV7(v.toFixed(decimals), num.unit ?? '');

      const valToDeg = (v: number): number => {
        const norm = Math.max(0, Math.min(1, (v - num.min) / span));
        return -140 + norm * 280;
      };

      const targetDialDeg = valToDeg(num.target);
      const tolOuterStartDeg = valToDeg(num.target - span * 0.18);
      const tolOuterEndDeg = valToDeg(num.target + span * 0.18);
      const tolInnerStartDeg = valToDeg(num.target - span * 0.08);
      const tolInnerEndDeg = valToDeg(num.target + span * 0.08);
      const targetRad = ((targetDialDeg - 90) * Math.PI) / 180;
      const exactMarkerX = 100 + Math.cos(targetRad) * 82;
      const exactMarkerY = 100 + Math.sin(targetRad) * 82;

      const layout = document.createElement('div');
      layout.className = 'ws7-vernier-layout';
      wrapInStudioConsolePlate(root, layout, 'TOY_03_VERNIER_DIAL');

      const wheelBox = document.createElement('div');
      wheelBox.className = 'ws7-vernier-wheel-box';

      const readoutCard = document.createElement('div');
      readoutCard.className = 'ws7-vernier-readout-card';

      const circumference = 2 * Math.PI * 92;
      const ticksSvg: string[] = [];
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const r1 = i % 5 === 0 ? 60 : 68;
        const r2 = 77;
        ticksSvg.push(
          `<line x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(100 + Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * r2).toFixed(1)}" y2="${(100 + Math.sin(a) * r2).toFixed(1)}" stroke="#141B29" stroke-width="${i % 5 === 0 ? 2.6 : 1.3}" stroke-linecap="round"/>`,
        );
      }

      // 17 Perimeter #11 Tungsten Marquee Bulbs across [-140deg .. +140deg]
      const bulbsSvg: string[] = [];
      const bulbCount = 17;
      for (let b = 0; b < bulbCount; b++) {
        const deg = -140 + (b / (bulbCount - 1)) * 280;
        const rad = ((deg - 90) * Math.PI) / 180;
        const bx = 100 + Math.cos(rad) * 89;
        const by = 100 + Math.sin(rad) * 89;
        bulbsSvg.push(
          `<circle class="ws7-dial-bulb" data-bulb-idx="${b}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.3" fill="#6E3B23" stroke="#241309" stroke-width="1"/>`,
        );
      }

      wheelBox.innerHTML = `
        <svg viewBox="0 0 200 200" width="100%" height="100%" style="display:block;overflow:visible;">
          <defs>
            <radialGradient id="ws7RangeDialCream" cx="46%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="68%" stop-color="#FFF4DA"/>
              <stop offset="100%" stop-color="#EBD7B2"/>
            </radialGradient>
            <filter id="ws7GoldMarkerGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.2" flood-color="#FFD166" flood-opacity="0.95"/>
            </filter>
          </defs>
          <!-- Living Color Bezel Halo + #11 Marquee Bulbs -->
          <circle cx="100" cy="100" r="95" fill="#3E2012" stroke="#D9A441" stroke-width="2.5"/>
          <circle class="ws7-dial-lock-arc" cx="100" cy="100" r="92" fill="none" stroke="#16A34A" stroke-width="6" stroke-linecap="round"
            stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${circumference.toFixed(1)}" transform="rotate(-90 100 100)"/>
          <g class="ws7-dial-bulbs">${bulbsSvg.join('')}</g>
          <!-- Top Atomic Tangerine Studio Pointer -->
          <polygon points="100,21 91,3 109,3" fill="#FF6738" stroke="#FFFDF7" stroke-width="1.6"/>
          <!-- Rotating 1966 Tricolor Studio Rotor -->
          <g class="ws7-dial-rotor" transform="rotate(0 100 100)">
            <circle cx="100" cy="100" r="80" fill="url(#ws7RangeDialCream)" stroke="#F4A91F" stroke-width="3.5"/>
            <path d="M100,100 L45,45 A78,78 0 0,1 155,45 Z" fill="#0096A6" fill-opacity="0.22"/>
            <path d="M100,100 L155,45 A78,78 0 0,1 171,131 Z" fill="#F4A91F" fill-opacity="0.25"/>
            ${ticksSvg.join('')}
            <!-- Sculpted Needle Arm & Hub -->
            <polygon points="100,26 95,94 105,94" fill="#FF6738"/>
            <circle cx="100" cy="40" r="9.5" fill="#FFFDF7" stroke="#FF6738" stroke-width="2.5"/>
            <circle cx="100" cy="100" r="22" fill="#3E2012" stroke="#FFD166" stroke-width="3"/>
            <circle cx="100" cy="100" r="8" fill="#00C2D6"/>
          </g>
          <!-- Curved Acrylic Crystal Specular Reflection -->
          <path d="M46,56 A68,68 0 0,1 146,48" fill="none" stroke="#FFFFFF" stroke-opacity="0.42" stroke-width="4" stroke-linecap="round" pointer-events="none"/>
          <!-- 50/50 Narrowed Range Zone Arc (hidden until lifeline triggered) -->
          <path class="ws7-dial-fifty-arc" d="" fill="none" stroke="#00E5FF" stroke-width="7.5" stroke-opacity="0" stroke-linecap="round"/>
          <!-- Audience Poll Crowd Estimate Pin (hidden until lifeline triggered) -->
          <g class="ws7-dial-poll-pin" opacity="0">
            <polygon points="100,8 93,20 107,20" fill="#00E5FF" stroke="#FFFFFF" stroke-width="1.4"/>
          </g>
          <!-- Price-Is-Right Range Game Reveal: Green Tolerance Band + Glowing Gold Exact Marker -->
          <g class="ws7-dial-reveal-group" opacity="0" style="transition:opacity 0.22s ease-out;">
            <path class="ws7-dial-tol-outer" d="${describeDialArcPath(100, 100, 82, tolOuterStartDeg, tolOuterEndDeg)}" fill="none" stroke="#4ADE80" stroke-width="10" stroke-opacity="0.62" stroke-linecap="round"/>
            <path class="ws7-dial-tol-inner" d="${describeDialArcPath(100, 100, 82, tolInnerStartDeg, tolInnerEndDeg)}" fill="none" stroke="#16A34A" stroke-width="10.5" stroke-linecap="round"/>
            <g class="ws7-dial-exact-marker" filter="url(#ws7GoldMarkerGlow)">
              <line x1="100" y1="100" x2="${exactMarkerX.toFixed(1)}" y2="${exactMarkerY.toFixed(1)}" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
              <circle cx="${exactMarkerX.toFixed(1)}" cy="${exactMarkerY.toFixed(1)}" r="8.2" fill="#FFD166" stroke="#FFFFFF" stroke-width="2.2"/>
              <circle cx="${exactMarkerX.toFixed(1)}" cy="${exactMarkerY.toFixed(1)}" r="3.2" fill="#1E140E"/>
            </g>
          </g>
        </svg>
      `;

      readoutCard.innerHTML = `
        <div class="ws7-dial-range-label" style="font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:800;color:#FFD166;letter-spacing:0.04em;text-align:center;">
          ${escHtml(formatNumericRangeWithUnitV7(num.min, num.max, num.unit ?? ''))}
        </div>
        <div class="ws7-dial-value ws7-dial-solari-plaque"></div>
        <div class="ws7-range-exact-pill"></div>
        <div class="ws7-dial-nudge-pair">
          <button type="button" class="ws7-step-nudge-btn" data-step-dir="-1" aria-label="Decrease value">−</button>
          <button type="button" class="ws7-step-nudge-btn" data-step-dir="1" aria-label="Increase value">+</button>
        </div>
        <button type="button" class="ws7-studio-lock-btn ws7-dial-lock-btn">LOCK IN!</button>
      `;

      layout.append(wheelBox, readoutCard);

      const rotorEl = wheelBox.querySelector('.ws7-dial-rotor') as SVGGElement;
      const lockArcEl = wheelBox.querySelector('.ws7-dial-lock-arc') as SVGCircleElement;
      const revealGroupEl = wheelBox.querySelector('.ws7-dial-reveal-group') as SVGGElement;
      const fiftyArcEl = wheelBox.querySelector('.ws7-dial-fifty-arc') as SVGPathElement;
      const pollPinEl = wheelBox.querySelector('.ws7-dial-poll-pin') as SVGGElement;
      const bulbEls = Array.from(wheelBox.querySelectorAll<SVGCircleElement>('.ws7-dial-bulb'));
      const valEl = readoutCard.querySelector('.ws7-dial-value') as HTMLDivElement;
      const exactPillEl = readoutCard.querySelector('.ws7-range-exact-pill') as HTMLDivElement;
      const lockBtn = readoutCard.querySelector('.ws7-dial-lock-btn') as HTMLButtonElement;
      const nudgeBtns = readoutCard.querySelectorAll<HTMLButtonElement>('.ws7-step-nudge-btn');

      // Damped Spring-Damper Rotor State
      const initialRatio = (currentVal - num.min) / span;
      let targetDeg = -140 + initialRatio * 280;
      let visualDeg = targetDeg;
      let velDeg = 0;
      let springRaf = 0;
      let lastSpringMs = 0;

      const applyRotorAngle = (deg: number): void => {
        rotorEl.setAttribute('transform', `rotate(${deg.toFixed(2)} 100 100)`);
        const norm = Math.max(0, Math.min(1, (deg + 140) / 280));
        const litCount = Math.round(norm * (bulbCount - 1));
        bulbEls.forEach((bEl, idx) => {
          const lit = idx <= litCount;
          bEl.setAttribute('fill', lit ? '#FFD166' : '#6E3B23');
          bEl.setAttribute('r', lit ? '3.8' : '3.1');
        });
      };

      const stepRotorSpring = (now: number): void => {
        if (disposed) return;
        const dt = Math.min(0.032, Math.max(0.001, (now - lastSpringMs) * 0.001));
        lastSpringMs = now;
        const force = (targetDeg - visualDeg) * 280;
        velDeg = (velDeg + force * dt) * Math.exp(-20 * dt);
        visualDeg += velDeg * dt;

        if (Math.abs(targetDeg - visualDeg) < 0.08 && Math.abs(velDeg) < 0.4) {
          visualDeg = targetDeg;
          velDeg = 0;
          applyRotorAngle(visualDeg);
          springRaf = 0;
          return;
        }
        applyRotorAngle(visualDeg);
        springRaf = requestAnimationFrame(stepRotorSpring);
      };

      const syncVisual = (immediate = false): void => {
        const ratio = (currentVal - num.min) / span;
        targetDeg = -140 + ratio * 280;
        valEl.textContent = formatVal(currentVal);
        if (!immediate && !context.reducedMotion) {
          valEl.classList.remove('is-detent-pop');
          void valEl.offsetWidth;
          valEl.classList.add('is-detent-pop');
        }
        if (immediate || context.reducedMotion) {
          visualDeg = targetDeg;
          velDeg = 0;
          applyRotorAngle(visualDeg);
          return;
        }
        if (!springRaf) {
          lastSpringMs = performance.now();
          springRaf = requestAnimationFrame(stepRotorSpring);
        }
      };
      syncVisual(true);
      cleanups.push(() => {
        if (springRaf) cancelAnimationFrame(springRaf);
      });

      let dragging = false;
      let lastAngle: number | null = null;
      let lastX = 0;
      dragResetHandlers.push(() => {
        dragging = false;
        lastAngle = null;
      });

      const commitDialSelection = (): void => {
        if (resolved || locking || disposed || !isInputArmed()) return;
        locking = true;
        context.onLockInStart?.(isClutch);
        context.onTactileSfx?.('THROW_SNAP');

        const errRatio = Math.abs(currentVal - num.target) / span;
        let accuracyRatio = 0;
        let chipMultiplier = 0;
        if (errRatio <= 0.08) {
          accuracyRatio = 1.0;
          chipMultiplier = 1.0;
        } else if (errRatio <= 0.18) {
          accuracyRatio = 0.6;
          chipMultiplier = 0.6;
        }
        const isHit = accuracyRatio > 0;

        // Animate Glowing Gold Exact-Answer Marker + Green Tolerance Band for 420ms!
        lockArcEl.style.stroke = isHit ? '#22C55E' : '#EF4444';
        lockArcEl.style.strokeDashoffset = '0';
        revealGroupEl.setAttribute('opacity', '1');
        lockBtn.disabled = true;
        lockBtn.textContent = isHit ? '✓ IN THE RANGE!' : '✗ OFF RANGE';
        lockBtn.style.background = isHit
          ? 'linear-gradient(180deg, #16A34A 0%, #0E7A3D 100%)'
          : 'linear-gradient(180deg, #DC2626 0%, #991B1B 100%)';

        exactPillEl.textContent = `★ EXACT: ${formatVal(num.target)}`;
        exactPillEl.className = `ws7-range-exact-pill ${isHit ? 'is-hit' : 'is-miss'}`;
        context.onRevealFlash?.(isHit);

        scheduleReveal(
          () => {
            emitOnce({
              isCorrect: isHit,
              accuracyRatio,
              chipMultiplier,
              chosenSummary: formatVal(currentVal),
              trueAnswerDisplay: formatVal(num.target),
              triggeredKlaxon: !isHit && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: false,
            });
          },
          420,
          240,
        );
      };

      nudgeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (resolved || locking || disposed || !isInputArmed()) return;
          const dir = Number(btn.dataset.stepDir ?? 1);
          const fineStep = Math.max(step, Number((span / 40).toFixed(decimals)) || step);
          const snapped = Math.round((currentVal + dir * fineStep) / step) * step;
          currentVal = Math.max(num.min, Math.min(num.max, Number(snapped.toFixed(decimals))));
          context.onTactileSfx?.('DETENT');
          syncVisual(false);
        });
      });

      lockBtn.addEventListener('click', commitDialSelection);

      const updateFromPointer = (clientX: number, clientY: number, snapDirectAngle: boolean): void => {
        const rect = wheelBox.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = clientX - cx;
        const dy = clientY - cy;
        const r = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        if (snapDirectAngle && r > 18) {
          let relDeg = ((angle + Math.PI * 0.5) * 180) / Math.PI;
          if (relDeg > 180) relDeg -= 360;
          if (relDeg < -180) relDeg += 360;
          const clampedRatio = Math.max(0, Math.min(1, (relDeg + 140) / 280));
          const stepped = Math.round((num.min + clampedRatio * span) / step) * step;
          currentVal = Math.max(num.min, Math.min(num.max, Number(stepped.toFixed(decimals))));
          lastAngle = angle;
          context.onTactileSfx?.('DETENT');
          syncVisual(false);
          return;
        }

        if (lastAngle !== null && r > 16) {
          let dAng = angle - lastAngle;
          if (dAng > Math.PI) dAng -= Math.PI * 2;
          if (dAng < -Math.PI) dAng += Math.PI * 2;
          const deltaVal = (dAng / ((280 * Math.PI) / 180)) * span;
          const next = Math.max(num.min, Math.min(num.max, currentVal + deltaVal));
          const snapped = Math.round(next / step) * step;
          if (snapped !== currentVal) {
            currentVal = Number(snapped.toFixed(decimals));
            context.onTactileSfx?.('DETENT');
            syncVisual(false);
          }
          lastAngle = angle;
        } else {
          const dxMove = clientX - lastX;
          const next = Math.max(num.min, Math.min(num.max, currentVal + (dxMove / 160) * span));
          const snapped = Math.round(next / step) * step;
          if (snapped !== currentVal) {
            currentVal = Number(snapped.toFixed(decimals));
            context.onTactileSfx?.('DETENT');
            syncVisual(false);
          }
        }
        lastX = clientX;
      };

      wheelBox.addEventListener('pointerdown', (e: PointerEvent) => {
        if (resolved || locking || disposed || !isInputArmed()) return;
        dragging = true;
        lastX = e.clientX;
        lastAngle = null;
        try {
          wheelBox.setPointerCapture(e.pointerId);
        } catch {
          // Synthetic test pointer safety
        }
        updateFromPointer(e.clientX, e.clientY, true);
      });

      wheelBox.addEventListener('pointermove', (e: PointerEvent) => {
        if (!dragging || resolved || locking || disposed) return;
        updateFromPointer(e.clientX, e.clientY, false);
      });

      const finishTurn = (e: PointerEvent): void => {
        if (!dragging || resolved || disposed) return;
        dragging = false;
        try {
          if (wheelBox.hasPointerCapture(e.pointerId)) {
            wheelBox.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Safe release
        }
      };

      wheelBox.addEventListener('pointerup', finishTurn);
      wheelBox.addEventListener('pointercancel', finishTurn);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const bias = ((Math.abs(clue.qid) % 5) - 2) * 0.04 * span;
        const low = Math.max(num.min, Math.round((num.target - span * 0.18 + bias) / step) * step);
        const high = Math.min(num.max, Math.round((num.target + span * 0.18 + bias) / step) * step);
        fiftyArcEl.setAttribute('d', describeDialArcPath(100, 100, 82, valToDeg(low), valToDeg(high)));
        fiftyArcEl.setAttribute('stroke-opacity', '0.88');
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">NARROW RANGE</span><span>TARGET ZONE: ${escHtml(formatVal(low))} – ${escHtml(formatVal(high))}</span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return [0, 1];
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const jitterSign = clue.qid % 2 === 0 ? 1 : -1;
        const crowdEst = Math.max(
          num.min,
          Math.min(num.max, Math.round((num.target + jitterSign * span * 0.045) / step) * step),
        );
        const confidence = Math.max(58, Math.min(88, Math.round(Math.max(...percentages, 68))));
        pollPinEl.setAttribute('transform', `rotate(${valToDeg(crowdEst).toFixed(1)} 100 100)`);
        pollPinEl.setAttribute('opacity', '1');
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL (${confidence}% CONSENSUS): AROUND <strong style="color:#FFD166;">${escHtml(formatVal(crowdEst))}</strong></span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 4. TOY_04_BALANCE_SCALE: Golden Studio Twin-Pan Scale
    // ------------------------------------------------------------------------
    case 'TOY_04_BALANCE_SCALE': {
      const bal = resolveBalancePayload(clue);
      const isCuratedBalanceClue = Boolean(clue.balance);
      const unitStr = bal.unit ? ` ${bal.unit}` : '';
      if (!isInsideMonitorChassis) {
        appendShowcasePromptBanner(
          root,
          isCuratedBalanceClue
            ? `Tap 2 Weights summing to ${bal.targetSum}${unitStr}, then tap LOCK IN!`
            : `Pair True Answer (60 G) + Counterweight (40 G) for 100 G, then LOCK IN!`,
        );
      }

      const selected: number[] = [];
      const cutWeights = new Set<number>();

      const stage = document.createElement('div');
      stage.className = 'ws7-scale-svg-wrap';
      const wrapper = document.createElement('div');
      wrapper.className = 'ws7-scale-stage';

      stage.innerHTML = `
        <svg viewBox="0 0 420 124" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ws12ScaleBrassPost" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#B8760E"/>
              <stop offset="35%" stop-color="#FFE48F"/>
              <stop offset="68%" stop-color="#F2A922"/>
              <stop offset="100%" stop-color="#8F5605"/>
            </linearGradient>
            <linearGradient id="ws12ScaleBrassBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FFF5C8"/>
              <stop offset="48%" stop-color="#F4A91F"/>
              <stop offset="100%" stop-color="#9A5D06"/>
            </linearGradient>
            <linearGradient id="ws12ScaleBrassPan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF2BD"/>
              <stop offset="52%" stop-color="#E89D19"/>
              <stop offset="100%" stop-color="#8A4E04"/>
            </linearGradient>
          </defs>
          <path d="M178,26 A38,38 0 0,1 242,26" fill="none" stroke="#FFF6E3" stroke-width="2.2" stroke-opacity="0.65"/>
          <path d="M203,11 A38,38 0 0,1 217,11" fill="none" stroke="#2ECC71" stroke-width="4.8" stroke-linecap="round"/>
          <line x1="186" y1="21" x2="190" y2="25" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="195" y1="15" x2="198" y2="20" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="210" y1="6" x2="210" y2="14" stroke="#7EF2AD" stroke-width="2.4"/>
          <line x1="225" y1="15" x2="222" y2="20" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="234" y1="21" x2="230" y2="25" stroke="#FFD166" stroke-width="1.6"/>
          <!-- Turned 24K Brass Pillar & Stepped Pedestal Base -->
          <polygon points="196,104 224,104 215,34 205,34" fill="url(#ws12ScaleBrassPost)" stroke="#5C301B" stroke-width="1.3"/>
          <ellipse cx="210" cy="64" rx="8.5" ry="3" fill="#FFF3C4" stroke="#8F5605" stroke-width="1"/>
          <rect x="172" y="102" width="76" height="6.5" rx="3.2" fill="url(#ws12ScaleBrassBeam)" stroke="#5C301B" stroke-width="1.2"/>
          <rect x="154" y="108" width="112" height="9" rx="4.5" fill="#5C301B" stroke="#FFD166" stroke-width="1.4"/>
          <rect x="164" y="110" width="92" height="4" rx="2" fill="#0096A6" opacity="0.88"/>
          <!-- Sculpted Brass Balance Beam, Hanging Chains & Dished Brass Pans -->
          <g class="ws7-scale-beam" transform="rotate(-12 210 38)">
            <path d="M62,38 Q136,30 210,35 Q284,30 358,38 L354,43 Q284,37 210,41 Q136,37 66,43 Z" fill="url(#ws12ScaleBrassBeam)" stroke="#5C301B" stroke-width="1.2"/>
            <circle cx="84" cy="39" r="4.2" fill="#FFF3C4" stroke="#5C301B" stroke-width="1.2"/>
            <circle cx="336" cy="39" r="4.2" fill="#FFF3C4" stroke="#5C301B" stroke-width="1.2"/>
            <polygon class="ws7-scale-needle" points="210,10 205.5,36 214.5,36" fill="#FF6738" stroke="#FFFDF7" stroke-width="0.9"/>
            <circle cx="210" cy="38" r="6.8" fill="url(#ws12ScaleBrassPan)" stroke="#3E2012" stroke-width="1.6"/>
            <circle cx="210" cy="38" r="2.6" fill="#0096A6"/>
            <circle class="ws7-scale-eq-halo" cx="210" cy="38" r="13.5" fill="none" stroke="#22C55E" stroke-width="3" stroke-opacity="0"/>
            <g class="ws7-left-pan-plumb" transform="rotate(12 84 38)">
              <circle cx="84" cy="43" r="2.6" fill="none" stroke="#FFE48F" stroke-width="1.5"/>
              <line x1="83" y1="45" x2="52" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="85" y1="45" x2="116" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="84" y1="45" x2="84" y2="83" stroke="#D99018" stroke-width="1.3" stroke-dasharray="2.6 2"/>
              <rect x="36" y="54" width="96" height="26" rx="7" fill="#FF6738" stroke="#FFFDF7" stroke-width="1.3"/>
              <text x="84" y="72" text-anchor="middle" fill="#FFFDF7" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">GOAL ${bal.targetSum}</text>
              <path d="M38,82 Q84,96 130,82 L124,79 Q84,89 44,79 Z" fill="url(#ws12ScaleBrassPan)" stroke="#5C301B" stroke-width="1.2"/>
              <ellipse cx="84" cy="81" rx="44" ry="3.2" fill="none" stroke="#FFF6D6" stroke-width="1.1"/>
            </g>
            <g class="ws7-right-pan-plumb" transform="rotate(12 336 38)">
              <circle cx="336" cy="43" r="2.6" fill="none" stroke="#FFE48F" stroke-width="1.5"/>
              <line x1="335" y1="45" x2="304" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="337" y1="45" x2="368" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="336" y1="45" x2="336" y2="83" stroke="#D99018" stroke-width="1.3" stroke-dasharray="2.6 2"/>
              <rect class="ws7-right-pan-badge" x="288" y="54" width="96" height="26" rx="7" fill="#0096A6" stroke="#FFFDF7" stroke-width="1.3"/>
              <text class="ws7-right-pan-sum" x="336" y="72" text-anchor="middle" fill="#FFFDF7" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">SUM 0</text>
              <path d="M290,82 Q336,96 382,82 L376,79 Q336,89 296,79 Z" fill="url(#ws12ScaleBrassPan)" stroke="#5C301B" stroke-width="1.2"/>
              <ellipse cx="336" cy="81" rx="44" ry="3.2" fill="none" stroke="#FFF6D6" stroke-width="1.1"/>
            </g>
          </g>
        </svg>
      `;

      const rack = document.createElement('div');
      rack.className = 'ws7-weights-rack';

      const beamEl = stage.querySelector('.ws7-scale-beam') as SVGGElement;
      const leftPlumbEl = stage.querySelector('.ws7-left-pan-plumb') as SVGGElement;
      const rightPlumbEl = stage.querySelector('.ws7-right-pan-plumb') as SVGGElement;
      const needleEl = stage.querySelector('.ws7-scale-needle') as SVGPolygonElement;
      const eqHaloEl = stage.querySelector('.ws7-scale-eq-halo') as SVGCircleElement | null;
      const rightBadgeEl = stage.querySelector('.ws7-right-pan-badge') as SVGRectElement;
      const panSumEl = stage.querySelector('.ws7-right-pan-sum') as SVGTextElement;
      const weightBtns: HTMLButtonElement[] = [];

      let targetBeamDeg = -12;
      let curBeamDeg = -12;
      let beamVel = 0;
      let beamRaf = 0;
      let lastBeamMs = 0;

      const applyBeamAngle = (deg: number): void => {
        beamEl.setAttribute('transform', `rotate(${deg.toFixed(2)} 210 38)`);
        leftPlumbEl.setAttribute('transform', `rotate(${(-deg).toFixed(2)} 84 38)`);
        rightPlumbEl.setAttribute('transform', `rotate(${(-deg).toFixed(2)} 336 38)`);
        const balanced = Math.abs(deg) < 1.2;
        needleEl.setAttribute('fill', balanced ? '#2ECC71' : '#FF6738');
        rightBadgeEl.setAttribute('fill', balanced ? '#16A34A' : '#0096A6');
        eqHaloEl?.setAttribute('stroke-opacity', balanced ? '0.92' : '0');
      };

      const stepBeamSpring = (now: number): void => {
        if (disposed) return;
        const dt = Math.min(0.032, Math.max(0.001, (now - lastBeamMs) * 0.001));
        lastBeamMs = now;
        const accel = (targetBeamDeg - curBeamDeg) * 150;
        beamVel = (beamVel + accel * dt) * Math.exp(-11 * dt);
        curBeamDeg += beamVel * dt;

        if (Math.abs(targetBeamDeg - curBeamDeg) < 0.05 && Math.abs(beamVel) < 0.2) {
          curBeamDeg = targetBeamDeg;
          beamVel = 0;
          applyBeamAngle(curBeamDeg);
          beamRaf = 0;
          return;
        }
        applyBeamAngle(curBeamDeg);
        beamRaf = requestAnimationFrame(stepBeamSpring);
      };

      cleanups.push(() => {
        if (beamRaf) cancelAnimationFrame(beamRaf);
      });

      const formatWeightBadge = (val: number, revealed: boolean): string => {
        const suffix = bal.unit ? ` ${escHtml(bal.unit)}` : '';
        return revealed ? `${val}${suffix}` : `?${suffix}`;
      };

      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'ws7-studio-lock-btn';
      lockBtn.dataset.action = 'balance-lock';
      lockBtn.disabled = true;
      lockBtn.textContent = 'PICK 2 WEIGHTS';

      const commitBalanceLock = (): void => {
        if (resolved || locking || disposed || selected.length !== 2 || !isInputArmed()) {
          return;
        }
        locking = true;
        lockBtn.disabled = true;
        const sum = selected.reduce((acc, idx) => acc + bal.weights[idx].value, 0);
        const isExact =
          Math.abs(sum - bal.targetSum) < 0.01 ||
          (selected.includes(bal.validPair[0]) && selected.includes(bal.validPair[1]));
        const chosenLabels = `${bal.weights[selected[0]].label} + ${bal.weights[selected[1]].label} (${sum}${bal.unit ? ` ${bal.unit}` : ''})`;
        const trueLabels = `${bal.weights[bal.validPair[0]].label} + ${bal.weights[bal.validPair[1]].label} (${bal.targetSum}${bal.unit ? ` ${bal.unit}` : ''})`;
        context.onLockInStart?.(isClutch);

        // Highlight the true pair in Radiant Emerald (✓) & any wrong picks in Broadcast Vermilion (✗)!
        const validPairSet = new Set<number>(bal.validPair);
        weightBtns.forEach((btn, idx) => {
          btn.disabled = true;
          const badgeEl = btn.querySelector('.ws7-weight-val-badge');
          if (badgeEl) {
            badgeEl.innerHTML = formatWeightBadge(bal.weights[idx].value, true);
          }
          if (isExact && selected.includes(idx)) {
            btn.classList.add('is-reveal-correct');
          } else if (!isExact && validPairSet.has(idx)) {
            btn.classList.add('is-reveal-correct');
          } else if (!isExact && selected.includes(idx)) {
            btn.classList.add('is-reveal-wrong');
          }
        });
        if (isExact) {
          panSumEl.textContent = `✓ ${sum}`;
          lockBtn.textContent = `✓ BALANCED (${sum}${unitStr})`;
        } else {
          lockBtn.textContent = `✗ ${sum}${unitStr} (GOAL ${bal.targetSum}${unitStr})`;
        }
        context.onRevealFlash?.(isExact);

        scheduleReveal(
          () => {
            emitOnce({
              isCorrect: isExact,
              accuracyRatio: isExact ? 1.0 : 0.0,
              chipMultiplier: isExact ? 1.0 : 0.0,
              chosenSummary: chosenLabels,
              trueAnswerDisplay: trueLabels,
              triggeredKlaxon: !isExact && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: false,
            });
          },
          420,
          220,
        );
      };

      const updateScale = (): void => {
        const sum = selected.reduce((acc, idx) => acc + bal.weights[idx].value, 0);
        panSumEl.textContent = `SUM ${sum}`;
        const diff = sum - bal.targetSum;
        targetBeamDeg = Math.max(-14, Math.min(14, (diff / Math.max(1, bal.targetSum)) * 26));
        if (context.reducedMotion) {
          curBeamDeg = targetBeamDeg;
          applyBeamAngle(curBeamDeg);
        } else if (!beamRaf) {
          lastBeamMs = performance.now();
          beamRaf = requestAnimationFrame(stepBeamSpring);
        }

        weightBtns.forEach((btn, idx) => {
          const isSelected = selected.includes(idx);
          btn.classList.toggle('is-on-pan', isSelected);
          // CRITICAL E2E GUARDRAIL: Disable all unselected non-pan weights when 2 weights are on the pan
          // while keeping the 2 `.is-on-pan` weights clickable to remove/swap!
          btn.disabled =
            locking ||
            resolved ||
            cutWeights.has(idx) ||
            (selected.length >= 2 && !isSelected);
          const badgeEl = btn.querySelector('.ws7-weight-val-badge');
          if (badgeEl) {
            badgeEl.innerHTML = formatWeightBadge(bal.weights[idx].value, true);
          }
        });

        if (selected.length === 2) {
          lockBtn.disabled = locking || resolved;
          lockBtn.textContent = `LOCK IN! (${sum}${unitStr})`;
        } else {
          lockBtn.disabled = true;
          const remaining = 2 - selected.length;
          lockBtn.textContent = remaining === 1 ? 'PICK 1 MORE WEIGHT' : 'PICK 2 WEIGHTS';
        }
      };

      lockBtn.addEventListener('click', () => {
        commitBalanceLock();
      });

      bal.weights.forEach((w, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws7-brass-weight';
        btn.dataset.weightIdx = String(idx);
        btn.innerHTML = `
          <span class="ws7-weight-val-badge" style="font-family:var(--ws7-toy-caps);font-size:15px;font-weight:900;line-height:1.12;">${formatWeightBadge(w.value, true)}</span>
          <span style="font-size:14.5px;font-weight:700;line-height:1.15;margin-top:2px;overflow-wrap:break-word;">${escHtml(w.label)}</span>
        `;
        btn.addEventListener('click', () => {
          const pos = selected.indexOf(idx);
          const isAlreadyOnPan = pos >= 0;
          if (
            resolved ||
            locking ||
            disposed ||
            cutWeights.has(idx) ||
            (!isAlreadyOnPan && selected.length >= 2) ||
            !isInputArmed()
          ) {
            return;
          }
          if (isAlreadyOnPan) {
            selected.splice(pos, 1);
          } else {
            selected.push(idx);
          }
          context.onTactileSfx?.('TICK');
          updateScale();
        });
        weightBtns.push(btn);
        rack.appendChild(btn);
      });

      wrapper.append(stage, rack, lockBtn);
      wrapInStudioConsolePlate(root, wrapper, 'TOY_04_BALANCE_SCALE');

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const validSet = new Set<number>(bal.validPair);
        const decoys = [0, 1, 2, 3, 4].filter((i) => !validSet.has(i) && !cutWeights.has(i)).slice(0, 2);
        for (const idx of decoys) {
          cutWeights.add(idx);
          const selPos = selected.indexOf(idx);
          if (selPos >= 0) selected.splice(selPos, 1);
          const btn = weightBtns[idx];
          if (btn) {
            btn.classList.add('is-fifty-cut');
            btn.disabled = true;
            appendFiftyStampToMeta(btn);
          }
        }
        updateScale();
        context.onTactileSfx?.('SHUTTER_CLACK');
        return decoys;
      };

      showAudiencePollImpl = () => {
        if (resolved || locking || disposed) return;
        const a = bal.weights[bal.validPair[0]];
        const b = bal.weights[bal.validPair[1]];
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: CROWD FAVORS <strong style="color:#FFD166;">${escHtml(a.label)} (${a.value})</strong> + PARTNER TO HIT ${bal.targetSum}${escHtml(unitStr)}!</span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 5. TOY_05_RELIEF_GLOBE_3D: 1966 Mid-Century World Atlas Studio Globe
    // ------------------------------------------------------------------------
    case 'TOY_05_RELIEF_GLOBE_3D': {
      appendShowcasePromptBanner(root, 'Tap the Globe OR rotate & tap LOCK PIN!');

      const geo = resolveGeoPayload(clue);
      const cradleFrame = document.createElement('div');
      cradleFrame.className = 'ws7-globe-cradle-frame';
      const globeHost = document.createElement('div');
      globeHost.style.cssText = 'width:100%;height:100%;border-radius:11px;overflow:hidden;';
      cradleFrame.appendChild(globeHost);
      root.appendChild(cradleFrame);

      const lockBar = document.createElement('div');
      lockBar.className = 'ws7-globe-lock-bar';
      const lockHint = document.createElement('span');
      lockHint.className = 'ws7-globe-lock-hint';
      lockHint.textContent = 'Drag to spin · Tap target or press Lock Pin';
      const lockPinBtn = document.createElement('button');
      lockPinBtn.type = 'button';
      lockPinBtn.className = 'ws7-globe-lock-btn';
      lockPinBtn.textContent = '📍 LOCK PIN';
      lockBar.append(lockHint, lockPinBtn);
      root.appendChild(lockBar);

      const globe = mountReliefGlobeContraptionV7(globeHost, {
        targetLat: geo.lat,
        targetLng: geo.lng,
        landmarkLabel: geo.landmarkLabel,
        regionHint: geo.regionHint,
        reducedMotion: context.reducedMotion,
        confirmLockMs: 280,
        revealDwellMs: 360,
        onPinPlanted: () => {
          lockPinBtn.disabled = true;
          lockPinBtn.textContent = 'LOCKING...';
          context.onLockInStart?.(isClutch);
          context.onTactileSfx?.('PIN_PLANT');
        },
        onLock: (result) => {
          lockPinBtn.disabled = true;
          const isHit = result.accuracyRatio > 0;
          context.onRevealFlash?.(isHit);
          emitOnce({
            isCorrect: isHit,
            accuracyRatio: result.accuracyRatio,
            chipMultiplier: result.chipMultiplier,
            chosenSummary: `${result.distanceKm} KM from ${geo.landmarkLabel}`,
            trueAnswerDisplay: geo.landmarkLabel,
            triggeredKlaxon: !isHit && Boolean(clue.isKlaxonMyth),
            fellForPoisonedFix: false,
          });
        },
      });
      lockPinBtn.addEventListener('click', () => {
        if (resolved || disposed || lockPinBtn.disabled) return;
        globe.lockPinAtCenter();
      });
      cleanups.push(() => globe.dispose());

      applyFiftyFiftyImpl = () => {
        if (resolved || disposed) return [];
        const ns = geo.lat >= 0 ? 'NORTHERN' : 'SOUTHERN';
        const ew = geo.lng >= 0 ? 'EASTERN' : 'WESTERN';
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">HEMISPHERE LOCK</span><span>${ns}-${ew} · ${escHtml(geo.regionHint)}</span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return [0, 1];
      };

      showAudiencePollImpl = () => {
        if (resolved || disposed) return;
        const latRounded = Math.round(geo.lat / 5) * 5;
        const lngRounded = Math.round(geo.lng / 5) * 5;
        const latStr = `${Math.abs(latRounded)}°${latRounded >= 0 ? 'N' : 'S'}`;
        const lngStr = `${Math.abs(lngRounded)}°${lngRounded >= 0 ? 'E' : 'W'}`;
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: CROWD PINS CLUSTER NEAR <strong style="color:#FFD166;">${latStr}, ${lngStr}</strong> (${escHtml(geo.regionHint)})</span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 6. TOY_06_FUSE_WIRE_SNIPPER: Studio Cable Cutout + Bank Cash Lever
    // ------------------------------------------------------------------------
    case 'TOY_06_FUSE_WIRE_SNIPPER': {
      appendShowcasePromptBanner(root, 'Cut wrong Studio Cables for 1.5× — or tap BANK CASH!');

      const snippedSet = new Set<number>();
      const wireColors = ['#FF6738', '#0096A6', '#1E56C5', '#E63B7A'];

      const layout = document.createElement('div');
      layout.className = 'ws7-fuse-layout';

      const wiresCol = document.createElement('div');
      wiresCol.className = 'ws7-fuse-wires-col';

      const bailoutBtn = document.createElement('button');
      bailoutBtn.type = 'button';
      bailoutBtn.className = 'ws7-bailout-latch';
      bailoutBtn.disabled = true;

      const wireBtns: HTMLButtonElement[] = [];
      const wireTails: HTMLSpanElement[] = [];
      const wirePollSlots: HTMLDivElement[] = [];
      const updateWireFns: Array<(cut: boolean, withFiftyStamp?: boolean) => void> = [];

      const syncBailout = (): void => {
        const count = snippedSet.size;
        const mult = count === 1 ? 0.85 : count === 2 ? 1.15 : 0;
        if (count >= 1 && count <= 2) {
          bailoutBtn.disabled = false;
          bailoutBtn.classList.add('is-armed');
          bailoutBtn.innerHTML = `
            <span style="font-size:14.5px;">BANK CASH!</span>
            <span style="font-size:20px;font-weight:900;">${mult.toFixed(2)}×</span>
            <span style="font-size:14.5px;">SAFE LOCK</span>
          `;
        } else {
          bailoutBtn.disabled = true;
          bailoutBtn.classList.remove('is-armed');
          bailoutBtn.innerHTML = `
            <span style="font-size:14.5px;color:#FFD166;">BANK CASH</span>
            <span style="font-size:14.5px;">CUT 1 WRONG FIRST</span>
          `;
        }
      };
      syncBailout();

      clue.choices.forEach((choiceText, idx) => {
        const wireBtn = document.createElement('button');
        wireBtn.type = 'button';
        wireBtn.className = 'ws7-fuse-wire-btn ws7-cream-plaque';
        wireBtn.dataset.wireIdx = String(idx);
        wireBtn.dataset.choiceIdx = String(idx);
        const wireHex = wireColors[idx % wireColors.length];

        const renderWireGraphic = (cut: boolean, spark = false): string => {
          const leftPost = `
            <rect x="1" y="6" width="10" height="16" rx="2.5" fill="#5C301B" stroke="#D99B26" stroke-width="1"/>
            <circle cx="6" cy="14" r="4.8" fill="#F4A91F" stroke="#1E140E" stroke-width="1.2"/>
            <line x1="3.6" y1="11.6" x2="8.4" y2="16.4" stroke="#1E140E" stroke-width="1.3"/>
            <rect x="10.5" y="10" width="4" height="8" rx="1" fill="#FFE082" stroke="#5C301B" stroke-width="0.9"/>
          `;
          const rightPost = `
            <rect x="47.5" y="10" width="4" height="8" rx="1" fill="#FFE082" stroke="#5C301B" stroke-width="0.9"/>
            <rect x="51" y="6" width="10" height="16" rx="2.5" fill="#5C301B" stroke="#D99B26" stroke-width="1"/>
            <circle cx="56" cy="14" r="4.8" fill="#F4A91F" stroke="#1E140E" stroke-width="1.2"/>
            <line x1="53.6" y1="16.4" x2="58.4" y2="11.6" stroke="#1E140E" stroke-width="1.3"/>
          `;
          if (cut) {
            return `<svg width="62" height="28" viewBox="0 0 62 28" style="overflow:visible;" aria-hidden="true">
                ${leftPost}
                <!-- Parted braided cloth jacket + splayed copper conductor strands -->
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="#1E140E" stroke-width="7.2" stroke-linecap="round"/>
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="${wireHex}" stroke-width="5.2" stroke-linecap="round"/>
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="#FFF6E3" stroke-opacity="0.58" stroke-width="1.6" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
                <line x1="24" y1="18" x2="27.5" y2="21.5" stroke="#FFB347" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="24" y1="18" x2="28" y2="17" stroke="#FFD166" stroke-width="1.4" stroke-linecap="round"/>

                <path d="M48,14 Q43,22 38,10" fill="none" stroke="#1E140E" stroke-width="7.2" stroke-linecap="round"/>
                <path d="M48,14 Q43,22 38,10" fill="none" stroke="${wireHex}" stroke-width="5.2" stroke-linecap="round"/>
                <path d="M48,14 Q43,22 38,10" fill="none" stroke="#FFF6E3" stroke-opacity="0.58" stroke-width="1.6" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
                <line x1="38" y1="10" x2="34.5" y2="6.5" stroke="#FFB347" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="38" y1="10" x2="34" y2="11" stroke="#FFD166" stroke-width="1.4" stroke-linecap="round"/>
                <circle cx="31" cy="14" r="2.6" fill="#FFD166"/>
                ${
                  spark && !context.reducedMotion
                    ? `<g class="ws7-wire-spark-burst">
                        <polyline points="26,18 29,11 33,17 36,10" fill="none" stroke="#00E5FF" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
                        <line x1="31" y1="2" x2="31" y2="8" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="31" y1="20" x2="31" y2="26" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="21" y1="6" x2="26" y2="10" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>
                        <line x1="36" y1="18" x2="41" y2="22" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>
                        <line x1="41" y1="6" x2="36" y2="10" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
                        <line x1="26" y1="18" x2="21" y2="22" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="31" cy="14" r="5.6" fill="#FFFDF7" fill-opacity="0.88"/>
                      </g>`
                    : ''
                }
                ${rightPost}
              </svg>`;
          }
          return `<svg width="62" height="28" viewBox="0 0 62 28" aria-hidden="true">
            ${leftPost}
            <!-- Intact braided cloth-insulated studio cable -->
            <line x1="14" y1="14" x2="48" y2="14" stroke="#1E140E" stroke-width="7.8" stroke-linecap="round"/>
            <line x1="14" y1="14" x2="48" y2="14" stroke="${wireHex}" stroke-width="5.8" stroke-linecap="round"/>
            <line x1="15" y1="14" x2="47" y2="14" stroke="#FFF6E3" stroke-opacity="0.52" stroke-width="3.8" stroke-dasharray="2.2 3.2"/>
            <line x1="15" y1="12.1" x2="47" y2="12.1" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round"/>
            ${rightPost}
          </svg>`;
        };

        wireBtn.innerHTML = `
          <div class="ws7-wire-svg-host" style="flex:0 0 62px;display:flex;align-items:center;">${renderWireGraphic(false)}</div>
          <div class="ws7-pad-body" style="flex:1 1 auto;min-width:0;">
            <div class="ws7-choice-copy">${escHtml(choiceText)}</div>
            ${renderDiegeticChoiceOverlaysHtml(clue, idx, context)}
            <div class="ws7-poll-slot"></div>
          </div>
          <span class="ws7-pad-tail"></span>
        `;

        const svgHost = wireBtn.querySelector('.ws7-wire-svg-host') as HTMLDivElement;
        const tailEl = wireBtn.querySelector('.ws7-pad-tail') as HTMLSpanElement;
        const pollSlot = wireBtn.querySelector('.ws7-poll-slot') as HTMLDivElement;

        const updateWireVisual = (cut: boolean, withFiftyStamp = false): void => {
          svgHost.innerHTML = renderWireGraphic(cut, cut && !withFiftyStamp);
          if (cut) {
            wireBtn.classList.add('is-snipped');
          }
          if (withFiftyStamp) {
            wireBtn.classList.add('is-fifty-cut');
            wireBtn.disabled = true;
            appendFiftyStampToMeta(wireBtn);
            pollSlot.classList.remove('is-visible');
            pollSlot.innerHTML = '';
          }
        };

        wireBtns.push(wireBtn);
        wireTails.push(tailEl);
        wirePollSlots.push(pollSlot);
        updateWireFns.push(updateWireVisual);

        wireBtn.addEventListener('click', () => {
          if (resolved || locking || disposed || snippedSet.has(idx) || !isInputArmed()) return;
          updateWireVisual(true);

          if (idx === clue.answerIdx) {
            runTwoBeatChoiceReveal({
              containerEl: layout,
              chosenEl: wireBtn,
              correctEl: wireBtns[clue.answerIdx] ?? null,
              chosenTailSlot: tailEl,
              correctTailSlot: wireTails[clue.answerIdx] ?? null,
              isCorrect: false,
              sfx: 'WIRE_SNIP',
              resolution: {
                isCorrect: false,
                accuracyRatio: 0.0,
                chipMultiplier: 0.0,
                chosenSummary: `Cut true cable: ${choiceText}`,
                trueAnswerDisplay: clue.choices[clue.answerIdx],
                triggeredKlaxon: Boolean(clue.isKlaxonMyth),
                fellForPoisonedFix: false,
              },
            });
            return;
          }

          context.onTactileSfx?.('WIRE_SNIP');
          snippedSet.add(idx);
          if (snippedSet.size >= 3) {
            const trueWire = wireBtns[clue.answerIdx];
            runTwoBeatChoiceReveal({
              containerEl: layout,
              chosenEl: trueWire,
              correctEl: trueWire,
              chosenTailSlot: wireTails[clue.answerIdx] ?? null,
              correctTailSlot: wireTails[clue.answerIdx] ?? null,
              isCorrect: true,
              sfx: 'THROW_SNAP',
              resolution: {
                isCorrect: true,
                accuracyRatio: 1.0,
                chipMultiplier: 1.5,
                chosenSummary: `Isolated ${clue.choices[clue.answerIdx]} (1.50×)`,
                trueAnswerDisplay: clue.choices[clue.answerIdx],
                triggeredKlaxon: false,
                fellForPoisonedFix: false,
              },
            });
          } else {
            syncBailout();
          }
        });

        wiresCol.appendChild(wireBtn);
      });

      bailoutBtn.addEventListener('click', () => {
        if (resolved || locking || disposed || snippedSet.size === 0 || !isInputArmed()) return;
        const mult = snippedSet.size === 1 ? 0.85 : 1.15;
        const trueWire = wireBtns[clue.answerIdx];
        runTwoBeatChoiceReveal({
          containerEl: layout,
          chosenEl: trueWire,
          correctEl: trueWire,
          chosenTailSlot: wireTails[clue.answerIdx] ?? null,
          correctTailSlot: wireTails[clue.answerIdx] ?? null,
          isCorrect: true,
          sfx: 'THROW_SNAP',
          resolution: {
            isCorrect: true,
            accuracyRatio: 1.0,
            chipMultiplier: mult,
            chosenSummary: `Banked Cash (${mult.toFixed(2)}× after ${snippedSet.size} cut${snippedSet.size > 1 ? 's' : ''})`,
            trueAnswerDisplay: clue.choices[clue.answerIdx],
            triggeredKlaxon: false,
            fellForPoisonedFix: false,
          },
        });
      });

      layout.append(wiresCol, bailoutBtn);
      wrapInStudioConsolePlate(root, layout, 'TOY_06_FUSE_WIRE_SNIPPER');

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const maxSafeCuts = Math.max(0, 2 - snippedSet.size);
        const candidates = pickTwoWrongChoiceIndices(clue.answerIdx, clue, snippedSet).slice(
          0,
          Math.max(1, maxSafeCuts),
        );
        // Never exceed 2 snipped wires automatically so player keeps agency to Bank 1.15x or cut #3 for 1.5x
        const applied: number[] = [];
        for (const idx of candidates) {
          if (snippedSet.size >= 2) break;
          snippedSet.add(idx);
          updateWireFns[idx]?.(true, true);
          applied.push(idx);
        }
        syncBailout();
        context.onTactileSfx?.('WIRE_SNIP');
        return applied;
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const live = [0, 1, 2, 3].filter((i) => !snippedSet.has(i));
        const normalized = normalizeLivePollPercentages(percentages, live);
        let maxPct = -1;
        normalized.forEach((v) => {
          if (v > maxPct) maxPct = v;
        });
        [0, 1, 2, 3].forEach((idx) => {
          const slot = wirePollSlots[idx];
          if (snippedSet.has(idx)) {
            slot.classList.remove('is-visible');
            slot.innerHTML = '';
            return;
          }
          const pct = normalized.get(idx) ?? 0;
          slot.innerHTML = renderPollBarBadgeHtml(pct, pct === maxPct && maxPct > 0);
          slot.classList.add('is-visible');
        });
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: HIGHEST % = <strong style="color:#FFD166;">TRUE CABLE (KEEP UNCUT!)</strong></span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 7. TOY_07_MAIL_SORTER: 1966 Studio Mailbag Twin-Chute Sorter
    // ------------------------------------------------------------------------
    case 'TOY_07_MAIL_SORTER': {
      if (!isInsideMonitorChassis) {
        appendShowcasePromptBanner(root, 'Tap Left or Right Chute (or swipe card) to sort all 4!');
      }

      const sorter = resolveSorterPayload(clue);
      const cards = sorter.items.slice(0, 4);
      let cardIdx = 0;
      let correctCount = 0;
      const cardOutcomes: Array<'hit' | 'miss'> = [];
      let fiftyHintActive = false;
      let pollActive = false;

      const layout = document.createElement('div');
      layout.className = 'ws7-sorter-layout';

      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = 'ws7-chute-btn';
      leftBtn.dataset.chute = '0';

      const centerDeck = document.createElement('div');
      centerDeck.className = 'ws7-cream-plaque ws7-sorter-deck';
      centerDeck.style.cssText =
        'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;text-align:center;position:relative;touch-action:pan-y;cursor:grab;transition:transform 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;';

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = 'ws7-chute-btn';
      rightBtn.dataset.chute = '1';

      const renderChuteLabels = (): void => {
        const curItem = cards[cardIdx];
        const pollA = curItem ? (curItem.chute === 0 ? 78 : 22) : 50;
        const pollB = 100 - pollA;
        leftBtn.classList.toggle('is-lifeline-hint', Boolean(fiftyHintActive && curItem?.chute === 0));
        rightBtn.classList.toggle('is-lifeline-hint', Boolean(fiftyHintActive && curItem?.chute === 1));

        leftBtn.innerHTML = `
          <span style="color:#FFE89E;font-size:14.5px;">&larr; CHUTE A</span>
          <span style="font-size:15px;">${escHtml(sorter.chuteALabel)}</span>
          ${pollActive ? `<span style="background:#5C301B;color:#FFD166;padding:2px 7px;border-radius:6px;font-size:14.5px;">${pollA}%</span>` : ''}
        `;
        rightBtn.innerHTML = `
          <span style="color:#FFE89E;font-size:14.5px;">CHUTE B &rarr;</span>
          <span style="font-size:15px;">${escHtml(sorter.chuteBLabel)}</span>
          ${pollActive ? `<span style="background:#5C301B;color:#FFD166;padding:2px 7px;border-radius:6px;font-size:14.5px;">${pollB}%</span>` : ''}
        `;
      };

      const renderActiveCard = (): void => {
        if (cardIdx >= cards.length) return;
        const item = cards[cardIdx];
        const dots = cards
          .map((_, dIdx) => {
            const bg =
              dIdx < cardOutcomes.length
                ? cardOutcomes[dIdx] === 'hit'
                  ? '#16A34A'
                  : '#DC2626'
                : dIdx === cardIdx
                  ? '#1E56C5'
                  : '#C8B99B';
            return `<span style="width:10px;height:10px;border-radius:50%;display:inline-block;background:${bg};box-shadow:inset 0 1px 0 rgba(255,255,255,0.45);"></span>`;
          })
          .join('');
        centerDeck.classList.remove('is-sort-hit', 'is-sort-miss', 'is-card-deal-in');
        centerDeck.style.transform = 'translateX(0) rotate(0deg)';
        centerDeck.style.opacity = '1';
        centerDeck.innerHTML = `
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;" aria-hidden="true">${dots}</div>
          <div style="font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:900;color:#1E56C5;margin-bottom:4px;">CARD ${cardIdx + 1} OF ${cards.length}</div>
          <div class="ws7-choice-copy" style="font-size:clamp(16px,2.2vw,18px);">${escHtml(item.label)}</div>
        `;
        if (cardIdx > 0 && !context.reducedMotion) {
          void centerDeck.offsetWidth;
          centerDeck.classList.add('is-card-deal-in');
        }
        renderChuteLabels();
      };
      renderActiveCard();

      let sorting = false;
      const sortInto = (chute: 0 | 1): void => {
        if (resolved || disposed || sorting || cardIdx >= cards.length || !isInputArmed()) return;
        sorting = true;
        const wasRight = cards[cardIdx].chute === chute;
        if (wasRight) {
          correctCount += 1;
        }
        cardOutcomes.push(wasRight ? 'hit' : 'miss');
        centerDeck.classList.add(wasRight ? 'is-sort-hit' : 'is-sort-miss');
        context.onTactileSfx?.('CHUTE_SWOOSH');
        if (!context.reducedMotion) {
          const hitChuteBtn = chute === 0 ? leftBtn : rightBtn;
          hitChuteBtn.classList.remove('is-chute-recoil');
          void hitChuteBtn.offsetWidth;
          hitChuteBtn.classList.add('is-chute-recoil');
          centerDeck.style.transform =
            chute === 0 ? 'translateX(-78px) rotate(-11deg) scale(0.92)' : 'translateX(78px) rotate(11deg) scale(0.92)';
          centerDeck.style.opacity = '0.28';
        }
        cardIdx += 1;

        if (cardIdx >= cards.length) {
          locking = true;
          const passed = correctCount >= 3;
          const accuracyRatio = passed ? correctCount / cards.length : 0.0;
          const chipMultiplier = correctCount === 4 ? 1.15 : passed ? 0.85 : 0.0;
          context.onRevealFlash?.(passed);
          scheduleReveal(
            () => {
              emitOnce({
                isCorrect: passed,
                accuracyRatio,
                chipMultiplier,
                chosenSummary: `Sorted ${correctCount}/${cards.length} cue cards`,
                trueAnswerDisplay: `${sorter.chuteALabel} vs ${sorter.chuteBLabel} (${correctCount}/${cards.length})`,
                triggeredKlaxon: !passed && Boolean(clue.isKlaxonMyth),
                fellForPoisonedFix: false,
              });
            },
            240,
            130,
          );
        } else {
          schedule(() => {
            sorting = false;
            renderActiveCard();
          }, 120);
        }
      };

      leftBtn.addEventListener('click', () => sortInto(0));
      rightBtn.addEventListener('click', () => sortInto(1));

      let swipeStartX: number | null = null;
      dragResetHandlers.push(() => {
        swipeStartX = null;
        sorting = false;
      });
      centerDeck.addEventListener('pointerdown', (e: PointerEvent) => {
        if (!isInputArmed()) return;
        swipeStartX = e.clientX;
      });
      centerDeck.addEventListener('pointerup', (e: PointerEvent) => {
        if (swipeStartX === null) return;
        const dx = e.clientX - swipeStartX;
        swipeStartX = null;
        if (dx <= -32) sortInto(0);
        else if (dx >= 32) sortInto(1);
      });

      layout.append(leftBtn, centerDeck, rightBtn);
      root.appendChild(layout);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        fiftyHintActive = true;
        renderChuteLabels();
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">50/50 CUT</span><span>GOLD HALO HIGHLIGHTS THE VERIFIED CHUTE!</span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return [0];
      };

      showAudiencePollImpl = () => {
        if (resolved || locking || disposed) return;
        pollActive = true;
        renderChuteLabels();
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 8. TOY_08_CHRONOLOGY_RAIL: 1966 Time-Tunnel Broadcast Timeline
    // ------------------------------------------------------------------------
    case 'TOY_08_CHRONOLOGY_RAIL': {
      if (!isInsideMonitorChassis) {
        appendShowcasePromptBanner(root, 'Tap the plaques in order from EARLIEST to LATEST!');
      }

      const chrono = resolveChronologyPayload(clue);
      const count = Math.min(4, Math.max(3, chrono.events.length));
      const trueOrder = chrono.events
        .slice(0, count)
        .map((ev, origIdx) => ({ ...ev, origIdx }))
        .sort((a, b) => a.year - b.year);

      // Deterministic seeded Fisher-Yates shuffle (never starts pre-solved)
      const rotated = [...trueOrder];
      let rngState = (Math.abs(clue.qid) * 2654435761 + 1013904223) >>> 0;
      const nextRand = (): number => {
        rngState = (Math.imul(1664525, rngState) + 1013904223) >>> 0;
        return rngState / 4294967296;
      };
      for (let i = rotated.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        const tmp = rotated[i];
        rotated[i] = rotated[j];
        rotated[j] = tmp;
      }
      if (rotated.every((ev, idx) => ev === trueOrder[idx]) && rotated.length >= 2) {
        const swapIdx = (Math.abs(clue.qid) % (rotated.length - 1)) + 1;
        const tmp = rotated[0];
        rotated[0] = rotated[swapIdx];
        rotated[swapIdx] = tmp;
      }

      const placedRotatedIndices: Array<number | undefined> = Array.from(
        { length: count },
        () => undefined,
      );
      const ordinals = ['1ST →', '2ND →', '3RD →', '4TH'];

      const layout = document.createElement('div');
      layout.className = 'ws7-chrono-layout';

      const sleepersRow = document.createElement('div');
      sleepersRow.className = 'ws7-sleepers-row';
      sleepersRow.style.gridTemplateColumns = `repeat(${count}, minmax(0, 1fr))`;

      const plaquesGrid = document.createElement('div');
      plaquesGrid.className = 'ws7-plaques-grid';

      const sleeperEls: HTMLButtonElement[] = [];
      const plaqueBtns: HTMLButtonElement[] = [];
      let lastSnappedSlotIdx = -1;

      const refreshRail = (): void => {
        sleeperEls.forEach((slotEl, slotIdx) => {
          const rotIdx = placedRotatedIndices[slotIdx];
          const ordLabel = slotIdx === count - 1 ? `${slotIdx + 1}TH` : ordinals[slotIdx];
          slotEl.classList.remove('is-magnetic-snap');
          if (rotIdx !== undefined) {
            const item = rotated[rotIdx];
            slotEl.classList.add('is-filled');
            slotEl.innerHTML = `<span style="font-size:14.5px;font-weight:900;color:#008B9A;">${ordLabel}</span><span style="font-size:14.5px;font-weight:700;">${escHtml(item.label)}</span>`;
            if (slotIdx === lastSnappedSlotIdx && !context.reducedMotion) {
              void slotEl.offsetWidth;
              slotEl.classList.add('is-magnetic-snap');
            }
          } else {
            slotEl.classList.remove('is-filled');
            slotEl.innerHTML = `<span style="font-size:14.5px;">${ordLabel}</span><span style="font-size:14.5px;color:#FFF6E3;">${slotIdx === 0 ? 'EARLIEST' : slotIdx === count - 1 ? 'LATEST' : 'NEXT'}</span>`;
          }
        });
        lastSnappedSlotIdx = -1;

        plaqueBtns.forEach((btn, rIdx) => {
          btn.classList.toggle('is-placed', placedRotatedIndices.includes(rIdx));
        });

        const allFilled = placedRotatedIndices.every((v): v is number => v !== undefined);
        if (allFilled && !locking) {
          locking = true;
          const finalIndices = placedRotatedIndices.map((v) => v as number);
          const ranks = finalIndices.map((rIdx) => trueOrder.indexOf(rotated[rIdx]));
          let inversions = 0;
          for (let i = 0; i < ranks.length; i++) {
            for (let j = i + 1; j < ranks.length; j++) {
              if (ranks[i] > ranks[j]) inversions += 1;
            }
          }
          const accuracyRatio = inversions === 0 ? 1.0 : inversions === 1 ? 0.5 : 0.0;
          const chipMultiplier = inversions === 0 ? 1.0 : inversions === 1 ? 0.5 : 0.0;
          const summary = finalIndices.map((rIdx) => rotated[rIdx].label).join(' -> ');
          const truthSummary = trueOrder
            .map((e) => `${e.label} (${e.displayYear})`)
            .join(' -> ');

          // Flip open brass Year plaques & Emerald (✓) / Vermilion (✗) slot tally!
          sleeperEls.forEach((slotEl, slotIdx) => {
            const rIdx = finalIndices[slotIdx];
            const item = rotated[rIdx];
            const isSlotRight = ranks[slotIdx] === slotIdx;
            slotEl.classList.add(isSlotRight ? 'is-reveal-correct' : 'is-reveal-wrong');
            slotEl.innerHTML = `
              <span style="font-size:14.5px;font-weight:900;">${isSlotRight ? '✓' : '✗'} ${escHtml(item.label)}</span>
              <span class="ws7-chrono-year-pill">${escHtml(item.displayYear)}</span>
            `;
          });

          context.onRevealFlash?.(accuracyRatio > 0);
          scheduleReveal(
            () => {
              emitOnce({
                isCorrect: accuracyRatio > 0,
                accuracyRatio,
                chipMultiplier,
                chosenSummary: summary,
                trueAnswerDisplay: truthSummary,
                triggeredKlaxon: accuracyRatio === 0 && Boolean(clue.isKlaxonMyth),
                fellForPoisonedFix: false,
              });
            },
            440,
            220,
          );
        }
      };

      for (let s = 0; s < count; s++) {
        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = 'ws7-sleeper-slot';
        slotBtn.addEventListener('click', () => {
          if (
            resolved ||
            locking ||
            disposed ||
            placedRotatedIndices.every((v) => v !== undefined) ||
            !isInputArmed()
          ) {
            return;
          }
          if (placedRotatedIndices[s] !== undefined) {
            placedRotatedIndices[s] = undefined;
            context.onTactileSfx?.('TICK');
            refreshRail();
          }
        });
        sleeperEls.push(slotBtn);
        sleepersRow.appendChild(slotBtn);
      }

      rotated.forEach((item, rIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws7-plaque-btn ws7-cream-plaque';
        btn.dataset.plaqueIdx = String(rIdx);
        btn.innerHTML = `<div class="ws7-choice-copy">${escHtml(item.label)}</div>`;
        btn.addEventListener('click', () => {
          if (resolved || locking || disposed || placedRotatedIndices.includes(rIdx) || !isInputArmed()) {
            return;
          }
          const nextSlot = placedRotatedIndices.indexOf(undefined);
          if (nextSlot < 0) return;
          lastSnappedSlotIdx = nextSlot;
          placedRotatedIndices[nextSlot] = rIdx;
          context.onTactileSfx?.('THROW_SNAP');
          refreshRail();
        });
        plaqueBtns.push(btn);
        plaquesGrid.appendChild(btn);
      });

      refreshRail();
      layout.append(sleepersRow, plaquesGrid);
      wrapInStudioConsolePlate(root, layout, 'TOY_08_CHRONOLOGY_RAIL');

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const earliestItem = trueOrder[0];
        const earliestRotIdx = rotated.indexOf(earliestItem);
        const targetBtn = plaqueBtns[earliestRotIdx];
        if (targetBtn && !targetBtn.querySelector('.ws7-stamp-fifty')) {
          const hint = document.createElement('span');
          hint.className = 'ws7-stamp-fifty';
          hint.textContent = `1ST · ${earliestItem.displayYear}`;
          targetBtn.appendChild(hint);
        }
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">50/50 CUT</span><span>EARLIEST ANCHOR: <strong style="color:#FFD166;">${escHtml(earliestItem.label)} (${escHtml(earliestItem.displayYear)})</strong></span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return [earliestRotIdx];
      };

      showAudiencePollImpl = () => {
        if (resolved || locking || disposed) return;
        const earliestItem = trueOrder[0];
        const latestItem = trueOrder[trueOrder.length - 1];
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: <strong style="color:#FFD166;">${escHtml(earliestItem.label)}</strong> FIRST → <strong style="color:#7EF2AD;">${escHtml(latestItem.label)}</strong> LAST</span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 9. TOY_09_SWITCHBOARD_PATCHBAY: 1966 Network Control Patchboard
    // ------------------------------------------------------------------------
    case 'TOY_09_SWITCHBOARD_PATCHBAY': {
      if (!isInsideMonitorChassis) {
        appendShowcasePromptBanner(root, 'Match each Left Line to its Right Studio Jack!');
      }

      const patch = resolvePatchbayPayload(clue);
      const connections: Array<number | null> = [null, null, null];
      const cutJacks = new Set<number>();
      let armedCaller = 0;

      const stage = document.createElement('div');
      stage.className = 'ws7-patchbay-stage';

      const leftCol = document.createElement('div');
      leftCol.className = 'ws7-patch-col';

      const alleySpacer = document.createElement('div');
      alleySpacer.style.cssText = 'width:48px;height:100%;';

      const rightCol = document.createElement('div');
      rightCol.className = 'ws7-patch-col';

      const cordSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      cordSvg.setAttribute(
        'style',
        'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;',
      );

      const callerBtns: HTMLButtonElement[] = [];
      const jackBtns: HTMLButtonElement[] = [];
      const jackLampEls: HTMLSpanElement[] = [];
      const cordColors = ['#FF6738', '#F4A91F', '#00C2D1'];

      const drawCatenaryCords = (dragPt?: { x: number; y: number }): void => {
        const hostRect = stage.getBoundingClientRect();
        if (hostRect.width <= 0) return;
        const paths: string[] = [];

        jackLampEls.forEach((lampEl, jIdx) => {
          const pluggedCaller = connections.indexOf(jIdx);
          if (pluggedCaller >= 0) {
            lampEl.style.background = cordColors[pluggedCaller];
            lampEl.style.boxShadow = `0 0 10px ${cordColors[pluggedCaller]}`;
          } else {
            lampEl.style.background = '#3E2012';
            lampEl.style.boxShadow = 'inset 0 0 0 3px #F4A91F';
          }
        });

        connections.forEach((jackIdx, cIdx) => {
          if (jackIdx === null) return;
          const cRect = callerBtns[cIdx].getBoundingClientRect();
          const jRect = jackBtns[jackIdx].getBoundingClientRect();
          const x1 = cRect.right - hostRect.left - 6;
          const y1 = cRect.top + cRect.height * 0.5 - hostRect.top;
          const x2 = jRect.left - hostRect.left + 6;
          const y2 = jRect.top + jRect.height * 0.5 - hostRect.top;
          const sag = Math.min(36, 16 + Math.abs(x2 - x1) * 0.2);
          const mx = (x1 + x2) * 0.5;
          const my = Math.max(y1, y2) + sag;
          paths.push(
            `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${cordColors[cIdx]}" stroke-width="5.5" stroke-linecap="round"/>`,
            `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#FFFDF7" stroke-width="1.4" stroke-dasharray="4 4" stroke-linecap="round"/>`,
          );
        });

        if (dragPt) {
          const cRect = callerBtns[armedCaller].getBoundingClientRect();
          const x1 = cRect.right - hostRect.left - 6;
          const y1 = cRect.top + cRect.height * 0.5 - hostRect.top;
          const x2 = dragPt.x - hostRect.left;
          const y2 = dragPt.y - hostRect.top;
          const mx = (x1 + x2) * 0.5;
          const my = Math.max(y1, y2) + 20;
          paths.push(
            `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${cordColors[armedCaller]}" stroke-width="4.5" stroke-linecap="round"/>`,
          );
        }

        cordSvg.innerHTML = paths.join('');
      };

      const syncArmedState = (): void => {
        callerBtns.forEach((btn, cIdx) => {
          btn.classList.toggle('is-armed', cIdx === armedCaller && !resolved && !locking);
        });
        drawCatenaryCords();
      };

      const connectCallerToJack = (cIdx: number, jIdx: number): void => {
        if (resolved || locking || disposed || cutJacks.has(jIdx) || !isInputArmed()) return;
        for (let i = 0; i < 3; i++) {
          if (connections[i] === jIdx) connections[i] = null;
        }
        connections[cIdx] = jIdx;
        context.onTactileSfx?.('THROW_SNAP');

        const nextOpen = connections.findIndex((v) => v === null);
        if (nextOpen >= 0) {
          armedCaller = nextOpen;
          syncArmedState();
        } else {
          locking = true;
          syncArmedState();
          const allCorrect =
            connections[0] === patch.correctMapping[0] &&
            connections[1] === patch.correctMapping[1] &&
            connections[2] === patch.correctMapping[2];
          const chosenSummary = connections
            .map((j, i) => `${patch.callers[i]} -> ${patch.jacks[j ?? 0]}`)
            .join(', ');
          const trueSummary = patch.correctMapping
            .map((j, i) => `${patch.callers[i]} -> ${patch.jacks[j]}`)
            .join(', ');

          // Illuminate each patched jack in Radiant Emerald (✓) vs Broadcast Vermilion (✗)!
          connections.forEach((jIdx, cIdx) => {
            if (jIdx === null) return;
            const matchOk = jIdx === patch.correctMapping[cIdx];
            jackBtns[jIdx]?.classList.add(matchOk ? 'is-reveal-correct' : 'is-reveal-wrong');
            callerBtns[cIdx]?.classList.add(matchOk ? 'is-reveal-correct' : 'is-reveal-wrong');
          });

          context.onRevealFlash?.(allCorrect);
          scheduleReveal(
            () => {
              emitOnce({
                isCorrect: allCorrect,
                accuracyRatio: allCorrect ? 1.0 : 0.0,
                chipMultiplier: allCorrect ? 1.0 : 0.0,
                chosenSummary,
                trueAnswerDisplay: trueSummary,
                triggeredKlaxon: !allCorrect && Boolean(clue.isKlaxonMyth),
                fellForPoisonedFix: false,
              });
            },
            420,
            220,
          );
        }
      };

      let cancelActiveCordDrag: (() => void) | null = null;
      const clearCordDrag = (): void => {
        if (cancelActiveCordDrag) {
          const fn = cancelActiveCordDrag;
          cancelActiveCordDrag = null;
          fn();
        }
      };
      cleanups.push(clearCordDrag);
      dragResetHandlers.push(() => {
        clearCordDrag();
        if (!disposed) drawCatenaryCords();
      });

      patch.callers.forEach((callerLabel, cIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws7-caller-plug ws7-cream-plaque';
        btn.dataset.callerIdx = String(cIdx);
        btn.innerHTML = `
          <span class="ws7-choice-copy" style="font-size:14.5px;">${escHtml(callerLabel)}</span>
          <span style="width:16px;height:16px;border-radius:50%;background:${cordColors[cIdx]};box-shadow:inset 0 0 0 2px #1E140E;flex:0 0 16px;"></span>
        `;
        btn.addEventListener('pointerdown', () => {
          if (resolved || locking || disposed || !isInputArmed()) return;
          clearCordDrag();
          armedCaller = cIdx;
          syncArmedState();
          const onMove = (me: PointerEvent): void => {
            if (disposed || resolved || locking) {
              clearCordDrag();
              return;
            }
            drawCatenaryCords({ x: me.clientX, y: me.clientY });
          };
          const onUp = (ue: PointerEvent): void => {
            clearCordDrag();
            if (disposed || resolved || locking) return;
            const hitEl = document
              .elementFromPoint(ue.clientX, ue.clientY)
              ?.closest('[data-jack-idx]') as HTMLElement | null;
            if (hitEl && hitEl.dataset.jackIdx !== undefined) {
              connectCallerToJack(cIdx, Number(hitEl.dataset.jackIdx));
            } else {
              drawCatenaryCords();
            }
          };
          const onCancel = (): void => {
            clearCordDrag();
            if (!disposed) drawCatenaryCords();
          };
          cancelActiveCordDrag = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onCancel);
        });
        callerBtns.push(btn);
        leftCol.appendChild(btn);
      });

      patch.jacks.forEach((jackLabel, jIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws7-jack-socket ws7-cream-plaque';
        btn.dataset.jackIdx = String(jIdx);
        btn.innerHTML = `
          <span class="ws7-jack-lamp" style="width:16px;height:16px;border-radius:50%;background:#3E2012;box-shadow:inset 0 0 0 3px #F4A91F;flex:0 0 16px;transition:background 0.14s ease,box-shadow 0.14s ease;"></span>
          <div style="flex:1 1 auto;min-width:0;">
            <div class="ws7-choice-copy" style="font-size:14.5px;">${escHtml(jackLabel)}</div>
            ${renderDiegeticChoiceOverlaysHtml(clue, jIdx, context)}
          </div>
        `;
        jackLampEls.push(btn.querySelector('.ws7-jack-lamp') as HTMLSpanElement);
        btn.addEventListener('click', () => connectCallerToJack(armedCaller, jIdx));
        jackBtns.push(btn);
        rightCol.appendChild(btn);
      });

      stage.append(leftCol, alleySpacer, rightCol, cordSvg);
      wrapInStudioConsolePlate(root, stage, 'TOY_09_SWITCHBOARD_PATCHBAY');
      requestAnimationFrame(() => syncArmedState());

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const usedJacks = new Set<number>(patch.correctMapping);
        const decoyJacks = [0, 1, 2, 3].filter((j) => !usedJacks.has(j));
        for (const jIdx of decoyJacks) {
          cutJacks.add(jIdx);
          const btn = jackBtns[jIdx];
          if (btn) {
            btn.classList.add('is-fifty-cut');
            btn.disabled = true;
            appendFiftyStampToMeta(btn);
          }
        }
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">50/50 CUT</span><span>DECOY JACK ELIMINATED · ${escHtml(patch.callers[0])} → <strong style="color:#FFD166;">${escHtml(patch.jacks[patch.correctMapping[0]])}</strong></span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return decoyJacks;
      };

      showAudiencePollImpl = () => {
        if (resolved || locking || disposed) return;
        const targetJackIdx = patch.correctMapping[armedCaller] ?? patch.correctMapping[0];
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: <strong style="color:#FFD166;">${escHtml(patch.callers[armedCaller])}</strong> → <strong style="color:#7EF2AD;">${escHtml(patch.jacks[targetJackIdx])}</strong> (79%)</span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 10. TOY_10_CLIFFHANGERS_THROTTLE: *Price Is Right* Alpine Mountain Slider
    //     60fps Damped Slider + 420ms Range Game Gold Marker & Green Band Reveal!
    // ------------------------------------------------------------------------
    case 'TOY_10_CLIFFHANGERS_THROTTLE': {
      appendShowcasePromptBanner(root, 'Slide the Mountain Pointer & tap LOCK IN!');

      const num = resolveNumericPayload(clue);
      const span = Math.max(1e-6, num.max - num.min);
      const truthNorm = Math.round(
        Math.max(0, Math.min(100, ((num.target - num.min) / span) * 100)),
      );
      let guessNorm = 50;

      const mapNormToDisplay = (norm: number): string => {
        const mapped = num.min + (norm / 100) * span;
        const rounded = num.step >= 1 ? Math.round(mapped) : Number(mapped.toFixed(1));
        return formatNumericWithUnitV7(String(rounded), num.unit ?? '');
      };

      // Slope geometry helpers: ridge goes from (24, 98) at 0% to (320, 24) at 100%
      const slopePt = (pct: number): { x: number; y: number } => {
        const t = Math.max(0, Math.min(1, pct / 100));
        return { x: 24 + t * 296, y: 98 - t * 74 };
      };
      const tolOuterLow = Math.max(0, truthNorm - 15);
      const tolOuterHigh = Math.min(100, truthNorm + 15);
      const tolInnerLow = Math.max(0, truthNorm - 8);
      const tolInnerHigh = Math.min(100, truthNorm + 8);
      const pOuter0 = slopePt(tolOuterLow);
      const pOuter1 = slopePt(tolOuterHigh);
      const pInner0 = slopePt(tolInnerLow);
      const pInner1 = slopePt(tolInnerHigh);
      const pExact = slopePt(truthNorm);
      const exactLabelX = Math.max(54, Math.min(312, pExact.x));

      const layout = document.createElement('div');
      layout.className = 'ws7-cliff-layout';

      const alpinePlateUrl = preloadV14Plate('alpine_cliffhangers_1966.webp');
      const inclineBox = document.createElement('div');
      inclineBox.style.cssText =
        'width:100%;padding:2px 4px;position:relative;overflow:visible;display:flex;flex-direction:column;gap:4px;';

      const stepTicksSvg: string[] = [];
      for (let s = 1; s <= 15; s++) {
        const t = s / 15;
        const sx = 24 + t * 296;
        const sy = 96 - t * 72;
        stepTicksSvg.push(
          `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${(sy + 6).toFixed(1)}" stroke="#FFD166" stroke-width="${s % 5 === 0 ? 2.2 : 1.2}"/>`,
        );
      }

      inclineBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:800;color:#FFF6E3;gap:8px;">
          <span class="ws7-cliff-readout" style="font-family:var(--ws7-toy-num);font-size:16px;color:#FFFDF7;"></span>
          <span style="color:#FFD166;">${escHtml(formatNumericRangeWithUnitV7(num.min, num.max, num.unit ?? '', '–'))}</span>
        </div>
        <div class="ws7-cliff-diorama">
          <img class="ws7-v14-plate-img ws7-v14-plate-img--cover" src="${escHtml(alpinePlateUrl)}" alt="1966 Alpine Cliffhangers Studio Backdrop" loading="eager" decoding="async" />
          <svg viewBox="0 0 364 104" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="position:relative;z-index:2;display:block;overflow:visible;">
            <defs>
              <filter id="ws7CliffGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#FFD166" flood-opacity="0.95"/>
              </filter>
            </defs>
            <!-- Translucent Incline Ridge Guide & Sheer Cliff Drop-Off over 1966 Alpine Gouache Backdrop -->
            <polygon points="24,98 320,24 320,98" fill="#004C54" fill-opacity="0.22"/>
            <line x1="24" y1="98" x2="320" y2="24" stroke="#FFF8E7" stroke-width="3" stroke-linecap="round"/>
            <polygon points="320,24 331,34 328,98 320,98" fill="#4E2714" opacity="0.88"/>
            <rect x="331" y="92" width="24" height="6" rx="3" fill="#D9820B" stroke="#FFD166" stroke-width="0.9"/>
            ${stepTicksSvg.join('')}
            <line x1="320" y1="5" x2="320" y2="98" stroke="#FF6738" stroke-width="2.8" stroke-dasharray="5 3"/>
            <polygon points="320,5 348,12.5 320,20" fill="#FF6738" stroke="#FFFDF7" stroke-width="1"/>
            <circle cx="320" cy="5" r="2.5" fill="#FFD166"/>
            <!-- 50/50 Narrowed Ridge Bracket (hidden until lifeline triggered) -->
            <line class="ws7-cliff-fifty-band" x1="24" y1="98" x2="24" y2="98" stroke="#00E5FF" stroke-width="8" stroke-opacity="0" stroke-linecap="round"/>
            <!-- Price-Is-Right Range Game Reveal: Green Tolerance Band + Glowing Gold Exact Marker on Mountain Slope! -->
            <g class="ws7-cliff-reveal-group" opacity="0" style="transition:opacity 0.22s ease-out;">
              <line class="ws7-cliff-tol-band" x1="${pOuter0.x.toFixed(1)}" y1="${pOuter0.y.toFixed(1)}" x2="${pOuter1.x.toFixed(1)}" y2="${pOuter1.y.toFixed(1)}" stroke="#4ADE80" stroke-width="11" stroke-opacity="0.72" stroke-linecap="round"/>
              <line x1="${pInner0.x.toFixed(1)}" y1="${pInner0.y.toFixed(1)}" x2="${pInner1.x.toFixed(1)}" y2="${pInner1.y.toFixed(1)}" stroke="#16A34A" stroke-width="11" stroke-linecap="round"/>
              <g class="ws7-cliff-exact-marker" filter="url(#ws7CliffGoldGlow)">
                <line x1="${pExact.x.toFixed(1)}" y1="${pExact.y.toFixed(1)}" x2="${pExact.x.toFixed(1)}" y2="${Math.max(10, pExact.y - 26).toFixed(1)}" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="${pExact.x.toFixed(1)}" cy="${pExact.y.toFixed(1)}" r="6.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="2"/>
                <rect x="${(exactLabelX - 49).toFixed(1)}" y="${Math.max(2, pExact.y - 46).toFixed(1)}" width="98" height="22" rx="6" fill="#5C301B" stroke="#FFD166" stroke-width="1.8"/>
                <text x="${exactLabelX.toFixed(1)}" y="${(Math.max(2, pExact.y - 46) + 16).toFixed(1)}" text-anchor="middle" fill="#FFD166" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">★ ${escHtml(String(num.target))}</text>
              </g>
            </g>
            <!-- Die-Cut 1966 Tyrolean Yodeler Standee (Glides Live With Slider!) -->
            <g class="ws7-mountaineer" transform="translate(172,61)">
              <!-- White die-cut standee backing halo -->
              <ellipse cx="0" cy="-12" rx="11.5" ry="15" fill="#FFFDF7" fill-opacity="0.28"/>
              <!-- Hiking boots & calves -->
              <line x1="-3.5" y1="-6" x2="-5" y2="0" stroke="#FAF2DF" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="3.5" y1="-6" x2="5" y2="0" stroke="#FAF2DF" stroke-width="2.6" stroke-linecap="round"/>
              <ellipse cx="-5.5" cy="0.5" rx="3.4" ry="1.8" fill="#4E2714"/>
              <ellipse cx="5.8" cy="0.5" rx="3.4" ry="1.8" fill="#4E2714"/>
              <!-- Cream shirt + Lederhosen + Gold suspenders -->
              <path d="M-7.5,-6 L-6,-17 L6,-17 L7.5,-6 Z" fill="#FFF8E7" stroke="#231207" stroke-width="1.2"/>
              <rect x="-6.5" y="-11.5" width="13" height="6" rx="1.6" fill="#6E3B23" stroke="#231207" stroke-width="1"/>
              <line x1="-3.5" y1="-17" x2="-3.5" y2="-11" stroke="#F2A922" stroke-width="1.6"/>
              <line x1="3.5" y1="-17" x2="3.5" y2="-11" stroke="#F2A922" stroke-width="1.6"/>
              <!-- Rosy head + Alpine green Tyrolean hat + red feather -->
              <circle cx="0" cy="-22" r="5.6" fill="#F6C9A0" stroke="#231207" stroke-width="1.3"/>
              <polygon points="-8,-25.5 8,-25.5 4.2,-33 -3.5,-32" fill="#198253" stroke="#FFFDF7" stroke-width="1.1"/>
              <line x1="-8.5" y1="-25.5" x2="8.5" y2="-25.5" stroke="#FFD166" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M4.5,-30 Q9.5,-35 11,-29" fill="none" stroke="#FF4D3D" stroke-width="2.2" stroke-linecap="round"/>
              <!-- Brass-tipped Alpenstock -->
              <line x1="7.5" y1="-22" x2="12.5" y2="1" stroke="#D9A441" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="7.5" cy="-22" r="1.8" fill="#FFFDF7"/>
            </g>
          </svg>
        </div>
      `;

      const controlsRow = document.createElement('div');
      controlsRow.className = 'ws7-cliff-controls-row';

      const track = document.createElement('div');
      track.className = 'ws7-throttle-track';
      track.innerHTML = `
        <div style="position:relative;width:100%;height:16px;border-radius:8px;background:rgba(255,246,227,0.22);box-shadow:inset 0 2px 4px rgba(0,0,0,0.45);">
          <div class="ws7-throttle-fill" style="width:50%;height:100%;border-radius:8px;background:linear-gradient(90deg,#00C2D6 0%,#FFD166 70%,#FF6738 100%);"></div>
          <!-- Green Tolerance Band + Glowing Gold Exact Marker right on the Slider Track! -->
          <div class="ws7-track-tol-band" style="display:none;position:absolute;top:-3px;bottom:-3px;left:${tolOuterLow}%;width:${Math.max(4, tolOuterHigh - tolOuterLow)}%;border-radius:999px;background:rgba(34,197,94,0.68);border:2px solid #86EFAC;box-shadow:0 0 12px rgba(34,197,94,0.85);pointer-events:none;z-index:2;"></div>
          <div class="ws7-track-exact-pin" style="display:none;position:absolute;top:50%;left:${truthNorm}%;transform:translate(-50%,-50%) rotate(45deg);width:18px;height:18px;border-radius:4px;background:#FFD166;border:2.5px solid #FFFFFF;box-shadow:0 0 16px #FFD166;pointer-events:none;z-index:4;"></div>
          <div class="ws7-throttle-knob" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:13px;background:linear-gradient(180deg,#FFFDF7 0%,#FFD166 72%,#F4A91F 100%);box-shadow:inset 0 2px 0 #FFFFFF,0 3px 0 #9E6300,0 4px 10px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;gap:4px;z-index:3;">
            <span style="width:3px;height:16px;border-radius:2px;background:#9E6300;opacity:0.7;"></span>
            <span style="width:4px;height:22px;border-radius:2px;background:#7A4B00;"></span>
            <span style="width:3px;height:16px;border-radius:2px;background:#9E6300;opacity:0.7;"></span>
          </div>
        </div>
      `;

      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'ws7-studio-lock-btn';
      lockBtn.textContent = 'LOCK IN!';

      controlsRow.append(track, lockBtn);

      const readoutEl = inclineBox.querySelector('.ws7-cliff-readout') as HTMLSpanElement;
      const mountaineerEl = inclineBox.querySelector('.ws7-mountaineer') as SVGGElement;
      const cliffRevealEl = inclineBox.querySelector('.ws7-cliff-reveal-group') as SVGGElement;
      const cliffFiftyEl = inclineBox.querySelector('.ws7-cliff-fifty-band') as SVGLineElement;
      const fillEl = track.querySelector('.ws7-throttle-fill') as HTMLDivElement;
      const knobEl = track.querySelector('.ws7-throttle-knob') as HTMLDivElement;
      const trackTolBandEl = track.querySelector('.ws7-track-tol-band') as HTMLDivElement;
      const trackExactPinEl = track.querySelector('.ws7-track-exact-pin') as HTMLDivElement;

      let visualPct = 50;
      let velPct = 0;
      let sliderRaf = 0;
      let lastSliderMs = 0;

      const applySliderVisual = (pct: number): void => {
        fillEl.style.width = `${pct.toFixed(2)}%`;
        knobEl.style.left = `${pct.toFixed(2)}%`;
        if (!locking && !resolved) {
          const p = slopePt(pct);
          const stepTilt = context.reducedMotion ? 0 : Math.sin(pct * 0.45) * 3.2 - 5;
          mountaineerEl.setAttribute(
            'transform',
            `translate(${p.x.toFixed(2)},${(p.y - 1.5).toFixed(2)}) rotate(${stepTilt.toFixed(1)})`,
          );
        }
      };

      const stepSliderSpring = (now: number): void => {
        if (disposed) return;
        const dt = Math.min(0.032, Math.max(0.001, (now - lastSliderMs) * 0.001));
        lastSliderMs = now;
        const force = (guessNorm - visualPct) * 320;
        velPct = (velPct + force * dt) * Math.exp(-24 * dt);
        visualPct += velPct * dt;
        if (Math.abs(guessNorm - visualPct) < 0.06 && Math.abs(velPct) < 0.25) {
          visualPct = guessNorm;
          velPct = 0;
          applySliderVisual(visualPct);
          sliderRaf = 0;
          return;
        }
        applySliderVisual(visualPct);
        sliderRaf = requestAnimationFrame(stepSliderSpring);
      };

      cleanups.push(() => {
        if (sliderRaf) cancelAnimationFrame(sliderRaf);
      });

      const syncThrottle = (immediate = false): void => {
        readoutEl.textContent = mapNormToDisplay(guessNorm);
        if (!immediate && !context.reducedMotion) {
          readoutEl.classList.remove('is-detent-pop');
          void readoutEl.offsetWidth;
          readoutEl.classList.add('is-detent-pop');
        }
        if (immediate || context.reducedMotion) {
          visualPct = guessNorm;
          applySliderVisual(visualPct);
          return;
        }
        if (!sliderRaf) {
          lastSliderMs = performance.now();
          sliderRaf = requestAnimationFrame(stepSliderSpring);
        }
      };
      syncThrottle(true);

      let sliding = false;
      const setFromClientX = (clientX: number): void => {
        const r = track.getBoundingClientRect();
        const pad = 24;
        const usable = Math.max(40, r.width - pad * 2);
        const pct = Math.round(
          Math.max(0, Math.min(100, ((clientX - (r.left + pad)) / usable) * 100)),
        );
        if (pct !== guessNorm) {
          guessNorm = pct;
          context.onTactileSfx?.('DETENT');
          syncThrottle(false);
        }
      };

      const commitCliffGuess = (): void => {
        if (resolved || locking || disposed || !isInputArmed()) return;
        locking = true;
        context.onLockInStart?.(isClutch);
        context.onTactileSfx?.('THROW_SNAP');

        const deltaTicks = Math.abs(guessNorm - truthNorm);
        const staysOnCliff = deltaTicks <= 15;
        lockBtn.disabled = true;
        lockBtn.textContent = staysOnCliff ? '✓ SAFE!' : '✗ OVER EDGE!';
        lockBtn.style.background = staysOnCliff
          ? 'linear-gradient(180deg, #16A34A 0%, #117A37 100%)'
          : 'linear-gradient(180deg, #DC2626 0%, #991B1B 100%)';

        // Reveal Glowing Gold Exact-Answer Marker + Green Tolerance Band on BOTH mountain slope & track!
        cliffRevealEl.setAttribute('opacity', '1');
        trackTolBandEl.style.display = 'block';
        trackExactPinEl.style.display = 'block';

        mountaineerEl.style.transition = context.reducedMotion
          ? 'none'
          : 'transform 0.36s cubic-bezier(0.22, 1.18, 0.36, 1)';
        if (staysOnCliff) {
          const pGuess = slopePt(guessNorm);
          mountaineerEl.setAttribute(
            'transform',
            `translate(${pGuess.x.toFixed(1)},${(pGuess.y - 1.5).toFixed(1)}) rotate(0)`,
          );
        } else {
          mountaineerEl.setAttribute('transform', 'translate(343,91) rotate(68)');
        }

        const accuracyRatio = deltaTicks <= 8 ? 1.0 : staysOnCliff ? 0.75 : 0.0;
        const chipMultiplier = deltaTicks <= 8 ? 1.0 : staysOnCliff ? 0.85 : 0.0;
        context.onRevealFlash?.(staysOnCliff);

        scheduleReveal(
          () => {
            emitOnce({
              isCorrect: staysOnCliff,
              accuracyRatio,
              chipMultiplier,
              chosenSummary: `${mapNormToDisplay(guessNorm)} (${deltaTicks} steps off)`,
              trueAnswerDisplay: formatNumericWithUnitV7(String(num.target), num.unit ?? ''),
              triggeredKlaxon: !staysOnCliff && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: false,
            });
          },
          420,
          240,
        );
      };

      lockBtn.addEventListener('click', commitCliffGuess);

      track.addEventListener('pointerdown', (e: PointerEvent) => {
        if (resolved || locking || disposed || !isInputArmed()) return;
        sliding = true;
        try {
          track.setPointerCapture(e.pointerId);
        } catch {
          // Synthetic pointer safety
        }
        setFromClientX(e.clientX);
      });

      track.addEventListener('pointermove', (e: PointerEvent) => {
        if (!sliding || resolved || locking || disposed) return;
        setFromClientX(e.clientX);
      });

      const stopSlide = (e: PointerEvent): void => {
        if (!sliding) return;
        sliding = false;
        try {
          if (track.hasPointerCapture(e.pointerId)) {
            track.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Safe release
        }
      };

      track.addEventListener('pointerup', stopSlide);
      track.addEventListener('pointercancel', stopSlide);
      dragResetHandlers.push(() => {
        sliding = false;
      });

      layout.append(inclineBox, controlsRow);
      root.appendChild(layout);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const bias = ((Math.abs(clue.qid) % 5) - 2) * 3;
        const lowPct = Math.max(0, truthNorm - 14 + bias);
        const highPct = Math.min(100, truthNorm + 14 + bias);
        const p0 = slopePt(lowPct);
        const p1 = slopePt(highPct);
        cliffFiftyEl.setAttribute('x1', p0.x.toFixed(1));
        cliffFiftyEl.setAttribute('y1', p0.y.toFixed(1));
        cliffFiftyEl.setAttribute('x2', p1.x.toFixed(1));
        cliffFiftyEl.setAttribute('y2', p1.y.toFixed(1));
        cliffFiftyEl.setAttribute('stroke-opacity', '0.9');
        upsertLifelineRibbon(
          'fifty',
          `<span class="ws7-stamp-fifty">50/50 CUT</span><span>SAFE ZONE: ${escHtml(mapNormToDisplay(lowPct))} – ${escHtml(mapNormToDisplay(highPct))}</span>`,
        );
        context.onTactileSfx?.('SHUTTER_CLACK');
        return [0, 1];
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const offset = clue.qid % 2 === 0 ? 4 : -4;
        const crowdPct = Math.max(0, Math.min(100, truthNorm + offset));
        const confidence = Math.max(60, Math.min(89, Math.round(Math.max(...percentages, 71))));
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL (${confidence}%): SLIDE NEAR <strong style="color:#FFD166;">${escHtml(mapNormToDisplay(crowdPct))}</strong></span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 11. TOY_11_MISSING_VOWELS_WHEEL: *Concentration / Wheel* Letter Board
    // ------------------------------------------------------------------------
    case 'TOY_11_MISSING_VOWELS_WHEEL': {
      if (!isInsideMonitorChassis) {
        appendShowcasePromptBanner(root, 'Tap the Vowel Strip that solves the Puzzle Board!');
      }

      const vow = resolveMissingVowelsPayload(clue);
      const cutDrums = new Set<number>();

      const layout = document.createElement('div');
      layout.className = 'ws7-vowels-layout';

      const rack = document.createElement('div');
      rack.className = 'ws7-solari-rack';

      const maskedArr = Array.from(vow.maskedDisplay);
      const renderSolari = (decodedText: string | null): void => {
        const src = decodedText ?? vow.maskedDisplay;
        const words = src.split(/\s+/).filter(Boolean);
        let globalIdx = 0;
        let revealOrdinal = 0;
        rack.innerHTML = words
          .map((word) => {
            while (globalIdx < src.length && src[globalIdx] === ' ') {
              globalIdx++;
            }
            const tiles = Array.from(word)
              .map((ch) => {
                const charIdx = globalIdx++;
                const isBlank = ch === '_';
                const wasBlank = decodedText !== null && maskedArr[charIdx] === '_';
                const delayStyle =
                  wasBlank && !context.reducedMotion
                    ? ` style="animation-delay:${revealOrdinal++ * 36}ms;"`
                    : '';
                return `<span class="ws7-flap-tile${isBlank ? ' is-blank' : ''}${wasBlank ? ' is-revealed' : ''}"${delayStyle}>${escHtml(isBlank ? '?' : ch)}</span>`;
              })
              .join('');
            return `<span class="ws7-solari-word">${tiles}</span>`;
          })
          .join('');
      };
      renderSolari(null);

      const drumsGrid = document.createElement('div');
      drumsGrid.className = 'ws7-drums-grid';

      const safePruneIdx =
        clue.waiverPruneIdx !== vow.correctChoiceIdx
          ? clue.waiverPruneIdx
          : (vow.correctChoiceIdx + 1) % 4;
      const safePoisonIdx =
        clue.poisonedFixIdx !== vow.correctChoiceIdx
          ? clue.poisonedFixIdx
          : (vow.correctChoiceIdx + 2) % 4;
      const safeCanaryIdx =
        typeof context.canaryTickIdx === 'number'
          ? context.canaryTickIdx === clue.answerIdx
            ? vow.correctChoiceIdx
            : safePoisonIdx
          : null;
      const vowelClueOverlay = {
        ...clue,
        answerIdx: vow.correctChoiceIdx as 0 | 1 | 2 | 3,
        waiverPruneIdx: safePruneIdx as 0 | 1 | 2 | 3,
        poisonedFixIdx: safePoisonIdx as 0 | 1 | 2 | 3,
      };
      const vowelContext: TactileContraptionContextV7 = {
        ...context,
        canaryTickIdx: safeCanaryIdx,
      };

      const drumEls: HTMLButtonElement[] = [];
      const drumTails: HTMLSpanElement[] = [];
      const drumPollSlots: HTMLDivElement[] = [];

      vow.vowelChoices.forEach((cluster, idx) => {
        const letters = cluster
          .split('-')
          .map((s) => s.trim())
          .filter(Boolean);
        const tilesHtml =
          letters.length > 0
            ? letters.map((ch) => `<span class="ws7-vowel-tile">${escHtml(ch)}</span>`).join(' ')
            : escHtml(cluster);
        const drum = document.createElement('button');
        drum.type = 'button';
        drum.className = 'ws7-vowel-drum';
        drum.dataset.drumIdx = String(idx);
        drum.dataset.choiceIdx = String(idx);
        drum.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;">
            <span class="ws7-choice-copy" style="display:inline;text-align:center;line-height:1.5;font-family:var(--ws7-toy-num);font-size:16px;font-weight:800;">${tilesHtml}</span>
            <span class="ws7-pad-tail"></span>
          </div>
          ${renderDiegeticChoiceOverlaysHtml(vowelClueOverlay, idx, vowelContext)}
          <div class="ws7-poll-slot"></div>
        `;

        const tailEl = drum.querySelector('.ws7-pad-tail') as HTMLSpanElement;
        const pollSlot = drum.querySelector('.ws7-poll-slot') as HTMLDivElement;
        drumEls.push(drum);
        drumTails.push(tailEl);
        drumPollSlots.push(pollSlot);

        drum.addEventListener('click', () => {
          if (resolved || locking || disposed || cutDrums.has(idx) || !isInputArmed()) return;
          const isCorrect = idx === vow.correctChoiceIdx;
          runTwoBeatChoiceReveal({
            containerEl: drumsGrid,
            chosenEl: drum,
            correctEl: drumEls[vow.correctChoiceIdx] ?? null,
            chosenTailSlot: tailEl,
            correctTailSlot: drumTails[vow.correctChoiceIdx] ?? null,
            isCorrect,
            sfx: 'SHUTTER_CLACK',
            onBeat2Extra: () => {
              renderSolari(vow.fullAnswer);
            },
            resolution: {
              isCorrect,
              accuracyRatio: isCorrect ? 1.0 : 0.0,
              chipMultiplier: 1.0,
              chosenSummary: `${cluster} -> ${isCorrect ? vow.fullAnswer : vow.maskedDisplay}`,
              trueAnswerDisplay: vow.fullAnswer,
              triggeredKlaxon: !isCorrect && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: !isCorrect && idx === safePoisonIdx,
            },
          });
        });

        drumsGrid.appendChild(drum);
      });

      layout.append(rack, drumsGrid);
      root.appendChild(layout);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const toCut = pickTwoWrongChoiceIndices(vow.correctChoiceIdx, vowelClueOverlay, cutDrums);
        for (const idx of toCut) {
          cutDrums.add(idx);
          const drum = drumEls[idx];
          if (drum) {
            drum.classList.add('is-fifty-cut');
            drum.disabled = true;
            appendFiftyStampToMeta(drum);
            drumPollSlots[idx].classList.remove('is-visible');
            drumPollSlots[idx].innerHTML = '';
          }
        }
        context.onTactileSfx?.('SHUTTER_CLACK');
        return toCut;
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        // Map percentages cleanly so the highest percentage aligns with vow.correctChoiceIdx if caller indexed by clue.answerIdx
        const remapped = [...percentages];
        if (remapped.length >= 4 && clue.answerIdx !== vow.correctChoiceIdx) {
          const tmp = remapped[clue.answerIdx];
          remapped[clue.answerIdx] = remapped[vow.correctChoiceIdx];
          remapped[vow.correctChoiceIdx] = tmp;
        }
        const live = [0, 1, 2, 3].filter((i) => !cutDrums.has(i));
        const normalized = normalizeLivePollPercentages(remapped, live);
        let maxPct = -1;
        normalized.forEach((v) => {
          if (v > maxPct) maxPct = v;
        });
        [0, 1, 2, 3].forEach((idx) => {
          const slot = drumPollSlots[idx];
          if (cutDrums.has(idx)) {
            slot.classList.remove('is-visible');
            slot.innerHTML = '';
            return;
          }
          const pct = normalized.get(idx) ?? 0;
          slot.innerHTML = renderPollBarBadgeHtml(pct, pct === maxPct && maxPct > 0);
          slot.classList.add('is-visible');
        });
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 12. TOY_12_CONSPIRACY_LASSO: 3x3 Pop-Modernist TV Lightboard
    // ------------------------------------------------------------------------
    case 'TOY_12_CONSPIRACY_LASSO': {
      const lasso = resolveLassoPayload(clue);
      const lassoPromptText =
        !isInsideMonitorChassis && clue.lasso
          ? `${lasso.connectionPrompt} · Pin 3 Cards with Red Yarn!`
          : 'Pin Red Yarn Across All 3 Connected Studio Cards!';
      const lassoBanner = appendShowcasePromptBanner(root, lassoPromptText);
      const lassoCountChip = document.createElement('span');
      lassoCountChip.style.cssText =
        'padding:1px 8px;border-radius:999px;background:#5C301B;color:#FFD166;box-shadow:inset 0 0 0 1.5px #FFD166;font-size:14.5px;font-weight:900;';
      lassoCountChip.textContent = '0 / 3';
      lassoBanner.appendChild(lassoCountChip);

      const picked: number[] = [];
      const cutCards = new Set<number>();

      const board = document.createElement('div');
      board.className = 'ws7-corkboard';

      const twineSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      twineSvg.setAttribute(
        'style',
        'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;',
      );

      const cardEls: HTMLButtonElement[] = [];

      const updateTwine = (revealTone?: 'correct' | 'wrong'): void => {
        lassoCountChip.textContent = `${picked.length} / 3`;
        cardEls.forEach((el, idx) => el.classList.toggle('is-lassoed', picked.includes(idx)));
        const bRect = board.getBoundingClientRect();
        if (bRect.width <= 0 || picked.length < 2) {
          twineSvg.innerHTML = '';
          return;
        }
        const pts = picked.map((idx) => {
          const r = cardEls[idx].getBoundingClientRect();
          return {
            x: r.left + r.width * 0.5 - bRect.left,
            y: r.top + 8 - bRect.top,
          };
        });
        const closed = picked.length === 3 ? [...pts, pts[0]] : pts;
        const poly = closed.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        const strokeCol =
          revealTone === 'correct' ? '#22C55E' : revealTone === 'wrong' ? '#EF4444' : '#FF6738';
        const fillCol =
          revealTone === 'correct'
            ? 'rgba(34,197,94,0.22)'
            : revealTone === 'wrong'
              ? 'rgba(239,68,68,0.22)'
              : picked.length === 3
                ? 'rgba(255,103,56,0.18)'
                : 'none';
        const drawCls = !context.reducedMotion ? ' class="ws7-twine-animated"' : '';
        twineSvg.innerHTML = `
          <polyline${drawCls} pathLength="100" points="${poly}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
          <polyline points="${poly}" fill="none" stroke="#FFD166" stroke-width="1.8" stroke-dasharray="5 3"/>
        `;
      };

      const checkTriadComplete = (): void => {
        if (picked.length < 3 || resolved || locking || disposed) return;
        locking = true;
        context.onTactileSfx?.('TWINE_TAUT');
        const targetSet = new Set<number>(lasso.triadIndices);
        const isCorrect = picked.every((idx) => targetSet.has(idx));
        const chosenText = picked.map((idx) => lasso.cards[idx]).join(' + ');
        const trueText = lasso.triadIndices.map((idx) => lasso.cards[idx]).join(' + ');

        // Illuminate true triad cards in Radiant Emerald & wrong picks in Broadcast Vermilion!
        updateTwine(isCorrect ? 'correct' : 'wrong');
        cardEls.forEach((el, idx) => {
          el.disabled = true;
          if (targetSet.has(idx)) {
            el.classList.add('is-reveal-correct');
          } else if (picked.includes(idx)) {
            el.classList.add('is-reveal-wrong');
          }
        });

        context.onRevealFlash?.(isCorrect);
        scheduleReveal(
          () => {
            emitOnce({
              isCorrect,
              accuracyRatio: isCorrect ? 1.0 : 0.0,
              chipMultiplier: isCorrect ? 1.15 : 0.0,
              chosenSummary: chosenText,
              trueAnswerDisplay: trueText,
              triggeredKlaxon: !isCorrect && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: false,
            });
          },
          420,
          220,
        );
      };

      let lassoDragging = false;
      dragResetHandlers.push(() => {
        lassoDragging = false;
      });

      lasso.cards.slice(0, 9).forEach((cardLabel, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'ws7-pin-card ws7-cream-plaque';
        card.dataset.cardIdx = String(idx);
        card.innerHTML = `<span class="ws7-brass-tack" aria-hidden="true"></span><span>${escHtml(cardLabel)}</span>`;

        card.addEventListener('pointerdown', () => {
          if (resolved || locking || disposed || cutCards.has(idx) || picked.length >= 3 || !isInputArmed()) {
            return;
          }
          lassoDragging = true;
          const existing = picked.indexOf(idx);
          if (existing >= 0) {
            picked.splice(existing, 1);
          } else {
            picked.push(idx);
            context.onTactileSfx?.('TICK');
          }
          updateTwine();
          checkTriadComplete();
        });

        cardEls.push(card);
        board.appendChild(card);
      });

      board.addEventListener('pointermove', (e: PointerEvent) => {
        if (!lassoDragging || resolved || locking || disposed || picked.length >= 3) return;
        const el = document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest('[data-card-idx]') as HTMLElement | null;
        if (!el || el.dataset.cardIdx === undefined) return;
        const idx = Number(el.dataset.cardIdx);
        if (!cutCards.has(idx) && !picked.includes(idx)) {
          picked.push(idx);
          context.onTactileSfx?.('TICK');
          updateTwine();
          checkTriadComplete();
        }
      });

      const onWindowPointerUp = (): void => {
        lassoDragging = false;
      };
      window.addEventListener('pointerup', onWindowPointerUp);
      cleanups.push(() => window.removeEventListener('pointerup', onWindowPointerUp));

      board.appendChild(twineSvg);
      root.appendChild(board);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const triadSet = new Set<number>(lasso.triadIndices);
        const decoys = cardEls
          .map((_, idx) => idx)
          .filter((idx) => !triadSet.has(idx) && !cutCards.has(idx))
          .slice(0, 3);
        for (const idx of decoys) {
          cutCards.add(idx);
          const pos = picked.indexOf(idx);
          if (pos >= 0) picked.splice(pos, 1);
          const card = cardEls[idx];
          if (card) {
            card.classList.add('is-fifty-cut');
            card.disabled = true;
            appendFiftyStampToMeta(card);
          }
        }
        updateTwine();
        context.onTactileSfx?.('SHUTTER_CLACK');
        return decoys;
      };

      showAudiencePollImpl = () => {
        if (resolved || locking || disposed) return;
        const firstAnchor = lasso.cards[lasso.triadIndices[0]] ?? '';
        upsertLifelineRibbon(
          'poll',
          `<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${renderPollIconMicroSvgV7()} STUDIO POLL: 81% OF THE AUDIENCE LINKED <strong style="color:#FFD166;">${escHtml(firstAnchor)}</strong> INTO THE TRIAD!</span>`,
        );
        context.onTactileSfx?.('DETENT');
      };

      break;
    }

    // ------------------------------------------------------------------------
    // 13. TOY_13_CYANOTYPE_LOUPE: 1966 RCA Color TV Visual Monitor Plates
    // ------------------------------------------------------------------------
    case 'TOY_13_CYANOTYPE_LOUPE': {
      const cyano = resolveCyanotypePayload(clue);

      appendShowcasePromptBanner(
        root,
        'Inspect Studio Clue Blueprint — tap Zone A–D or its Answer Pad!',
      );

      const outerLayout = document.createElement('div');
      outerLayout.className = 'ws7-cyano-outer';
      outerLayout.dataset.hasLegend = 'true';
      root.appendChild(outerLayout);

      const wrap = document.createElement('div');
      wrap.className = 'ws7-cyanotype-wrap';
      outerLayout.appendChild(wrap);

      const distractorZones = [
        (cyano.targetZoneIdx + 2) % 8,
        (cyano.targetZoneIdx + 5) % 8,
        (cyano.targetZoneIdx + 7) % 8,
      ];
      const choiceToZone: number[] = [];
      let dPtr = 0;
      for (let c = 0; c < 4; c++) {
        if (c === clue.answerIdx) choiceToZone.push(cyano.targetZoneIdx);
        else choiceToZone.push(distractorZones[dPtr++]);
      }
      const zoneToChoice = new Map<number, number>();
      choiceToZone.forEach((z, cIdx) => zoneToChoice.set(z, cIdx));

      const cutChoices = new Set<number>();
      const cutZones = new Set<number>();
      const legendBtns: HTMLButtonElement[] = [];
      const legendPollSlots: HTMLDivElement[] = [];

      const hasPatentTube =
        Boolean(context.hasPatentCyanotypeTube) ||
        Boolean(context.equippedRelicIds?.includes('relic_patent_cyanotype_tube'));
      const patentHintIdx =
        context.dayJob === 'PATENT_CLERK' || hasPatentTube
          ? cyano.targetZoneIdx
          : null;
      const pruneZoneIdx = context.pruneActive
        ? choiceToZone[clue.waiverPruneIdx]
        : null;
      const poisonedZoneIdx = choiceToZone[clue.poisonedFixIdx];
      const canaryZoneIdx =
        typeof context.canaryTickIdx === 'number'
          ? (choiceToZone[context.canaryTickIdx] ?? cyano.targetZoneIdx)
          : null;

      const selectZoneByIndex = (zIdx: number): void => {
        if (resolved || locking || disposed || cutZones.has(zIdx) || !isInputArmed()) return;
        locking = true;
        context.onLockInStart?.(isClutch);
        context.onTactileSfx?.('IRIS_FLASH');
        mountBlueprint(zIdx);

        const isCorrect = zIdx === cyano.targetZoneIdx;
        const cIdx = zoneToChoice.get(zIdx);
        const pickedLabel =
          cIdx !== undefined
            ? clue.choices[cIdx]
            : isCorrect
              ? cyano.targetZoneName
              : `Zone #${zIdx + 1}`;
        // Highlight chosen & true legend button in Emerald (✓) / Vermilion (✗)!
        legendBtns.forEach((btn, idx) => {
          btn.disabled = true;
          if (idx === clue.answerIdx) {
            btn.classList.add('is-reveal-correct');
          } else if (!isCorrect && idx === cIdx) {
            btn.classList.add('is-reveal-wrong');
          }
        });
        context.onRevealFlash?.(isCorrect);
        scheduleReveal(
          () => {
            emitOnce({
              isCorrect,
              accuracyRatio: isCorrect ? 1.0 : 0.0,
              chipMultiplier: 1.15,
              chosenSummary: pickedLabel,
              trueAnswerDisplay: cyano.targetZoneName,
              triggeredKlaxon: !isCorrect && Boolean(clue.isKlaxonMyth),
              fellForPoisonedFix: !isCorrect && zIdx === poisonedZoneIdx,
            });
          },
          400,
          200,
        );
      };

      const mountBlueprint = (flashIdx: number | null): void => {
        wrap.innerHTML = renderCyanotypePlateSVG(cyano.plateId, {
          activeZoneIdx: flashIdx,
          revealedTargetIdx: flashIdx !== null ? cyano.targetZoneIdx : null,
          patentClerkHintIdx: patentHintIdx,
          pruneZoneIdx,
          canaryZoneIdx,
          poisonedZoneIdx,
          uvLoupeActive: context.uvLoupeActive,
        });

        const chambers = wrap.querySelectorAll<SVGGElement>('[data-zone-idx]');
        chambers.forEach((g) => {
          const zIdx = Number(g.dataset.zoneIdx ?? 0);
          if (cutZones.has(zIdx)) {
            g.style.opacity = '0.2';
            g.style.pointerEvents = 'none';
            return;
          }
          const cIdx = zoneToChoice.get(zIdx);
          if (cIdx !== undefined) {
            const x0 = Number(g.dataset.x0 ?? 24);
            const y0 = Number(g.dataset.y0 ?? 30);
            const pill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            pill.setAttribute('x', String(x0 + 6));
            pill.setAttribute('y', String(y0 + 6));
            pill.setAttribute('width', '26');
            pill.setAttribute('height', '23');
            pill.setAttribute('rx', '6');
            pill.setAttribute('fill', '#FFD166');
            g.appendChild(pill);

            const badge = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            badge.setAttribute('x', String(x0 + 19));
            badge.setAttribute('y', String(y0 + 23));
            badge.setAttribute('text-anchor', 'middle');
            badge.setAttribute('fill', '#141B29');
            badge.setAttribute('font-family', 'Jost, sans-serif');
            badge.setAttribute('font-size', '16');
            badge.setAttribute('font-weight', '900');
            badge.textContent = STUDIO_LETTERS_V7[cIdx];
            g.appendChild(badge);
          } else {
            g.style.opacity = '0.26';
            g.style.pointerEvents = 'none';
          }

          if (flashIdx !== null) {
            if (zIdx === flashIdx) {
              const x0 = Number(g.dataset.x0 ?? 24);
              const y0 = Number(g.dataset.y0 ?? 30);
              const cx = Number(g.dataset.cx ?? x0 + 55);
              const cy = Number(g.dataset.cy ?? y0 + 56);
              const reticle = document.createElementNS('http://www.w3.org/2000/svg', 'g');
              reticle.setAttribute('class', context.reducedMotion ? '' : 'ws7-loupe-reticle');
              const ringColor = zIdx === cyano.targetZoneIdx ? '#22C55E' : '#FFD166';
              reticle.innerHTML = `
                <circle cx="${cx}" cy="${cy}" r="26" fill="none" stroke="${ringColor}" stroke-width="3" stroke-dasharray="7 4"/>
                <line x1="${cx - 34}" y1="${cy}" x2="${cx - 18}" y2="${cy}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${cx + 18}" y1="${cy}" x2="${cx + 34}" y2="${cy}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${cx}" y1="${cy - 34}" x2="${cx}" y2="${cy - 18}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${cx}" y1="${cy + 18}" x2="${cx}" y2="${cy + 34}" stroke="#FFFDF7" stroke-width="2.2"/>
              `;
              g.appendChild(reticle);
            }
            return;
          }

          g.addEventListener('click', () => selectZoneByIndex(zIdx));
          g.addEventListener('keydown', (ke: KeyboardEvent) => {
            if (ke.key === 'Enter' || ke.key === ' ') {
              ke.preventDefault();
              selectZoneByIndex(zIdx);
            }
          });
        });
      };

      mountBlueprint(null);

      // Always render the 4 A–D Answer Pads even when the clue stem mentions spatial coordinates
      const legendGrid = document.createElement('div');
      legendGrid.className = 'ws7-cyano-legend-grid';
      clue.choices.forEach((label, cIdx) => {
        const zIdx = choiceToZone[cIdx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws7-cyano-legend-btn ws7-cream-plaque';
        btn.dataset.choiceIdx = String(cIdx);
        btn.innerHTML = `
          <span class="ws7-choice-copy" style="font-size:14.5px;"><strong style="color:#008B9A;font-family:var(--ws7-toy-caps);">${STUDIO_LETTERS_V7[cIdx]}.</strong> ${escHtml(label)}</span>
          ${renderDiegeticChoiceOverlaysHtml(clue, cIdx, context)}
          <div class="ws7-poll-slot"></div>
        `;
        btn.addEventListener('click', () => selectZoneByIndex(zIdx));
        legendBtns.push(btn);
        legendPollSlots.push(btn.querySelector('.ws7-poll-slot') as HTMLDivElement);
        legendGrid.appendChild(btn);
      });
      outerLayout.appendChild(legendGrid);

      applyFiftyFiftyImpl = () => {
        if (resolved || locking || disposed) return [];
        const toCut = pickTwoWrongChoiceIndices(clue.answerIdx, clue, cutChoices);
        for (const cIdx of toCut) {
          cutChoices.add(cIdx);
          cutZones.add(choiceToZone[cIdx]);
          const btn = legendBtns[cIdx];
          if (btn) {
            btn.classList.add('is-fifty-cut');
            btn.disabled = true;
            appendFiftyStampToMeta(btn);
            legendPollSlots[cIdx].classList.remove('is-visible');
            legendPollSlots[cIdx].innerHTML = '';
          }
        }
        mountBlueprint(null);
        context.onTactileSfx?.('SHUTTER_CLACK');
        return toCut;
      };

      showAudiencePollImpl = (percentages) => {
        if (resolved || locking || disposed) return;
        const live = [0, 1, 2, 3].filter((i) => !cutChoices.has(i));
        const normalized = normalizeLivePollPercentages(percentages, live);
        let maxPct = -1;
        normalized.forEach((v) => {
          if (v > maxPct) maxPct = v;
        });
        [0, 1, 2, 3].forEach((idx) => {
          const slot = legendPollSlots[idx];
          if (cutChoices.has(idx)) {
            slot.classList.remove('is-visible');
            slot.innerHTML = '';
            return;
          }
          const pct = normalized.get(idx) ?? 0;
          slot.innerHTML = renderPollBarBadgeHtml(pct, pct === maxPct && maxPct > 0);
          slot.classList.add('is-visible');
        });
        context.onTactileSfx?.('DETENT');
      };

      break;
    }
  }

  queueMicrotask(() => {
    if (!disposed) enhanceMountedQuestionChassisV7(container);
  });

  return {
    toyId,
    cardStyle: resolvedCardStyle,
    applyFiftyFiftyPrune(): readonly number[] {
      if (fiftyFiftyPruned !== null) return fiftyFiftyPruned;
      fiftyFiftyPruned = applyFiftyFiftyImpl();
      queueMicrotask(() => {
        if (!disposed) enhanceMountedQuestionChassisV7(container);
      });
      return fiftyFiftyPruned;
    },
    showAudiencePollOverlay(percentages: readonly number[]): void {
      showAudiencePollImpl(percentages);
      queueMicrotask(() => {
        if (!disposed) enhanceMountedQuestionChassisV7(container);
      });
    },
    rearmInputWindow(ms: number = 320): void {
      if (disposed) return;
      const safeMs = Math.max(0, Number.isFinite(ms) ? ms : 320);
      sawFreshPointerDown = false;
      armDeadlineMs = nowMs() + safeMs;
      for (const resetDrag of dragResetHandlers) {
        resetDrag();
      }
      if (!resolved && !locking) {
        root.querySelectorAll('.is-thrown, .is-amber-lock').forEach((el) => {
          el.classList.remove('is-thrown', 'is-amber-lock');
        });
      }
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      for (const id of timers) window.clearTimeout(id);
      for (const fn of cleanups) fn();
      if (root.parentElement === container) {
        container.removeChild(root);
      }
    },
  };
}
