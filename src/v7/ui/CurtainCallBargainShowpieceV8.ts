/// <reference types="vite/client" />
// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (Release 1 — Sale of the Century)
// `src/v7/ui/CurtainCallBargainShowpieceV8.ts`
// True 1966–1969 *Sale of the Century* Instant Bargain Showcase:
//  - Lazy runtime `./assets/v10/bargain_spotlight_stage.webp` inside a 16:9
//    brass-framed spotlight stage viewport with parted crimson velvet curtains
//  - Painted gouache luxury prize sprite (from `atlas_manifest_v9.json` /
//    `atlas_prizes.webp` or explicit `spriteUrl`/`atlasRect`) centered directly on
//    the walnut-and-brass turntable with elliptical contact shadow & nameplate
//  - Crystal-clear RCA Warm Cream (#F7EEDB) Cost vs. Gain visual equation:
//      YOU SPEND: -$X Live Score + remaining-lead readout vs Rival
//      YOU GET: KEPT FOREVER [Luxury Prize] + TONIGHT'S PERK [Live Advantage]
//  - Zero S3 banned dark-navy hexes, zero ellipsis truncation, <= 620px height
//    on compact 390x660 portrait with zero vertical scrolling.
// ============================================================================

import type {
  InstantBargainChoiceResultV8,
  InstantBargainItemV8,
} from '../contracts_v7';
import { RELIC_CATALOG_V7 } from '../campaign/CastAndRelicsCatalogV7';
import {
  getAtlasSpriteEntryV9,
  grantShowroomPrizeV9,
  loadAtlasManifestV9,
  pickInstantBargainPrizeV9,
} from '../../v9/ShowroomAndCatalogsV9';
import {
  runVelvetCurtainRevealV14,
  type VelvetCurtainTheaterHandleV14,
} from './VelvetCurtainTheaterV14';

export interface InstantBargainLuxuryPrizeOptV10 {
  id: string;
  title: string;
  valueDollars: number;
  spriteUrl?: string;
  atlasRect?: {
    x: number;
    y: number;
    w: number;
    h: number;
    atlasUrl: string;
    atlasW: number;
    atlasH: number;
  };
}

export interface CurtainCallBargainShowpieceOptsV8 {
  playerCash: number;
  rivalCash: number;
  rivalName: string;
  turnNumber: number;
  isCampaign: boolean;
  isCouch2P?: boolean;
  activePlayerName?: string;
  candidateRelic?: { relicId: string; name: string; summary: string };
  overrideItems?: readonly [
    InstantBargainItemV8,
    InstantBargainItemV8,
    InstantBargainItemV8,
  ];
  reducedMotion?: boolean;
  onBellSfx?: () => void;
  onBuySfx?: (item: InstantBargainItemV8) => void;
  onNoSaleSfx?: () => void;
  // Release 1 F10 Showcase extensions (optional for caller backward-compatibility)
  rivalScore?: number;
  safeLeadDollars?: number;
  stageOrChapter?: number;
  luxuryPrize?: InstantBargainLuxuryPrizeOptV10;
  livePerkLabel?: string;
  livePerkDetail?: string;
}

const CURTAIN_BARGAIN_STYLE_ID_V8 = 'wsv8-curtain-bargain-sunlit-styles';

