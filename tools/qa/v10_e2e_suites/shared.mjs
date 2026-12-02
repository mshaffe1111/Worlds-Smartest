import fs from 'node:fs';
import path from 'node:path';
import {
  BASE_URL_DEFAULT,
  REPO_ROOT,
  ensureDistServer8999,
  launchV9Browser,
  sleep,
} from '../v9_e2e_harness.mjs';

export {
  BASE_URL_DEFAULT,
  REPO_ROOT,
  ensureDistServer8999,
  launchV9Browser,
  sleep,
};

export const VIEWPORTS_5 = [
  { w: 390, h: 660, mobile: true, label: '390x660' },
  { w: 390, h: 844, mobile: true, label: '390x844' },
  { w: 768, h: 1024, mobile: false, label: '768x1024' },
  { w: 1024, h: 768, mobile: false, label: '1024x768' },
  { w: 1440, h: 900, mobile: false, label: '1440x900' },
];

export const ALL_STAGES = [
  { id: 'STAGE_01_IBC_DAYTIME_FUNK', num: 1, platePrefix: 'stage01_' },
  { id: 'STAGE_02_IBC_PRIMETIME_JUBILEE', num: 2, platePrefix: 'stage02_' },
  { id: 'STAGE_03_1926_VAUDEVILLE_PIT', num: 3, platePrefix: 'stage03_' },
  { id: 'STAGE_04_1958_ISOLATION_VAULT', num: 4, platePrefix: 'stage04_' },
  { id: 'STAGE_05_1984_LARSON_CRT_LAB', num: 5, platePrefix: 'stage05_' },
  { id: 'STAGE_06_ATLANTIC_CITY_PIER', num: 6, platePrefix: 'stage06_' },
  { id: 'STAGE_07_1969_MONTE_CARLO_CASINO', num: 7, platePrefix: 'stage07_' },
  { id: 'STAGE_08_WORLDS_FAIR_GEODESIC', num: 8, platePrefix: 'stage08_' },
  { id: 'STAGE_09_CHANNEL_83_UHF_BARGE', num: 9, platePrefix: 'stage09_' },
  { id: 'STAGE_10_SOVEREIGN_SANCTUM', num: 10, platePrefix: 'stage10_' },
];

export const ALL_ENDINGS = [
  { id: 'ENDING_01_SOVEREIGN_WHISTLEBLOWER', expectedFile: 'ending_1_whistleblower.webp' },
  { id: 'ENDING_02_NEW_VELVET_HOST', expectedFile: 'ending_5_new_host.webp' },
  { id: 'ENDING_03_CONTRABAND_SYNDICATE', expectedFile: 'ending_2_kingpin.webp' },
  { id: 'ENDING_04_CLEAN_WALKAWAY', expectedFile: 'ending_3_walkaway.webp' },
  { id: 'ENDING_05_CHANNEL_83_PIRATE_TAKEOVER', expectedFile: 'ending_4_pirate_uhf.webp' },
];

export const SHOWROOM_SAVE_KEY = 'ws_v9_showroom_save_1';
export const SWEEPS_SAVE_KEY = 'ws_v9_sweeps_save_1';
export const CAMPAIGN_SAVE_KEY = 'ws_v7_campaign_save_1';
export const DAILY_SAVE_KEY = 'ws_v7_daily_broadcast_save_1';
export const COLD_OPEN_SEEN_KEY = 'ws_v7_cold_open_seen_1';

export const BARGAIN_CLAIM_BTN_SELECTOR =
  '.wsv8-ccb-overlay button.wsv8-ccb-claim-btn:not([disabled]), .wsv8-ccb-overlay button[data-action="bargain-claim"]:not([disabled]), .wsv8-ccb-overlay button.wsv8-ccb-buy-btn:not([disabled]), .wsv8-ccb-overlay button[data-action="bargain-buy"]:not([disabled])';

export function makeDefaultCampaignSave(overrides = {}) {
  return {
    version: 'WS_V7_GOLD_1',
    currentEpisode: 1,
    season: 1,
    cleanPurseCash: 0,
    contrabandTrunkCash: 0,
    grudgeBountyPool: 0,
    lienSegmentsPaid: 0,
    activeCoupRegime: 'NONE',
    equippedRelics: [],
    unlockedTrophyIds: [],
    episodesPlayed: 0,
    episodesWon: 0,
    ...overrides,
  };
}

export function makeDefaultShowroomLedger(overrides = {}) {
  return {
    version: 'WS_V9_SHOWROOM_1',
    showroomCash: 0,
    plinkoTokens: 0,
    freeCurtainTickets: 0,
    consecutiveZonks: 0,
    ownedPrizeIds: [],
    ownedZonkIds: [],
    ownedCosmeticIds: ['trim_walnut_classic', 'buzzer_solenoid_ding', 'trilon_acrylite_cream'],
    equipped: {
      PODIUM_TRIM: 'trim_walnut_classic',
      BUZZER_CHIME: 'buzzer_solenoid_ding',
      TRILON_STYLE: 'trilon_acrylite_cream',
    },
    recentOfferedIds: [],
    pinnedDenIds: [],
    totalCurtainPulls: 0,
    totalPlinkoDrops: 0,
    ...overrides,
  };
}

