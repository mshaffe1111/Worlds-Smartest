#!/usr/bin/env node
/**
 * World's Smartest v9.0 -> v10 Gate 1 — Full-Game AAA Diagnostic Audit Sweep
 * Zero src/ edits. Read-only against live dist/ server at http://127.0.0.1:8999/Worlds-Smartest/
 *
 * Parts:
 *   A. Multi-Viewport Hardware-WebGL2 PNG Sweep + Computed Layout Metrics
 *      (1440x900, 1280x800, 768x1024, 390x844, 390x660)
 *   B. Fresh 48 kHz .wav Audio Capture (Showband, Gameplay Loops, Blitz, Credits, Backstage, SFX/Voices)
 *   C. 1960s Consistency & Copy Scanner (Live Rendered DOM + src/**\/*.{ts,css})
 *   D. 90-Episode Campaign Telemetry & Economy Simulator (via live TS logic bundled in-memory with esbuild)
 *   E. Stratified Blind Clue Sample (60 Clues across 20 categories, 10 styles, 14 toys, 5 tiers)
 *
 * CLI:
 *   node tools/qa/v10_full_game_audit_sweep.mjs [--out-dir=<path>] [--only=A,B,C,D,E]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuildBundle } from 'esbuild';
import {
  BASE_URL_DEFAULT,
  ensureDistServer8999,
  launchV9Browser,
  REPO_ROOT,
  sleep,
} from './v9_e2e_harness.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_OUT_DIR =
  'C:\\Users\\mshaf\\.gemini\\antigravity\\brain\\0a528c2b-c67f-47a7-aa4f-94a6ac9fe353\\scratch\\v10_gate1_captures';

const SHOWROOM_SAVE_KEY = 'ws_v9_showroom_save_1';
const SWEEPS_SAVE_KEY = 'ws_v9_sweeps_save_1';
const CAMPAIGN_SAVE_KEY = 'ws_v7_campaign_save_1';
const DAILY_SAVE_KEY = 'ws_v7_daily_broadcast_save_1';

const ALL_STAGES = [
  'STAGE_01_IBC_DAYTIME_FUNK',
  'STAGE_02_IBC_PRIMETIME_JUBILEE',
  'STAGE_03_1926_VAUDEVILLE_PIT',
  'STAGE_04_1958_ISOLATION_VAULT',
  'STAGE_05_1984_LARSON_CRT_LAB',
  'STAGE_06_ATLANTIC_CITY_PIER',
  'STAGE_07_1969_MONTE_CARLO_CASINO',
  'STAGE_08_WORLDS_FAIR_GEODESIC',
  'STAGE_09_CHANNEL_83_UHF_BARGE',
  'STAGE_10_SOVEREIGN_SANCTUM',
];

const ALL_BOARDS = [
  'BOARD_01_FUNK_CROSSFADER',
  'BOARD_02_JUBILEE_HEX_BRIDGE',
  'BOARD_03_VAUDEVILLE_GEAR_TRAIN',
  'BOARD_04_MAHOGANY_SWITCHBOARD',
  'BOARD_05_LARSON_SPIN_RING',
  'BOARD_06_BOARDWALK_PINBALL',
  'BOARD_07_MONTE_CARLO_SHOE',
  'BOARD_08_GEODESIC_SUNDIAL',
  'BOARD_09_PIRATE_UHF_DECK',
  'BOARD_10_SOVEREIGN_ZIGGURAT',
  'BOARD_11_WHEW_GAUNTLET',
  'BOARD_12_PENDULUM_BALANCE',
];

const ALL_TOYS = [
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
];

const VIEWPORTS_5 = [
  { w: 1440, h: 900, mobile: false, label: '1440x900' },
  { w: 1280, h: 800, mobile: false, label: '1280x800' },
  { w: 768, h: 1024, mobile: false, label: '768x1024' },
  { w: 390, h: 844, mobile: true, label: '390x844' },
  { w: 390, h: 660, mobile: true, label: '390x660' },
];

const VIEWPORTS_2 = [
  { w: 1440, h: 900, mobile: false, label: '1440x900' },
  { w: 390, h: 844, mobile: true, label: '390x844' },
];

function parseCliArgs(argv) {
  const opts = {
    outDir: DEFAULT_OUT_DIR,
    only: new Set(['A', 'B', 'C', 'D', 'E']),
  };
  for (const arg of argv) {
    if (arg.startsWith('--out-dir=')) {
      opts.outDir = path.resolve(arg.slice('--out-dir='.length));
    } else if (arg.startsWith('--only=')) {
      const parts = arg
        .slice('--only='.length)
        .toUpperCase()
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      opts.only = new Set(parts);
    }
  }
  return opts;
}

function getLocalTodayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function walkFiles(dirPath, filterFn = () => true) {
  const results = [];
  if (!fs.existsSync(dirPath)) return results;
  const stack = [dirPath];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) stack.push(fullPath);
      else if (entry.isFile() && filterFn(fullPath)) results.push(fullPath);
    }
  }
  results.sort();
  return results;
}

// ----------------------------------------------------------------------------
// Clue Oracle (for deterministic live play & loss/win ceremonies)
// ----------------------------------------------------------------------------

function normalizeOracleText(s) {
  return String(s || '')
    .replace(/^[A-D]\.\s*/i, '')
    .replace(/[“”"‘’']/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function loadClueOracle() {
  const dataDir = path.join(REPO_ROOT, 'public', 'data', 'v7');
  const byStem = new Map();
  const byChoices = new Map();
  let totalIndexed = 0;

  if (fs.existsSync(dataDir)) {
    const files = fs
      .readdirSync(dataDir)
      .filter((f) => f.endsWith('.json') && !f.includes('manifest'));
    for (const file of files) {
      try {
        const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
        const clues = Array.isArray(parsed?.clues)
          ? parsed.clues
          : Array.isArray(parsed)
            ? parsed
            : [];
        for (const c of clues) {
          if (!c || typeof c.stem !== 'string' || !Array.isArray(c.choices)) continue;
          const normStem = normalizeOracleText(c.stem);
          const rec = {
            stem: c.stem,
            choices: c.choices.map((x) => String(x)),
            answerIdx: Number(c.answerIdx),
            vowelChoices: Array.isArray(c.vowels?.vowelChoices)
              ? c.vowels.vowelChoices.map((x) => String(x))
              : null,
            vowelAnswerIdx: Number.isFinite(c.vowels?.correctChoiceIdx)
              ? Number(c.vowels.correctChoiceIdx)
              : null,
          };
          if (!byStem.has(normStem)) byStem.set(normStem, []);
          byStem.get(normStem).push(rec);

          const chKey = rec.choices.map(normalizeOracleText).slice().sort().join('|');
          if (chKey && !byChoices.has(chKey)) byChoices.set(chKey, rec);

          if (rec.vowelChoices && rec.vowelAnswerIdx !== null) {
            const vKey = rec.vowelChoices.map(normalizeOracleText).slice().sort().join('|');
            if (vKey && !byChoices.has(vKey)) {
              byChoices.set(vKey, {
                choices: rec.vowelChoices,
                answerIdx: rec.vowelAnswerIdx,
              });
            }
          }
          totalIndexed++;
        }
      } catch {
        // ignore
      }
    }
  }

  function findRecord(domStem, domChoiceTexts) {
    const normDomChoices = (domChoiceTexts || []).map(normalizeOracleText);
    const normStem = normalizeOracleText(domStem);
    const candidates = byStem.get(normStem) || [];
    for (const rec of candidates) {
      const rightText = normalizeOracleText(rec.choices[rec.answerIdx]);
      if (
        rightText &&
        normDomChoices.some((t) => t === rightText || t.includes(rightText) || rightText.includes(t))
      ) {
        return { choices: rec.choices, answerIdx: rec.answerIdx };
      }
      if (rec.vowelChoices && rec.vowelAnswerIdx !== null) {
        const rightV = normalizeOracleText(rec.vowelChoices[rec.vowelAnswerIdx]);
        if (rightV && normDomChoices.includes(rightV)) {
          return { choices: rec.vowelChoices, answerIdx: rec.vowelAnswerIdx };
        }
      }
    }
    const chKey = normDomChoices.slice().sort().join('|');
    if (chKey && byChoices.has(chKey)) return byChoices.get(chKey);
    return null;
  }

  function pickChoiceIdx(domStem, domChoiceTexts, wantCorrect = true) {
    const normDomChoices = (domChoiceTexts || []).map(normalizeOracleText);
    if (normDomChoices.length === 0) return 0;
    const rec = findRecord(domStem, domChoiceTexts);
    if (!rec) return 0;
    const rightNorm = normalizeOracleText(rec.choices[rec.answerIdx]);
    let rightDomIdx = normDomChoices.findIndex((t) => t === rightNorm);
    if (rightDomIdx < 0) {
      rightDomIdx = normDomChoices.findIndex((t) => t.includes(rightNorm) || rightNorm.includes(t));
    }
    if (rightDomIdx < 0) {
      rightDomIdx = rec.answerIdx >= 0 && rec.answerIdx < normDomChoices.length ? rec.answerIdx : 0;
    }
    if (wantCorrect) return rightDomIdx;
    for (let i = 0; i < normDomChoices.length; i++) {
      if (i !== rightDomIdx) return i;
    }
    return (rightDomIdx + 1) % normDomChoices.length;
  }

  return { totalIndexed, pickChoiceIdx };
}

// ----------------------------------------------------------------------------
// Live DOM Layout Metrics + Live 1960s Consistency Probe
// ----------------------------------------------------------------------------

const EMOJI_RE_SOURCE =
  '[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{1F000}-\\u{1F2FF}]';

async function inspectCurrentDomSurface(browser, surfaceName, viewportLabel) {
  const raw = await browser.evalJs(`(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sw = document.documentElement.scrollWidth;
    const sh = document.documentElement.scrollHeight;
    const horizOverflow = sw > vw + 1;
    const vertOverflow = sh > vh + 1;

    const zeroSizeContainers = [];
    const ellipsisTruncations = [];
    const smallFonts = [];
    const smallTapTargets = [];
    const monospaceLeaks = [];
    const visibleTextChunks = [];

    const isVisible = (el) => {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
      return true;
    };

    const root = document.querySelector('#ui-root') || document.body;
    const allEls = Array.from(root.querySelectorAll('*'));
    for (const el of allEls) {
      if (el.closest('.ws7-hidden')) continue;
      if (el.getAttribute('aria-hidden') === 'true') continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
      const r = el.getBoundingClientRect();
      const cls = String(el.className?.baseVal ?? el.className ?? '').slice(0, 70);
      const tag = el.tagName.toLowerCase();

      // 0px containers (only flag layout blocks/buttons/cards with children or direct text)
      if ((r.width === 0 || r.height === 0) && (tag === 'button' || tag === 'section' || tag === 'article' || tag === 'header' || tag === 'footer' || /card|panel|modal|shell|stage|row|grid|btn/i.test(cls))) {
        if (!el.closest('[hidden]') && (el.innerText || '').trim().length > 0) {
          zeroSizeContainers.push({ tag, cls, w: Math.round(r.width), h: Math.round(r.height), text: (el.innerText || '').trim().slice(0, 40) });
        }
        continue;
      }
      if (r.width <= 0 || r.height <= 0) continue;

      // Ellipsis truncation
      if (st.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 2) {
        ellipsisTruncations.push({
          tag,
          cls,
          text: (el.innerText || '').trim().slice(0, 50),
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
        });
      }

      // Direct text node checks (fonts < 13px, monospace leaks)
      let directText = '';
      for (const ch of el.childNodes) {
        if (ch.nodeType === 3) directText += ch.nodeValue || '';
      }
      directText = directText.trim();
      if (directText.length > 0) {
        visibleTextChunks.push(directText);
        const fsPx = parseFloat(st.fontSize);
        if (Number.isFinite(fsPx) && fsPx < 13) {
          smallFonts.push({ tag, cls, fontSizePx: Number(fsPx.toFixed(1)), text: directText.slice(0, 45) });
        }
        if (/JetBrains|Fira Code|Consolas|Courier New|Menlo|Monaco|monospace/i.test(st.fontFamily || '')) {
          monospaceLeaks.push({ tag, cls, fontFamily: st.fontFamily, text: directText.slice(0, 45) });
        }
      }

      // Tap target check (< 44px)
      if (tag === 'button' || el.getAttribute('role') === 'button') {
        if (r.width < 44 || r.height < 44) {
          smallTapTargets.push({
            cls,
            action: el.getAttribute('data-action') || '',
            text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40),
            w: Math.round(r.width),
            h: Math.round(r.height),
          });
        }
      }
    }

    const fullText = (root.innerText || '').trim();
    return {
      vw,
      vh,
      sw,
      sh,
      horizOverflow,
      vertOverflow,
      zeroSizeContainers: zeroSizeContainers.slice(0, 15),
      ellipsisTruncations: ellipsisTruncations.slice(0, 15),
      smallFontsCount: smallFonts.length,
      smallFonts: smallFonts.slice(0, 15),
      smallTapTargetsCount: smallTapTargets.length,
      smallTapTargets: smallTapTargets.slice(0, 15),
      monospaceLeaks: monospaceLeaks.slice(0, 15),
      fullText,
    };
  })()`);

  const emojiRe = new RegExp(EMOJI_RE_SOURCE, 'gu');
  const emojis = [...new Set((raw.fullText.match(emojiRe) || []))];

  const saasPatterns = [
    /\bdashboard\b/i,
    /\banalytics\b/i,
    /\bpreset\b/i,
    /\bdark\s*mode\b/i,
    /\bcookie\b/i,
    /\bonboarding\b/i,
    /\btooltip\b/i,
    /\bwidget\b/i,
    /\bloadout\b/i,
    /\bnerf\b/i,
    /\bbuff\b/i,
    /\bRNG\b/,
    /\bDPS\b/,
    /\bUI\b/,
    /\bUX\b/,
  ];
  const saasHits = [];
  for (const re of saasPatterns) {
    const m = raw.fullText.match(re);
    if (m) saasHits.push(m[0]);
  }

  const abbrMatches = [];
  const scMatch = raw.fullText.match(/\$[\d,]+\s*SC\b|\bSC\b/g);
  if (scMatch && !/SHOWROOM CASH/i.test(raw.fullText)) {
    abbrMatches.push({ token: 'SC', context: 'Used without SHOWROOM CASH label on same surface' });
  }
  for (const tok of ['EV', 'TKO', 'UHF', 'CRT', 'QID', 'HUD', 'CPU', 'AI', 'FPS', 'RTP']) {
    const r = new RegExp(`\\b${tok}\\b`, 'g');
    if (r.test(raw.fullText)) {
      abbrMatches.push({ token: tok, context: 'Raw abbreviation in live DOM' });
    }
  }

  return {
    surface: surfaceName,
    viewport: viewportLabel,
    vw: raw.vw,
    vh: raw.vh,
    sw: raw.sw,
    sh: raw.sh,
    horizOverflow: raw.horizOverflow,
    vertOverflow: raw.vertOverflow,
    zeroSizeContainers: raw.zeroSizeContainers,
    ellipsisTruncations: raw.ellipsisTruncations,
    smallFontsCount: raw.smallFontsCount,
    smallFonts: raw.smallFonts,
    smallTapTargetsCount: raw.smallTapTargetsCount,
    smallTapTargets: raw.smallTapTargets,
    domConsistency: {
      emojis,
      saasHits,
      monospaceLeaks: raw.monospaceLeaks,
      abbreviations: abbrMatches,
    },
  };
}

async function captureSurface(browser, outRoot, relPath, surfaceName, viewportLabel, layoutRecords) {
  const fullPath = await browser.screenshot(relPath);
  const metrics = await inspectCurrentDomSurface(browser, surfaceName, viewportLabel);
  metrics.screenshot = path.relative(outRoot, fullPath).replace(/\\/g, '/');
  layoutRecords.push(metrics);
  console.log(`  [PNG] ${metrics.screenshot} (${viewportLabel})`);
  return fullPath;
}

// ----------------------------------------------------------------------------
// Helpers for live navigation & match driving
// ----------------------------------------------------------------------------

async function seedStorage(browser, baseUrl, kvMap, { clearFirst = true } = {}) {
  await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: clearFirst, nosw: true });
  await browser.evalFn((entries) => {
    for (const [k, v] of entries) {
      if (v === null || v === undefined) localStorage.removeItem(k);
      else localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    }
  }, Object.entries(kvMap));
  await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: false, nosw: true });
}