const CURTAIN_BARGAIN_CSS_V8 = `
html body .wsv8-ccb-overlay,
html body .wsv8-ccb-overlay * {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html body .wsv8-ccb-overlay {
  --ccb-walnut: #6E3B23;
  --ccb-walnut-deep: #4A2412;
  --ccb-brass: #D9A441;
  --ccb-brass-bright: #FFD166;
  --ccb-brass-deep: #8F6014;
  --ccb-cream-rca: #F7EEDB;
  --ccb-cream-warm: #FAF2DF;
  --ccb-ivory: #FFFDF7;
  --ccb-curtain-crimson: #B8253E;
  --ccb-peacock: #008B94;
  --ccb-peacock-deep: #00666E;
  --ccb-tangerine: #FF6B35;
  --ccb-tangerine-deep: #C84012;
  --ccb-emerald: #138A4B;
  --ccb-cerise: #E6397A;
  --ccb-ink: #141B29;
  --ccb-ink-soft: #364154;

  --ccb-font-show: 'Caprasimo', Georgia, serif;
  --ccb-font-broadcast: 'Jost', 'League Spartan', 'Plus Jakarta Sans', sans-serif;
  --ccb-font-solari: 'Michroma', 'Chakra Petch', 'Jost', sans-serif;
  --ccb-font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;

  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  z-index: 95;
  pointer-events: auto;
  user-select: none;
  font-family: var(--ccb-font-body);
  font-size: 14px;
  color: var(--ccb-ink);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding:
    max(6px, env(safe-area-inset-top, 0px))
    max(8px, env(safe-area-inset-right, 0px))
    max(8px, env(safe-area-inset-bottom, 0px))
    max(8px, env(safe-area-inset-left, 0px));
  background:
    radial-gradient(ellipse 88% 74% at 50% 42%, rgba(28, 16, 10, 0.16) 0%, rgba(28, 16, 10, 0.42) 68%, rgba(20, 11, 7, 0.58) 100%);
  backdrop-filter: none;
  animation: wsv8-ccb-stage-in 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
}

html body .wsv8-ccb-overlay[data-exiting='true'] {
  animation: wsv8-ccb-stage-out 0.14s ease-in forwards;
}

html body .wsv8-ccb-proscenium {
  position: relative;
  z-index: 2;
  width: min(650px, 100%);
  max-height: calc(100dvh - 14px);
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 11px;
  border-radius: 20px;
  background:
    radial-gradient(ellipse 90% 48% at 50% 0%, #FFFDF7 0%, transparent 66%),
    linear-gradient(180deg, #FAF2DF 0%, #F4E7CA 64%, #EAD9B6 100%);
  border: 3px solid var(--ccb-brass);
  box-shadow:
    inset 0 2px 0 #FFFDF7,
    0 0 0 5px var(--ccb-walnut),
    0 8px 0 var(--ccb-walnut-deep),
    0 22px 48px rgba(42, 18, 8, 0.64);
  overflow: hidden;
}

/* 1. Compact Header Banner */
html body .wsv8-ccb-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 12px;
  background: linear-gradient(180deg, #FFFDF7 0%, #F8E9C8 100%);
  border: 2px solid var(--ccb-brass);
  box-shadow: inset 0 1px 0 #FFFFFF, 0 2px 6px rgba(110, 59, 35, 0.14);
}

html body .wsv8-ccb-title-group {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

html body .wsv8-ccb-bell-svg {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  transform-origin: 50% 10%;
  animation: wsv8-ccb-bell-swing 0.6s ease-in-out 3;
}

html body .wsv8-ccb-headline {
  margin: 0;
  font-family: var(--ccb-font-broadcast);
  font-size: clamp(13.5px, 2.2vw, 18px);
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ccb-walnut-deep);
}

html body .wsv8-ccb-lead-pill {
  flex: 0 0 auto;
  padding: 4px 10px;
  border-radius: 999px;
  font-family: var(--ccb-font-broadcast);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  background: #E2F7EC;
  border: 1.5px solid #138A4B;
  color: #0B5D31;
}

html body .wsv8-ccb-lead-pill[data-tone='tie'] {
  background: #FFF2C6;
  border-color: #D9A441;
  color: #7A4800;
}

html body .wsv8-ccb-lead-pill[data-tone='danger'] {
  background: #FFE3EE;
  border-color: var(--ccb-cerise);
  color: #8F1042;
}

/* 2. 16:9 Brass-Framed Velvet Spotlight Stage */
html body .wsv8-ccb-stage-viewport {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 290px;
  align-self: center;
  border-radius: 14px;
  border: 3px solid var(--ccb-brass);
  background-color: #4A2412;
  background-size: cover;
  background-position: center center;
  box-shadow:
    inset 0 0 24px rgba(24, 12, 6, 0.48),
    0 0 0 2px var(--ccb-walnut),
    0 8px 18px rgba(74, 36, 18, 0.34);
  overflow: hidden;
}

html body .ws12-ccb-sale-price-tag {
  position: absolute;
  top: 8px;
  left: 10px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 8px;
  background: linear-gradient(180deg, #FFF3B8 0%, #F2A922 54%, #B8740C 100%);
  border: 1.5px solid #FFFDF7;
  box-shadow: 0 3px 0 #4A2412, 0 6px 14px rgba(20, 10, 4, 0.5);
  color: #141B29;
  font-family: var(--ccb-font-broadcast);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transform: rotate(-1.5deg);
}

html body .wsv8-ccb-stage-viewport:has(.ws14-curtain-theater) .ws12-ccb-sale-price-tag{top:24px;z-index:8}
html body .wsv8-ccb-stage-viewport .ws14-curtain-skip-pill{bottom:52px;right:8px;padding:4px 10px;z-index:9}

html body .ws12-ccb-turntable-rim {
  position: absolute;
  bottom: -9px;
  left: 50%;
  transform: translateX(-50%);
  width: clamp(98px, 22vw, 162px);
  height: clamp(18px, 3.6vw, 26px);
  border-radius: 50%;
  background: linear-gradient(90deg, #8F5605 0%, #FFE494 32%, #D9A441 55%, #FFF8DC 78%, #8F5605 100%);
  border: 1.5px solid #4A2412;
  box-shadow: 0 4px 10px rgba(20, 10, 4, 0.65), 0 0 16px rgba(255, 209, 102, 0.42);
  z-index: 0;
}

html body .wsv8-ccb-stage-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  display: block;
  pointer-events: none;
}

html body .wsv8-ccb-turntable-hero {
  position: absolute;
  left: 50%;
  bottom: 22.5%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  pointer-events: none;
}

html body .wsv8-ccb-prize-shadow {
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: clamp(78px, 18vw, 136px);
  height: clamp(14px, 3vw, 22px);
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(20, 10, 4, 0.72) 0%, rgba(20, 10, 4, 0.24) 60%, transparent 100%);
  z-index: 1;
}

html body .wsv8-ccb-prize-sprite {
  position: relative;
  z-index: 2;
  width: clamp(82px, 18vw, 134px);
  height: clamp(82px, 18vw, 134px);
  border-radius: 50%;
  border: 2.5px solid var(--ccb-brass-bright);
  background-color: #FAF2DF;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  box-shadow:
    0 6px 14px rgba(20, 10, 4, 0.45),
    0 0 18px rgba(255, 209, 102, 0.48);
  animation: wsv8-ccb-prop-hover 2.8s ease-in-out infinite;
}

html body .wsv8-ccb-prize-sprite[data-cutout='true'] {
  border: none;
  border-radius: 0;
  background-color: transparent;
  box-shadow: none;
  filter: drop-shadow(0 8px 12px rgba(20, 10, 4, 0.62)) drop-shadow(0 0 12px rgba(255, 222, 138, 0.36));
}

html body .wsv8-ccb-brass-nameplate {
  position: absolute;
  left: 50%;
  bottom: 7px;
  transform: translateX(-50%);
  z-index: 4;
  max-width: calc(100% - 20px);
  padding: 4px 12px;
  border-radius: 8px;
  background: linear-gradient(180deg, #FFE494 0%, #D9A441 55%, #B87E1E 100%);
  border: 1.5px solid #FFFDF7;
  box-shadow: 0 3px 8px rgba(20, 10, 4, 0.48);
  color: #141B29;
  font-family: var(--ccb-font-broadcast);
  font-size: clamp(12px, 1.8vw, 13.5px);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: center;
  line-height: 1.15;
}

/* 3. Sold Stamp & Confetti */
html body .wsv8-ccb-sold-stamp {
  position: absolute;
  top: 44%;
  left: 50%;
  z-index: 12;
  transform: translate(-50%, -50%) rotate(-12deg) scale(2.2);
  padding: 7px 20px;
  border-radius: 10px;
  border: 4px solid var(--ccb-brass-bright);
  background: linear-gradient(135deg, #E6397A 0%, #C91E2A 100%);
  color: #FFFDF7;
  font-family: var(--ccb-font-show);
  font-size: 28px;
  letter-spacing: 0.06em;
  text-shadow: 0 2px 0 #6E1024;
  box-shadow: 0 0 0 3px var(--ccb-walnut), 0 10px 24px rgba(74, 36, 18, 0.45);
  opacity: 0;
  pointer-events: none;
}

html body .wsv8-ccb-proscenium[data-sold='true'] .wsv8-ccb-sold-stamp {
  animation: wsv8-ccb-stamp-slam 0.42s cubic-bezier(0.18, 1.35, 0.32, 1) forwards;
}

html body .wsv8-ccb-confetti-burst {
  position: absolute;
  inset: 0;
  z-index: 11;
  pointer-events: none;
  overflow: hidden;
  opacity: 0;
}

html body .wsv8-ccb-proscenium[data-sold='true'] .wsv8-ccb-confetti-burst {
  opacity: 1;
}

html body .wsv8-ccb-confetti-piece {
  position: absolute;
  left: 50%;
  top: 45%;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  background: var(--conf-bg, #FFD166);
}

html body .wsv8-ccb-proscenium[data-sold='true'] .wsv8-ccb-confetti-piece {
  animation: wsv8-ccb-confetti-fly 0.45s cubic-bezier(0.16, 0.9, 0.3, 1) forwards;
}

/* 4. Cost vs. Gain Visual Equation (RCA Warm Cream #F7EEDB) */
html body .wsv8-ccb-ledger {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: 8px;
  width: 100%;
}

html body .wsv8-ccb-ledger-box {
  background: var(--ccb-cream-rca);
  border: 2px solid var(--ccb-brass);
  border-radius: 12px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: inset 0 1px 0 #FFFDF7, 0 2px 6px rgba(110, 59, 35, 0.12);
}

html body .wsv8-ccb-ledger-box--spend {
  border-left: 5px solid var(--ccb-curtain-crimson);
}

html body .wsv8-ccb-ledger-box--gain {
  border-left: 5px solid var(--ccb-emerald);
}

html body .wsv8-ccb-ledger-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

html body .wsv8-ccb-ledger-kicker {
  font-family: var(--ccb-font-broadcast);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 999px;
}

html body .wsv8-ccb-ledger-box--spend .wsv8-ccb-ledger-kicker {
  background: #FDE5EA;
  color: #8C182C;
}

html body .wsv8-ccb-ledger-box--gain .wsv8-ccb-ledger-kicker {
  background: #E1F6EA;
  color: #0B5D31;
}

html body .wsv8-ccb-spend-cost {
  font-family: var(--ccb-font-solari);
  font-size: clamp(14px, 2vw, 17px);
  font-weight: 800;
  color: #9A142B;
}

html body .wsv8-ccb-spend-math {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--ccb-ink);
}

html body .wsv8-ccb-gain-line {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.28;
  color: var(--ccb-ink);
}

html body .wsv8-ccb-gain-tag {
  font-family: var(--ccb-font-broadcast);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--ccb-walnut-deep);
}

html body .wsv8-ccb-perk-strong {
  color: var(--ccb-peacock-deep);
  font-weight: 900;
}

/* 5. Heavy Tactile Studio Desk Switches (NO SALE vs BUY BARGAIN) */
html body .wsv8-ccb-footer {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 8px;
  padding: 6px;
  border-radius: 14px;
  background: linear-gradient(180deg, #6E3B23 0%, #4A2412 100%);
  border: 2px solid var(--ccb-brass);
  box-shadow: inset 0 1.5px 0 rgba(255, 228, 148, 0.45), 0 4px 10px rgba(42, 18, 8, 0.3);
}

html body .wsv8-ccb-nosale-btn,
html body .wsv8-ccb-claim-btn {
  appearance: none;
  min-height: 50px;
  padding: 8px 12px;
  border-radius: 11px;
  font-family: var(--ccb-font-broadcast);
  font-size: clamp(13.5px, 1.9vw, 16px);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  touch-action: manipulation;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  text-align: center;
  line-height: 1.15;
  transition: transform 0.12s ease, filter 0.12s ease;
}

html body .wsv8-ccb-nosale-btn::before,
html body .wsv8-ccb-claim-btn::before {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex: 0 0 9px;
  border: 1.5px solid #FFFDF7;
}

html body .wsv8-ccb-nosale-btn::before {
  background: #7DF9FF;
  box-shadow: 0 0 8px rgba(125, 249, 255, 0.85);
}

html body .wsv8-ccb-claim-btn::before {
  background: #FFD166;
  box-shadow: 0 0 8px rgba(255, 209, 102, 0.95);
}

html body .wsv8-ccb-nosale-btn {
  border: 2px solid var(--ccb-brass-bright);
  background: linear-gradient(180deg, #00B0BC 0%, var(--ccb-peacock) 54%, var(--ccb-peacock-deep) 100%);
  color: #FFFDF7;
  box-shadow: inset 0 2px 0 rgba(255, 253, 247, 0.52), 0 4px 0 #003E44;
}

html body .wsv8-ccb-claim-btn {
  border: 2px solid #FFF3B8;
  background: linear-gradient(180deg, #FF8A54 0%, var(--ccb-tangerine) 52%, var(--ccb-tangerine-deep) 100%);
  color: #FFFDF7;
  box-shadow: inset 0 2px 0 rgba(255, 253, 247, 0.6), 0 4px 0 #751F04;
}

html body .wsv8-ccb-nosale-btn:hover:not(:disabled),
html body .wsv8-ccb-claim-btn:hover:not(:disabled) {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

html body .wsv8-ccb-nosale-btn:active:not(:disabled),
html body .wsv8-ccb-claim-btn:active:not(:disabled) {
  transform: translateY(2px);
}

html body .wsv8-ccb-claim-btn:disabled {
  cursor: not-allowed;
  border-color: #C7B28A;
  background: linear-gradient(180deg, #E5DAC2 0%, #D2C2A2 100%);
  color: #5C4728;
  box-shadow: 0 3px 0 #A38D68;
}

/* 6. Mobile Portrait Fit (390x660 & 390x844 — Zero Scroll, <= 620px) */
@media (max-width: 680px) and (min-height: 521px) {
  html body .wsv8-ccb-proscenium {
    padding: 8px 9px 9px;
    gap: 6px;
    border-radius: 16px;
    max-height: min(620px, calc(100dvh - 12px));
  }

  html body .wsv8-ccb-topbar {
    padding: 5px 8px;
  }

  html body .wsv8-ccb-bell-svg {
    width: 20px;
    height: 20px;
  }

  html body .wsv8-ccb-headline {
    font-size: 13px;
  }

  html body .wsv8-ccb-lead-pill {
    font-size: 12px;
    padding: 3px 8px;
  }

  html body .wsv8-ccb-stage-viewport {
    max-height: 184px;
  }

  html body .ws12-ccb-sale-price-tag{left:8px;padding:3px 8px}

  html body .wsv8-ccb-prize-sprite {
    width: 80px;
    height: 80px;
  }

  html body .wsv8-ccb-prize-shadow {
    width: 84px;
    height: 14px;
  }

  html body .wsv8-ccb-brass-nameplate {
    bottom: 5px;
    padding: 3px 9px;
    font-size: 12px;
  }

  html body .wsv8-ccb-ledger {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  html body .wsv8-ccb-ledger-box {
    padding: 7px 9px;
    gap: 3px;
  }

  html body .wsv8-ccb-spend-cost {
    font-size: 14px;
  }

  html body .wsv8-ccb-spend-math,
  html body .wsv8-ccb-gain-line {
    font-size: 12.5px;
    line-height: 1.24;
  }

  html body .wsv8-ccb-nosale-btn,
  html body .wsv8-ccb-claim-btn {
    min-height: 48px;
    padding: 6px 8px;
    font-size: 13px;
  }
}

@media (max-width: 680px) and (max-height: 700px) and (min-height: 521px) {
  html body .wsv8-ccb-stage-viewport {
    max-height: 176px;
  }

  html body .wsv8-ccb-prize-sprite {
    width: 74px;
    height: 74px;
  }
}

/* 7. Mobile Landscape (844x390) */
@media (max-height: 520px) {
  html body .wsv8-ccb-proscenium {
    width: min(760px, 100%);
    padding: 7px 10px;
    gap: 6px;
    display: grid;
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    grid-template-rows: auto 1fr auto;
    align-items: center;
  }

  html body .wsv8-ccb-topbar {
    grid-column: 1 / -1;
    padding: 4px 8px;
  }

  html body .wsv8-ccb-stage-viewport {
    grid-column: 1 / 2;
    grid-row: 2 / 4;
    max-height: 215px;
  }

  html body .wsv8-ccb-ledger {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
    grid-template-columns: 1fr;
    gap: 5px;
  }

  html body .wsv8-ccb-ledger-box {
    padding: 6px 8px;
  }

  html body .wsv8-ccb-footer {
    grid-column: 2 / 3;
    grid-row: 3 / 4;
  }

  html body .wsv8-ccb-nosale-btn,
  html body .wsv8-ccb-claim-btn {
    min-height: 48px;
    font-size: 12.5px;
  }
}

/* 8. Reduced Motion & Keyframes */
html body .wsv8-ccb-overlay[data-reduced-motion='true'],
html body .wsv8-ccb-overlay[data-reduced-motion='true'] * {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}

@keyframes wsv8-ccb-stage-in {
  from { opacity: 0; transform: scale(0.97); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes wsv8-ccb-stage-out {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes wsv8-ccb-bell-swing {
  0%, 100% { transform: rotate(0deg); }
  20% { transform: rotate(15deg); }
  40% { transform: rotate(-13deg); }
  60% { transform: rotate(9deg); }
  80% { transform: rotate(-5deg); }
}

@keyframes wsv8-ccb-prop-hover {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

@keyframes wsv8-ccb-stamp-slam {
  0% { opacity: 0; transform: translate(-50%, -50%) rotate(-24deg) scale(2.4); }
  68% { opacity: 1; transform: translate(-50%, -50%) rotate(-10deg) scale(0.94); }
  100% { opacity: 1; transform: translate(-50%, -50%) rotate(-12deg) scale(1); }
}

@keyframes wsv8-ccb-confetti-fly {
  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--conf-tx, 60px), var(--conf-ty, -70px)) scale(1.1) rotate(var(--conf-rot, 210deg)); }
}
`;

