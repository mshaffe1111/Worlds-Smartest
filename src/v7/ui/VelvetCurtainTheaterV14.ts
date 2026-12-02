/// <reference types="vite/client" />
// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v14.0 — In Living Color Deluxe)
// `src/v7/ui/VelvetCurtainTheaterV14.ts`
//
// Reusable 1966 Studio 6A Velvet Curtain Opening Theater (~1.4s total):
//   - Sculpted multi-pleat velvet curtain halves that physically bunch and
//     gather outward toward the proscenium wings
//   - Swaying gold bullion rope tassels with damped pendulum motion
//   - Warm rising 2700K brass spotlight iris + 60fps Canvas2D floating dust motes
//   - Crisp 0.35s "peek" suspense beat (`data-curtain-phase="peek"`, ~22% part)
//     before sweeping fully open (`data-curtain-phase="open"`)
//   - Instant tap-to-skip (`pointerdown` / `click` / `Space` / `Enter` / `Esc`)
//   - Full `reducedMotion` compliance (crisp immediate reveal)
// ============================================================================

import VELVET_CURTAIN_CSS_V14 from '../../styles/velvet_curtain_v14.css?inline';
export type VelvetCurtainToneV14 = 'crimson' | 'cerise' | 'teal' | 'gold' | 'cobalt';
export type VelvetCurtainPhaseV14 = 'closed' | 'peek' | 'open' | 'revealed';

export interface VelvetCurtainTheaterOptsV14 {
  readonly tone?: VelvetCurtainToneV14;
  readonly badgeNumber?: string | number;
  readonly titleText?: string;
  readonly peekTeaseText?: string;
  readonly skipHintText?: string;
  readonly peekMs?: number;
  readonly totalMs?: number;
  readonly reducedMotion?: boolean;
  readonly listenGlobalKeys?: boolean;
  readonly onPeekStart?: () => void;
  readonly onFullOpenStart?: () => void;
  readonly onReveal?: (skipped: boolean) => void;
}

export interface VelvetCurtainTheaterHandleV14 {
  readonly element: HTMLElement;
  skip(): void;
  dispose(): void;
}

export interface CurtainSpotlightOverlayOptsV14 {
  readonly reducedMotion?: boolean;
  readonly colorHex?: string;
  readonly maxParticles?: number;
}

export interface CurtainSpotlightOverlayHandleV14 {
  readonly canvas: HTMLCanvasElement;
  setIntensity(intensity01: number): void;
  pulseBurst(cx01?: number, cy01?: number): void;
  dispose(): void;
}

const STYLE_ID_V14 = 'ws14-velvet-curtain-theater-css';


export function ensureVelvetCurtainTheaterStylesV14(doc?: Document): void {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : null);
  if (!targetDoc || targetDoc.getElementById(STYLE_ID_V14)) return;
  const styleEl = targetDoc.createElement('style');
  styleEl.id = STYLE_ID_V14;
  styleEl.textContent = VELVET_CURTAIN_CSS_V14;
  targetDoc.head.appendChild(styleEl);
}

export function buildVelvetTasselHtmlV14(side: 'left' | 'right', extraClass = ''): string {
  const cls = ['ws14-tassel-cord', `is-${side}`, extraClass].filter(Boolean).join(' ');
  return `
    <span class="${cls}" aria-hidden="true">
      <span class="ws14-tassel-loop"></span>
      <span class="ws14-tassel-knot"></span>
      <span class="ws14-tassel-skirt"></span>
    </span>
  `.trim();
}

export function buildSculptedPleatsHtmlV14(foldCount = 4): string {
  return Array.from({ length: foldCount }, () => '<span class="ws14-pleat-fold"></span>').join('');
}