async function dismissTheaterIfPresent(browser) {
  await browser
    .evalJs(`(() => {
    const card = document.querySelector('.ws7-theater-card');
    if (card) card.click();
    const bargainNo = document.querySelector('.wsv8-ccb-overlay .wsv8-ccb-nosale-btn');
    if (bargainNo) bargainNo.click();
    const chyron = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
    if (chyron) chyron.click();
    const wheelSpin = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
    if (wheelSpin) wheelSpin.click();
    const wheelStage = document.querySelector('.wst7-wheel-stage[data-phase="landed"]');
    if (wheelStage) wheelStage.closest('.wst7-stage-overlay')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    const curtainPicked = document.querySelector('.wst7-curtain-backdrop .wst7-curtain-arch-btn[data-state="chosen"]');
    if (curtainPicked) {
      curtainPicked.closest('.wst7-curtain-backdrop')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    } else {
      const curtainBtn = document.querySelector('.wst7-curtain-arch-btn[data-curtain="1"]:not([disabled]), .wst7-curtain-arch-btn:not([disabled])');
      if (curtainBtn) curtainBtn.click();
    }
    const pylStop = document.querySelector('button[data-action="pyl-stop"]:not([disabled])');
    if (pylStop) pylStop.click();
    const gremlinOverlay = document.querySelector('.wst7-stage-overlay .wst7-gremlin-stage');
    if (gremlinOverlay && !pylStop) gremlinOverlay.closest('.wst7-stage-overlay')?.click();
    const gremlinDone = document.querySelector('.wst7-stage-overlay button[data-action="gremlin-continue"], .wst7-stage-overlay button[data-action="continue"]');
    if (gremlinDone) gremlinDone.click();
  })()`)
    .catch(() => {});
}

async function enableTurboIfOff(browser) {
  const alreadyVisible = await browser.evalJs(
    'Boolean(document.querySelector("button[data-action=\\"toggle-turbo\\"]"))',
  );
  if (!alreadyVisible) {
    const hasHudMenu = await browser.evalJs(
      'Boolean(document.querySelector("button[data-action=\\"hud-menu\\"]"))',
    );
    if (hasHudMenu) {
      const drawerOpen = await browser.evalJs(
        'Boolean(document.querySelector(".ws7-mobile-hud-drawer:not(.ws7-hidden)"))',
      );
      if (!drawerOpen) {
        await browser.clickSelector('button[data-action="hud-menu"]').catch(() => {});
        await sleep(120);
      }
      await browser.clickSelector('.ws7-mobile-hud-drawer button[data-action="open-options"]').catch(() => {});
    } else {
      await browser.clickSelector('button[data-action="open-options"]').catch(() => {});
    }
    await sleep(180);
  }
  const isOn = await browser
    .evalJs(`(() => {
      const btn = document.querySelector('button[data-action="toggle-turbo"]');
      if (!btn) return false;
      const pressed = btn.getAttribute('aria-pressed') === 'true' || /4×|ON/i.test(btn.innerText || '');
      if (!pressed) btn.click();
      return true;
    })()`)
    .catch(() => false);
  await sleep(120);
  if (!alreadyVisible) {
    await browser.pressKey('Escape').catch(() => {});
    await sleep(140);
  }
  return isOn;
}

async function playMatchToEnd(
  browser,
  oracle,
  { wantCorrect = true, useTkoIfAvailable = false, maxSteps = 45, enableTurbo = true } = {},
) {
  if (enableTurbo) await enableTurboIfOff(browser);
  for (let step = 0; step < maxSteps; step++) {
    const waitDeadline = Date.now() + 24_000;
    let uiState = null;
    while (Date.now() < waitDeadline) {
      await browser.dismissPreBoardOverlays({ maxSteps: 3 });
      await dismissTheaterIfPresent(browser);
      uiState = await browser.evalJs(`(() => {
        const tel = window.__WS_V7__?.getTelemetry?.() || {};
        const vis = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return false;
          const st = getComputedStyle(el);
          return st.display !== 'none' && st.visibility !== 'hidden' && el.getBoundingClientRect().height > 0;
        };
        if (vis('.ws9-winners-circle-card')) return { kind: 'WINNERS_CIRCLE', phase: tel.phase, tel };
        if (vis('.ws7-ceremony-save-exit-btn') || vis('button[data-action="rematch"]') || vis('.ws7-ceremony-next-btn')) {
          return { kind: 'CEREMONY', phase: tel.phase, tel };
        }
        if (vis('.ws9-sweeps-shell') || tel.phase === 'HUB') return { kind: 'SWEEPS_OR_HUB', phase: tel.phase, tel };
        if (vis('.wsv8-ccb-overlay .wsv8-ccb-nosale-btn')) return { kind: 'BARGAIN', phase: tel.phase, tel };
        if (vis('.ws7-final-wager-card')) return { kind: 'FINAL_WAGER', phase: tel.phase, tel };
        if (${JSON.stringify(Boolean(useTkoIfAvailable))} && vis('.ws9-mercy-bell-pill[data-mode="TKO_WIN"]')) {
          return { kind: 'TKO_READY', phase: tel.phase, tel };
        }
        if (
          vis('.ws9-vip-bluff-card') ||
          vis('.wst7-curtain-backdrop') ||
          vis('.wst7-wheel-stage[data-phase="idle"]') ||
          (vis('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount') &&
            Boolean(document.querySelector('#ws7-toy-mount button:not([disabled]), #ws7-toy-mount canvas, #ws7-toy-mount [data-choice-idx]:not([disabled]), #ws7-toy-mount [data-zone-idx]')))
        ) {
          return { kind: 'QUESTION_PROMPT', phase: tel.phase, tel };
        }
        if (tel.phase === 'BOARD_SELECT') {
          const openPts = (tel.tileScreenPoints || []).filter(p => p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR');
          if (openPts.length > 0) return { kind: 'BOARD_SELECT', phase: tel.phase, tel };
        }
        return { kind: 'WAITING', phase: tel.phase, tel };
      })()`);
      if (uiState && uiState.kind !== 'WAITING') break;
      await sleep(160);
    }

    if (!uiState || uiState.kind === 'WAITING') {
      throw new Error(`playMatchToEnd timed out (last=${JSON.stringify(uiState)})`);
    }
    if (uiState.kind === 'BARGAIN') {
      await browser.clickSelector('.wsv8-ccb-overlay .wsv8-ccb-nosale-btn').catch(() => {});
      await sleep(220);
      continue;
    }
    if (uiState.kind === 'WINNERS_CIRCLE' || uiState.kind === 'CEREMONY' || uiState.kind === 'SWEEPS_OR_HUB') {
      return { outcome: uiState.kind, tel: uiState.tel };
    }
    if (uiState.kind === 'TKO_READY' && useTkoIfAvailable) {
      await browser.clickSelector('.ws9-mercy-bell-pill[data-mode="TKO_WIN"]');
      await sleep(300);
      continue;
    }
    if (uiState.kind === 'FINAL_WAGER') {
      await browser.clickSelector('.ws7-final-wager-card .ws7-final-preset-btn:last-child').catch(() => {});
      await sleep(100);
      await browser.clickSelector('.ws7-final-wager-footer button');
      await sleep(220);
      continue;
    }
    if (uiState.kind === 'BOARD_SELECT') {
      await browser.clickBoardTileFromTelemetry();
      continue;
    }
    if (uiState.kind === 'QUESTION_PROMPT') {
      await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect });
      await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"', 4_500);
      await sleep(200);
      await dismissTheaterIfPresent(browser);
    }
  }
  throw new Error('playMatchToEnd exceeded maxSteps');
}