export function ensureCurtainBargainStylesV8(): void {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(CURTAIN_BARGAIN_STYLE_ID_V8);
  if (existing) {
    if (
      existing.parentElement === document.head &&
      document.head.lastElementChild !== existing
    ) {
      document.head.appendChild(existing);
    }
    return;
  }
  const styleEl = document.createElement('style');
  styleEl.id = CURTAIN_BARGAIN_STYLE_ID_V8;
  styleEl.textContent = CURTAIN_BARGAIN_CSS_V8;
  document.head.appendChild(styleEl);
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveAssetsRootV8(): string {
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './';
  return base.endsWith('/') ? `${base}assets/` : `${base}/assets/`;
}

function resolveBargainSpotlightStageUrlV8(): string {
  return `${resolveAssetsRootV8()}v10/bargain_spotlight_stage.webp`;
}

function cleanPlainRelicPerk(raw: string): string {
  const normalized = raw
    .replace(/Backstage\s+Cash/gi, 'secret bribe cash')
    .replace(/in\s+Clean-Air\s+Season/gi, 'during clean-play broadcasts')
    .replace(/\.{3}|\u2026/g, '—')
    .trim();
  const dashIdx = normalized.indexOf('—');
  if (dashIdx > 24) {
    return `${normalized.slice(0, dashIdx).trim().replace(/[.,;:]$/, '')}!`;
  }
  return normalized;
}

function resolveCampaignRelicCandidate(
  turnNumber: number,
  candidateRelic?: { relicId: string; name: string; summary: string },
): { relicId: string; name: string; summary: string } {
  if (candidateRelic && candidateRelic.relicId && candidateRelic.name) {
    const catalogMatch = RELIC_CATALOG_V7.find(
      (r) => r.relicId === candidateRelic.relicId,
    );
    const rawSummary =
      candidateRelic.summary?.trim() ||
      catalogMatch?.triggerSummary ||
      'Permanent Gold-Foil Studio Prop active every turn!';
    return {
      relicId: candidateRelic.relicId,
      name: candidateRelic.name.trim(),
      summary: cleanPlainRelicPerk(rawSummary),
    };
  }

  const cleanPool = RELIC_CATALOG_V7.filter((r) => r.ledgerKind === 'CLEAN');
  const pool = cleanPool.length > 0 ? cleanPool : RELIC_CATALOG_V7;
  const pick =
    pool[Math.abs(Math.max(1, Math.floor(turnNumber || 1)) * 3 - 1) % pool.length];
  return {
    relicId: pick.relicId,
    name: pick.name,
    summary: cleanPlainRelicPerk(pick.triggerSummary),
  };
}

export function buildCurtainCallShowpieceItemsV8(
  opts: Pick<
    CurtainCallBargainShowpieceOptsV8,
    'isCampaign' | 'isCouch2P' | 'turnNumber' | 'candidateRelic'
  >,
): readonly [InstantBargainItemV8, InstantBargainItemV8, InstantBargainItemV8] {
  const useCampaignProp = Boolean(opts.isCampaign && !opts.isCouch2P);

  let pedestal1: InstantBargainItemV8;
  if (useCampaignProp) {
    const relic = resolveCampaignRelicCandidate(
      opts.turnNumber,
      opts.candidateRelic,
    );
    pedestal1 = {
      kind: 'GOLD_PROP',
      title: relic.name.toUpperCase(),
      subtitle: `Gold-Foil Prop: ${relic.summary}`,
      costLiveCash: 350,
      badgeTag: 'GOLD STUDIO PROP',
      relicId: relic.relicId,
    };
  } else {
    pedestal1 = {
      kind: 'GOLD_PROP',
      title: 'CERTIFIED BONUS ENVELOPE',
      subtitle: 'Adds a guaranteed +$500 Bonus at Final Ceremony!',
      costLiveCash: 300,
      badgeTag: '+$500 CEREMONY BONUS',
    };
  }

  const pedestal2: InstantBargainItemV8 = {
    kind: 'NEXT_TILE_2X',
    title: '2× NEXT CORRECT HIT',
    subtitle: 'Doubles the payout of your very next board claim!',
    costLiveCash: 250,
    badgeTag: 'NEXT SQUARE 2× BOOST',
  };

  const pedestal3: InstantBargainItemV8 = {
    kind: 'FINAL_WAGER_SHIELD',
    title: '50% FINAL WAGER SHIELD',
    subtitle: 'Refunds 50% of your Turn-10 Final Wager if missed!',
    costLiveCash: 200,
    badgeTag: '50% WAGER INSURANCE',
  };

  return [pedestal1, pedestal2, pedestal3];
}

function selectFeaturedBargainOfferV8(
  opts: CurtainCallBargainShowpieceOptsV8,
  playerCash: number,
  rivalCash: number,
): {
  readonly item: InstantBargainItemV8;
  readonly perkLabel: string;
  readonly perkDetail: string;
} {
  const items = opts.overrideItems ?? buildCurtainCallShowpieceItemsV8(opts);
  let chosen: InstantBargainItemV8;

  if (opts.overrideItems) {
    chosen =
      items.find((it) => playerCash - it.costLiveCash >= rivalCash + 100) ??
      items.find((it) => playerCash >= it.costLiveCash) ??
      items[0];
  } else {
    // Rotate hero perk cleanly across turns while keeping a strict safe-lead margin when possible.
    const ordered: InstantBargainItemV8[] =
      opts.turnNumber % 3 === 0
        ? [items[2], items[1], items[0]]
        : opts.turnNumber % 2 === 0
          ? [items[1], items[2], items[0]]
          : [items[0], items[1], items[2]];
    chosen =
      ordered.find((it) => playerCash - it.costLiveCash >= rivalCash + 100) ??
      ordered.find((it) => playerCash >= it.costLiveCash) ??
      items[2];
  }

  const defaultLabel =
    chosen.kind === 'NEXT_TILE_2X'
      ? '2× Next Correct Hit'
      : chosen.kind === 'FINAL_WAGER_SHIELD'
        ? '50% Final Wager Shield'
        : chosen.title;
  const defaultDetail = chosen.subtitle.replace(/^Gold-Foil Prop:\s*/i, '');

  return {
    item: chosen,
    perkLabel: opts.livePerkLabel?.trim() || defaultLabel,
    perkDetail: opts.livePerkDetail?.trim() || defaultDetail,
  };
}

function renderSolenoidBellSvg(): string {
  return `
    <svg class="wsv8-ccb-bell-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="7" r="4" fill="#FFF6E3" stroke="#8F5605" stroke-width="1.8"/>
      <path d="M11 33 C11 19 15.5 11 24 11 C32.5 11 37 19 37 33 L42 37 H6 L11 33 Z"
            fill="#FFD166" stroke="#8F5605" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 19 C17.5 15.5 20.5 14 24 14" stroke="#FFFDF7" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="24" cy="40.5" r="4.5" fill="#FF6B35" stroke="#6E3B23" stroke-width="1.6"/>
    </svg>
  `;
}

function renderConfettiPiecesHtml(): string {
  const palette = ['#FFD166', '#FF6B35', '#008B94', '#E6397A', '#FFFDF7', '#18A957'];
  const pieces: string[] = [];
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const dist = 62 + (i % 3) * 24;
    const tx = Math.round(Math.cos(angle) * dist);
    const ty = Math.round(Math.sin(angle) * dist - 14);
    const rot = (i % 2 === 0 ? 1 : -1) * (150 + i * 22);
    const bg = palette[i % palette.length];
    pieces.push(
      `<span class="wsv8-ccb-confetti-piece" style="--conf-tx:${tx}px;--conf-ty:${ty}px;--conf-rot:${rot}deg;--conf-bg:${bg};"></span>`,
    );
  }
  return `<div class="wsv8-ccb-confetti-burst" aria-hidden="true">${pieces.join('')}</div>`;
}