export function normalizeOracleText(s) {
  return String(s || '')
    .replace(/^[A-D]\.\s*/i, '')
    .replace(/[“”"‘’']/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function loadClueOracle() {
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
        // Ignore malformed JSON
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

export function parseAtlasManifestRaw(raw) {
  const sprites = raw.sprites || raw.entries || raw;
  const prizeIds = [];
  const zonkIds = [];
  const vipIds = [];
  for (const [id, entry] of Object.entries(sprites)) {
    const cat = String(entry?.category || '').toLowerCase();
    if (id.startsWith('prize_') || cat === 'prize') prizeIds.push(id);
    else if (id.startsWith('zonk_') || cat === 'zonk') zonkIds.push(id);
    else if (id.startsWith('vip_') || cat === 'vip_celeb') vipIds.push(id);
  }
  return { raw, sprites, prizeIds, zonkIds, vipIds, allSpriteIds: Object.keys(sprites) };
}

export async function loadAtlasManifestOverHttp(baseUrl) {
  const manifestUrl = new URL('assets/v9/atlas_manifest_v9.json', baseUrl).toString();
  const res = await fetch(manifestUrl, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${manifestUrl}`);
  }
  const ct = res.headers.get('content-type') || '';
  if (/text\/html/i.test(ct)) {
    throw new Error(`MIME mismatch fetching ${manifestUrl}: ${ct}`);
  }
  const raw = await res.json();
  return parseAtlasManifestRaw(raw);
}

export function loadAtlasManifest() {
  const manifestPath = path.join(REPO_ROOT, 'public', 'assets', 'v9', 'atlas_manifest_v9.json');
  const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  return parseAtlasManifestRaw(raw);
}

export function loadPacksManifest() {
  const p = path.join(REPO_ROOT, 'public', 'data', 'v7', 'packs_manifest.json');
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

export function encodeMonoWavBuffer(samples, sampleRate = 48000) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, Number(samples[i]) || 0));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  return buffer;
}

export function analyzeAudioSamples(samples, sampleRate) {
  let sumSq = 0;
  let peak = 0;
  let nanCount = 0;
  for (let i = 0; i < samples.length; i++) {
    const raw = Number(samples[i]);
    if (!Number.isFinite(raw)) {
      nanCount++;
      continue;
    }
    const v = Math.abs(raw);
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
    nanCount,
    clipped: peak > 1.001,
    nonSilent: rms > 0.002,
  };
}

export async function captureAudioClip(
  browser,
  { wavDir = null, fileName = null, durationMs = 3000, skipDemo = true } = {},
) {
  const res = await browser.evalJs(
    `window.__WS_V7__.recordMasterAudioSamples(${durationMs}, { skipDemo: ${JSON.stringify(skipDemo)} })`,
    true,
    Math.max(30_000, durationMs + 15_000),
  );
  if (!res || !Array.isArray(res.samples) || res.samples.length === 0) {
    throw new Error(`recordMasterAudioSamples returned 0 samples (${fileName || 'clip'})`);
  }
  const stats = analyzeAudioSamples(res.samples, res.sampleRate);
  let wavPath = null;
  if (wavDir && fileName) {
    fs.mkdirSync(wavDir, { recursive: true });
    const safeName = fileName.endsWith('.wav') ? fileName : `${fileName}.wav`;
    wavPath = path.join(wavDir, safeName);
    fs.writeFileSync(wavPath, encodeMonoWavBuffer(res.samples, res.sampleRate));
  }
  return { ...stats, wavPath };
}

export function attachNetworkMeter(browser) {
  const reqMap = new Map();
  const completed = [];
  const failed = [];

  const offReq = browser.onEvent('Network.requestWillBeSent', (params) => {
    if (!params?.requestId || !params?.request?.url) return;
    reqMap.set(params.requestId, {
      requestId: params.requestId,
      url: params.request.url,
      type: params.type || 'Other',
      status: null,
      mimeType: '',
      fromDiskCache: false,
      encodedDataLength: 0,
    });
  });

  const offRes = browser.onEvent('Network.responseReceived', (params) => {
    const rec = reqMap.get(params?.requestId);
    if (!rec) return;
    rec.status = params.response?.status ?? null;
    rec.mimeType = String(
      params.response?.mimeType ||
        params.response?.headers?.['content-type'] ||
        params.response?.headers?.['Content-Type'] ||
        '',
    ).toLowerCase();
    rec.fromDiskCache = Boolean(params.response?.fromDiskCache);
  });

  const offFin = browser.onEvent('Network.loadingFinished', (params) => {
    const rec = reqMap.get(params?.requestId);
    if (!rec) return;
    rec.encodedDataLength = Number(params.encodedDataLength || 0);
    completed.push({ ...rec });
  });

  const offFail = browser.onEvent('Network.loadingFailed', (params) => {
    const rec = reqMap.get(params?.requestId);
    if (!rec) return;
    if (!params.canceled) {
      failed.push({ url: rec.url, errorText: params.errorText || 'failed' });
    }
  });

  function snapshot() {
    let localBytes = 0;
    let totalBytes = 0;
    const byExtension = {};
    const localUrls = [];
    const v10Urls = [];

    for (const item of completed) {
      const len = Number(item.encodedDataLength || 0);
      totalBytes += len;
      const isLocal = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(item.url);
      if (isLocal) {
        localBytes += len;
        localUrls.push(item.url);
        if (/\/assets\/v10\//i.test(item.url)) {
          v10Urls.push({ url: item.url, status: item.status, mimeType: item.mimeType, bytes: len });
        }
      }
      const clean = item.url.split(/[?#]/)[0];
      const extMatch = clean.match(/(\.[a-z0-9]+(?:\.gz)?)$/i);
      const ext = extMatch ? extMatch[1].toLowerCase() : 'other';
      byExtension[ext] = (byExtension[ext] || 0) + len;
    }

    return {
      localBytes,
      totalBytes,
      requestCount: completed.length,
      localUrls,
      v10Urls,
      byExtension,
      completed: completed.slice(),
      failed: failed.slice(),
    };
  }

  function reset() {
    reqMap.clear();
    completed.length = 0;
    failed.length = 0;
  }

  function detach() {
    offReq?.();
    offRes?.();
    offFin?.();
    offFail?.();
  }

  return { snapshot, reset, detach };
}

export async function seedLocalStorageAndReload(browser, url, kvMap) {
  await browser.navigate(url, { clearStorage: true, nosw: true });
  await browser.evalFn((entries) => {
    for (const [k, v] of entries) {
      if (v === null || v === undefined) {
        localStorage.removeItem(k);
      } else {
        localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
      }
    }
  }, Object.entries(kvMap));
  await browser.navigate(url, { clearStorage: false, nosw: true });
  await browser.dismissPreBoardOverlays({ maxSteps: 5 });
}

export async function dismissCoachAndOverlays(browser, { maxSteps = 10 } = {}) {
  await browser.dismissPreBoardOverlays({ maxSteps });
}

export async function enterCampaignBoard(browser, { skipColdOpen = true } = {}) {
  await browser.dismissPreBoardOverlays({ maxSteps: 6 });
  await browser.clickSelector('button[data-action="play-campaign"]');
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (skipColdOpen) {
      await browser.dismissPreBoardOverlays({ maxSteps: 4 });
    }
    const ready = await browser.evalJs(
      'window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT" && (window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints?.length || 0) > 0',
    );
    if (ready) return;
    await sleep(200);
  }
  const phase = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase');
  throw new Error(`Expected BOARD_SELECT after entering Campaign, got phase=${phase}`);
}

export async function openGameModesAndClick(browser, action) {
  await browser.clickSelector('button[data-action="open-game-modes"]');
  await sleep(160);
  await browser.clickSelector(`button[data-action="${action}"]`);
}

export async function openBackstageAndClick(browser, action) {
  await browser.clickSelector('button[data-action="open-backstage-hub"]');
  await sleep(160);
  await browser.clickSelector(`button[data-action="${action}"]`);
}

export async function launchQuickShowStoppingAtCoach(browser, mode = 'CLASSIC_TOTE') {
  await browser.dismissPreBoardOverlays({ maxSteps: 4 });
  await openGameModesAndClick(browser, 'quick-show');
  await sleep(220);
  if (mode) {
    await browser.clickSelector(`button.ws66-qp-format-btn[data-mode="${mode}"]`).catch(() => {});
    await sleep(80);
  }
  await browser.clickSelector('button[data-action="launch-quick-show"]');
  const deadline = Date.now() + 18_000;
  while (Date.now() < deadline) {
    const state = await browser.evalJs(`(() => {
      const vis = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const st = getComputedStyle(el);
        return r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0;
      };
      if (vis('.ws8-coach-backdrop button[data-coach-confirm="true"]')) return 'COACH';
      if (vis('button[data-action="skip-show-intro"]')) return 'INTRO';
      if (vis('.ws7-curtain-raiser')) return 'CURTAIN';
      if (vis('.ws66-tunein-curtain')) return 'TUNEIN';
      return 'WAIT';
    })()`);
    if (state === 'COACH') return;
    if (state === 'INTRO') await browser.clickSelector('button[data-action="skip-show-intro"]').catch(() => {});
    else if (state === 'CURTAIN') await browser.clickSelector('.ws7-curtain-raiser').catch(() => {});
    else if (state === 'TUNEIN') await browser.pressKey('Space').catch(() => {});
    await sleep(160);
  }
  throw new Error(`SmartStudioCoachV8 (.ws8-coach-backdrop button[data-coach-confirm="true"]) did not open on Quick Show (${mode}) launch`);
}

export async function readEndingPlateUrl(browser) {
  return browser.evalJs(`(() => {
    const imgs = Array.from(document.querySelectorAll('img')).map((i) => i.currentSrc || i.getAttribute('src') || '');
    const bgs = Array.from(document.querySelectorAll('#ui-root *')).map((el) => getComputedStyle(el).backgroundImage || '');
    const all = [...imgs, ...bgs];
    return all.find((s) => /ending_[1-5]_/i.test(s)) || all.find((s) => /ending_/i.test(s)) || '';
  })()`);
}

export async function launchQuickShow(browser, mode = 'CLASSIC_TOTE') {
  await browser.dismissPreBoardOverlays({ maxSteps: 4 });
  await openGameModesAndClick(browser, 'quick-show');
  await sleep(220);
  if (mode) {
    await browser.clickSelector(`button.ws66-qp-format-btn[data-mode="${mode}"]`).catch(() => {});
    await sleep(80);
  }
  await browser.clickSelector('button[data-action="launch-quick-show"]');
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    await browser.dismissPreBoardOverlays({ maxSteps: 4 });
    const ready = await browser.evalJs(
      'window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT" && (window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints?.length || 0) > 0',
    );
    if (ready) {
      await browser.dismissPreBoardOverlays({ maxSteps: 4 });
      return;
    }
    await sleep(200);
  }
  const diag = await browser.evalJs(`(() => ({
    phase: window.__WS_V7__?.getTelemetry?.()?.phase,
    tiles: window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints?.length || 0,
    overlays: Array.from(document.querySelectorAll('[role="dialog"], .wsv8-intro-overlay, .ws7-curtain-raiser, .ws66-tunein-curtain, .ws8-coach-backdrop'))
      .map(el => el.className || el.getAttribute('aria-label') || el.tagName),
  }))()`).catch(() => null);
  throw new Error(`Quick Show (${mode}) did not reach BOARD_SELECT (${JSON.stringify(diag)})`);
}

export async function launchDailyBroadcast(browser) {
  await browser.dismissPreBoardOverlays({ maxSteps: 4 });
  await browser.clickSelector('button[data-action="play-daily"]');
  const deadline = Date.now() + 22_000;
  while (Date.now() < deadline) {
    await browser.dismissPreBoardOverlays({ maxSteps: 4 });
    const ready = await browser.evalJs(
      'window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT" && (window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints?.length || 0) > 0',
    );
    if (ready) return;
    await sleep(200);
  }
  throw new Error('Daily Broadcast did not reach BOARD_SELECT');
}

export async function launchBlitz(browser) {
  await browser.dismissPreBoardOverlays({ maxSteps: 4 });
  await openGameModesAndClick(browser, 'play-blitz');
  const ok = await browser.waitFor(
    'Boolean(document.querySelector(".ws9-blitz-hud") && document.querySelector("button[data-action=\\"blitz-pass\\"]"))',
    12_000,
  );
  if (!ok) throw new Error('60-Second Blitz HUD did not mount');
}

export async function openOptionsModal(browser) {
  const fromHub = await browser.evalJs(`(() => {
    const el = document.querySelector('.ws9-hub-top-bar button[data-action="open-hub-options"], .ws9-hub-top-bar button[data-action="open-options"]');
    if (!el) return false;
    const hub = el.closest('.ws66-title-stage, .ws9-hub-stage');
    if (hub) {
      const hst = getComputedStyle(hub);
      if (hub.classList.contains('ws7-hidden') || hst.display === 'none' || hst.visibility === 'hidden' || Number(hst.opacity) === 0) {
        return false;
      }
    }
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0 && r.width > 0 && r.height > 0;
  })()`);
  if (fromHub) {
    await browser.clickSelector('.ws9-hub-top-bar button[data-action="open-hub-options"], .ws9-hub-top-bar button[data-action="open-options"]');
  } else {
    const directOptions = await browser.evalJs(`(() => {
      const els = Array.from(document.querySelectorAll('button[data-action="open-hub-options"], button[data-action="open-options"]'));
      return els.some((el) => {
        const st = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return !el.closest('.ws7-hidden') && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0 && r.width > 0 && r.height > 0;
      });
    })()`);
    if (directOptions) {
      await browser.evalJs(`(() => {
        const els = Array.from(document.querySelectorAll('button[data-action="open-hub-options"], button[data-action="open-options"]'));
        const vis = els.find((el) => {
          const st = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return !el.closest('.ws7-hidden') && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0 && r.width > 0 && r.height > 0;
        });
        vis?.click();
      })()`);
    } else {
      await browser.clickSelector('button[data-action="hud-menu"]');
      await sleep(180);
      await browser.clickSelector('button[data-action="open-options"]');
    }
  }
  const opened = await browser.waitFor(
    'Boolean(document.querySelector(".ws7-mahogany-panel[role=\\"dialog\\"] button[data-action=\\"search-for-update\\"], .ws7-mahogany-panel[role=\\"dialog\\"] button[data-action=\\"toggle-turbo\\"]"))',
    5_000,
  );
  if (!opened) throw new Error('OPTIONS modal did not open');
  await sleep(150);
}

export async function getOptionsUtilityControls(browser) {
  return browser.evalJs(`(() => {
    const candidates = Array.from(
      document.querySelectorAll('.ws7-mahogany-panel[role="dialog"], [role="dialog"], .ws7-modal-card, .ws7-utility-modal-stage, .ws7-settings-sheet'),
    );
    const modal = candidates.find((el) => {
      const st = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return (
        st.display !== 'none' &&
        st.visibility !== 'hidden' &&
        Number(st.opacity) > 0 &&
        r.width > 0 &&
        r.height > 0 &&
        Boolean(el.querySelector('button[data-action="toggle-fullscreen"], button[data-action="search-for-update"], button[data-action="toggle-turbo"]'))
      );
    }) || document.body;
    const findBtn = (selectors) => {
      for (const s of selectors) {
        const el = modal.querySelector(s);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            return {
              action: el.getAttribute('data-action') || '',
              active: el.dataset.active ?? el.getAttribute('aria-pressed') ?? null,
              text: (el.innerText || '').trim(),
              width: Math.round(r.width),
              height: Math.round(r.height),
            };
          }
        }
      }
      return null;
    };
    const turbo = findBtn(['button[data-action="toggle-turbo"]', 'button[data-action="turbo"]']);
    const fullscreen = findBtn(['button[data-action="toggle-fullscreen"]']);
    const update = findBtn(['button[data-action="search-for-update"]']);
    const howToPlay = findBtn(['button[data-action="how-to-play"]']);
    const careerStats = findBtn(['button[data-action="career-stats"]']);
    const resetSave = findBtn(['button[data-action="reset-save"]']);
    return { turbo, fullscreen, update, howToPlay, careerStats, resetSave };
  })()`);
}

export async function toggleTurboInsideOptions(browser, desiredActive = true) {
  await openOptionsModal(browser);
  const ctrls = await getOptionsUtilityControls(browser);
  if (!ctrls.turbo) {
    await browser.pressKey('Escape').catch(() => {});
    throw new Error('Turbo toggle missing inside MENU/OPTIONS modal (F4 requirement)');
  }
  const cur = ctrls.turbo.active === 'true';
  if (cur !== desiredActive) {
    const sel = ctrls.turbo.action
      ? `button[data-action="${ctrls.turbo.action}"]`
      : 'button[data-action="toggle-turbo"], button[data-action="turbo"]';
    await browser.clickSelector(sel);
    await sleep(180);
  }
  await browser.pressKey('Escape');
  await sleep(160);
}

/**
 * R1-Aligned Stage Layout Diagnostics:
 * - Never fails because deleted legacy UpperBackgroundBalconyCrowd or StudioLightbox_* boxes are absent.
 * - Explicitly FAILS if banned legacy floating 2D square crowd frames or cluttered floating brown side boxes are still visible.
 * - Verifies boardScreenRect is valid, OnTheAirLivingColorCrown (MARQUEE_TITLE) is active & unobstructed, and HUD never occludes tiles.
 */
export async function assertStageLayoutR1Aligned(
  browser,
  { requireCrown = true, requireNoLegacyClutter = true, mobileMode = false } = {},
) {
  const diag = await browser.evalJs(`(() => {
    const fn = window.__WS_V7__?.getStageLayoutDiagnostics;
    if (typeof fn !== 'function') return { missingHook: true };
    const d = fn() || {};
    const tel = window.__WS_V7__?.getTelemetry?.() || {};
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const boardRect = d.boardScreenRect || null;
    const boardCenterY = Number(d.boardCenterY ?? (boardRect ? (boardRect.top + boardRect.bottom) / 2 : vh * 0.5));
    const crowdMeshes = Array.isArray(d.crowdMeshes) ? d.crowdMeshes : [];

    const bannedCrowd = [];
    for (const c of crowdMeshes) {
      const label = String(c?.name || '');
      const wz = Number(c?.worldPos?.z);
      const sy = Number(c?.screenY);
      if (/UpperBackgroundBalconyCrowd|mobileCrowdApron|VipLogeCrowd|RowC_Crowd/i.test(label) && c.visible !== false) {
        bannedCrowd.push({ label, worldZ: wz, screenY: sy, reason: 'legacy floating 2D crowd cutout still active' });
      } else if (c.visible !== false && Number.isFinite(wz) && wz > -1.5) {
        bannedCrowd.push({ label, worldZ: wz, screenY: sy, reason: 'crowd mesh in front of/under board (z > -1.5)' });
      } else if (c.visible !== false && Number.isFinite(sy) && Number.isFinite(boardCenterY) && sy > boardCenterY + 20) {
        bannedCrowd.push({ label, worldZ: wz, screenY: sy, boardCenterY, reason: 'crowd mesh below board center' });
      }
    }

    const signs = d.studioSigns || {};
    const legacyClutterSigns = [];
    for (const k of ['ON_THE_AIR', 'APPLAUSE', 'LAUGH', 'JACKPOT']) {
      const s = signs[k];
      if (s && s.visible && s.width > 0 && s.height > 0 && s.source === '3d') {
        legacyClutterSigns.push({ key: k, ...s });
      }
    }

    const crown = signs.MARQUEE_TITLE || null;
    const rectOverlap = (a, b) => {
      if (!a || !b || a.width <= 0 || b.width <= 0 || a.height <= 0 || b.height <= 0) return null;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      return ox > 4 && oy > 4 ? { ox: Math.round(ox), oy: Math.round(oy) } : null;
    };

    const crownOverlapsBoard = crown && crown.visible ? rectOverlap(crown, boardRect) : null;
    const topHud = document.querySelector('.ws7-top-bug-wrap');
    const topHudRect = topHud && getComputedStyle(topHud).display !== 'none' && !topHud.classList.contains('ws7-hidden')
      ? topHud.getBoundingClientRect()
      : null;
    const crownOverlapsHud = crown && crown.visible && topHudRect ? rectOverlap(crown, topHudRect) : null;

    const pts = (tel.tileScreenPoints || []).filter(p => p.state !== 'RETRACTED');
    const headerOccludingTiles = [];
    if (topHudRect) {
      for (const p of pts) {
        if (p.clientX >= topHudRect.left && p.clientX <= topHudRect.right && p.clientY >= topHudRect.top && p.clientY <= topHudRect.bottom) {
          headerOccludingTiles.push({ index: p.index, clientY: p.clientY, hudBottom: Math.round(topHudRect.bottom) });
        }
      }
    }

    const tileSpanWidth = pts.length > 0 ? Math.max(...pts.map(p => p.clientX)) - Math.min(...pts.map(p => p.clientX)) : 0;
    const boardFillRatioW = boardRect && boardRect.width > 0
      ? Number((boardRect.width / Math.max(1, vw)).toFixed(3))
      : Number((tileSpanWidth / Math.max(1, vw)).toFixed(3));

    return {
      missingHook: false,
      vw,
      vh,
      boardRect,
      boardCenterY,
      boardFillRatioW,
      tileCount: pts.length,
      crowdCount: crowdMeshes.length,
      bannedCrowd,
      legacyClutterSigns,
      crown,
      crownOverlapsBoard,
      crownOverlapsHud,
      headerOccludingTiles,
    };
  })()`);

  if (diag.missingHook) {
    throw new Error('Stage layout diagnostics hook missing on window.__WS_V7__');
  }
  if (!diag.boardRect || diag.boardRect.width <= 0 || diag.boardRect.height <= 0) {
    throw new Error(`Invalid boardScreenRect: ${JSON.stringify(diag.boardRect)}`);
  }
  if (requireNoLegacyClutter && diag.bannedCrowd.length > 0) {
    throw new Error(`Banned legacy crowd frames detected: ${JSON.stringify(diag.bannedCrowd)}`);
  }
  if (requireNoLegacyClutter && diag.legacyClutterSigns.length > 0) {
    throw new Error(`Legacy floating 3D brown StudioLightbox clutter still visible: ${JSON.stringify(diag.legacyClutterSigns)}`);
  }
  if (requireCrown && (!diag.crown || !diag.crown.visible || diag.crown.width <= 0)) {
    throw new Error(`OnTheAirLivingColorCrown (MARQUEE_TITLE) not visible: ${JSON.stringify(diag.crown)}`);
  }
  if (diag.crownOverlapsBoard || diag.crownOverlapsHud) {
    throw new Error(`Crown marquee overlap violation: board=${JSON.stringify(diag.crownOverlapsBoard)}, hud=${JSON.stringify(diag.crownOverlapsHud)}`);
  }
  if (diag.headerOccludingTiles.length > 0) {
    throw new Error(`Top HUD occludes board tiles: ${JSON.stringify(diag.headerOccludingTiles)}`);
  }
  if (mobileMode && diag.boardFillRatioW < 0.55) {
    throw new Error(`Mobile board fill ratio too small (${diag.boardFillRatioW} < 0.55)`);
  }
  return diag;
}

export async function assertTopHudR1Aligned(browser) {
  const hudOverlap = await browser.assertTopHudZeroOverlap();
  const extra = await browser.evalJs(`(() => {
    const vis = (el) => {
      if (!el) return false;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const turboPill = document.querySelector('.ws7-top-bug-wrap .ws9-turbo-pill, .ws9-turbo-pill');
    const reboundHang = document.querySelector('.wsv8-rebound-pot-pill');
    const med = document.querySelector('.ws7-solari-box[data-side="rival"] .ws7-gouache-medallion, .ws7-gouache-medallion');
    const medRect = med ? med.getBoundingClientRect() : null;
    const medBg = med ? getComputedStyle(med).backgroundImage : '';
    const medImg = med ? med.querySelector('img') : null;
    return {
      turboPillVisible: vis(turboPill),
      hangingReboundVisible: vis(reboundHang),
      hasMedallion: Boolean(med && medRect && medRect.width > 12 && medRect.height > 12),
      medallionHasVisual: Boolean(
        (medImg && medImg.complete && medImg.naturalWidth > 0) ||
        (medBg && medBg !== 'none') ||
        (med && med.querySelector('img, div')?.getBoundingClientRect().width > 8)
      ),
    };
  })()`);
  if (extra.turboPillVisible) {
    throw new Error('Top HUD still renders giant .ws9-turbo-pill outside MENU/OPTIONS (F4/F5 violation)');
  }
  if (extra.hangingReboundVisible) {
    throw new Error('Hanging yellow .wsv8-rebound-pot-pill still overlaps 3D stage (F5 violation)');
  }
  if (!extra.hasMedallion || !extra.medallionHasVisual) {
    throw new Error(`Rival portrait medallion missing or broken in split-flap header: ${JSON.stringify(extra)}`);
  }
  return { ...hudOverlap, ...extra };
}

export async function assertDomQuality(
  browser,
  { allowScroll = false, minFontPx = 12, minTapPx = 44 } = {},
) {
  const overflowRes = await browser.assertNoOverflowOrEllipsis({ allowScroll });
  await browser.assertNoBrokenImages();
  const audit = await browser.evalJs(`(() => {
    const zeroSize = [];
    const tinyBtns = [];
    const root = document.querySelector('#ui-root');
    if (!root) return { zeroSize, tinyBtns };
    for (const el of root.querySelectorAll('button, [role="button"], article, section, .ws7-solari-box')) {
      if (el.closest('.ws7-hidden')) continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
      const r = el.getBoundingClientRect();
      const txt = (el.innerText || '').trim();
      if ((r.width <= 0 || r.height <= 0) && txt.length > 0) {
        zeroSize.push({ tag: el.tagName, cls: String(el.className || '').slice(0, 50), text: txt.slice(0, 30) });
      }
      if ((el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') && r.width > 0 && r.height > 0) {
        if (!el.classList.contains('ws9-bulb') && (r.width < ${minTapPx} || r.height < ${minTapPx})) {
          tinyBtns.push({
            action: el.getAttribute('data-action') || '',
            cls: String(el.className || '').slice(0, 40),
            w: Math.round(r.width),
            h: Math.round(r.height),
          });
        }
      }
    }
    return { zeroSize: zeroSize.slice(0, 10), tinyBtns: tinyBtns.slice(0, 10) };
  })()`);
  if (audit.zeroSize.length > 0) {
    throw new Error(`Collapsed 0px containers detected: ${JSON.stringify(audit.zeroSize)}`);
  }
  return { overflowRes, ...audit };
}

export async function dismissTheaterIfPresent(browser) {
  await browser.evalJs(`(() => {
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
  })()`).catch(() => {});
}

export async function playMatchToEnd(
  browser,
  oracle,
  {
    wantCorrect = true,
    useTkoIfAvailable = true,
    vipAction = 'CALL_BLUFF',
    maxSteps = 45,
    onClueStem = null,
    onBargain = null,
    acceptBargain = false,
  } = {},
) {
  const seenStems = [];
  let bargainResult = null;
  let fourChoiceCount = 0;
  let showcaseCount = 0;

  for (let step = 0; step < maxSteps; step++) {
    const waitDeadline = Date.now() + 24_000;
    let uiState = null;
    while (Date.now() < waitDeadline) {
      await browser.dismissPreBoardOverlays({ maxSteps: 3 });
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
        if (vis('.wsv8-ccb-overlay')) return { kind: 'BARGAIN', phase: tel.phase, tel };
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
      await dismissTheaterIfPresent(browser);
      await sleep(180);
    }

    if (!uiState || uiState.kind === 'WAITING') {
      throw new Error(`playMatchToEnd timed out waiting for actionable state (last=${JSON.stringify(uiState)})`);
    }
    if (uiState.kind === 'BARGAIN') {
      if (onBargain) {
        bargainResult = await onBargain(uiState.tel);
      }
      if (acceptBargain) {
        const bought = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return false;
          btn.click();
          return true;
        })()`);
        if (!bought) {
          throw new Error('acceptBargain=true but no enabled Bargain claim button was found');
        }
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) {
          throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after clicking claim');
        }
      } else {
        await browser.clickSelector('.wsv8-ccb-overlay .wsv8-ccb-nosale-btn').catch(() => {});
      }
      await sleep(300);
      continue;
    }
    if (uiState.kind === 'WINNERS_CIRCLE' || uiState.kind === 'CEREMONY' || uiState.kind === 'SWEEPS_OR_HUB') {
      return { outcome: uiState.kind, tel: uiState.tel, seenStems, bargainResult, fourChoiceCount, showcaseCount };
    }
    if (uiState.kind === 'TKO_READY' && useTkoIfAvailable) {
      await browser.clickSelector('.ws9-mercy-bell-pill[data-mode="TKO_WIN"]');
      await sleep(350);
      continue;
    }
    if (uiState.kind === 'FINAL_WAGER') {
      await browser.clickSelector('.ws7-final-wager-card .ws7-final-preset-btn:last-child').catch(() => {});
      await sleep(100);
      await browser.clickSelector('.ws7-final-wager-footer button');
      await sleep(250);
      continue;
    }
    if (uiState.kind === 'BOARD_SELECT') {
      await browser.clickBoardTileFromTelemetry();
      continue;
    }
    if (uiState.kind === 'QUESTION_PROMPT') {
      const promptMeta = await browser.evalJs(`(() => ({
        stem: (document.querySelector('.ws7-question-stage:not(.ws7-hidden) .ws7-balanced-copy')?.innerText || '').trim(),
        toyId: document.querySelector('#ws7-toy-mount [data-toy-id]')?.getAttribute('data-toy-id') || null,
      }))()`).catch(() => ({ stem: '', toyId: null }));
      if (promptMeta.stem) {
        seenStems.push(promptMeta.stem);
        if (onClueStem) onClueStem(promptMeta.stem);
      }
      if (promptMeta.toyId === 'TOY_01_KNIFE_SWITCH' || promptMeta.toyId === 'TOY_02_CONFIDENCE_PNEUMATIC') {
        fourChoiceCount++;
      } else if (promptMeta.toyId) {
        showcaseCount++;
      }
      await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect, vipAction });
      await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"', 5_000);
      await sleep(220);
      await dismissTheaterIfPresent(browser);
    }
  }

  const finalTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
  throw new Error(`playMatchToEnd exceeded maxSteps=${maxSteps} (phase=${finalTel?.phase})`);
}