// ----------------------------------------------------------------------------
// PART A: Multi-Viewport Hardware-WebGL2 PNG Sweep
// ----------------------------------------------------------------------------

async function runPartA(browser, baseUrl, outDir, oracle) {
  console.log('\n=== PART A: Multi-Viewport Hardware-WebGL2 PNG Sweep ===');
  const layoutRecords = [];

  // Assert hardware WebGL2 immediately on initial boot
  await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
  await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
  await browser.dismissPreBoardOverlays({ maxSteps: 6 });
  const glInfo = await browser.assertWebGL2();
  console.log(`[WebGL2 OK] ${glInfo.webglVersion} | ${glInfo.webglRenderer}`);

  // 1. 5-Viewport Matrix: Title / Start Hub
  for (const vp of VIEWPORTS_5) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/title_hub_${vp.label}.png`, 'Title / Start Hub', vp.label, layoutRecords);
  }

  // 2. Cold Open (Beat 0 Story & Beat 1 Twists) + How-To-Play + TV Guide
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?qa_view=COLD_OPEN&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/cold_open_story_${vp.label}.png`, 'Cold Open (Story)', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=COLD_OPEN_TWISTS&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/cold_open_twists_${vp.label}.png`, 'Cold Open (Rules & Twists)', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(250);
    await browser.clickSelector('button[data-action="open-options"]');
    await sleep(180);
    await browser.clickSelector('button[data-action="how-to-play"]');
    await sleep(260);
    await captureSurface(browser, outDir, `viewports/how_to_play_${vp.label}.png`, 'How-To-Play / Rules', vp.label, layoutRecords);
    await browser.pressKey('Escape');
    await sleep(160);

    await browser.clickSelector('button[data-action="open-game-modes"]');
    await sleep(180);
    await browser.clickSelector('button[data-action="open-tv-guide"]');
    await sleep(280);
    await captureSurface(browser, outDir, `viewports/tv_guide_picker_${vp.label}.png`, 'Campaign TV Guide Picker', vp.label, layoutRecords);
    await browser.pressKey('Escape');
    await sleep(150);
  }

  // 3. 5-Viewport Matrix: Episode 1 Board (BOARD_01) & Question Open (4-Choice)
  for (const vp of VIEWPORTS_5) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&board=BOARD_01_FUNK_CROSSFADER&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/ep1_board_${vp.label}.png`, 'Episode 1 Board (BOARD_01)', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&board=BOARD_01_FUNK_CROSSFADER&nosw=1`, { clearStorage: false, nosw: true });
    await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount button"))', 10_000);
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/question_open_${vp.label}.png`, 'Question Open (4-Choice)', vp.label, layoutRecords);
  }

  // 4. Live Match Capture: Post-Answer Reveal + Rival Turn (1440x900 & 390x844)
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
    await browser.dismissPreBoardOverlays({ maxSteps: 6 });
    await browser.clickSelector('button[data-action="play-campaign"]');
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT" || Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 12_000);
    await browser.dismissPreBoardOverlays({ maxSteps: 8 });
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 15_000);
    await sleep(300);

    await browser.clickBoardTileFromTelemetry();
    await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount, .wst7-curtain-backdrop, .wst7-wheel-stage"))', 8_000);
    await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });

    // Wait rapidly for Post-Answer Theater card (.ws7-theater-card)
    const gotReveal = await browser.waitFor('Boolean(document.querySelector(".ws7-theater-card"))', 4_500, 60);
    if (gotReveal) {
      await sleep(250);
      await captureSurface(browser, outDir, `viewports/post_answer_reveal_${vp.label}.png`, 'Post-Answer Reveal', vp.label, layoutRecords);
    }

    // Wait for Rival Turn chyron or phase === RIVAL_TURN
    const gotRival = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "RIVAL_TURN" || Boolean(document.querySelector(".ws7-rival-chyron:not(.ws7-hidden)"))', 9_000, 60);
    if (gotRival) {
      await sleep(200);
      await captureSurface(browser, outDir, `viewports/rival_turn_${vp.label}.png`, 'Rival Turn', vp.label, layoutRecords);
    }
  }

  // 5. Victory Ceremony, Final Wager, & Loss Ceremony
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?qa_view=FINAL_WAGER&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/final_wager_${vp.label}.png`, 'Final Broadcast Wager', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=WINNERS_CHECK&nosw=1`, { clearStorage: true, nosw: true });
    await browser.waitFor('Boolean(document.querySelector(".ws7-ceremony-card, .ws7-mahogany-panel"))', 8_000);
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/victory_ceremony_${vp.label}.png`, 'Victory Ceremony', vp.label, layoutRecords);
  }

  // Real Loss Ceremony (play Ep 1 answering wrong in Turbo mode)
  await browser.relaunchBrowser();
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
    await browser.assertWebGL2();
    await browser.dismissPreBoardOverlays({ maxSteps: 6 });
    await browser.clickSelector('button[data-action="play-campaign"]');
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT" || Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 12_000);
    await browser.dismissPreBoardOverlays({ maxSteps: 8 });
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 15_000);
    await playMatchToEnd(browser, oracle, { wantCorrect: false, useTkoIfAvailable: false, maxSteps: 40, enableTurbo: true });
    await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"rematch\\"], .ws7-ceremony-save-exit-btn"))', 8_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/loss_ceremony_${vp.label}.png`, 'Loss Ceremony', vp.label, layoutRecords);
  }

  // 6. Backstage Modals (Prop Trunk & $222K Wheel, Waiver/Perks, Scouting Dossier, Canary Envelope, Ep 45 Coup, Stage-10 Ending)
  const seededRichSave = {
    version: 'WS_V7_GOLD_1',
    waiver: { dayJob: 'NIGHT_FACT_CHECKER', stageVice: 'SCOREBOARD_GRUDGE', lienGoal: 'CLEAN_PURSE_250K', stampedAtIso: '2026-11-28T00:00:00.000Z' },
    currentEpisode: 45,
    season: 2,
    cleanPurseCash: 42500,
    contrabandTrunkCash: 3800,
    grudgeBountyPool: 0,
    lienSegmentsPaid: 3,
    activeCoupRegime: 'NONE',
    equippedRelics: [
      { relicId: 'relic_solari_overdrive', foil: 'GILDED' },
      { relicId: 'relic_carmen_tourniquet', foil: 'SILVER_HALIDE' },
    ],
    unlockedTrophyIds: ['trophy_s1_01', 'trophy_s1_02', 'trophy_s1_05', 'trophy_s2_10', 'trophy_s2_18'],
    rivalTrust: { CARMEN_DELGADO: 2, TOBY_OKAFOR: 1 },
    brokerFavor: { GRANT_BELLAMY: 4, ROZ_KORMAN: 1, VERA_KARP: 3 },
    boothArrestsCount: 2,
    canaryAcceptedCount: 1,
    canaryBurnedCount: 2,
    episodesWon: 40,
    episodesPlayed: 44,
    unlockedEndings: [],
    recentEntityKeys: [],
    scoutingNotebook: {},
    returningChampStreak: 3,
    recentBoardCombos: [],
    careerMedalCounts: { SHUTOUT_STREAK: 2, RETURNING_CHAMP_CROWN: 3 },
    masteredBoardModes: ['CLASSIC_TOTE', 'TIC_TAC_LINE'],
    masteredBoardModesV9: ['CLASSIC_TOTE', 'TIC_TAC_LINE'],
    masteredDifficulties: ['PRIMETIME_NORMAL'],
    pendingRematchEpisode: null,
    consecutiveLossesByEpisode: {},
    settings: { masterVolume: 85, musicVolume: 78, sfxVolume: 88, crowdVolume: 72, ambienceVolume: 68, hapticsEnabled: true, reducedMotion: false, highContrastBadges: false, difficultyMode: 'PRIMETIME_NORMAL' },
  };

  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await seedStorage(browser, baseUrl, { [CAMPAIGN_SAVE_KEY]: seededRichSave });
    await browser.navigate(`${baseUrl}?qa_view=PROP_SHOP&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/prop_trunk_wheel_${vp.label}.png`, 'Prop Trunk & $222K Wheel', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=WAIVER&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/contestant_waiver_${vp.label}.png`, 'Contestant Waiver / Perks', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=SCOUTING_NOTEBOOK&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/scouting_dossier_${vp.label}.png`, 'Scouting Dossier', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=CANARY&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/canary_envelope_sealed_${vp.label}.png`, 'Canary Envelope (Sealed)', vp.label, layoutRecords);
    await browser.clickSelector('.ws7-wax-seal-btn').catch(() => {});
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/canary_envelope_opened_${vp.label}.png`, 'Canary Envelope (Opened)', vp.label, layoutRecords);

    // Episode 45 Coup Call Sheet
    await seedStorage(browser, baseUrl, {
      [CAMPAIGN_SAVE_KEY]: { ...seededRichSave, currentEpisode: 45, season: 2, episodesPlayed: 44 },
    });
    await browser.evalJs('window.__WS_V7__.openView("campaign")');
    await browser.waitFor('Boolean(document.querySelector(".ws7-mahogany-panel")) || Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 10_000);
    const hasColdSkip = await browser.evalJs('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))');
    if (hasColdSkip) {
      await browser.clickSelector('button[data-action="skip-cold-open"]');
      await browser.waitFor('Boolean(document.querySelector(".ws7-mahogany-panel"))', 10_000);
    }
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/episode_45_coup_${vp.label}.png`, 'Episode 45 Coup', vp.label, layoutRecords);

    // Stage-10 Penthouse Ending (Ep 90)
    await seedStorage(browser, baseUrl, {
      [CAMPAIGN_SAVE_KEY]: {
        ...seededRichSave,
        currentEpisode: 90,
        season: 4,
        episodesPlayed: 89,
        episodesWon: 85,
        cleanPurseCash: 230000,
        lienSegmentsPaid: 12,
      },
    });
    await browser.navigate(`${baseUrl}?qa_view=WINNERS_CHECK&nosw=1`, { clearStorage: false, nosw: true });
    await browser.waitFor('Boolean(document.querySelector(".ws7-ceremony-next-btn, .ws7-primary-btn"))', 8_000);
    await browser.clickByText(/WATCH STAGE-10 FINALE EPILOGUE/i, { selector: 'button' }).catch(async () => {
      await browser.clickSelector('.ws7-ceremony-next-btn');
    });
    await sleep(400);
    await captureSurface(browser, outDir, `viewports/stage10_penthouse_ending_${vp.label}.png`, 'Stage-10 Penthouse Ending', vp.label, layoutRecords);
  }

  // 7. Prize Showroom (5-Viewport Prizes + Curtain Result, Den, Style, Plinko) + Trophy Vault + Career Stats
  const seededShowroom = {
    version: 'WS_V9_SHOWROOM_1',
    showroomCash: 18500,
    plinkoTokens: 3,
    freeCurtainTickets: 2,
    consecutiveZonks: 0,
    ownedPrizeIds: ['prize_toaster', 'prize_color_tv', 'prize_egg_chair', 'prize_hifi_credenza', 'prize_rotary_phone'],
    ownedZonkIds: ['zonk_clam_juice'],
    ownedCosmeticIds: ['trim_walnut_classic', 'buzzer_solenoid_ding', 'trilon_acrylite_cream'],
    equipped: {
      PODIUM_TRIM: 'trim_walnut_classic',
      BUZZER_CHIME: 'buzzer_solenoid_ding',
      TRILON_STYLE: 'trilon_acrylite_cream',
    },
    recentOfferedIds: [],
    pinnedDenIds: ['prize_toaster', 'prize_color_tv', 'prize_egg_chair', 'zonk_clam_juice'],
    totalCurtainPulls: 4,
    totalPlinkoDrops: 2,
  };

  for (const vp of VIEWPORTS_5) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await seedStorage(browser, baseUrl, {
      [CAMPAIGN_SAVE_KEY]: seededRichSave,
      [SHOWROOM_SAVE_KEY]: seededShowroom,
    });
    await browser.evalJs('window.__WS_V7__.openView("showroom")');
    await browser.waitFor('Boolean(document.querySelector(".ws9-showroom-shell"))', 8_000);
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/showroom_prizes_${vp.label}.png`, 'Prize Showroom (Prizes)', vp.label, layoutRecords);
  }

  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await seedStorage(browser, baseUrl, {
      [CAMPAIGN_SAVE_KEY]: seededRichSave,
      [SHOWROOM_SAVE_KEY]: seededShowroom,
    });
    await browser.evalJs('window.__WS_V7__.openView("showroom")');
    await browser.waitFor('Boolean(document.querySelector(".ws9-showroom-shell"))', 8_000);
    await sleep(250);

    // Curtain Gamble open bay
    await browser.clickSelector('.ws9-curtain-bay-btn[data-bay="1"]').catch(async () => {
      await browser.clickByText(/CURTAIN #1/i, { selector: '.ws9-showroom-shell button' });
    });
    await sleep(950);
    await captureSurface(browser, outDir, `viewports/showroom_curtain_result_${vp.label}.png`, 'Prize Showroom (Curtain Gamble)', vp.label, layoutRecords);

    // Den & Trophies Tab
    await browser.clickByText(/DEN/i, { selector: '.ws9-showroom-shell button' });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/showroom_den_${vp.label}.png`, "Prize Showroom (Winner's Den)", vp.label, layoutRecords);

    // 3D Trophy Vault (from Den tab)
    await browser.clickByText(/3D TROPHY VAULT|OPEN 3D/i, { selector: '.ws9-showroom-shell button' });
    await browser.waitFor('Boolean(document.querySelector(".ws7-vault-modal-panel"))', 8_000);
    await sleep(450);
    await captureSurface(browser, outDir, `viewports/trophy_vault_3d_${vp.label}.png`, 'Trophy Vault (36 3D Trophies & Medals)', vp.label, layoutRecords);
    await browser.pressKey('Escape');
    await sleep(200);

    // Studio Style Tab
    await browser.evalJs('window.__WS_V7__.openView("showroom")');
    await browser.waitFor('Boolean(document.querySelector(".ws9-showroom-shell"))', 8_000);
    await browser.clickByText(/STUDIO STYLE|STYLE/i, { selector: '.ws9-showroom-shell button' });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/showroom_style_${vp.label}.png`, 'Prize Showroom (Studio Style)', vp.label, layoutRecords);

    // Starburst Plinko
    await browser.evalJs('window.__WS_V7__.openView("plinko")');
    await browser.waitFor('Boolean(document.querySelector(".ws9-plinko-board"))', 8_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/showroom_plinko_${vp.label}.png`, 'Starburst Plinko', vp.label, layoutRecords);
    await browser.pressKey('Escape');
    await sleep(150);

    // Career Stats
    await browser.navigate(`${baseUrl}?qa_view=CAREER_STATS&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/career_stats_${vp.label}.png`, 'Career Stats & Medals', vp.label, layoutRecords);
  }

  // 8. Side Modes: 60s Blitz (5 viewports gameplay + Blitz Results), Sweeps Week, Winner's Circle, Daily Show + Tape Vault + Walnut Card, 2P Couch, 10s TV Intro, End Credits
  await browser.relaunchBrowser();

  for (const vp of VIEWPORTS_5) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
    await browser.assertWebGL2();
    await browser.evalJs('window.__WS_V7__.openView("blitz")');
    await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount button"))', 12_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/blitz_gameplay_${vp.label}.png`, '60s Blitz Gameplay', vp.label, layoutRecords);
  }

  // Blitz Results: rapidly burn 60s clock via wrong picks (-4s each)
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
    await browser.evalJs('window.__WS_V7__.openView("blitz")');
    await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount button"))', 12_000);
    const blitzDeadline = Date.now() + 26_000;
    while (Date.now() < blitzDeadline) {
      const done = await browser.evalJs('Boolean(document.querySelector(".ws9-winners-circle-card"))');
      if (done) break;
      const clue = await browser.evalJs(`(() => {
        const st = document.querySelector('.ws7-question-stage .ws7-balanced-copy')?.innerText || '';
        const ch = Array.from(document.querySelectorAll('#ws7-toy-mount [data-choice-idx]:not([disabled])')).map(n => ({ idx: Number(n.dataset.choiceIdx), text: (n.querySelector('.ws7-pad-label, .ws7-choice-copy')?.innerText || n.innerText || '').trim() }));
        return { st, ch };
      })()`).catch(() => null);
      if (clue && clue.ch && clue.ch.length > 0) {
        const wrongPos = oracle.pickChoiceIdx(clue.st, clue.ch.map((x) => x.text), false);
        const targetIdx = clue.ch[wrongPos]?.idx ?? clue.ch[0].idx;
        await browser.clickSelector(`#ws7-toy-mount [data-choice-idx="${targetIdx}"]:not([disabled])`).catch(() => {});
        await sleep(280);
      } else {
        await sleep(120);
      }
    }
    await browser.waitFor('Boolean(document.querySelector(".ws9-winners-circle-card"))', 8_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/blitz_results_${vp.label}.png`, '60s Blitz Results', vp.label, layoutRecords);
  }

  // Sweeps Week + Winner's Circle (Prompt & Sprint)
  const seededSweeps = {
    version: 'WS_V9_SWEEPS_1',
    activeRun: true,
    currentNight: 3,
    safeDepositCash: 1200,
    atRiskVaultCash: 1200,
    revengeJackpotPool: 1850,
    draftedSponsors: ['SPONSOR_VANGUARD_TONIC'],
    nextNightBonusMult: 0.25,
    freeFiftyFiftyArmed: true,
    pendingLossRematchNight: null,
    pendingPlinkoFreeDrop: false,
    pendingSponsorDraft: false,
    lastNightPurse: 1600,
    nightsWonTotal: 2,
    sweepsCrownsWon: 1,
  };
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await seedStorage(browser, baseUrl, { [SWEEPS_SAVE_KEY]: seededSweeps });
    await browser.evalJs('window.__WS_V7__.openView("sweeps")');
    await browser.waitFor('Boolean(document.querySelector(".ws9-sweeps-shell"))', 8_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/sweeps_week_${vp.label}.png`, 'Sweeps Week', vp.label, layoutRecords);
  }

  // Winner's Circle Prompt + Sprint via Quick Show win in Matinee Easy Turbo
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await seedStorage(browser, baseUrl, {
      [CAMPAIGN_SAVE_KEY]: {
        ...seededRichSave,
        settings: { ...seededRichSave.settings, difficultyMode: 'MATINEE_EASY' },
      },
    });
    await browser.evalJs('window.__WS_V7__.openView("quick")');
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 14_000);
    const res = await playMatchToEnd(browser, oracle, { wantCorrect: true, useTkoIfAvailable: true, maxSteps: 45, enableTurbo: true });
    if (res.outcome === 'WINNERS_CIRCLE') {
      await sleep(300);
      await captureSurface(browser, outDir, `viewports/winners_circle_prompt_${vp.label}.png`, "Winner's Circle Prompt", vp.label, layoutRecords);
      await browser.clickSelector('button[data-action="play-winners-circle"]').catch(async () => {
        await browser.clickByText(/PLAY 45s WINNER/i);
      });
      await sleep(350);
      await captureSurface(browser, outDir, `viewports/winners_circle_sprint_${vp.label}.png`, "Winner's Circle Sprint", vp.label, layoutRecords);
    }
  }

  // Daily Show + Daily Tape Vault + Daily Results + Walnut Share Card 1080x1080
  const todayIso = getLocalTodayIso();
  const seededDaily = {
    lastPlayedDateIso: todayIso,
    currentStreak: 4,
    bestStreak: 7,
    gamesPlayed: 12,
    gamesWon: 10,
    todayResult: {
      dateIso: todayIso,
      episodeNumber: 42,
      playerCash: 2850,
      rivalCash: 1950,
      won: true,
      tileHistory: ['WIN', 'SECRET_WIN', 'VAULT_WIN', 'MYSTERY_WIN', 'SHOWCASE_WIN', 'WIN'],
      shareText: `WORLD'S SMARTEST · DAILY #42\nYOUR PURSE $2,850 vs $1,950`,
    },
  };
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
    await browser.dismissPreBoardOverlays({ maxSteps: 5 });
    await browser.clickSelector('button[data-action="play-daily"]');
    await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 15_000);
    await browser.dismissPreBoardOverlays({ maxSteps: 6 });
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/daily_show_board_${vp.label}.png`, 'Daily Show Board', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=TAPE_VAULT&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/daily_tape_vault_${vp.label}.png`, 'Daily Tape Vault', vp.label, layoutRecords);

    await seedStorage(browser, baseUrl, { [DAILY_SAVE_KEY]: seededDaily });
    await browser.dismissPreBoardOverlays({ maxSteps: 4 });
    await browser.clickSelector('button[data-action="play-daily"]');
    await browser.waitFor('Boolean(document.querySelector(".ws66-daily-card"))', 8_000);
    await sleep(300);
    await captureSurface(browser, outDir, `viewports/daily_result_modal_${vp.label}.png`, 'Daily Result Modal', vp.label, layoutRecords);

    if (vp.w === 1440) {
      await browser.evalJs(`(() => {
        window.__wsCapturedWalnutUrl = null;
        const origToBlob = HTMLCanvasElement.prototype.toBlob;
        HTMLCanvasElement.prototype.toBlob = function(cb, type, quality) {
          if (this.width === 1080 && this.height === 1080) {
            try { window.__wsCapturedWalnutUrl = this.toDataURL('image/png'); } catch {}
          }
          return origToBlob.call(this, cb, type, quality);
        };
      })()`);
      await browser.clickByText(/WALNUT TV CARD/i, { selector: '.ws66-daily-card button' });
      await sleep(500);
      const dataUrl = await browser.evalJs('window.__wsCapturedWalnutUrl');
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/png;base64,')) {
        const b64 = dataUrl.slice('data:image/png;base64,'.length);
        const walnutPath = path.join(outDir, 'screenshots', 'viewports', 'walnut_share_card_1080x1080.png');
        fs.writeFileSync(walnutPath, Buffer.from(b64, 'base64'));
        console.log('  [OK] Captured 1080x1080 Walnut Share Card PNG');
      }
    }
  }

  // 2P Couch, 10s TV Intro, End Credits
  for (const vp of VIEWPORTS_2) {
    await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
    await browser.navigate(`${baseUrl}?qa_view=COUCH_PARTY&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(350);
    await captureSurface(browser, outDir, `viewports/couch_party_setup_${vp.label}.png`, '2P Couch Setup', vp.label, layoutRecords);
    await browser.clickSelector('button[data-action="couch-step-up"]').catch(async () => {
      await browser.clickByText(/ROLL CAMERA|STEP UP|START/i, { selector: 'button' });
    });
    const couchBoard = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 8_000);
    if (couchBoard) {
      await browser.dismissPreBoardOverlays({ maxSteps: 5 });
      await sleep(300);
      await captureSurface(browser, outDir, `viewports/couch_party_board_${vp.label}.png`, '2P Couch Board', vp.label, layoutRecords);
    }

    await browser.navigate(`${baseUrl}?qa_view=TV_INTRO&nosw=1`, { clearStorage: true, nosw: true });
    await sleep(450);
    await captureSurface(browser, outDir, `viewports/tv_intro_10s_${vp.label}.png`, '10s TV Intro', vp.label, layoutRecords);

    await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(450);
    await captureSurface(browser, outDir, `viewports/end_credits_${vp.label}.png`, 'End Credits', vp.label, layoutRecords);
  }

  // Error / Empty States
  await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
  await browser.navigate(`${baseUrl}?qa_view=TAPE_VAULT&nosw=1`, { clearStorage: true, nosw: true });
  await sleep(300);
  await browser.clickByText(/COMPLETED/i, { selector: '.ws8-vault-backdrop button' }).catch(() => {});
  await sleep(250);
  await captureSurface(browser, outDir, 'viewports/empty_tape_vault_1440x900.png', 'Empty State: Tape Vault Completed', '1440x900', layoutRecords);

  await browser.navigate(`${baseUrl}?qa_view=PROP_SHOP&nosw=1`, { clearStorage: true, nosw: true });
  await sleep(300);
  await browser.clickByText(/PACK/i, { selector: '.ws7-mahogany-panel button' }).catch(() => {});
  await sleep(250);
  await captureSurface(browser, outDir, 'viewports/error_prop_shop_insufficient_1440x900.png', 'Error State: Prop Shop Insufficient Funds', '1440x900', layoutRecords);

  await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
  await browser.evalJs('window.__WS_V7__.openView("showroom")');
  await browser.waitFor('Boolean(document.querySelector(".ws9-showroom-shell"))', 8_000);
  await sleep(250);
  await browser.clickSelector('.ws9-curtain-bay-btn[data-bay="1"]').catch(() => {});
  await sleep(300);
  await captureSurface(browser, outDir, 'viewports/error_showroom_insufficient_sc_1440x900.png', 'Error State: Showroom Insufficient SC', '1440x900', layoutRecords);

  await browser.clickByText(/DEN/i, { selector: '.ws9-showroom-shell button' }).catch(() => {});
  await sleep(250);
  await captureSurface(browser, outDir, 'viewports/empty_showroom_den_1440x900.png', "Empty State: Winner's Den", '1440x900', layoutRecords);

  await browser.clickByText(/3D TROPHY VAULT/i, { selector: '.ws9-showroom-shell button' }).catch(() => {});
  await browser.waitFor('Boolean(document.querySelector(".ws7-vault-modal-panel"))', 6_000).catch(() => {});
  await sleep(350);
  await captureSurface(browser, outDir, 'viewports/empty_trophy_vault_1440x900.png', 'Empty State: Trophy Vault (0/36)', '1440x900', layoutRecords);

  // 9. All 10 Stages (STAGE_01..10) + Seasons 1-4
  await browser.relaunchBrowser();
  const stageSeasons = [
    [1, 'STAGE_01_IBC_DAYTIME_FUNK', 'BOARD_01_FUNK_CROSSFADER'],
    [1, 'STAGE_02_IBC_PRIMETIME_JUBILEE', 'BOARD_02_JUBILEE_HEX_BRIDGE'],
    [1, 'STAGE_03_1926_VAUDEVILLE_PIT', 'BOARD_03_VAUDEVILLE_GEAR_TRAIN'],
    [2, 'STAGE_04_1958_ISOLATION_VAULT', 'BOARD_04_MAHOGANY_SWITCHBOARD'],
    [2, 'STAGE_05_1984_LARSON_CRT_LAB', 'BOARD_05_LARSON_SPIN_RING'],
    [3, 'STAGE_06_ATLANTIC_CITY_PIER', 'BOARD_06_BOARDWALK_PINBALL'],
    [3, 'STAGE_07_1969_MONTE_CARLO_CASINO', 'BOARD_07_MONTE_CARLO_SHOE'],
    [3, 'STAGE_08_WORLDS_FAIR_GEODESIC', 'BOARD_08_GEODESIC_SUNDIAL'],
    [4, 'STAGE_09_CHANNEL_83_UHF_BARGE', 'BOARD_09_PIRATE_UHF_DECK'],
    [4, 'STAGE_10_SOVEREIGN_SANCTUM', 'BOARD_10_SOVEREIGN_ZIGGURAT'],
  ];
  for (const [season, stageId, boardId] of stageSeasons) {
    for (const vp of VIEWPORTS_2) {
      await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
      await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=${stageId}&board=${boardId}&season=${season}&nosw=1`, { clearStorage: false, nosw: true });
      await sleep(260);
      await captureSurface(browser, outDir, `stages/${stageId}_S${season}_${vp.label}.png`, `${stageId} (Season ${season})`, vp.label, layoutRecords);
    }
  }

  // 10. All 12 Mobile Portrait Boards (BOARD_01..12 at 390x844)
  await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
  for (const boardId of ALL_BOARDS) {
    await browser.navigate(`${baseUrl}?qa_view=BOARD&board=${boardId}&nosw=1`, { clearStorage: false, nosw: true });
    await sleep(240);
    await captureSurface(browser, outDir, `boards_portrait/${boardId}_390x844.png`, `Portrait Board ${boardId}`, '390x844', layoutRecords);
  }

  // 11. All 14 Contraptions (TOY_01..14 at 1440x900 & 390x844)
  await browser.relaunchBrowser();
  for (const toyId of ALL_TOYS) {
    for (const vp of VIEWPORTS_2) {
      await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
      await browser.navigate(`${baseUrl}?qa_view=QUESTION_SHOWCASE&toy=${toyId}&nosw=1`, { clearStorage: false, nosw: true });
      await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount"))', 10_000);
      await sleep(380);
      await captureSurface(browser, outDir, `contraptions/${toyId}_${vp.label}.png`, `Contraption ${toyId}`, vp.label, layoutRecords);
    }
  }

  // Write layout_metrics_scan.json + .md
  const layoutSummary = {
    timestamp: new Date().toISOString(),
    webgl2: glInfo,
    totalCaptures: layoutRecords.length,
    surfacesWithHorizOverflow: layoutRecords.filter((r) => r.horizOverflow).map((r) => `${r.surface} (${r.viewport})`),
    surfacesWithZeroSizeContainers: layoutRecords.filter((r) => r.zeroSizeContainers.length > 0).map((r) => ({ surface: r.surface, viewport: r.viewport, items: r.zeroSizeContainers })),
    surfacesWithEllipsis: layoutRecords.filter((r) => r.ellipsisTruncations.length > 0).map((r) => ({ surface: r.surface, viewport: r.viewport, items: r.ellipsisTruncations })),
    surfacesWithSmallFontsUnder13px: layoutRecords.filter((r) => r.smallFontsCount > 0).map((r) => ({ surface: r.surface, viewport: r.viewport, count: r.smallFontsCount, sample: r.smallFonts.slice(0, 5) })),
    surfacesWithSmallTapTargetsUnder44px: layoutRecords.filter((r) => r.smallTapTargetsCount > 0).map((r) => ({ surface: r.surface, viewport: r.viewport, count: r.smallTapTargetsCount, sample: r.smallTapTargets.slice(0, 5) })),
    records: layoutRecords,
  };
  fs.writeFileSync(path.join(outDir, 'layout_metrics_scan.json'), JSON.stringify(layoutSummary, null, 2), 'utf8');

  const mdLines = [
    '# Layout Metrics & Hardware-WebGL2 Sweep Summary',
    '',
    `- **WebGL2**: \`${glInfo.webglVersion}\` (${glInfo.webglRenderer})`,
    `- **Total Screenshots Captured**: ${layoutSummary.totalCaptures}`,
    `- **Horizontal Overflow Surfaces**: ${layoutSummary.surfacesWithHorizOverflow.length}`,
    `- **Zero-Size Container Surfaces**: ${layoutSummary.surfacesWithZeroSizeContainers.length}`,
    `- **Ellipsis Truncation Surfaces**: ${layoutSummary.surfacesWithEllipsis.length}`,
    `- **Small Fonts (< 13px) Surfaces**: ${layoutSummary.surfacesWithSmallFontsUnder13px.length}`,
    `- **Small Tap Targets (< 44px) Surfaces**: ${layoutSummary.surfacesWithSmallTapTargetsUnder44px.length}`,
    '',
    '## Notable Findings',
  ];
  for (const item of layoutSummary.surfacesWithSmallTapTargetsUnder44px.slice(0, 20)) {
    mdLines.push(`- **Small Tap Target** [${item.surface} @ ${item.viewport}]: ${item.sample.map((s) => `\`${s.text || s.action || s.cls}\` (${s.w}×${s.h})`).join(', ')}`);
  }
  for (const item of layoutSummary.surfacesWithSmallFontsUnder13px.slice(0, 20)) {
    mdLines.push(`- **Small Font <13px** [${item.surface} @ ${item.viewport}]: ${item.sample.map((s) => `${s.fontSizePx}px "${s.text}"`).join(', ')}`);
  }
  for (const item of layoutSummary.surfacesWithEllipsis.slice(0, 20)) {
    mdLines.push(`- **Ellipsis** [${item.surface} @ ${item.viewport}]: ${item.items.map((s) => `"${s.text}"`).join(', ')}`);
  }
  fs.writeFileSync(path.join(outDir, 'layout_metrics_scan.md'), mdLines.join('\n'), 'utf8');

  console.log(`[Part A DONE] ${layoutRecords.length} PNGs captured.`);
  return layoutRecords;
}

// ----------------------------------------------------------------------------
// PART B: Fresh 48 kHz .wav Audio Capture
// ----------------------------------------------------------------------------

function encodeMonoWavBuffer(samples, sampleRate) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); // byte rate
  buffer.writeUInt16LE(2, 32); // block align
  buffer.writeUInt16LE(16, 34); // bits per sample
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, Number(samples[i]) || 0));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  return buffer;
}

function analyzeAudioSamples(samples, sampleRate) {
  let sumSq = 0;
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const v = Math.abs(samples[i]);
    if (v > peak) peak = v;
    sumSq += v * v;
  }
  const rms = samples.length > 0 ? Math.sqrt(sumSq / samples.length) : 0;
  const rmsDbfs = rms > 1e-8 ? Number((20 * Math.log10(rms)).toFixed(2)) : -120;
  const peakDbfs = peak > 1e-8 ? Number((20 * Math.log10(peak)).toFixed(2)) : -120;
  return {
    sampleRate,
    sampleCount: samples.length,
    durationSec: Number((samples.length / Math.max(1, sampleRate)).toFixed(3)),
    rmsLinear: Number(rms.toFixed(6)),
    rmsDbfs,
    peakLinear: Number(peak.toFixed(6)),
    peakDbfs,
    nonSilent: rms > 0.0005,
  };
}

async function recordAndSaveWav(browser, audioDir, fileName, durationMs, skipDemo = true) {
  const res = await browser.evalJs(
    `window.__WS_V7__.recordMasterAudioSamples(${durationMs}, { skipDemo: ${JSON.stringify(skipDemo)} })`,
    true,
    Math.max(30_000, durationMs + 15_000),
  );
  if (!res || !Array.isArray(res.samples) || res.samples.length === 0) {
    throw new Error(`Audio recording ${fileName} returned 0 samples`);
  }
  if (res.sampleRate !== 48000) {
    throw new Error(`Expected 48000 Hz sample rate for ${fileName}, got ${res.sampleRate}`);
  }
  const stats = analyzeAudioSamples(res.samples, res.sampleRate);
  const wavBuf = encodeMonoWavBuffer(res.samples, res.sampleRate);
  const outPath = path.join(audioDir, fileName);
  fs.writeFileSync(outPath, wavBuf);
  return { fileName, path: outPath, ...stats };
}

async function runPartB(browser, baseUrl, outDir, oracle) {
  console.log('\n=== PART B: Fresh 48 kHz .wav Audio Capture ===');
  const audioDir = path.join(outDir, 'audio');
  fs.mkdirSync(audioDir, { recursive: true });
  await browser.relaunchBrowser();
  await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });

  const tracks = [];

  // 1. Title / Showband Theme (GREEN_ROOM)
  await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
  await browser.mouseClick(720, 450); // user gesture unlock
  await sleep(600);
  tracks.push(await recordAndSaveWav(browser, audioDir, '01_title_showband_theme.wav', 6000, true));

  // 2. Gameplay Act I/II/III 12s Loop (check bar repetition + acoustic texture)
  await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: false, nosw: true });
  await browser.mouseClick(20, 20);
  await sleep(500);
  tracks.push(await recordAndSaveWav(browser, audioDir, '02_gameplay_act1_12s_loop.wav', 12000, true));

  // 3. 60s Blitz 148 BPM Loop
  await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: false, nosw: true });
  await browser.evalJs('window.__WS_V7__.openView("blitz")');
  await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden)"))', 10_000);
  await browser.mouseClick(20, 20);
  await sleep(400);
  tracks.push(await recordAndSaveWav(browser, audioDir, '03_60s_blitz_loop.wav', 6000, true));

  // 4. End Credits Theme + Signoff Voice
  await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&nosw=1`, { clearStorage: false, nosw: true });
  await browser.mouseClick(20, 20);
  await sleep(150);
  tracks.push(await recordAndSaveWav(browser, audioDir, '04_end_credits_theme.wav', 5500, true));

  // 5. Canary & Waiver Backstage Cues (wax seal shatter + burn/stamp)
  await browser.navigate(`${baseUrl}?qa_view=CANARY&nosw=1`, { clearStorage: false, nosw: true });
  await browser.mouseClick(20, 20);
  await sleep(250);
  const canaryRecPromise = recordAndSaveWav(browser, audioDir, '05_backstage_canary_waiver_cues.wav', 4500, true);
  await sleep(500);
  await browser.clickSelector('.ws7-wax-seal-btn').catch(() => {});
  await sleep(700);
  await browser.clickByText(/BURN ON AIR/i, { selector: '.ws7-canary-card button' }).catch(() => {});
  tracks.push(await canaryRecPromise);

  // 6. SFX + Host Voice Showcase (hover, flip, lock-in, right ding, band reaction, host quip, rebound scoop)
  await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: false, nosw: true });
  await browser.mouseClick(20, 20);
  await sleep(300);
  tracks.push(await recordAndSaveWav(browser, audioDir, '06_sfx_and_voice_showcase.wav', 6000, false));

  // 7. Wrong Buzzer + Big Wheel Clacks + Applause
  await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: false, nosw: true });
  await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount button"))', 10_000);
  await browser.mouseClick(20, 20);
  await sleep(420);
  const wrongRecPromise = recordAndSaveWav(browser, audioDir, '07_wrong_buzzer_sfx.wav', 3500, true);
  const clue = await browser.evalJs(`(() => {
    const st = document.querySelector('.ws7-question-stage .ws7-balanced-copy')?.innerText || '';
    const ch = Array.from(document.querySelectorAll('#ws7-toy-mount [data-choice-idx]')).map(n => (n.querySelector('.ws7-pad-label, .ws7-choice-copy')?.innerText || n.innerText || '').trim());
    return { st, ch };
  })()`);
  const wrongIdx = oracle.pickChoiceIdx(clue.st, clue.ch, false);
  await sleep(350);
  await browser.clickSelector(`#ws7-toy-mount [data-choice-idx="${wrongIdx}"]`).catch(() => {});
  tracks.push(await wrongRecPromise);

  await browser.navigate(`${baseUrl}?qa_view=BIG_WHEEL&nosw=1`, { clearStorage: false, nosw: true });
  await browser.mouseClick(20, 20);
  await sleep(250);
  const wheelRecPromise = recordAndSaveWav(browser, audioDir, '08_big_wheel_clacks.wav', 5000, true);
  await sleep(350);
  await browser.clickSelector('button[data-action="spin-big-wheel"]:not([disabled])').catch(() => {});
  tracks.push(await wheelRecPromise);

  const report = {
    timestamp: new Date().toISOString(),
    expectedSampleRate: 48000,
    allValid48kHz: tracks.every((t) => t.sampleRate === 48000),
    allNonSilent: tracks.every((t) => t.nonSilent),
    tracks,
  };
  fs.writeFileSync(path.join(audioDir, 'audio_capture_report.json'), JSON.stringify(report, null, 2), 'utf8');
  for (const t of tracks) {
    console.log(`  [${t.nonSilent ? 'OK' : 'SILENT'}] ${t.fileName}: ${t.sampleRate} Hz, ${t.durationSec}s, RMS=${t.rmsDbfs} dBFS, Peak=${t.peakDbfs} dBFS`);
  }
  if (!report.allValid48kHz || !report.allNonSilent) {
    throw new Error(`Audio verification failed: ${JSON.stringify(report)}`);
  }
  return report;
}