const keyedCutoutCacheV8 = new Map<string, string>();
const loadedAtlasImgCacheV8 = new Map<string, Promise<HTMLImageElement | null>>();

function loadAtlasImageForCutoutV8(url: string): Promise<HTMLImageElement | null> {
  const cached = loadedAtlasImgCacheV8.get(url);
  if (cached) return cached;
  const p = new Promise<HTMLImageElement | null>((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  loadedAtlasImgCacheV8.set(url, p);
  return p;
}

/**
 * Edge-seeded BFS parchment-background cutout so 1966 gouache luxury prizes
 * stand directly on the walnut-and-brass turntable without a square sticker box.
 */
async function extractTurntablePrizeCutoutV8(
  atlasUrl: string,
  rect: { x: number; y: number; w: number; h: number },
): Promise<string | null> {
  const cacheKey = `${atlasUrl}:${rect.x}:${rect.y}:${rect.w}:${rect.h}`;
  const hit = keyedCutoutCacheV8.get(cacheKey);
  if (hit) return hit;

  if (typeof document === 'undefined') return null;
  const img = await loadAtlasImageForCutoutV8(atlasUrl);
  if (!img || rect.w <= 0 || rect.h <= 0) return null;

  try {
    const canvas = document.createElement('canvas');
    canvas.width = rect.w;
    canvas.height = rect.h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h, 0, 0, rect.w, rect.h);
    const imgData = ctx.getImageData(0, 0, rect.w, rect.h);
    const d = imgData.data;
    const w = rect.w;
    const h = rect.h;

    const corners = [0, w - 1, (h - 1) * w, h * w - 1];
    let bgR = 0;
    let bgG = 0;
    let bgB = 0;
    let bgCount = 0;
    for (const idx of corners) {
      const p = idx * 4;
      if (d[p + 3] > 200) {
        bgR += d[p];
        bgG += d[p + 1];
        bgB += d[p + 2];
        bgCount += 1;
      }
    }
    if (bgCount === 0) {
      // Already transparent cutout
      const url = canvas.toDataURL('image/png');
      keyedCutoutCacheV8.set(cacheKey, url);
      return url;
    }
    bgR /= bgCount;
    bgG /= bgCount;
    bgB /= bgCount;

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let qHead = 0;
    let qTail = 0;

    const colorDist = (pixIdx: number): number => {
      const p = pixIdx * 4;
      const dr = d[p] - bgR;
      const dg = d[p + 1] - bgG;
      const db = d[p + 2] - bgB;
      return Math.sqrt(dr * dr + dg * dg + db * db);
    };

    const tryPush = (x: number, y: number): void => {
      if (x < 0 || x >= w || y < 0 || y >= h) return;
      const idx = y * w + x;
      if (visited[idx]) return;
      if (d[idx * 4 + 3] <= 12 || colorDist(idx) <= 44) {
        visited[idx] = 1;
        queue[qTail++] = idx;
      }
    };

    for (let x = 0; x < w; x += 1) {
      tryPush(x, 0);
      tryPush(x, h - 1);
    }
    for (let y = 1; y < h - 1; y += 1) {
      tryPush(0, y);
      tryPush(w - 1, y);
    }

    while (qHead < qTail) {
      const idx = queue[qHead++];
      const dist = colorDist(idx);
      const p = idx * 4;
      if (dist <= 24) {
        d[p + 3] = 0;
      } else if (dist < 44) {
        const factor = (dist - 24) / 20;
        d[p + 3] = Math.round(d[p + 3] * factor);
      }

      const x = idx % w;
      const y = (idx - x) / w;
      if (dist <= 38) {
        tryPush(x - 1, y);
        tryPush(x + 1, y);
        tryPush(x, y - 1);
        tryPush(x, y + 1);
      }
    }

    ctx.putImageData(imgData, 0, 0);
    const outUrl = canvas.toDataURL('image/png');
    keyedCutoutCacheV8.set(cacheKey, outUrl);
    return outUrl;
  } catch {
    return null;
  }
}

function applyAtlasSpriteRectCss(
  el: HTMLElement,
  atlasUrl: string,
  rect: { x: number; y: number; w: number; h: number; atlasW: number; atlasH: number },
): void {
  const sizeX = ((rect.atlasW / Math.max(1, rect.w)) * 100).toFixed(4);
  const sizeY = ((rect.atlasH / Math.max(1, rect.h)) * 100).toFixed(4);
  const posX =
    rect.atlasW <= rect.w
      ? '0.0000'
      : ((rect.x / (rect.atlasW - rect.w)) * 100).toFixed(4);
  const posY =
    rect.atlasH <= rect.h
      ? '0.0000'
      : ((rect.y / (rect.atlasH - rect.h)) * 100).toFixed(4);
  el.style.backgroundImage = `url("${atlasUrl}")`;
  el.style.backgroundSize = `${sizeX}% ${sizeY}%`;
  el.style.backgroundPosition = `${posX}% ${posY}%`;
}

function installBargainDismissShieldV8(ownerDoc: Document, durationMs: number = 280): void {
  const nowMs = (): number =>
    typeof performance !== 'undefined' ? performance.now() : Date.now();
  const untilMs = nowMs() + durationMs;
  let done = false;
  let timerId: number | null = null;

  const cleanup = (): void => {
    if (done) return;
    done = true;
    if (timerId !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerId);
    }
    ownerDoc.removeEventListener('click', onBlock, true);
    ownerDoc.removeEventListener('pointerdown', onBlock, true);
    ownerDoc.removeEventListener('pointerup', onBlock, true);
    ownerDoc.removeEventListener('touchend', onBlock, true);
  };

  const onBlock = (ev: Event): void => {
    if (nowMs() >= untilMs) {
      cleanup();
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    ev.stopImmediatePropagation();
  };

  ownerDoc.addEventListener('click', onBlock, true);
  ownerDoc.addEventListener('pointerdown', onBlock, true);
  ownerDoc.addEventListener('pointerup', onBlock, true);
  ownerDoc.addEventListener('touchend', onBlock, true);
  if (typeof window !== 'undefined') {
    timerId = window.setTimeout(cleanup, durationMs + 16);
  }
}

/**
 * Launches the 1966–1969 *Sale of the Century* Instant Bargain Velvet Spotlight Stage.
 * Resolves cleanly with `{ accepted: true, chosenItem }` or `{ accepted: false, chosenItem: null }`,
 * detaching all DOM nodes, timers, and keyboard listeners on completion.
 */
export async function runCurtainCallBargainShowpieceV8(
  container: HTMLElement,
  opts: CurtainCallBargainShowpieceOptsV8,
): Promise<InstantBargainChoiceResultV8> {
  ensureCurtainBargainStylesV8();

  const playerCash = Math.max(0, Math.round(opts.playerCash || 0));
  const rivalCash = Math.max(0, Math.round(opts.rivalScore ?? opts.rivalCash ?? 0));
  const turnNumber = Math.max(1, Math.floor(opts.turnNumber || 1));
  const rivalFull = (opts.rivalName?.trim() || 'CHAMPION').toUpperCase();
  const rivalShort = rivalFull.split(/\s+/)[0] || 'RIVAL';
  const reduced = Boolean(opts.reducedMotion);

  const stageForPrize = Math.max(
    1,
    Math.min(10, Math.floor(opts.stageOrChapter ?? Math.ceil(turnNumber / 2))),
  );
  const pickedCatalogPrize = opts.luxuryPrize
    ? null
    : pickInstantBargainPrizeV9(stageForPrize);
  const prize: InstantBargainLuxuryPrizeOptV10 = opts.luxuryPrize ?? {
    id: pickedCatalogPrize!.targetId,
    title: pickedCatalogPrize!.name,
    valueDollars: pickedCatalogPrize!.priceSC,
  };

  const { item: chosenOffer, perkLabel, perkDetail } = selectFeaturedBargainOfferV8(
    opts,
    playerCash,
    rivalCash,
  );

  const cost = chosenOffer.costLiveCash;
  const canAfford = playerCash >= cost;
  const afterCash = Math.max(0, playerCash - cost);
  const leadBefore = opts.safeLeadDollars ?? playerCash - rivalCash;
  const leadAfter = afterCash - rivalCash;

  const leadTone = leadBefore > 0 ? 'safe' : leadBefore === 0 ? 'tie' : 'danger';
  const leadBadgeText =
    leadBefore > 0
      ? `YOU LEAD BY +$${leadBefore.toLocaleString()}`
      : leadBefore === 0
        ? 'TIED WITH RIVAL'
        : `TRAILING BY -$${Math.abs(leadBefore).toLocaleString()}`;

  const remainingLeadLine =
    leadAfter > 0
      ? `Still Leads ${rivalShort} ($${rivalCash.toLocaleString()}) by +$${leadAfter.toLocaleString()}!`
      : leadAfter === 0
        ? `Ties ${rivalShort} at $${rivalCash.toLocaleString()}!`
        : `Drops behind ${rivalShort} ($${rivalCash.toLocaleString()}) by -$${Math.abs(leadAfter).toLocaleString()}!`;

  const stageUrl = resolveBargainSpotlightStageUrlV8();
  if (typeof Image !== 'undefined') {
    const preStageImg = new Image();
    preStageImg.src = stageUrl;
    await Promise.race([
      typeof preStageImg.decode === 'function'
        ? preStageImg.decode().catch(() => {})
        : new Promise<void>((res) => {
            preStageImg.onload = () => res();
            preStageImg.onerror = () => res();
          }),
      new Promise<void>((res) => setTimeout(res, 650)),
    ]);
  }
  opts.onBellSfx?.();

  return new Promise<InstantBargainChoiceResultV8>((resolve) => {
    let settled = false;
    const timers: number[] = [];
    const openedAtMs =
      typeof performance !== 'undefined' ? performance.now() : Date.now();
    const ownerDoc =
      container?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined);

    const overlay = document.createElement('section');
    overlay.className = 'wsv8-ccb-overlay';
    overlay.dataset.reducedMotion = reduced ? 'true' : 'false';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Instant Bargain Showcase');

    overlay.innerHTML = `
      <div class="wsv8-ccb-proscenium" data-sold="false">
        <header class="wsv8-ccb-topbar">
          <div class="wsv8-ccb-title-group">
            ${renderSolenoidBellSvg()}
            <h2 class="wsv8-ccb-headline">INSTANT BARGAIN! · STOP THE BOARD</h2>
          </div>
          <span class="wsv8-ccb-lead-pill" data-tone="${leadTone}">${escapeHtml(leadBadgeText)}</span>
        </header>

        <div class="wsv8-ccb-stage-viewport" style="background-image:url('${escapeHtml(stageUrl)}')">
          <img class="wsv8-ccb-stage-img" src="${escapeHtml(stageUrl)}" alt="Velvet Spotlight Showcase Stage" />
          <div class="ws12-ccb-sale-price-tag" aria-hidden="true">★ SALE OF THE CENTURY · -$${cost.toLocaleString()} ★</div>
          <div class="wsv8-ccb-turntable-hero">
            <div class="ws12-ccb-turntable-rim" aria-hidden="true"></div>
            <div class="wsv8-ccb-prize-shadow" aria-hidden="true"></div>
            <div class="wsv8-ccb-prize-sprite"
                 data-role="prize-sprite"
                 data-prize-id="${escapeHtml(prize.id)}"
                 aria-hidden="true"></div>
          </div>
          <div class="wsv8-ccb-brass-nameplate">
            ${escapeHtml(prize.title)} · $${prize.valueDollars.toLocaleString()} SHOWROOM
          </div>
          <div class="wsv8-ccb-sold-stamp" aria-hidden="true">SOLD!</div>
          ${renderConfettiPiecesHtml()}
        </div>

        <div class="wsv8-ccb-ledger" aria-label="Cost Versus Gain Breakdown">
          <div class="wsv8-ccb-ledger-box wsv8-ccb-ledger-box--spend">
            <div class="wsv8-ccb-ledger-head">
              <span class="wsv8-ccb-ledger-kicker">YOU SPEND</span>
              <span class="wsv8-ccb-spend-cost">-$${cost.toLocaleString()} LIVE SCORE</span>
            </div>
            <p class="wsv8-ccb-spend-math" data-role="spend-math">
              Your Score: $${playerCash.toLocaleString()} → $${afterCash.toLocaleString()} · ${escapeHtml(remainingLeadLine)}
            </p>
          </div>

          <div class="wsv8-ccb-ledger-box wsv8-ccb-ledger-box--gain">
            <div class="wsv8-ccb-ledger-head">
              <span class="wsv8-ccb-ledger-kicker">YOU GET</span>
            </div>
            <p class="wsv8-ccb-gain-line">
              <span class="wsv8-ccb-gain-tag">KEPT FOREVER:</span>
              <strong>${escapeHtml(prize.title)}</strong> (+$${prize.valueDollars.toLocaleString()} Showroom Value)
            </p>
            <p class="wsv8-ccb-gain-line">
              <span class="wsv8-ccb-gain-tag">TONIGHT'S PERK:</span>
              <strong class="wsv8-ccb-perk-strong">${escapeHtml(perkLabel)}</strong> — ${escapeHtml(perkDetail)}
            </p>
          </div>
        </div>

        <footer class="wsv8-ccb-footer">
          <button type="button"
                  class="wsv8-ccb-nosale-btn"
                  data-action="bargain-no-sale">
            PASS · KEEP LEAD
          </button>
          <button type="button"
                  class="wsv8-ccb-claim-btn"
                  data-action="bargain-claim"
                  data-bargain-kind="${chosenOffer.kind}"
                  ${canAfford ? '' : 'disabled'}>
            ${canAfford ? `CLAIM BARGAIN (-$${cost.toLocaleString()})` : `NEED $${cost.toLocaleString()} LIVE SCORE`}
          </button>
        </footer>
      </div>
    `;

    const prosceniumEl = overlay.querySelector<HTMLElement>('.wsv8-ccb-proscenium');
    const stageViewportEl = overlay.querySelector<HTMLElement>('.wsv8-ccb-stage-viewport');
    const spriteEl = overlay.querySelector<HTMLElement>('[data-role="prize-sprite"]');
    const passBtn = overlay.querySelector<HTMLButtonElement>('.wsv8-ccb-nosale-btn');
    const claimBtn = overlay.querySelector<HTMLButtonElement>('.wsv8-ccb-claim-btn');
    let curtainTheater: VelvetCurtainTheaterHandleV14 | null = null;
    let curtainRevealed = reduced;

    const hydratePrizeSprite = (): void => {
      if (!spriteEl || settled) return;
      if (prize.spriteUrl) {
        spriteEl.style.backgroundImage = `url("${prize.spriteUrl}")`;
        spriteEl.style.backgroundSize = 'contain';
        spriteEl.style.backgroundPosition = 'center';
        spriteEl.dataset.cutout = 'true';
        return;
      }

      if (prize.atlasRect) {
        const r = prize.atlasRect;
        applyAtlasSpriteRectCss(spriteEl, r.atlasUrl, r);
        void extractTurntablePrizeCutoutV8(r.atlasUrl, r).then((cutoutUrl) => {
          if (cutoutUrl && !settled && spriteEl.isConnected) {
            spriteEl.style.backgroundImage = `url("${cutoutUrl}")`;
            spriteEl.style.backgroundSize = 'contain';
            spriteEl.style.backgroundPosition = 'center';
            spriteEl.dataset.cutout = 'true';
          }
        });
        return;
      }

      const entry = getAtlasSpriteEntryV9(prize.id);
      if (entry) {
        const { sprite, assetUrl } = entry;
        applyAtlasSpriteRectCss(spriteEl, assetUrl, {
          x: sprite.x,
          y: sprite.y,
          w: sprite.w,
          h: sprite.h,
          atlasW: sprite.sheetW,
          atlasH: sprite.sheetH,
        });
        void extractTurntablePrizeCutoutV8(assetUrl, sprite).then((cutoutUrl) => {
          if (cutoutUrl && !settled && spriteEl.isConnected) {
            spriteEl.style.backgroundImage = `url("${cutoutUrl}")`;
            spriteEl.style.backgroundSize = 'contain';
            spriteEl.style.backgroundPosition = 'center';
            spriteEl.dataset.cutout = 'true';
          }
        });
      }
    };

    const cleanup = (): void => {
      curtainTheater?.dispose();
      curtainTheater = null;
      for (const timerId of timers) {
        if (typeof window !== 'undefined') {
          window.clearTimeout(timerId);
        }
      }
      timers.length = 0;
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown, true);
      }
      overlay.remove();
    };

    const finish = (result: InstantBargainChoiceResultV8): void => {
      if (settled) return;
      settled = true;
      if (ownerDoc) {
        installBargainDismissShieldV8(ownerDoc, 280);
      }
      cleanup();
      resolve(result);
    };

    const claimBargain = (): void => {
      if (settled || !canAfford) return;
      if (!curtainRevealed) {
        curtainRevealed = true;
        curtainTheater?.skip();
      }
      overlay.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
        btn.disabled = true;
      });
      if (prosceniumEl) {
        prosceniumEl.dataset.sold = 'true';
      }
      // Persist permanent Showroom prize ownership idempotently!
      grantShowroomPrizeV9(prize.id);
      opts.onBuySfx?.(chosenOffer);

      if (typeof window === 'undefined') {
        finish({ accepted: true, chosenItem: chosenOffer });
        return;
      }

      const celebrateMs = reduced ? 140 : 420;
      timers.push(
        window.setTimeout(() => {
          finish({ accepted: true, chosenItem: chosenOffer });
        }, celebrateMs),
      );
    };

    const chooseNoSale = (): void => {
      if (settled) return;
      if (!curtainRevealed) {
        curtainRevealed = true;
        curtainTheater?.skip();
      }
      overlay.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
        btn.disabled = true;
      });
      overlay.dataset.exiting = 'true';
      opts.onNoSaleSfx?.();

      if (typeof window === 'undefined') {
        finish({ accepted: false, chosenItem: null });
        return;
      }

      timers.push(
        window.setTimeout(() => {
          finish({ accepted: false, chosenItem: null });
        }, reduced ? 60 : 140),
      );
    };

    passBtn?.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      chooseNoSale();
    });

    claimBtn?.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      claimBargain();
    });

    const onKeyDown = (ev: KeyboardEvent): void => {
      if (settled) return;
      const now =
        typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (now - openedAtMs < 240) {
        if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          ev.stopImmediatePropagation();
        }
        return;
      }
      if (!curtainRevealed && (ev.key === ' ' || ev.key === 'Enter')) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        curtainRevealed = true;
        curtainTheater?.skip();
        return;
      }
      if (
        ev.key === 'Escape' ||
        ev.key.toLowerCase() === 'n' ||
        ev.key.toLowerCase() === 'p'
      ) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        chooseNoSale();
      } else if (ev.key === '1' && canAfford) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        claimBargain();
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', onKeyDown, true);
    }

    if (container && typeof container.appendChild === 'function') {
      container.appendChild(overlay);
    }
    if (stageViewportEl && typeof window !== 'undefined') {
      curtainTheater = runVelvetCurtainRevealV14(stageViewportEl, {
        tone: 'crimson',
        peekTeaseText: '★ SPOTLIGHTING PRIZE ★',
        skipHintText: 'TAP TO REVEAL ▸',
        peekMs: 350,
        totalMs: 1380,
        reducedMotion: reduced,
        listenGlobalKeys: false,
        onReveal: () => {
          curtainRevealed = true;
        },
      });
    }
    hydratePrizeSprite();
    void loadAtlasManifestV9().then((manifest) => {
      if (manifest && !settled && overlay.isConnected) {
        hydratePrizeSprite();
      }
    });
    passBtn?.focus?.({ preventScroll: true });
  });
}

export const showInstantBargainModal = runCurtainCallBargainShowpieceV8;
