// ============================================================================
// WORLD'S SMARTEST: 1966 IN LIVING COLOR (v12.0 AAA Hardware Showpiece)
// `src/v9/StarburstPlinkoUI.ts`
//
// 1966 Physical Television Starburst Plinko Cabinet:
//   - Backed by custom gouache `./assets/v12/plinko_backlit_cabinet.webp`
//   - High-DPI (`devicePixelRatio`) 60/120fps Hardware-Lit `<canvas class="ws12-plinko-fx-canvas">`:
//       • 3D-shaded specular spun-brass pegs with warm angled drop shadows
//       • Animated counter-rotating twin 8-point brass starburst center deflectors
//       • Peg hits ignite golden shockwave rings, flying brass sparks & peg glow
//       • Heavy 3D-shaded crimson/gold acrylic starburst puck w/ spin, dome glint & comet trail
//       • Upward theatrical spotlight beams & gold confetti burst on bucket landing
//   - Sculpted brushed-chrome top drop chute w/ `#11` tungsten lamps (`>= 13px` labels)
//   - Backlit Acrylite split-flap prize buckets (`>= 13px` type, unclipped bounds)
// ============================================================================

import {
  type PlinkoLaneIndexV9,
  type PlinkoModeV9,
  type PlinkoOutcomeV9,
} from '../v7/contracts_v7';
import {
  loadShowroomLedgerV9,
  PLINKO_BOARD_CONFIG_V9,
  PLINKO_ENTRY_COST_SC,
  playShowroomPlinkoDropV9,
  runPlinkoDropV9,
} from './ShowroomAndCatalogsV9';

export interface StarburstPlinkoOptsV9 {
  readonly root?: HTMLElement;
  readonly mode: PlinkoModeV9;
  readonly onPegNote?: (noteIdx: number, isDeflector: boolean) => void;
  readonly onDropComplete?: (outcome: PlinkoOutcomeV9) => void;
  readonly onPlayTapSfx?: () => void;
  readonly onPlinkoBucketSfx?: (isJackpot: boolean) => void;
  readonly onCashChanged?: () => void;
}

export interface StarburstPlinkoPanelHandleV9 {
  readonly refresh: () => void;
  readonly destroy: () => void;
}

interface ShockwaveRingV12 {
  x: number;
  y: number;
  ageSec: number;
  maxSec: number;
  isDeflector: boolean;
}

interface BrassSparkV12 {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ageSec: number;
  maxSec: number;
  color: string;
}

interface ConfettiRibbonV12 {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  w: number;
  h: number;
  color: string;
  ageSec: number;
  maxSec: number;
}

const DEFLECTOR_COORDS_V9: readonly { readonly x: number; readonly y: number }[] =
  PLINKO_BOARD_CONFIG_V9.pegs
    .filter((p) => p.isDeflector)
    .map((p) => ({ x: p.x, y: p.y }));

function isDeflectorCoordinate(x: number, y: number): boolean {
  for (const d of DEFLECTOR_COORDS_V9) {
    if (Math.abs(d.x - x) < 0.8 && Math.abs(d.y - y) < 0.8) {
      return true;
    }
  }
  return false;
}

function clampLaneIndex(val: number): PlinkoLaneIndexV9 {
  const clamped = Math.max(0, Math.min(4, Math.round(val)));
  return clamped as PlinkoLaneIndexV9;
}