// ----------------------------------------------------------------------------
// PART C: 1960s Consistency & Copy Scanner (DOM + src/**/*.{ts,css})
// ----------------------------------------------------------------------------

function runPartC(outDir, domLayoutRecords = []) {
  console.log('\n=== PART C: 1960s Consistency & Copy Scanner ===');
  const srcFiles = walkFiles(path.join(REPO_ROOT, 'src'), (f) => /\.(ts|css)$/i.test(f));
  const emojiRegex = new RegExp(EMOJI_RE_SOURCE, 'gu');

  const srcEmojiLeaks = [];
  const srcMonospaceLeaks = [];
  const srcSaasLeaks = [];
  const srcAbbrLeaks = [];

  const saasPattern = /\b(dashboard|analytics|preset|dark\s*mode|onboarding|tooltip|widget|loadout|leaderboard|checkbox|dropdown|sidebar|cookie)\b/gi;
  const monoPattern = /(JetBrains\s*Mono|Fira\s*Code|Consolas|Courier\s*New|Menlo|Monaco|font-family\s*:[^;\n]*\bmonospace\b)/gi;
  const scAbbrPattern = /\$[\d,{}$]+\s*SC\b/g;

  for (const filePath of srcFiles) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) continue;

      // 1. Raw OS Unicode emojis (especially in player UI/text/HTML templates)
      const emojis = line.match(emojiRegex);
      if (emojis && emojis.length > 0) {
        srcEmojiLeaks.push({
          file: rel,
          line: i + 1,
          emojis: [...new Set(emojis)],
          snippet: trimmed.slice(0, 110),
        });
      }

      // 2. Monospace coding font leaks
      monoPattern.lastIndex = 0;
      const monoMatch = monoPattern.exec(line);
      if (monoMatch) {
        srcMonospaceLeaks.push({
          file: rel,
          line: i + 1,
          token: monoMatch[0],
          snippet: trimmed.slice(0, 110),
        });
      }

      // 3. Anachronistic SaaS strings inside string/HTML literals
      if (/['"`<>]/.test(line)) {
        saasPattern.lastIndex = 0;
        let sm;
        while ((sm = saasPattern.exec(line)) !== null) {
          srcSaasLeaks.push({
            file: rel,
            line: i + 1,
            token: sm[0],
            snippet: trimmed.slice(0, 110),
          });
        }
        scAbbrPattern.lastIndex = 0;
        let am;
        while ((am = scAbbrPattern.exec(line)) !== null) {
          srcAbbrLeaks.push({
            file: rel,
            line: i + 1,
            token: am[0],
            snippet: trimmed.slice(0, 110),
          });
        }
      }
    }
  }

  // Aggregate live DOM findings
  const domEmojiSurfaces = [];
  const domSaasSurfaces = [];
  const domMonospaceSurfaces = [];
  const domAbbrSurfaces = [];

  for (const rec of domLayoutRecords) {
    const c = rec.domConsistency;
    if (!c) continue;
    if (c.emojis.length > 0) domEmojiSurfaces.push({ surface: rec.surface, viewport: rec.viewport, emojis: c.emojis });
    if (c.saasHits.length > 0) domSaasSurfaces.push({ surface: rec.surface, viewport: rec.viewport, hits: c.saasHits });
    if (c.monospaceLeaks.length > 0) domMonospaceSurfaces.push({ surface: rec.surface, viewport: rec.viewport, leaks: c.monospaceLeaks });
    if (c.abbreviations.length > 0) domAbbrSurfaces.push({ surface: rec.surface, viewport: rec.viewport, abbrs: c.abbreviations });
  }

  const report = {
    timestamp: new Date().toISOString(),
    scannedSrcFiles: srcFiles.length,
    scannedDomSurfaces: domLayoutRecords.length,
    summary: {
      srcEmojiLeakLines: srcEmojiLeaks.length,
      srcMonospaceLeakLines: srcMonospaceLeaks.length,
      srcSaasStringLines: srcSaasLeaks.length,
      srcScAbbrLines: srcAbbrLeaks.length,
      domEmojiSurfacesCount: domEmojiSurfaces.length,
      domSaasSurfacesCount: domSaasSurfaces.length,
      domMonospaceSurfacesCount: domMonospaceSurfaces.length,
      domAbbrSurfacesCount: domAbbrSurfaces.length,
    },
    domFindings: {
      domEmojiSurfaces,
      domSaasSurfaces,
      domMonospaceSurfaces,
      domAbbrSurfaces,
    },
    srcFindings: {
      srcEmojiLeaks,
      srcMonospaceLeaks,
      srcSaasLeaks,
      srcAbbrLeaks,
    },
  };

  fs.writeFileSync(path.join(outDir, '1960s_consistency_scan.json'), JSON.stringify(report, null, 2), 'utf8');

  const md = [
    '# 1960s ("In Living Color") Consistency & Copy Scan',
    '',
    `- **Scanned Source Files**: ${srcFiles.length} (\`src/**/*.{ts,css}\`)`,
    `- **Scanned Live Rendered DOM Surfaces**: ${domLayoutRecords.length}`,
    `- **Source Raw OS Unicode Emoji Lines**: ${srcEmojiLeaks.length}`,
    `- **Live DOM Surfaces Showing Raw OS Emojis**: ${domEmojiSurfaces.length}`,
    `- **Source Monospace Coding Font Lines**: ${srcMonospaceLeaks.length}`,
    `- **Live DOM Surfaces With Monospace Fonts**: ${domMonospaceSurfaces.length}`,
    `- **Source SaaS/Modern UI Term Lines**: ${srcSaasLeaks.length}`,
    `- **Source Unexplained \`$X SC\` Lines**: ${srcAbbrLeaks.length}`,
    `- **Live DOM Surfaces With Unexplained Abbreviations**: ${domAbbrSurfaces.length}`,
    '',
    '## Live DOM Emoji Leaks (Sample)',
    ...domEmojiSurfaces.slice(0, 30).map((d) => `- **${d.surface}** (${d.viewport}): ${d.emojis.join(' ')}`),
    '',
    '## Source Raw OS Unicode Emoji Leaks (Top 40)',
    ...srcEmojiLeaks.slice(0, 40).map((e) => `- \`${e.file}:${e.line}\` [${e.emojis.join(' ')}] — \`${e.snippet}\``),
    '',
    '## Source Monospace Font Leaks',
    ...srcMonospaceLeaks.map((e) => `- \`${e.file}:${e.line}\` (${e.token}) — \`${e.snippet}\``),
    '',
    '## Source Modern/SaaS Copy Hits (Top 30)',
    ...srcSaasLeaks.slice(0, 30).map((e) => `- \`${e.file}:${e.line}\` (${e.token}) — \`${e.snippet}\``),
    '',
    '## Live DOM Abbreviation Leaks (Top 25)',
    ...domAbbrSurfaces.slice(0, 25).map((d) => `- **${d.surface}** (${d.viewport}): ${d.abbrs.map((a) => a.token).join(', ')}`),
  ];
  fs.writeFileSync(path.join(outDir, '1960s_consistency_scan.md'), md.join('\n'), 'utf8');
  console.log(`[Part C DONE] srcEmoji=${srcEmojiLeaks.length}, domEmojiSurfaces=${domEmojiSurfaces.length}, srcMono=${srcMonospaceLeaks.length}, srcScAbbr=${srcAbbrLeaks.length}`);
  return report;
}