export async function waitUntilBargainOrMatchEnd(
  browser,
  oracle,
  { wantCorrect = true, maxSteps = 22, maxMatchAttempts = 2 } = {},
) {
  const attemptsAllowed = wantCorrect ? Math.max(1, maxMatchAttempts) : 1;
  let lastTel = null;

  for (let attempt = 1; attempt <= attemptsAllowed; attempt++) {
    if (attempt > 1) {
      const curHref = await browser.evalJs('window.location.href');
      await browser.navigate(curHref, { clearStorage: true, nosw: true });
      await enterCampaignBoard(browser);
    }

    let missBargainInMatch = false;
    for (let step = 0; step < maxSteps; step++) {
      const deadline = Date.now() + 20_000;
      let state = null;
      while (Date.now() < deadline) {
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        state = await browser.evalJs(`(() => {
          const tel = window.__WS_V7__?.getTelemetry?.() || {};
          const vis = (sel) => {
            const el = document.querySelector(sel);
            if (!el) return false;
            const st = getComputedStyle(el);
            return st.display !== 'none' && st.visibility !== 'hidden' && el.getBoundingClientRect().height > 0;
          };
          if (vis('.wsv8-ccb-overlay')) return { kind: 'BARGAIN', tel };
          if (vis('.ws9-winners-circle-card') || vis('.ws7-ceremony-save-exit-btn') || vis('button[data-action="rematch"]') || tel.phase === 'CEREMONY') {
            return { kind: 'ENDED', tel };
          }
          if (vis('.ws7-final-wager-card')) return { kind: 'FINAL_WAGER', tel };
          if (
            vis('.ws9-vip-bluff-card') ||
            vis('.wst7-curtain-backdrop') ||
            vis('.wst7-wheel-stage[data-phase="idle"]') ||
            (vis('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount') &&
              Boolean(document.querySelector('#ws7-toy-mount button:not([disabled]), #ws7-toy-mount canvas, #ws7-toy-mount [data-choice-idx]:not([disabled]), #ws7-toy-mount [data-zone-idx]')))
          ) {
            return { kind: 'QUESTION_PROMPT', tel };
          }
          if (tel.phase === 'BOARD_SELECT') {
            const openPts = (tel.tileScreenPoints || []).filter(p => p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR');
            if (openPts.length > 0) return { kind: 'BOARD_SELECT', tel };
          }
          return { kind: 'WAITING', tel };
        })()`);
        if (state && state.kind !== 'WAITING') break;
        await browser.evalJs(`(() => {
          const card = document.querySelector('.ws7-theater-card');
          if (card) card.click();
          const chyron = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
          if (chyron) chyron.click();
          const wheelSpin = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
          if (wheelSpin) wheelSpin.click();
          const wheelStage = document.querySelector('.wst7-wheel-stage[data-phase="landed"]');
          if (wheelStage) wheelStage.closest('.wst7-stage-overlay')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
          const curtainPicked = document.querySelector('.wst7-curtain-backdrop .wst7-curtain-arch-btn[data-state="chosen"]');
          if (curtainPicked) curtainPicked.closest('.wst7-curtain-backdrop')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
          else document.querySelector('.wst7-curtain-arch-btn:not([disabled])')?.click();
          document.querySelector('button[data-action="pyl-stop"]:not([disabled])')?.click();
        })()`).catch(() => {});
        await sleep(180);
      }

      if (!state || state.kind === 'WAITING') {
        throw new Error('Timed out waiting during Bargain search');
      }
      lastTel = state.tel;
      if (state.kind === 'BARGAIN') {
        return { triggered: true, tel: state.tel, attempt };
      }
      if (state.kind === 'ENDED') {
        missBargainInMatch = true;
        break;
      }
      if (state.kind === 'FINAL_WAGER') {
        if (attempt < attemptsAllowed) {
          missBargainInMatch = true;
          break;
        }
        await browser.clickSelector('.ws7-final-wager-card .ws7-final-preset-btn:last-child').catch(() => {});
        await sleep(100);
        await browser.clickSelector('.ws7-final-wager-footer button').catch(() => {});
        await sleep(250);
        continue;
      }
      if (state.kind === 'BOARD_SELECT') {
        if (attempt < attemptsAllowed && Number(state.tel?.turnNumber || 0) > 6) {
          missBargainInMatch = true;
          break;
        }
        await browser.clickBoardTileFromTelemetry();
        continue;
      }
      if (state.kind === 'QUESTION_PROMPT') {
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect, vipAction: wantCorrect ? 'CALL_BLUFF' : 'TRUST' });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"', 5_000);
        await sleep(220);
      }
    }

    if (!missBargainInMatch && attempt < attemptsAllowed) {
      lastTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
      continue;
    }
    if (attempt >= attemptsAllowed) {
      return { triggered: false, tel: lastTel || (await browser.evalJs('window.__WS_V7__.getTelemetry()')), attempt };
    }
  }

  const tel = lastTel || (await browser.evalJs('window.__WS_V7__.getTelemetry()'));
  return { triggered: false, tel, attempt: attemptsAllowed };
}