interface DustMoteV14 {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

/**
 * Mounts a lightweight 60fps Canvas2D brass spotlight iris + floating dust motes
 * overlay inside any curtain proscenium container.
 */
export function mountCurtainSpotlightCanvasV14(
  host: HTMLElement,
  opts?: CurtainSpotlightOverlayOptsV14,
): CurtainSpotlightOverlayHandleV14 {
  const ownerDoc = host.ownerDocument ?? document;
  const canvas = ownerDoc.createElement('canvas');
  canvas.className = 'ws14-curtain-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const reduced = Boolean(opts?.reducedMotion);
  const maxParticles = Math.max(10, Math.min(48, opts?.maxParticles ?? 26));
  const motes: DustMoteV14[] = [];
  for (let i = 0; i < maxParticles; i += 1) {
    const seed = (i + 1) * 1.6180339;
    motes.push({
      x: ((seed * 37.3) % 1 + 1) % 1,
      y: ((seed * 19.7) % 1 + 1) % 1,
      vx: (((i % 5) - 2) * 0.008),
      vy: -(0.028 + (i % 4) * 0.014),
      r: 1.2 + (i % 3) * 0.85,
      alpha: 0.28 + (i % 5) * 0.11,
      phase: i * 0.72,
    });
  }

  let intensity = 0.25;
  let burstAge = 99;
  let burstX = 0.5;
  let burstY = 0.55;
  let disposed = false;
  let rafId: number | null = null;
  let lastTs = typeof performance !== 'undefined' ? performance.now() : Date.now();

  const drawFrame = (now: number): void => {
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;

    const w = Math.max(120, host.clientWidth || 360);
    const h = Math.max(90, host.clientHeight || 200);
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

    if (intensity > 0.02) {
      // Rising brass spotlight iris from stage floor
      const cx = w * 0.5;
      const cy = h * (0.94 - intensity * 0.42);
      const radius = Math.max(w, h) * (0.18 + intensity * 0.62);
      const irisGrad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
      irisGrad.addColorStop(0, `rgba(255, 248, 206, ${(0.34 * intensity).toFixed(3)})`);
      irisGrad.addColorStop(0.45, `rgba(255, 209, 102, ${(0.2 * intensity).toFixed(3)})`);
      irisGrad.addColorStop(1, 'rgba(255, 209, 102, 0)');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Upward volumetric conical floor beam
      const beamGrad = ctx.createLinearGradient(cx, h, cx, 0);
      beamGrad.addColorStop(0, `rgba(255, 224, 130, ${(0.24 * intensity).toFixed(3)})`);
      beamGrad.addColorStop(0.65, `rgba(255, 209, 102, ${(0.09 * intensity).toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(255, 209, 102, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      const footHalfW = w * (0.14 + intensity * 0.24);
      const topHalfW = w * (0.28 + intensity * 0.34);
      ctx.moveTo(cx - footHalfW, h);
      ctx.lineTo(cx + footHalfW, h);
      ctx.lineTo(cx + topHalfW, 0);
      ctx.lineTo(cx - topHalfW, 0);
      ctx.closePath();
      ctx.fill();

      // Drifting warm golden dust motes
      const timeSec = now * 0.001;
      for (const m of motes) {
        if (!reduced) {
          m.x = (m.x + m.vx * dt + Math.sin(timeSec * 1.4 + m.phase) * 0.0005 + 1) % 1;
          m.y = (m.y + m.vy * dt + 1) % 1;
        }
        const px = m.x * w;
        const py = m.y * h;
        const distNorm = Math.abs(px - cx) / Math.max(40, w * 0.45);
        const beamMask = Math.max(0, 1 - distNorm * 0.85);
        const shimmer = 0.65 + 0.35 * Math.sin(timeSec * 3.1 + m.phase);
        const alpha = m.alpha * intensity * beamMask * shimmer;
        if (alpha <= 0.02) continue;

        ctx.fillStyle = `rgba(255, 245, 198, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp 4-point sparkle burst during peek / open transition
    if (burstAge < 0.75) {
      burstAge += dt;
      const u = Math.min(1, burstAge / 0.75);
      const sparkAlpha = (1 - u) * 0.88;
      const sx = burstX * w;
      const sy = burstY * h;
      const r = 8 + u * 26;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(u * 0.8);
      ctx.fillStyle = `rgba(255, 243, 181, ${sparkAlpha.toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const ang = (i * Math.PI) / 4;
        const len = i % 2 === 0 ? r : r * 0.24;
        const x = Math.cos(ang) * len;
        const y = Math.sin(ang) * len;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (!reduced && typeof window !== 'undefined') {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  };

  if (typeof window !== 'undefined') {
    if (reduced) {
      drawFrame(lastTs);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  return {
    canvas,
    setIntensity(next01: number): void {
      intensity = Math.max(0, Math.min(1, next01));
      if (reduced) drawFrame(typeof performance !== 'undefined' ? performance.now() : Date.now());
    },
    pulseBurst(cx01 = 0.5, cy01 = 0.54): void {
      burstAge = 0;
      burstX = cx01;
      burstY = cy01;
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      if (rafId !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      canvas.remove();
    },
  };
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Mounts an animated 1966 Studio Velvet Curtain Opening Theater directly inside
 * `stageViewport` (`~1.4s` total: `0.35s` peek suspense beat + sculpted bunching
 * pleats + swaying gold rope tassels + rising brass spotlight iris + floating dust
 * motes, skippable on tap/click/key).
 */
export function runVelvetCurtainRevealV14(
  stageViewport: HTMLElement,
  opts: VelvetCurtainTheaterOptsV14 = {},
): VelvetCurtainTheaterHandleV14 {
  const ownerDoc = stageViewport.ownerDocument ?? document;
  ensureVelvetCurtainTheaterStylesV14(ownerDoc);

  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const reduced = Boolean(opts.reducedMotion ?? prefersReduced);
  const tone: VelvetCurtainToneV14 = opts.tone ?? 'crimson';
  const peekMs = reduced ? 30 : Math.max(220, Math.min(480, opts.peekMs ?? 350));
  const totalMs = reduced ? 80 : Math.max(peekMs + 420, opts.totalMs ?? 1380);

  const theaterEl = ownerDoc.createElement('div');
  theaterEl.className = 'ws14-curtain-theater';
  theaterEl.dataset.curtainTheater = 'true';
  theaterEl.dataset.tone = tone;
  theaterEl.dataset.curtainPhase = reduced ? 'open' : 'peek';
  theaterEl.dataset.reducedMotion = reduced ? 'true' : 'false';
  theaterEl.setAttribute('aria-label', 'Velvet Curtain Reveal — Tap to skip');

  const peekCopy = escapeHtml(opts.peekTeaseText || '★ SPOTLIGHT ON ★');
  const titleHtml = opts.titleText
    ? `<div class="ws14-curtain-title-pill">${escapeHtml(opts.titleText)}</div>`
    : '';
  const skipCopy = escapeHtml(opts.skipHintText || 'TAP TO REVEAL ▸');

  theaterEl.innerHTML = `
    <div class="ws14-spotlight-iris" aria-hidden="true"></div>
    <div class="ws14-peek-glint" aria-hidden="true">${peekCopy}</div>
    <div class="ws14-velvet-stage" aria-hidden="true">
      <div class="ws14-velvet-half is-left">
        ${buildSculptedPleatsHtmlV14(4)}
        ${buildVelvetTasselHtmlV14('left')}
      </div>
      <div class="ws14-velvet-half is-right">
        ${buildSculptedPleatsHtmlV14(4)}
        ${buildVelvetTasselHtmlV14('right')}
      </div>
    </div>
    <div class="ws14-curtain-valance" aria-hidden="true"></div>
    ${titleHtml}
    ${reduced ? '' : `<div class="ws14-curtain-skip-pill" aria-hidden="true">${skipCopy}</div>`}
  `;

  stageViewport.appendChild(theaterEl);
  const spotlightFx = mountCurtainSpotlightCanvasV14(theaterEl, {
    reducedMotion: reduced,
    maxParticles: 24,
  });
  spotlightFx.setIntensity(reduced ? 0.9 : 0.35);
  spotlightFx.pulseBurst(0.5, 0.56);

  const leftTassel = theaterEl.querySelector<HTMLElement>('.ws14-tassel-cord.is-left');
  const rightTassel = theaterEl.querySelector<HTMLElement>('.ws14-tassel-cord.is-right');

  let disposed = false;
  let revealed = false;
  let rafId: number | null = null;
  const timers: number[] = [];

  const cleanup = (): void => {
    if (disposed) return;
    disposed = true;
    if (rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (const t of timers) {
      if (typeof window !== 'undefined') window.clearTimeout(t);
    }
    timers.length = 0;
    if (typeof window !== 'undefined' && opts.listenGlobalKeys) {
      window.removeEventListener('keydown', onKeyDown, true);
    }
    theaterEl.removeEventListener('pointerdown', onSkipInput);
    theaterEl.removeEventListener('click', onSkipInput);
    spotlightFx.dispose();
    theaterEl.remove();
  };

  const finishReveal = (skipped: boolean): void => {
    if (revealed || disposed) return;
    revealed = true;
    theaterEl.dataset.curtainPhase = 'revealed';
    spotlightFx.setIntensity(1);
    opts.onReveal?.(skipped);
    if (skipped || reduced || typeof window === 'undefined') {
      cleanup();
    } else {
      timers.push(window.setTimeout(cleanup, 210));
    }
  };

  const onSkipInput = (ev: Event): void => {
    ev.stopPropagation();
    finishReveal(true);
  };

  const onKeyDown = (ev: KeyboardEvent): void => {
    if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'Escape') {
      ev.preventDefault();
      ev.stopPropagation();
      finishReveal(true);
    }
  };

  theaterEl.addEventListener('pointerdown', onSkipInput);
  theaterEl.addEventListener('click', onSkipInput);
  if (typeof window !== 'undefined' && opts.listenGlobalKeys) {
    window.addEventListener('keydown', onKeyDown, true);
  }

  opts.onPeekStart?.();

  if (typeof window === 'undefined' || reduced) {
    if (typeof window !== 'undefined') {
      timers.push(window.setTimeout(() => finishReveal(false), totalMs));
    } else {
      finishReveal(false);
    }
  } else {
    const startTs = performance.now();

    const tick = (now: number): void => {
      if (disposed || revealed) return;
      const elapsed = Math.max(0, now - startTs);
      const tSec = elapsed / 1000;

      // Damped pendulum tassel sway (impulsed at peek t=0 and full open t=peekMs)
      const peekOsc = Math.exp(-3.2 * tSec) * Math.sin(tSec * 14) * 10;
      let openOsc = 0;
      if (elapsed >= peekMs) {
        const sinceOpen = (elapsed - peekMs) / 1000;
        openOsc = Math.exp(-2.6 * sinceOpen) * Math.sin(sinceOpen * 11.5) * 19;
      }
      const swing = peekOsc + openOsc;
      if (leftTassel) leftTassel.style.transform = `rotate(${(-swing).toFixed(2)}deg)`;
      if (rightTassel) rightTassel.style.transform = `rotate(${swing.toFixed(2)}deg)`;

      // Rising spotlight iris expansion
      const irisProg =
        elapsed < peekMs
          ? 0.18 + (elapsed / peekMs) * 0.22
          : 0.4 + Math.min(1, (elapsed - peekMs) / Math.max(1, totalMs - peekMs)) * 0.6;
      theaterEl.style.setProperty('--ws14-iris-progress', irisProg.toFixed(3));
      spotlightFx.setIntensity(irisProg);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    timers.push(
      window.setTimeout(() => {
        if (disposed || revealed) return;
        theaterEl.dataset.curtainPhase = 'open';
        spotlightFx.pulseBurst(0.5, 0.46);
        opts.onFullOpenStart?.();
      }, peekMs),
    );

    timers.push(
      window.setTimeout(() => {
        finishReveal(false);
      }, totalMs),
    );
  }

  return {
    element: theaterEl,
    skip(): void {
      finishReveal(true);
    },
    dispose(): void {
      cleanup();
    },
  };
}