// ----------------------------------------------------------------------------
// PART D: 90-Episode Campaign Telemetry & Economy Simulator
// ----------------------------------------------------------------------------

async function bundleTsModule(entryRelPath) {
  const res = await esbuildBundle({
    entryPoints: [path.join(REPO_ROOT, entryRelPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
  });
  const code = res.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`);
}

async function runPartD(outDir) {
  console.log('\n=== PART D: 90-Episode Campaign Telemetry & Economy Simulator ===');
  const campaignMod = await bundleTsModule('src/v7/campaign/FiftyMillionCampaignV7.ts');
  const castMod = await bundleTsModule('src/v7/campaign/CastAndRelicsCatalogV7.ts');
  const showroomMod = await bundleTsModule('src/v9/ShowroomAndCatalogsV9.ts');

  const { CampaignDirectorV7, LIEN_SEGMENT_COST_CASH_V7 } = campaignMod;
  const { CAST_PROFILES_V7, RELIC_CATALOG_V7, TROPHY_CATALOG_V7 } = castMod;
  const {
    GRAND_PRIZE_CATALOG_V9,
    ZONK_CATALOG_V9,
    COSMETIC_CATALOG_V9,
    getActivePrizesV9,
    getActiveZonksV9,
    computeMatchShowroomCashV9,
    computeBlitzShowroomCashV9,
  } = showroomMod;

  const dir = new CampaignDirectorV7('__qa_sim_ep_1_90__');
  dir.resetCampaign(false);

  const stageCounts = {};
  const boardCounts = {};
  const twistCounts = {};
  const rivalCounts = {};
  const storyBeats = [];
  const episodeRows = [];

  // Realistic playthrough simulation parameters:
  // Season 1 (E01-22): 88% first-try win rate, avg match score $2,150
  // Season 2 (E23-45): 80% first-try win rate, avg match score $2,550
  // Season 3 (E46-68): 72% first-try win rate, avg match score $2,950
  // Season 4 (E69-90): 66% first-try win rate, avg match score $3,400
  let cumCleanPurse = 0;
  let cumBackstage = 0;
  let cumShowroomCash = 0;
  let cumMatchWins = 0;
  let cumMatchAttempts = 0;

  // Time model (seconds per episode):
  // Normal: Curtain raiser (3.5s) + 10 turns * (board pick 4s + clue read/answer 16s + reveal 2.2s + rival turn 3.2s) + Act2 bumper/canary (5s) + Final Wager (18s) + Ceremony (8s) ~= 288s (4.8 min) per attempt!
  // 4x Turbo: Curtain raiser (1.5s) + 10 turns * (board pick 2.5s + clue read/answer 11s + reveal 0.6s + rival turn 0.4s) + Act2/Canary (2s) + Final Wager (10s) + Ceremony (4s) ~= 162s (2.7 min) per attempt!
  const SEC_PER_MATCH_NORMAL = 288;
  const SEC_PER_MATCH_TURBO = 162;

  for (let ep = 1; ep <= 90; ep++) {
    const bp = dir.buildEpisodeBlueprint(ep);
    const rival = CAST_PROFILES_V7[bp.rivalId];
    stageCounts[bp.stageId] = (stageCounts[bp.stageId] || 0) + 1;
    boardCounts[bp.boardId] = (boardCounts[bp.boardId] || 0) + 1;
    twistCounts[bp.twistId] = (twistCounts[bp.twistId] || 0) + 1;
    rivalCounts[bp.rivalId] = (rivalCounts[bp.rivalId] || 0) + 1;

    const beatTags = [];
    if (ep === 1) beatTags.push('SERIES_PREMIERE');
    if (bp.isVaultDrop) beatTags.push('VAULT_SHOWDOWN');
    if (bp.isGoldenExitMatch) beatTags.push('GOLDEN_EXIT');
    if (bp.isCoupPivot) beatTags.push('EP45_COUP_PIVOT');
    if (ep === 69) beatTags.push('S4_VIP_JURY_START');
    if (ep === 85) beatTags.push('PENTHOUSE_GAUNTLET_START');
    if (bp.isFinale) beatTags.push('EP90_PENTHOUSE_FINALE');
    if (beatTags.length > 0) {
      storyBeats.push({ ep, code: bp.code, title: bp.title, tags: beatTags, stageId: bp.stageId, rival: rival?.name });
    }

    const s = bp.season;
    const expectedAttempts = s === 1 ? 1.12 : s === 2 ? 1.25 : s === 3 ? 1.38 : 1.5;
    const avgMatchScore = s === 1 ? 2150 : s === 2 ? 2550 : s === 3 ? 2950 : 3400;
    const cleanWinBonus = 225; // streak/medal average
    const scOnWin = computeMatchShowroomCashV9({ matchPurse: avgMatchScore, won: true, mode: 'CAMPAIGN' });
    const scOnLoss = computeMatchShowroomCashV9({ matchPurse: Math.round(avgMatchScore * 0.6), won: false, mode: 'CAMPAIGN' });
    const lossFraction = expectedAttempts - 1;

    cumMatchAttempts += expectedAttempts;
    cumMatchWins += 1;
    // Honest loss rolls 25% appearance fee + 50% comeback pot reclaimed on win!
    cumCleanPurse += avgMatchScore + cleanWinBonus + Math.round(lossFraction * (avgMatchScore * 0.6 * 0.75));
    cumBackstage += bp.canaryIsPoisoned ? 0 : 120; // conservative occasional pocket/side-cut
    cumShowroomCash += scOnWin + Math.round(lossFraction * scOnLoss);

    episodeRows.push({
      ep,
      code: bp.code,
      season: s,
      chapter: Math.ceil(ep / 9),
      title: bp.title,
      stageId: bp.stageId,
      boardId: bp.boardId,
      twistId: bp.twistId,
      rivalId: bp.rivalId,
      rivalName: rival?.name,
      rivalAccuracy: rival?.baseAccuracy,
      beatTags,
      cumCleanPurseEst: cumCleanPurse,
      cumBackstageEst: cumBackstage,
      cumShowroomCashEst: cumShowroomCash,
    });
  }

  // Economy totals
  const cleanRelics = RELIC_CATALOG_V7.filter((r) => r.ledgerKind === 'CLEAN');
  const contrabandRelics = RELIC_CATALOG_V7.filter((r) => r.ledgerKind === 'CONTRABAND');
  const totalCleanRelicsCost = cleanRelics.reduce((a, b) => a + b.costCash, 0);
  const totalContrabandRelicsCost = contrabandRelics.reduce((a, b) => a + b.costCash, 0);
  const buyoutTotalCost = 12 * LIEN_SEGMENT_COST_CASH_V7; // $222,000

  const activePrizes = getActivePrizesV9();
  const activeZonks = getActiveZonksV9();
  const totalActivePrizesCostSC = activePrizes.reduce((a, b) => a + b.priceSC, 0);
  const totalFullPrizesCostSC = GRAND_PRIZE_CATALOG_V9.reduce((a, b) => a + b.priceSC, 0);
  const totalCosmeticsCostSC = COSMETIC_CATALOG_V9.reduce((a, b) => a + b.priceSC, 0);

  const normalHoursMain = Number(((cumMatchAttempts * SEC_PER_MATCH_NORMAL) / 3600).toFixed(2));
  const turboHoursMain = Number(((cumMatchAttempts * SEC_PER_MATCH_TURBO) / 3600).toFixed(2));
  const normalHoursZeroLoss = Number(((90 * SEC_PER_MATCH_NORMAL) / 3600).toFixed(2));
  const turboHoursZeroLoss = Number(((90 * SEC_PER_MATCH_TURBO) / 3600).toFixed(2));

  // Story beat max gap analysis
  const beatEps = storyBeats.map((b) => b.ep);
  let maxGap = 0;
  let maxGapRange = '';
  for (let i = 1; i < beatEps.length; i++) {
    const gap = beatEps[i] - beatEps[i - 1];
    if (gap > maxGap) {
      maxGap = gap;
      maxGapRange = `Ep ${beatEps[i - 1]} -> Ep ${beatEps[i]}`;
    }
  }

  const report = {
    timestamp: new Date().toISOString(),
    durationModel: {
      secPerMatchNormal: SEC_PER_MATCH_NORMAL,
      secPerMatchTurbo: SEC_PER_MATCH_TURBO,
      expectedTotalMatchesWithRematches: Number(cumMatchAttempts.toFixed(1)),
      normalHoursZeroLoss,
      normalHoursRealisticMain: normalHoursMain,
      turboHoursZeroLoss,
      turboHoursRealisticMain: turboHoursMain,
      completionistEstimatedHoursNormal: Number((normalHoursMain + 4.5).toFixed(2)),
    },
    economySummary: {
      buyoutWheel12SpokesTotalUsd: buyoutTotalCost,
      cleanRelicsCount: cleanRelics.length,
      cleanRelicsTotalCostUsd: totalCleanRelicsCost,
      contrabandRelicsCount: contrabandRelics.length,
      contrabandRelicsTotalCostUsd: totalContrabandRelicsCost,
      totalCleanDemandUsd: buyoutTotalCost + totalCleanRelicsCost,
      projected90EpCleanPurseUsd: cumCleanPurse,
      projected90EpBackstageCashUsd: cumBackstage,
      cleanPurseVs222kGapUsd: cumCleanPurse - buyoutTotalCost,
      showroomActiveItemsCount: activePrizes.length + activeZonks.length + COSMETIC_CATALOG_V9.length,
      showroomActivePrizesCount: activePrizes.length,
      showroomActiveZonksCount: activeZonks.length,
      showroomCosmeticsCount: COSMETIC_CATALOG_V9.length,
      showroomFullCatalogCount: GRAND_PRIZE_CATALOG_V9.length + ZONK_CATALOG_V9.length + COSMETIC_CATALOG_V9.length,
      totalActivePrizesCostSC,
      totalFullPrizesCostSC,
      totalCosmeticsCostSC,
      totalActiveShowroomDemandSC: totalActivePrizesCostSC + totalCosmeticsCostSC,
      projected90EpCampaignSC: cumShowroomCash,
      projectedCampaignPlusSideModesSC: cumShowroomCash + 18000, // e.g. 20 Dailies + 15 Blitz + 3 Sweeps runs
      showroomDeficitAfter90EpCampaignOnlySC: (totalActivePrizesCostSC + totalCosmeticsCostSC) - cumShowroomCash,
      trophyCount: TROPHY_CATALOG_V7.length,
      blitzSampleSC_12hits_1800: computeBlitzShowroomCashV9(1800, 12),
    },
    distributions: {
      stageCounts,
      boardCounts,
      twistCounts,
      rivalCounts,
    },
    storyBeats: {
      count: storyBeats.length,
      maxEpisodeGapBetweenScriptedBeats: maxGap,
      maxGapRange,
      beats: storyBeats,
    },
    episodes: episodeRows,
  };

  fs.writeFileSync(path.join(outDir, 'campaign_90ep_telemetry.json'), JSON.stringify(report, null, 2), 'utf8');

  const md = [
    '# 90-Episode Campaign Telemetry & Economy Simulation',
    '',
    '## Playtime Breakdown (Episodes 1–90)',
    `- **Zero-Loss 90 Matches (Normal ~4.8m/ep)**: ${normalHoursZeroLoss} hours`,
    `- **Realistic Campaign w/ Rematches (~${cumMatchAttempts.toFixed(1)} attempts, Normal)**: **${normalHoursMain} hours**`,
    `- **Zero-Loss 90 Matches (4× Turbo ~2.7m/ep)**: ${turboHoursZeroLoss} hours`,
    `- **Realistic Campaign w/ Rematches (4× Turbo)**: **${turboHoursMain} hours**`,
    `- **Completionist (All 5 Endings, 36 Trophies, Showroom, Sweeps)**: ~${report.durationModel.completionistEstimatedHoursNormal} hours`,
    '',
    '## Currency & Catalog Balance',
    `- **$222,000 Network Buyout (12 × $18,500)**: $${buyoutTotalCost.toLocaleString()}`,
    `- **16 Clean Relics Total**: $${totalCleanRelicsCost.toLocaleString()}`,
    `- **12 Backstage Relics Total**: $${totalContrabandRelicsCost.toLocaleString()}`,
    `- **Projected 90-Ep Clean Purse**: $${cumCleanPurse.toLocaleString()} (Delta vs $222K + Clean Relics: **$${(cumCleanPurse - (buyoutTotalCost + totalCleanRelicsCost)).toLocaleString()}**)`,
    `- **Active Showroom Items**: ${activePrizes.length} Prizes + ${activeZonks.length} Zonks + ${COSMETIC_CATALOG_V9.length} Cosmetics = **${report.economySummary.showroomActiveItemsCount} items** (${report.economySummary.showroomFullCatalogCount} total in full 96+12 catalog)`,
    `- **Total Active Showroom SC Needed (Prizes + Cosmetics)**: **${report.economySummary.totalActiveShowroomDemandSC.toLocaleString()} SC**`,
    `- **Projected 90-Ep Campaign-Only SC**: **${cumShowroomCash.toLocaleString()} SC** (${report.economySummary.showroomDeficitAfter90EpCampaignOnlySC > 0 ? `Deficit if playing Campaign alone: **${report.economySummary.showroomDeficitAfter90EpCampaignOnlySC.toLocaleString()} SC**` : `Surplus over active 73-item catalog: **+$${Math.abs(report.economySummary.showroomDeficitAfter90EpCampaignOnlySC).toLocaleString()} SC** (plus Curtain Gamble & Plinko sinks!)`})`,
    '',
    '## Story-Beat Spacing (Episodes 1–90)',
    `- **Total Scripted Milestone Beats**: ${storyBeats.length}`,
    `- **Max Gap Between Scripted Beats**: ${maxGap} episodes (${maxGapRange})`,
    ...storyBeats.map((b) => `- **${b.code}** (${b.tags.join(', ')}): *${b.title}* — vs ${b.rival} [${b.stageId}]`),
    '',
    '## Stage Distribution Across Episodes 1–90',
    ...Object.entries(stageCounts).map(([k, v]) => `- \`${k}\`: ${v} episodes`),
    '',
    '## Board Distribution Across Episodes 1–90',
    ...Object.entries(boardCounts).map(([k, v]) => `- \`${k}\`: ${v} episodes`),
  ];
  fs.writeFileSync(path.join(outDir, 'campaign_90ep_telemetry.md'), md.join('\n'), 'utf8');
  console.log(`[Part D DONE] Normal=${normalHoursMain}h, Turbo=${turboHoursMain}h, CleanPurse=$${cumCleanPurse.toLocaleString()}, ShowroomDemand=${report.economySummary.totalActiveShowroomDemandSC.toLocaleString()} SC`);
  return report;
}