export function mountStarburstPlinkoPanelV9(
  container: HTMLElement,
  opts: StarburstPlinkoOptsV9,
): StarburstPlinkoPanelHandleV9 {
  const cfg = PLINKO_BOARD_CONFIG_V9;
  const visualBoardH = cfg.height + 56;
  const visualDividerTopY = cfg.dividerTopY;

  let selectedLane: PlinkoLaneIndexV9 = 2;
  let isDropping = false;
  let sweepsDropConsumed = false;
  let destroyed = false;

  // Live 60/120fps Physics & Hardware VFX State
  let puckX: number = cfg.launchLanesX[selectedLane];
  let puckY: number = cfg.launchY;
  let puckSpinRad = 0;
  let deflectorSpinBoost = 0;
  let landedBucketIdx: number | null = null;
  let landedFlashSec = 0;
  const pegGlows = new Float32Array(cfg.pegs.length);
  const shockwaves: ShockwaveRingV12[] = [];
  const sparks: BrassSparkV12[] = [];
  const confetti: ConfettiRibbonV12[] = [];
  const cometTrail: Array<{ x: number; y: number }> = [];

  container.innerHTML = '';

  const panel = document.createElement('div');
  panel.className = 'ws9-plinko-panel ws12-plinko-panel';

  // 1. Top Status, Balance & Chute Readout Bar (keeps .ws9-plinko-chute-label cleanly above carriage!)
  const statusRow = document.createElement('div');
  statusRow.className = 'ws9-plinko-status-row ws12-plinko-status-row';
  const statusBadgesWrap = document.createElement('div');
  statusBadgesWrap.className = 'ws12-plinko-status-badges';
  const railHint = document.createElement('span');
  railHint.className = 'ws9-plinko-chute-label ws12-plinko-chute-label';
  railHint.textContent = 'CHUTE 3 / 5 ▼';
  statusRow.append(statusBadgesWrap, railHint);
  panel.appendChild(statusRow);

  // 2. Unified 1-Bar Brushed-Chrome 5-Lane Chute (>= 48px targets + integrated slider track!)
  const chuteWrap = document.createElement('div');
  chuteWrap.className = 'ws9-plinko-chute-wrap ws12-plinko-chute-wrap';

  const railTrack = document.createElement('div');
  railTrack.className = 'ws9-plinko-rail-track ws12-plinko-rail-track';
  railTrack.setAttribute('role', 'slider');
  railTrack.setAttribute('aria-label', 'Slide chrome puck carriage across lanes 1 to 5');
  railTrack.setAttribute('aria-valuemin', '1');
  railTrack.setAttribute('aria-valuemax', '5');
  railTrack.setAttribute('aria-valuenow', '3');
  railTrack.tabIndex = 0;

  for (let i = 0; i < 5; i++) {
    const notch = document.createElement('span');
    notch.className = 'ws12-plinko-rail-notch';
    notch.style.left = `${(cfg.launchLanesX[i] / cfg.width) * 100}%`;
    railTrack.appendChild(notch);
  }

  const carriageKnob = document.createElement('div');
  carriageKnob.className = 'ws9-plinko-carriage ws12-plinko-carriage';
  carriageKnob.innerHTML = '<span class="ws12-carriage-star">★</span>';
  railTrack.appendChild(carriageKnob);

  const laneBtnGrid = document.createElement('div');
  laneBtnGrid.className = 'ws9-plinko-lanes ws9-plinko-lane-buttons ws12-plinko-lanes';

  const laneButtons: HTMLButtonElement[] = [];
  for (let i = 0; i < 5; i++) {
    const laneIdx = i as PlinkoLaneIndexV9;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ws9-btn ws9-btn-cream ws9-plinko-lane-btn ws12-plinko-lane-btn';
    btn.dataset.lane = String(laneIdx);
    btn.setAttribute('aria-label', `Drop puck from lane ${laneIdx + 1}`);
    btn.innerHTML = `<span class="ws12-lane-bulb" aria-hidden="true"></span><span class="ws12-lane-lbl">▼ ${laneIdx + 1}</span>`;
    btn.addEventListener('click', () => {
      if (isDropping || (opts.mode === 'SWEEPS_FREE_DROP' && sweepsDropConsumed)) return;
      opts.onPlayTapSfx?.();
      setSelectedLane(laneIdx);
      void triggerDrop(laneIdx);
    });
    laneButtons.push(btn);
    laneBtnGrid.appendChild(btn);
  }

  chuteWrap.append(railTrack, laneBtnGrid);
  panel.appendChild(chuteWrap);

  // 3. Hardware-Lit 1966 Gouache + High-DPI Canvas2D Plinko Cabinet
  const boardCabinet = document.createElement('div');
  boardCabinet.className = 'ws9-plinko-board ws12-plinko-board';
  boardCabinet.setAttribute('data-plinko-board', 'true');
  boardCabinet.style.aspectRatio = `${cfg.width} / ${visualBoardH}`;

  const cabinetArtImg = document.createElement('img');
  cabinetArtImg.className = 'ws12-plinko-cabinet-img';
  cabinetArtImg.src = './assets/v12/plinko_backlit_cabinet.webp';
  cabinetArtImg.alt = '';
  cabinetArtImg.loading = 'eager';
  cabinetArtImg.decoding = 'async';
  boardCabinet.appendChild(cabinetArtImg);

  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'ws12-plinko-fx-canvas';
  fxCanvas.setAttribute('aria-hidden', 'true');
  boardCabinet.appendChild(fxCanvas);

  // Illuminated Backlit Acrylite Split-Flap Bottom Prize Buckets (strictly inside board bounds!)
  const bucketRow = document.createElement('div');
  bucketRow.className = 'ws9-plinko-buckets ws12-plinko-buckets';
  bucketRow.style.top = `${(visualDividerTopY / visualBoardH) * 100}%`;

  const bucketEls: HTMLDivElement[] = [];
  for (let b = 0; b < 5; b++) {
    const bucket = document.createElement('div');
    const isCenter = b === 2;
    const isSweeps = opts.mode === 'SWEEPS_FREE_DROP';
    const rawLabel = isSweeps
      ? cfg.sweepsBuckets[b].label
      : isCenter
        ? `$${cfg.showroomPayoutsSC[b].toLocaleString()} ★`
        : `$${cfg.showroomPayoutsSC[b].toLocaleString()}`;

    bucket.className = isCenter
      ? 'ws9-plinko-bucket ws12-plinko-bucket is-jackpot'
      : 'ws9-plinko-bucket ws12-plinko-bucket';
    bucket.dataset.slot = String(b);
    bucket.dataset.jackpot = String(isCenter);
    bucket.innerHTML = `<span class="ws12-bucket-flap-txt">${rawLabel}</span>`;
    bucketEls.push(bucket);
    bucketRow.appendChild(bucket);
  }
  boardCabinet.appendChild(bucketRow);

  // Synchronized Accessible DOM Puck Tracker (rendered in 3D richness on fxCanvas!)
  const puckEl = document.createElement('div');
  puckEl.className = 'ws9-plinko-puck ws12-plinko-puck-hook';
  puckEl.setAttribute('aria-hidden', 'true');
  puckEl.style.width = `${((cfg.ballRadius * 2) / cfg.width) * 100}%`;
  puckEl.style.height = `${((cfg.ballRadius * 2) / visualBoardH) * 100}%`;
  boardCabinet.appendChild(puckEl);

  panel.appendChild(boardCabinet);

  // 4. Primary Drop Switch & Illuminated Result Marquee
  const actionRow = document.createElement('div');
  actionRow.className = 'ws9-plinko-action-row ws12-plinko-action-row';

  const dropBtn = document.createElement('button');
  dropBtn.type = 'button';
  dropBtn.className = 'ws9-btn ws9-btn-tangerine ws12-plinko-drop-btn';
  dropBtn.addEventListener('click', () => {
    if (isDropping || (opts.mode === 'SWEEPS_FREE_DROP' && sweepsDropConsumed)) return;
    opts.onPlayTapSfx?.();
    void triggerDrop(selectedLane);
  });

  const resultBanner = document.createElement('div');
  resultBanner.className = 'ws9-plinko-result-banner ws12-plinko-result-banner';
  resultBanner.textContent =
    opts.mode === 'SWEEPS_FREE_DROP'
      ? 'Pick any lane 1–5 to drop your FREE Sweeps Bonus Puck!'
      : 'Slide the chrome chute or tap Lane 1–5 to drop!';

  actionRow.append(dropBtn, resultBanner);
  panel.appendChild(actionRow);

  // --------------------------------------------------------------------------
  // High-DPI Canvas2D Hardware Renderer (Spun Brass Pegs, Starbursts & Puck)
  // --------------------------------------------------------------------------
  let canvasCssW = 340;
  let canvasCssH = 440;
  let canvasDpr = 1;

  const syncCanvasResolution = (): void => {
    const rect = boardCabinet.getBoundingClientRect();
    const w = Math.max(204, Math.round(rect.width || 320));
    const h = Math.max(240, Math.round(rect.height || (w * visualBoardH) / cfg.width));
    const dpr = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
    if (w === canvasCssW && h === canvasCssH && dpr === canvasDpr && fxCanvas.width > 0) {
      return;
    }
    canvasCssW = w;
    canvasCssH = h;
    canvasDpr = dpr;
    fxCanvas.width = Math.round(w * dpr);
    fxCanvas.height = Math.round(h * dpr);
  };

  let resizeObs: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => syncCanvasResolution());
    resizeObs.observe(boardCabinet);
  }

  const drawEightPointStar = (
    ctx: CanvasRenderingContext2D,
    outerR: number,
    innerR: number,
  ): void => {
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  const spawnPegImpactVfx = (bx: number, by: number): boolean => {
    let hitDeflector = isDeflectorCoordinate(bx, by);
    for (let i = 0; i < cfg.pegs.length; i++) {
      const p = cfg.pegs[i];
      if (Math.abs(p.x - bx) < 1.2 && Math.abs(p.y - by) < 1.2) {
        pegGlows[i] = 1.0;
        hitDeflector = p.isDeflector;
        if (p.isDeflector) {
          deflectorSpinBoost = 7.5;
        }
        break;
      }
    }
    shockwaves.push({
      x: bx,
      y: by,
      ageSec: 0,
      maxSec: hitDeflector ? 0.42 : 0.3,
      isDeflector: hitDeflector,
    });
    const sparkCount = hitDeflector ? 12 : 7;
    const palette = ['#FFF9DC', '#FFD166', '#F2A922', '#FF6B35'];
    for (let s = 0; s < sparkCount; s++) {
      const ang = (Math.PI * 2 * s) / sparkCount + (Math.random() - 0.5) * 0.45;
      const spd = (hitDeflector ? 105 : 74) + Math.random() * 68;
      sparks.push({
        x: bx,
        y: by,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 22,
        ageSec: 0,
        maxSec: 0.26 + Math.random() * 0.16,
        color: palette[s % palette.length],
      });
    }
    return hitDeflector;
  };

  const spawnBucketConfetti = (bucketIdx: number, isJackpot: boolean): void => {
    landedBucketIdx = bucketIdx;
    landedFlashSec = 2.4;
    const cx = ((bucketIdx + 0.5) / 5) * cfg.width;
    const cy = visualDividerTopY + 12;
    const colors = ['#FFD166', '#F2A922', '#E6397A', '#00C8DC', '#FF6B35', '#FFFDF7'];
    const count = isJackpot ? 42 : 24;
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 1.35 - Math.PI * 0.5;
      const spd = (isJackpot ? 185 : 135) + Math.random() * 145;
      confetti.push({
        x: cx + (Math.random() - 0.5) * 28,
        y: cy,
        vx: Math.cos(spread) * spd,
        vy: Math.sin(spread) * spd,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 11,
        w: 6 + Math.random() * 4,
        h: 3.5 + Math.random() * 2.5,
        color: colors[i % colors.length],
        ageSec: 0,
        maxSec: 1.35 + Math.random() * 0.65,
      });
    }
  };

  let animRafId = 0;
  let lastRenderMs = performance.now();
  let dropAnimStep: ((nowMs: number) => void) | null = null;

  const renderHardwareFrame = (nowMs: number): void => {
    if (destroyed) return;
    const dtSec = Math.min(0.05, Math.max(0.001, (nowMs - lastRenderMs) / 1000));
    lastRenderMs = nowMs;

    if (dropAnimStep) {
      dropAnimStep(nowMs);
    }

    syncCanvasResolution();
    const ctx = fxCanvas.getContext('2d');
    if (ctx) {
      ctx.save();
      ctx.scale(canvasDpr, canvasDpr);
      ctx.clearRect(0, 0, canvasCssW, canvasCssH);

      const sx = canvasCssW / cfg.width;
      const sy = canvasCssH / visualBoardH;
      const sr = (sx + sy) * 0.5;
      const tSec = nowMs * 0.001;

      // A. Subtle Backlit Playfield Vignette + Top Chute #11 Indicator Lamps
      const playBottomPx = visualDividerTopY * sy;
      const glowGrad = ctx.createRadialGradient(
        canvasCssW * 0.5,
        playBottomPx * 0.46,
        16,
        canvasCssW * 0.5,
        playBottomPx * 0.5,
        canvasCssW * 0.68,
      );
      glowGrad.addColorStop(0, 'rgba(0, 188, 204, 0.22)');
      glowGrad.addColorStop(0.65, 'rgba(0, 118, 128, 0.18)');
      glowGrad.addColorStop(1, 'rgba(34, 16, 8, 0.34)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, canvasCssW, canvasCssH);

      // Chasing #11 Marquee Rail Bulbs along left & right walnut rails
      const chaseStep = Math.floor(tSec * 6.5);
      for (let side = 0; side < 2; side++) {
        const rx = side === 0 ? 7 : canvasCssW - 7;
        for (let b = 0; b < 11; b++) {
          const ry = 16 + (b / 10) * (playBottomPx - 26);
          const lit = (b + chaseStep + side) % 3 !== 2;
          ctx.beginPath();
          ctx.arc(rx, ry, lit ? 4.2 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = lit ? '#FFF6C8' : '#8A5612';
          if (lit) {
            ctx.shadowColor = '#FFD166';
            ctx.shadowBlur = 9;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Top 5 Chute Drop Lamps
      for (let l = 0; l < 5; l++) {
        const lx = cfg.launchLanesX[l] * sx;
        const ly = 11 * sy;
        const active = l === selectedLane;
        ctx.save();
        ctx.translate(lx, ly);
        if (active) {
          const halo = ctx.createRadialGradient(0, 0, 1, 0, 0, 14 * sr);
          halo.addColorStop(0, 'rgba(255, 232, 140, 0.95)');
          halo.addColorStop(1, 'rgba(255, 107, 53, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, 14 * sr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = active ? '#FFF9DC' : '#00B8C8';
        ctx.strokeStyle = '#3E1E0E';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-6 * sr, -3 * sr);
        ctx.lineTo(6 * sr, -3 * sr);
        ctx.lineTo(0, 6 * sr);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // B. Upward Spotlight Beams on Landed Bucket
      if (landedBucketIdx !== null && landedFlashSec > 0) {
        landedFlashSec = Math.max(0, landedFlashSec - dtSec);
        const alpha = Math.min(1, landedFlashSec / 0.8) * 0.52;
        const bx = ((landedBucketIdx + 0.5) / 5) * canvasCssW;
        const beamGrad = ctx.createLinearGradient(bx, canvasCssH - 12, bx, canvasCssH * 0.16);
        beamGrad.addColorStop(0, `rgba(255, 225, 122, ${alpha})`);
        beamGrad.addColorStop(0.55, `rgba(255, 168, 52, ${alpha * 0.45})`);
        beamGrad.addColorStop(1, 'rgba(255, 225, 122, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(bx - canvasCssW * 0.08, canvasCssH - 10);
        ctx.lineTo(bx + canvasCssW * 0.08, canvasCssH - 10);
        ctx.lineTo(bx + canvasCssW * 0.19, canvasCssH * 0.14);
        ctx.lineTo(bx - canvasCssW * 0.19, canvasCssH * 0.14);
        ctx.closePath();
        ctx.fill();
      }

      // C. 3D-Shaded Specular Spun-Brass Pegs & Rotating Twin 8-Point Starburst Deflectors
      deflectorSpinBoost = Math.max(0, deflectorSpinBoost - dtSec * 9.5);
      const baseDeflAngle = tSec * 1.65 + deflectorSpinBoost * 0.18;
      let deflectorOrdinal = 0;

      for (let i = 0; i < cfg.pegs.length; i++) {
        const peg = cfg.pegs[i];
        const px = peg.x * sx;
        const py = peg.y * sy;
        const glow = pegGlows[i];
        if (glow > 0) {
          pegGlows[i] = Math.max(0, glow - dtSec * 3.8);
        }

        if (peg.isDeflector) {
          const dir = deflectorOrdinal % 2 === 0 ? 1 : -1;
          deflectorOrdinal++;
          const outerR = Math.max(12, peg.r * sr * 2.15);
          const innerR = outerR * 0.48;

          ctx.save();
          ctx.translate(px, py);

          // Warm drop shadow
          ctx.save();
          ctx.translate(2.2, 3.4);
          ctx.rotate(baseDeflAngle * dir);
          drawEightPointStar(ctx, outerR, innerR);
          ctx.fillStyle = 'rgba(22, 10, 4, 0.48)';
          ctx.fill();
          ctx.restore();

          if (glow > 0.02) {
            const hGrad = ctx.createRadialGradient(0, 0, innerR * 0.4, 0, 0, outerR * 1.8);
            hGrad.addColorStop(0, `rgba(255, 244, 180, ${0.85 * glow})`);
            hGrad.addColorStop(1, 'rgba(255, 107, 53, 0)');
            ctx.fillStyle = hGrad;
            ctx.beginPath();
            ctx.arc(0, 0, outerR * 1.8, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.rotate(baseDeflAngle * dir);
          drawEightPointStar(ctx, outerR, innerR);
          const starGrad = ctx.createRadialGradient(-outerR * 0.25, -outerR * 0.25, 1, 0, 0, outerR);
          starGrad.addColorStop(0, '#FFFDF5');
          starGrad.addColorStop(0.45, '#FFD56B');
          starGrad.addColorStop(0.82, '#D98A16');
          starGrad.addColorStop(1, '#7A4306');
          ctx.fillStyle = starGrad;
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = '#3E1D0A';
          ctx.stroke();

          // Ruby-gold center jewel cabochon
          ctx.beginPath();
          ctx.arc(0, 0, innerR * 0.56, 0, Math.PI * 2);
          ctx.fillStyle = glow > 0.2 ? '#FFF7D6' : '#E6397A';
          ctx.fill();
          ctx.lineWidth = 1.3;
          ctx.strokeStyle = '#FFF6D6';
          ctx.stroke();
          ctx.restore();
        } else {
          const pr = Math.max(4.6, peg.r * sr * 1.15);

          // Angled warm shadow on quilted teal backboard
          ctx.beginPath();
          ctx.arc(px + 1.8, py + 2.6, pr * 1.05, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(18, 9, 4, 0.46)';
          ctx.fill();

          if (glow > 0.02) {
            const pHalo = ctx.createRadialGradient(px, py, pr * 0.5, px, py, pr * 3.1);
            pHalo.addColorStop(0, `rgba(255, 234, 150, ${0.88 * glow})`);
            pHalo.addColorStop(1, 'rgba(242, 169, 34, 0)');
            ctx.fillStyle = pHalo;
            ctx.beginPath();
            ctx.arc(px, py, pr * 3.1, 0, Math.PI * 2);
            ctx.fill();
          }

          // Spun 24K brass peg dome
          const pegGrad = ctx.createRadialGradient(
            px - pr * 0.34,
            py - pr * 0.34,
            0.6,
            px,
            py,
            pr,
          );
          pegGrad.addColorStop(0, '#FFFDF7');
          pegGrad.addColorStop(0.38, glow > 0.25 ? '#FFE885' : '#F4BC43');
          pegGrad.addColorStop(0.78, '#A86A12');
          pegGrad.addColorStop(1, '#4E2A08');
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fillStyle = pegGrad;
          ctx.fill();
          ctx.lineWidth = 1.1;
          ctx.strokeStyle = '#2E1607';
          ctx.stroke();
        }
      }

      // D. Expanding Golden Shockwave Rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.ageSec += dtSec;
        if (sw.ageSec >= sw.maxSec) {
          shockwaves.splice(i, 1);
          continue;
        }
        const p = sw.ageSec / sw.maxSec;
        const rad = (6 + p * (sw.isDeflector ? 34 : 22)) * sr;
        ctx.beginPath();
        ctx.arc(sw.x * sx, sw.y * sy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = sw.isDeflector
          ? `rgba(255, 196, 86, ${(1 - p) * 0.92})`
          : `rgba(255, 232, 142, ${(1 - p) * 0.82})`;
        ctx.lineWidth = (1 - p) * 3.2 + 0.8;
        ctx.stroke();
      }

      // E. Flying 24K Brass Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.ageSec += dtSec;
        if (sp.ageSec >= sp.maxSec) {
          sparks.splice(i, 1);
          continue;
        }
        sp.vy += 260 * dtSec;
        sp.x += sp.vx * dtSec;
        sp.y += sp.vy * dtSec;
        const alpha = 1 - sp.ageSec / sp.maxSec;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(sp.x * sx, sp.y * sy);
        ctx.lineTo((sp.x - sp.vx * 0.024) * sx, (sp.y - sp.vy * 0.024) * sy);
        ctx.stroke();
        ctx.restore();
      }

      // F. Golden Comet Trail Behind Puck During Drop
      if (cometTrail.length > 1) {
        for (let i = 1; i < cometTrail.length; i++) {
          const a = cometTrail[i - 1];
          const b = cometTrail[i];
          const frac = i / cometTrail.length;
          ctx.beginPath();
          ctx.moveTo(a.x * sx, a.y * sy);
          ctx.lineTo(b.x * sx, b.y * sy);
          ctx.strokeStyle = `rgba(255, 214, 102, ${frac * 0.62})`;
          ctx.lineWidth = Math.max(1.5, cfg.ballRadius * sr * frac * 1.15);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // G. Heavy 3D-Shaded Crimson/Gold Acrylic Starburst Puck
      const pkX = puckX * sx;
      const pkY = puckY * sy;
      const pkR = Math.max(9.5, cfg.ballRadius * sr * 1.08);

      ctx.save();
      ctx.translate(pkX, pkY);

      // Cabinet cast shadow
      ctx.beginPath();
      ctx.arc(2.6, 3.8, pkR * 1.04, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 7, 3, 0.52)';
      ctx.fill();

      // Spun-brass outer collar
      const rimGrad = ctx.createLinearGradient(-pkR, -pkR, pkR, pkR);
      rimGrad.addColorStop(0, '#FFF8D8');
      rimGrad.addColorStop(0.5, '#F2A922');
      rimGrad.addColorStop(1, '#7C4808');
      ctx.beginPath();
      ctx.arc(0, 0, pkR, 0, Math.PI * 2);
      ctx.fillStyle = rimGrad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#2E1407';
      ctx.stroke();

      // Crimson-cerise translucent Acrylite core
      const discGrad = ctx.createRadialGradient(-pkR * 0.25, -pkR * 0.28, 1, 0, 0, pkR * 0.84);
      discGrad.addColorStop(0, '#FF6E91');
      discGrad.addColorStop(0.55, '#D91E5B');
      discGrad.addColorStop(1, '#7A0A2E');
      ctx.beginPath();
      ctx.arc(0, 0, pkR * 0.84, 0, Math.PI * 2);
      ctx.fillStyle = discGrad;
      ctx.fill();

      // Rotating 8-point embossed gold starburst inlay
      ctx.save();
      ctx.rotate(puckSpinRad);
      drawEightPointStar(ctx, pkR * 0.64, pkR * 0.26);
      ctx.fillStyle = '#FFE27A';
      ctx.fill();
      ctx.restore();

      // Fixed-angle curved acrylic dome highlight
      const domeGrad = ctx.createLinearGradient(0, -pkR * 0.8, 0, pkR * 0.2);
      domeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
      domeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.beginPath();
      ctx.ellipse(-pkR * 0.14, -pkR * 0.34, pkR * 0.52, pkR * 0.28, -0.25, 0, Math.PI * 2);
      ctx.fillStyle = domeGrad;
      ctx.fill();

      ctx.restore();

      // H. Celebratory Gold & Living Color Confetti Burst
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.ageSec += dtSec;
        if (c.ageSec >= c.maxSec) {
          confetti.splice(i, 1);
          continue;
        }
        c.vy += 290 * dtSec;
        c.vx *= 0.99;
        c.x += c.vx * dtSec;
        c.y += c.vy * dtSec;
        c.rot += c.vRot * dtSec;
        const alpha = Math.min(1, (1 - c.ageSec / c.maxSec) * 1.4);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(c.x * sx, c.y * sy);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
        ctx.restore();
      }

      ctx.restore();
    }

    animRafId = window.requestAnimationFrame(renderHardwareFrame);
  };

  function syncDomPuckPosition(bx: number, by: number): void {
    puckX = bx;
    puckY = by;
    puckEl.style.left = `${(bx / cfg.width) * 100}%`;
    puckEl.style.top = `${(by / visualBoardH) * 100}%`;
  }

  function setSelectedLane(lane: PlinkoLaneIndexV9): void {
    selectedLane = lane;
    const pct = (cfg.launchLanesX[lane] / cfg.width) * 100;
    carriageKnob.style.left = `${pct}%`;
    railTrack.setAttribute('aria-valuenow', String(lane + 1));
    railHint.textContent = `CHUTE ${lane + 1} / 5 ▼`;
    if (!isDropping) {
      cometTrail.length = 0;
      syncDomPuckPosition(cfg.launchLanesX[lane], cfg.launchY);
    }
    laneButtons.forEach((b, idx) => {
      const active = idx === lane;
      b.dataset.active = String(active);
      b.className = active
        ? 'ws9-btn ws9-btn-peacock ws9-plinko-lane-btn ws12-plinko-lane-btn is-active'
        : 'ws9-btn ws9-btn-cream ws9-plinko-lane-btn ws12-plinko-lane-btn';
    });
    refreshUiState();
  }

  function refreshUiState(): void {
    if (destroyed) return;
    const ledger = loadShowroomLedgerV9();
    if (opts.mode === 'SWEEPS_FREE_DROP') {
      statusBadgesWrap.innerHTML = `
        <span class="ws9-pill-badge ws12-plinko-badge">★ SWEEPS BONUS</span>
        <span class="ws9-pill-badge ws12-plinko-badge is-teal">FREE PUCK</span>
      `;
      dropBtn.disabled = isDropping || sweepsDropConsumed;
      dropBtn.textContent = isDropping
        ? 'PUCK IN FLIGHT...'
        : sweepsDropConsumed
          ? 'INTERMISSION BONUS CLAIMED ✓'
          : `★ DROP FREE PUCK · LANE ${selectedLane + 1}`;
      laneButtons.forEach((b) => {
        b.disabled = isDropping || sweepsDropConsumed;
      });
      return;
    }

    const hasToken = ledger.plinkoTokens > 0;
    const canAfford = hasToken || ledger.showroomCash >= PLINKO_ENTRY_COST_SC;
    statusBadgesWrap.innerHTML = `
      <span class="ws9-pill-badge ws12-plinko-badge">CASH: $${ledger.showroomCash.toLocaleString()}</span>
      <span class="ws9-pill-badge ws12-plinko-badge ${hasToken ? 'is-gold' : ''}">🪙 ${ledger.plinkoTokens}</span>
    `;
    dropBtn.disabled = isDropping || !canAfford;
    if (isDropping) {
      dropBtn.textContent = 'PUCK BOUNCING...';
    } else if (hasToken) {
      dropBtn.textContent = `🪙 DROP WITH 1 TOKEN · LANE ${selectedLane + 1}`;
    } else if (canAfford) {
      dropBtn.textContent = `★ DROP FOR $${PLINKO_ENTRY_COST_SC} SHOWROOM · LANE ${selectedLane + 1}`;
    } else {
      dropBtn.textContent = `NEED 1 TOKEN OR $${PLINKO_ENTRY_COST_SC} SHOWROOM`;
    }
    laneButtons.forEach((b) => {
      b.disabled = isDropping || !canAfford;
    });
  }

  function highlightBucket(bucketIndex: PlinkoLaneIndexV9): void {
    bucketEls.forEach((el, idx) => {
      el.dataset.landed = String(idx === bucketIndex);
    });
  }

  function clearBucketHighlights(): void {
    landedBucketIdx = null;
    landedFlashSec = 0;
    bucketEls.forEach((el) => {
      el.dataset.landed = 'false';
    });
  }

  function triggerDrop(lane: PlinkoLaneIndexV9): Promise<PlinkoOutcomeV9 | null> {
    if (isDropping || destroyed) return Promise.resolve(null);

    let outcome: PlinkoOutcomeV9 | null = null;
    if (opts.mode === 'SWEEPS_FREE_DROP') {
      if (sweepsDropConsumed) return Promise.resolve(null);
      outcome = runPlinkoDropV9(lane, 'SWEEPS_FREE_DROP');
      sweepsDropConsumed = true;
    } else {
      const res = playShowroomPlinkoDropV9(lane, true);
      if (!res.ok || !res.outcome) {
        resultBanner.textContent =
          res.reason ?? `Need 1 Plinko Token or $${PLINKO_ENTRY_COST_SC} Showroom Dollars!`;
        refreshUiState();
        return Promise.resolve(null);
      }
      outcome = res.outcome;
    }

    isDropping = true;
    cometTrail.length = 0;
    clearBucketHighlights();
    resultBanner.dataset.jackpot = 'false';
    resultBanner.textContent = `Dropping from Chute ${lane + 1}...`;
    refreshUiState();

    const traj = outcome.trajectory;
    const pegHits = outcome.pegHits;
    const totalDurationSec = traj.length > 0 ? traj[traj.length - 1].t : 1.0;

    return new Promise<PlinkoOutcomeV9 | null>((resolve) => {
      const startMs = performance.now();
      let trajCursor = 0;
      let hitCursor = 0;
      let prevX: number = cfg.launchLanesX[lane];

      dropAnimStep = (nowMs: number): void => {
        if (destroyed || !outcome) {
          dropAnimStep = null;
          resolve(null);
          return;
        }
        const elapsedSec = (nowMs - startMs) / 1000;

        while (hitCursor < pegHits.length && pegHits[hitCursor].t <= elapsedSec) {
          const hit = pegHits[hitCursor];
          const isDefl = spawnPegImpactVfx(hit.x, hit.y);
          opts.onPegNote?.(hit.noteIdx, isDefl);
          hitCursor++;
        }

        while (trajCursor + 1 < traj.length && traj[trajCursor + 1].t < elapsedSec) {
          trajCursor++;
        }

        let px = traj[traj.length - 1]?.x ?? cfg.launchLanesX[lane];
        let py = traj[traj.length - 1]?.y ?? cfg.bucketFloorY;
        if (trajCursor + 1 < traj.length) {
          const a = traj[trajCursor];
          const b = traj[trajCursor + 1];
          const span = Math.max(0.0001, b.t - a.t);
          const alpha = Math.max(0, Math.min(1, (elapsedSec - a.t) / span));
          px = a.x + (b.x - a.x) * alpha;
          py = a.y + (b.y - a.y) * alpha;
        }

        puckSpinRad += (px - prevX) * 0.22 + 0.045;
        prevX = px;
        cometTrail.push({ x: px, y: py });
        if (cometTrail.length > 14) {
          cometTrail.shift();
        }
        syncDomPuckPosition(px, py);

        if (elapsedSec < totalDurationSec) {
          return;
        }

        dropAnimStep = null;
        isDropping = false;
        cometTrail.length = 0;
        highlightBucket(outcome.bucketIndex);
        const isJackpot = outcome.bucketIndex === 2;
        spawnBucketConfetti(outcome.bucketIndex, isJackpot);
        opts.onPlinkoBucketSfx?.(isJackpot);
        opts.onCashChanged?.();
        opts.onDropComplete?.(outcome);

        resultBanner.dataset.jackpot = String(isJackpot);
        resultBanner.textContent =
          opts.mode === 'SWEEPS_FREE_DROP'
            ? `★ LANDED IN ${outcome.bucketLabel}!`
            : `★ LANDED IN ${outcome.bucketLabel} (+$${outcome.cashWonSC.toLocaleString()} SHOWROOM)!`;

        refreshUiState();
        resolve(outcome);
      };
    });
  }

  // Thumb-drag chute pointer handling
  let draggingChute = false;
  const laneFromClientX = (clientX: number): PlinkoLaneIndexV9 => {
    const rect = railTrack.getBoundingClientRect();
    const rel = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    return clampLaneIndex(rel * 4);
  };

  railTrack.addEventListener('pointerdown', (e) => {
    if (isDropping || (opts.mode === 'SWEEPS_FREE_DROP' && sweepsDropConsumed)) return;
    draggingChute = true;
    railTrack.style.cursor = 'grabbing';
    try {
      railTrack.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic event environments
    }
    setSelectedLane(laneFromClientX(e.clientX));
  });

  railTrack.addEventListener('pointermove', (e) => {
    if (!draggingChute) return;
    setSelectedLane(laneFromClientX(e.clientX));
  });

  const endChuteDrag = (e: PointerEvent, shouldDrop: boolean): void => {
    if (!draggingChute) return;
    draggingChute = false;
    railTrack.style.cursor = 'grab';
    try {
      railTrack.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    const lane = laneFromClientX(e.clientX);
    setSelectedLane(lane);
    if (shouldDrop && !isDropping && !(opts.mode === 'SWEEPS_FREE_DROP' && sweepsDropConsumed)) {
      opts.onPlayTapSfx?.();
      void triggerDrop(lane);
    }
  };

  railTrack.addEventListener('pointerup', (e) => endChuteDrag(e, true));
  railTrack.addEventListener('pointercancel', (e) => endChuteDrag(e, false));

  railTrack.addEventListener('keydown', (e) => {
    if (isDropping) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedLane(clampLaneIndex(selectedLane - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedLane(clampLaneIndex(selectedLane + 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      opts.onPlayTapSfx?.();
      void triggerDrop(selectedLane);
    }
  });

  setSelectedLane(2);
  container.appendChild(panel);
  syncCanvasResolution();
  animRafId = window.requestAnimationFrame(renderHardwareFrame);

  return {
    refresh: () => refreshUiState(),
    destroy: () => {
      destroyed = true;
      dropAnimStep = null;
      resizeObs?.disconnect();
      if (animRafId) {
        window.cancelAnimationFrame(animRafId);
      }
      panel.remove();
    },
  };
}

export function openStarburstPlinkoModalV9(
  opts: StarburstPlinkoOptsV9,
): Promise<PlinkoOutcomeV9 | null> {
  const host = opts.root ?? document.body;
  let lastOutcome: PlinkoOutcomeV9 | null = null;

  return new Promise<PlinkoOutcomeV9 | null>((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'ws9-modal-backdrop ws12-plinko-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', '1966 Starburst Plinko');

    const shell = document.createElement('div');
    shell.className = 'ws9-plinko-stage ws12-plinko-stage';

    const header = document.createElement('header');
    header.className = 'ws9-shell-header ws12-plinko-shell-header';
    header.innerHTML = `
      <div class="ws12-plinko-title-stack">
        <span class="ws12-plinko-kicker">1966 STUDIO 6A · IN LIVING COLOR</span>
        <h2 class="ws12-plinko-title">★ STARBURST PLINKO</h2>
      </div>
    `;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ws9-btn ws9-btn-cream';
    closeBtn.style.minHeight = '44px';
    closeBtn.textContent = 'DONE ✕';
    header.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'ws9-shell-body ws12-plinko-shell-body';

    const mountPoint = document.createElement('div');
    body.appendChild(mountPoint);

    shell.append(header, body);
    backdrop.appendChild(shell);
    host.appendChild(backdrop);

    let panelHandle: StarburstPlinkoPanelHandleV9 | null = null;

    const cleanupAndResolve = (): void => {
      window.removeEventListener('keydown', onKeyDown);
      panelHandle?.destroy();
      backdrop.remove();
      resolve(lastOutcome);
    };

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        opts.onPlayTapSfx?.();
        cleanupAndResolve();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    closeBtn.addEventListener('click', () => {
      opts.onPlayTapSfx?.();
      cleanupAndResolve();
    });

    panelHandle = mountStarburstPlinkoPanelV9(mountPoint, {
      ...opts,
      onDropComplete: (outcome) => {
        lastOutcome = outcome;
        opts.onDropComplete?.(outcome);
        if (opts.mode === 'SWEEPS_FREE_DROP') {
          closeBtn.className = 'ws9-btn ws9-btn-emerald';
          closeBtn.textContent = 'COLLECT & CONTINUE ✓';
        }
      },
    });
  });
}