// ----------------------------------------------------------------------------
// PART E: Stratified Blind Clue Sample (60 Clues, Zero Internal Tags/Excuses)
// ----------------------------------------------------------------------------

function runPartE(outDir) {
  console.log('\n=== PART E: Stratified Blind Clue Sample (60 Clues) ===');
  const dataDir = path.join(REPO_ROOT, 'public', 'data', 'v7');
  const files = fs
    .readdirSync(dataDir)
    .filter((f) => f.endsWith('.json') && !f.includes('manifest') && f !== 'boot_pack.json')
    .sort();

  const allClues = [];
  for (const f of files) {
    const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));
    for (const c of parsed.clues || []) {
      if (c && typeof c.stem === 'string' && Array.isArray(c.choices)) {
        allClues.push(c);
      }
    }
  }

  const allCats = [...new Set(allClues.map((c) => c.category))].sort();
  const allStyles = [...new Set(allClues.map((c) => c.cardStyle || 'CLASSIC_CUE'))].sort();
  const allDiffs = [1, 2, 3, 4, 5];

  const selected = [];
  const usedQids = new Set();
  const coveredStyles = new Set();
  const coveredToys = new Set();
  const coveredDiffs = new Set();

  // Deterministic pseudo-random pick per bucket
  const pickCandidate = (pool, seedOffset) => {
    const filtered = pool.filter((c) => !usedQids.has(c.qid));
    if (filtered.length === 0) return null;
    // Prefer clues that cover an uncovered style, toy, or difficulty
    const scored = filtered.map((c, idx) => {
      let score = 0;
      const st = c.cardStyle || 'CLASSIC_CUE';
      if (!coveredStyles.has(st)) score += 100;
      if (!coveredDiffs.has(c.difficulty)) score += 60;
      for (const t of c.supportedToys || []) {
        if (!coveredToys.has(t)) score += 80;
      }
      if (c.numeric || c.balance || c.geo || c.sorter || c.chronology || c.patchbay || c.vowels || c.lasso || c.cyanotype || c.shutters) {
        score += 20;
      }
      return { c, score, tie: (c.qid * 2654435761 + seedOffset + idx) >>> 0 };
    });
    scored.sort((a, b) => b.score - a.score || a.tie - b.tie);
    return scored[0].c;
  };

  // 3 clues per category across all 20 categories = 60 clues
  for (let round = 0; round < 3; round++) {
    for (let ci = 0; ci < allCats.length; ci++) {
      const cat = allCats[ci];
      const targetDiff = allDiffs[(ci + round * 2) % allDiffs.length];
      let pool = allClues.filter((c) => c.category === cat && c.difficulty === targetDiff);
      if (pool.length === 0) pool = allClues.filter((c) => c.category === cat);
      const picked = pickCandidate(pool, round * 1000 + ci * 37);
      if (picked) {
        usedQids.add(picked.qid);
        coveredStyles.add(picked.cardStyle || 'CLASSIC_CUE');
        coveredDiffs.add(picked.difficulty);
        for (const t of picked.supportedToys || []) coveredToys.add(t);
        selected.push(picked);
      }
    }
  }

  const diffLabels = {
    1: 'Easy',
    2: 'Standard',
    3: 'Challenging',
    4: 'Hard',
    5: 'Mastermind',
  };
  const styleLabels = {
    CLASSIC_CUE: 'Classic 4-Option Cue',
    HEADLINE_BLANK: 'Headline Fill-in-the-Blank',
    PICTURE_MONITOR: 'Picture Monitor Plate',
    SPOT_THE_MYTH: 'Spot the Myth',
    BINARY_SPLIT: 'Two-Option Split',
    HIGHER_OR_LOWER: 'Higher or Lower',
    ODD_ONE_OUT: 'Odd One Out',
    FINISH_THE_LINE: 'Finish the Line',
    WHO_WHAT_AM_I: 'Who / What Am I?',
    BEFORE_OR_AFTER: 'Before or After',
  };

  const lines = [
    '# Stratified Blind Clue Sample (60 Clues)',
    '',
    '*(Player-facing clue text, options, answer, and explanation only — stratified across 20 categories, 10 presentation styles, 14 interactive formats, and all 5 difficulty tiers.)*',
    '',
    `- **Coverage**: ${allCats.length} categories | ${coveredStyles.size}/${allStyles.length} card styles | ${coveredToys.size}/14 interactive formats | ${coveredDiffs.size}/5 difficulty tiers`,
    '',
  ];

  selected.forEach((c, i) => {
    const num = i + 1;
    const style = styleLabels[c.cardStyle || 'CLASSIC_CUE'] || 'Classic 4-Option Cue';
    const diff = diffLabels[c.difficulty] || 'Standard';
    const letters = ['A', 'B', 'C', 'D'];
    const correctText = c.choices[c.answerIdx] ?? '';
    lines.push(`### Clue ${num} — ${c.category} (${diff} · ${style})`);
    lines.push(`**Prompt:** ${c.stem}`);
    lines.push('');
    c.choices.forEach((ch, idx) => {
      lines.push(`- **${letters[idx]}.** ${ch}`);
    });
    if (c.shutters?.shutters) {
      lines.push(`- *Progressive Hints:* ${c.shutters.shutters.join(' → ')}`);
    } else if (c.geo) {
      lines.push(`- *Map Pin Target:* ${c.geo.landmarkLabel} (${c.geo.regionHint})`);
    } else if (c.numeric) {
      lines.push(`- *Dial Target:* ${c.numeric.target} ${c.numeric.unit} (Range ${c.numeric.min}–${c.numeric.max})`);
    } else if (c.vowels) {
      lines.push(`- *Missing Vowels Board:* \`${c.vowels.maskedDisplay}\` → **${c.vowels.fullAnswer}**`);
    } else if (c.chronology) {
      lines.push(`- *Timeline Events:* ${c.chronology.events.map((e) => `${e.label} (${e.displayYear})`).join(' | ')}`);
    } else if (c.lasso) {
      lines.push(`- *Connection Triad (${c.lasso.connectionPrompt}):* ${c.lasso.triadIndices.map((idx) => c.lasso.cards[idx]).join(', ')}`);
    } else if (c.sorter) {
      lines.push(`- *Mail Sorter (${c.sorter.chuteALabel} vs ${c.sorter.chuteBLabel}):* ${c.sorter.items.map((it) => `${it.label} → ${it.chute === 0 ? c.sorter.chuteALabel : c.sorter.chuteBLabel}`).join('; ')}`);
    } else if (c.balance) {
      lines.push(`- *Balance Scale Target:* ${c.balance.targetSum} ${c.balance.unit} (Weights: ${c.balance.weights.map((w) => w.label).join(', ')})`);
    } else if (c.patchbay) {
      lines.push(`- *Switchboard Pairs:* ${c.patchbay.callers.map((caller, idx) => `${caller} → ${c.patchbay.jacks[c.patchbay.correctMapping[idx]]}`).join('; ')}`);
    } else if (c.cyanotype) {
      lines.push(`- *Blueprint Target Zone:* ${c.cyanotype.targetZoneName}`);
    }
    lines.push('');
    lines.push(`**Correct Answer:** ${letters[c.answerIdx]}. ${correctText}`);
    lines.push(`**Post-Answer Explanation:** ${c.ahaFactoid}`);
    lines.push('');
  });

  const outPath = path.join(outDir, 'stratified_clue_sample.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`[Part E DONE] Sampled ${selected.length} clues (${coveredStyles.size} styles, ${coveredToys.size} toys, ${coveredDiffs.size} diffs).`);
  return { count: selected.length, coveredStyles: [...coveredStyles], coveredToys: [...coveredToys], coveredDiffs: [...coveredDiffs] };
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const outDir = opts.outDir;
  fs.mkdirSync(outDir, { recursive: true });
  console.log(`World's Smartest v10 Gate 1 Audit Sweep\nOutput directory: ${outDir}`);

  const oracle = loadClueOracle();
  console.log(`Loaded Clue Oracle: ${oracle.totalIndexed} clues indexed.`);

  let domRecords = [];
  let audioReport = null;
  let server = null;
  let browser = null;

  try {
    if (opts.only.has('A') || opts.only.has('B')) {
      server = await ensureDistServer8999(REPO_ROOT);
      const baseUrl = server.baseUrl || BASE_URL_DEFAULT;
      console.log(`Live Server URL: ${baseUrl}`);

      browser = await launchV9Browser({
        width: 1440,
        height: 900,
        screenshotsDir: path.join(outDir, 'screenshots'),
      });

      if (opts.only.has('A')) {
        domRecords = await runPartA(browser, baseUrl, outDir, oracle);
      }
      if (opts.only.has('B')) {
        audioReport = await runPartB(browser, baseUrl, outDir, oracle);
      }
    }

    if (opts.only.has('C')) {
      runPartC(outDir, domRecords);
    }
    if (opts.only.has('D')) {
      await runPartD(outDir);
    }
    if (opts.only.has('E')) {
      runPartE(outDir);
    }

    console.log('\n=== v10 Gate 1 Full-Game Audit Sweep COMPLETE (EXIT 0) ===');
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) await server.close().catch(() => {});
  }
}

main().catch((err) => {
  console.error('\n[FATAL SWEEP ERROR]', err);
  process.exit(1);
});
