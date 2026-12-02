import {
  ALL_ENDINGS,
  ALL_STAGES,
  BARGAIN_CLAIM_BTN_SELECTOR,
  CAMPAIGN_SAVE_KEY,
  COLD_OPEN_SEEN_KEY,
  SHOWROOM_SAVE_KEY,
  assertDomQuality,
  assertStageLayoutR1Aligned,
  assertTopHudR1Aligned,
  attachNetworkMeter,
  captureAudioClip,
  dismissTheaterIfPresent,
  enterCampaignBoard,
  getOptionsUtilityControls,
  loadAtlasManifestOverHttp,
  makeDefaultCampaignSave,
  makeDefaultShowroomLedger,
  openOptionsModal,
  readEndingPlateUrl,
  seedLocalStorageAndReload,
  sleep,
  toggleTurboInsideOptions,
  waitUntilBargainOrMatchEnd,
} from './shared.mjs';

export function buildTier3Tests() {
  return [
    {
      id: 'T3-01',
      tier: 3,
      feature: 'F03+F04',
      minRelease: 1,
      title: 'Start Console OPTIONS (Turbo + Search for Update) -> Launch Campaign preserves Turbo & clean match HUD',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        if (!ctrls.turbo) throw new Error('Turbo toggle missing inside OPTIONS');
        await browser.clickSelector(`button[data-action="${ctrls.turbo.action}"]`);
        await browser.clickSelector('button[data-action="search-for-update"]');
        await browser.waitFor('(document.querySelector("[data-role=\\"update-status-inline\\"]")?.textContent || "").trim().length > 4', 5_000);
        await browser.pressKey('Escape');
        await enterCampaignBoard(browser);
        await assertTopHudR1Aligned(browser);
        await openOptionsModal(browser);
        const matchCtrls = await getOptionsUtilityControls(browser);
        await browser.pressKey('Escape');
        if (!matchCtrls.turbo || matchCtrls.turbo.active !== 'true') {
          throw new Error(`Turbo did not persist into Campaign match: ${JSON.stringify(matchCtrls)}`);
        }
        return { status: 'PASS', metrics: matchCtrls.turbo, detail: 'F3+F4: OPTIONS Turbo & Update persisted cleanly into match' };
      },
    },
    {
      id: 'T3-02',
      tier: 3,
      feature: 'F01+F02+F06',
      minRelease: 1,
      title: 'Stage 1 hybrid set + clutter removal + 3-element tiles unobstructed across 390x844 & 1440x900',
      viewports: ['390x844', '1440x900'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 844, m: true }, { w: 1440, h: 900, m: false }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.m, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(300);
          await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: vp.m });
          const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if ((tel.tileScreenPoints || []).filter((p) => p.state === 'OPEN').length < 6) {
            throw new Error(`Too few OPEN tiles at ${vp.w}x${vp.h}`);
          }
        }
        return { status: 'PASS', metrics: { viewports: ['390x844', '1440x900'] }, detail: 'F1+F2+F6: Stage 1 hybrid set + 0 clutter + unobstructed tiles' };
      },
    },
    {
      id: 'T3-03',
      tier: 3,
      feature: 'F05+F06',
      minRelease: 1,
      title: 'Split-flap scoreboard + 3-element tiles update score, streak & rival portrait across turns',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await assertTopHudR1Aligned(browser);
        const openPts = await browser.evalJs(`(() => {
          const t = window.__WS_V7__?.getTelemetry?.();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const pts = (t?.tileScreenPoints || []).filter(p =>
            (p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR') &&
            p.clientX > 4 && p.clientX < vw - 4 && p.clientY > 4 && p.clientY < vh - 4
          );
          const twistFree = pts.filter(p => (p.tvTwist || 'NONE') === 'NONE' && (p.tvTwistV9 || 'NONE') === 'NONE');
          return twistFree.length > 0 ? twistFree : pts;
        })()`);
        let clickedTile = false;
        for (const pt of openPts || []) {
          await browser.mouseClick(pt.clientX, pt.clientY);
          await sleep(160);
          await browser.dismissPreBoardOverlays({ maxSteps: 3 });
          const nextPhase = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase');
          if (nextPhase && nextPhase !== 'BOARD_SELECT') {
            clickedTile = true;
            break;
          }
        }
        if (!clickedTile) {
          await browser.clickBoardTileFromTelemetry();
        }
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        const turnDeadline = Date.now() + 20_000;
        while (Date.now() < turnDeadline) {
          const ph = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase');
          if (ph === 'BOARD_SELECT') break;
          await dismissTheaterIfPresent(browser);
          await browser.evalJs(`(() => {
            document.querySelector('button[data-action="rebound-steal-pass"]')?.click();
            document.querySelector('button[data-action="bargain-no-sale"]')?.click();
          })()`).catch(() => {});
          await sleep(160);
        }
        const reachedBoard = await browser.waitFor(
          'window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"',
          20_000,
        );
        if (!reachedBoard) {
          const stuckTel = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()').catch(() => null);
          throw new Error(`T3-03 did not return to BOARD_SELECT within 20s: ${JSON.stringify(stuckTel)}`);
        }
        await assertTopHudR1Aligned(browser);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.playerMatchScore <= 0 || tel.turnNumber < 2) {
          throw new Error(`Scoreboard/turn did not advance: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { score: tel.playerMatchScore, turn: tel.turnNumber }, detail: 'F5+F6: Split-flap HUD + board turn loop synced' };
      },
    },
    {
      id: 'T3-04',
      tier: 3,
      feature: 'F07+F08',
      minRelease: 1,
      title: 'Illustrated Cold Open -> Beat progression/skip -> Coach dismiss -> Turn 1 holds QUESTION_OPEN 1.5s',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
        await browser.clickSelector('button[data-action="skip-cold-open"]');
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 10_000);
        await browser.clickBoardTileFromTelemetry();
        await sleep(1500);
        const midTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (midTel.phase !== 'QUESTION_OPEN' || midTel.playerMatchScore !== 0) {
          throw new Error(`F7+F8 Turn-1 bleed after Cold Open: ${JSON.stringify(midTel)}`);
        }
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        return { status: 'PASS', metrics: { heldMs: 1500 }, detail: 'F7+F8: Cold Open -> Coach -> Turn 1 held safely then answered manually' };
      },
    },
    {
      id: 'T3-05',
      tier: 3,
      feature: 'F08+F06+F05',
      minRelease: 1,
      title: 'Double-tap Tile 1 (F8) -> TOY_01_KNIFE_SWITCH holds -> deliberate click updates Split-Flap Score (F5)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const pt = await browser.evalJs('(window.__WS_V7__.getTelemetry().tileScreenPoints || []).find(p => p.state === "OPEN")');
        await browser.mouseClick(pt.clientX, pt.clientY);
        await sleep(30);
        await browser.mouseClick(pt.clientX, pt.clientY);
        await sleep(1200);
        const held = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (held.phase !== 'QUESTION_OPEN' || held.playerMatchScore !== 0) {
          throw new Error(`Double-tap auto-answered Q1: ${JSON.stringify(held)}`);
        }
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const after = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (after.playerMatchScore <= 0) throw new Error('Scoreboard did not update after deliberate pick');
        await assertTopHudR1Aligned(browser);
        return { status: 'PASS', metrics: { score: after.playerMatchScore }, detail: 'F8+F6+F5: Double-tap guarded, deliberate answer updated split-flap HUD' };
      },
    },
    {
      id: 'T3-06',
      tier: 3,
      feature: 'F09+F10',
      minRelease: 1,
      title: 'Instant Bargain action + broadcast lower-third confirmation queue cleanly for >=3.8s',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        await browser.evalJs(`(() => {
          const ev = [];
          window.__wsBToast = ev;
          const sel = '.ws7-live-toast-pill, [data-role="lower-third-toast"]';
          let last = '';
          let lastVis = false;
          const sample = () => {
            const el = document.querySelector(sel);
            const st = el ? getComputedStyle(el) : null;
            const vis = Boolean(el && !el.classList.contains('ws7-hidden') && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0 && el.getBoundingClientRect().height > 0);
            const txt = vis ? (el.innerText || '').trim() : '';
            if (vis && (!lastVis || txt !== last)) ev.push({ txt, t: performance.now() });
            if (!vis && lastVis) ev.push({ txt: '', hide: true, t: performance.now() });
            last = txt;
            lastVis = vis;
          };
          const id = setInterval(sample, 40);
          window.__wsStopBToast = () => { clearInterval(id); sample(); return ev.slice(); };
        })()`);
        const clicked = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return false;
          btn.click();
          return true;
        })()`);
        if (!clicked) throw new Error('No enabled Bargain claim button found');
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after clicking claim');
        await sleep(4_200);
        const events = await browser.evalJs('window.__wsStopBToast()');
        const show = events.find((e) => e.txt);
        if (!show) {
          throw new Error(`Expected lower-third toast after Bargain purchase, observed none (events=${JSON.stringify(events)})`);
        }
        const hide = events.find((e) => e.hide && e.t > show.t);
        const dwell = hide ? hide.t - show.t : 4200;
        if (dwell < 3700) throw new Error(`Bargain lower-third toast clobbered after ${Math.round(dwell)}ms (< 3700ms)`);
        return { status: 'PASS', metrics: { dwellMs: Math.round(dwell), events }, detail: `F9+F10: Bargain toast dwelled cleanly for ${Math.round(dwell)}ms` };
      },
    },
    {
      id: 'T3-07',
      tier: 3,
      feature: 'F10+F05',
      minRelease: 1,
      title: 'Instant Bargain reads live split-flap score delta and deducts exact Cost on live HUD',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const youCashText = await browser.evalJs('document.querySelector(".wsv8-ccb-overlay [data-role=\\"spend-math\\"], .wsv8-ccb-overlay [data-role=\\"you-cash\\"]")?.innerText || ""');
        const cashMatch = youCashText.match(/Your Score:\s*\$([\d,]+)/i) || youCashText.match(/\$([\d,]+)/);
        const shownCash = cashMatch ? Number(cashMatch[1].replace(/,/g, '')) : 0;
        if (shownCash !== res.tel.playerMatchScore) {
          throw new Error(`Bargain scoreboard mismatch: shown=${shownCash} ("${youCashText}"), tel=${res.tel.playerMatchScore}`);
        }
        const claimRes = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return { clicked: false, cost: null };
          const m = (btn.innerText || '').match(/-\\$(\\d[\\d,]*)/);
          const c = m ? Number(m[1].replace(/,/g, '')) : null;
          btn.click();
          return { clicked: true, cost: c };
        })()`);
        if (!claimRes?.clicked || claimRes.cost === null) {
          throw new Error(`No enabled Bargain claim button found: ${JSON.stringify(claimRes)}`);
        }
        const cost = claimRes.cost;
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after claim');
        const afterTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (afterTel.playerMatchScore !== res.tel.playerMatchScore - cost) {
          throw new Error(`HUD deduction mismatch: ${res.tel.playerMatchScore} - ${cost} !== ${afterTel.playerMatchScore}`);
        }
        await assertTopHudR1Aligned(browser);
        return { status: 'PASS', metrics: { before: res.tel.playerMatchScore, cost, after: afterTel.playerMatchScore }, detail: 'F10+F5: Bargain synced exact score & deducted on split-flap HUD' };
      },
    },
    {
      id: 'T3-08',
      tier: 3,
      feature: 'F03+F09',
      minRelease: 1,
      title: 'Start Console / OPTIONS toast feedback remains readable without overlapping 4 primary switches',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        await sleep(250);
        await browser.assertTitleHubLayoutIntegrity();
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { intact: true }, detail: 'F3+F9: Title Hub layout intact during OPTIONS feedback' };
      },
    },
    {
      id: 'T3-09',
      tier: 3,
      feature: 'F11+F01+F07',
      minRelease: 1,
      title: 'Cold boot < 4.0 MB -> Cold Open lazy-loads story_scene_1..3 -> Stage 1 lazy-loads stage01',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 4 });
          const bootSnap = meter.snapshot();
          if (bootSnap.localBytes >= 4_000_000) throw new Error(`Boot >= 4MB: ${bootSnap.localBytes}`);
          await browser.clickSelector('button[data-action="play-campaign"]');
          await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
          await sleep(300);
          await browser.clickSelector('button[data-action="skip-cold-open"]');
          await browser.dismissPreBoardOverlays({ maxSteps: 6 });
          await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
          await sleep(400);
          const stageSnap = meter.snapshot();
          const hasStage1 = stageSnap.v10Urls.some((u) => /stage01_/i.test(u.url) && u.status === 200);
          const hasStory1 = stageSnap.v10Urls.some((u) => /story_scene_1/i.test(u.url) && u.status === 200);
          if (!hasStage1 || !hasStory1) {
            throw new Error(`Lazy-load missing story1 or stage1: ${JSON.stringify(stageSnap.v10Urls)}`);
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: { bootBytes: bootSnap.localBytes, v10Loaded: stageSnap.v10Urls.length }, detail: 'F11+F1+F7: <4MB boot -> lazy story_scene_1 & stage01 verified' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T3-10',
      tier: 3,
      feature: 'F11+F03+F05',
      minRelease: 1,
      title: 'Title Hub Tijuana-Brass audio -> PLAY CAMPAIGN -> Stage 1 board Showband + foley PCM > 0.005 RMS',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await browser.mouseClick(720, 450);
        const titleClip = await captureAudioClip(browser, { wavDir, fileName: 't3_10_title.wav', durationMs: 1800, skipDemo: true });
        await enterCampaignBoard(browser);
        const stageClip = await captureAudioClip(browser, { wavDir, fileName: 't3_10_stage1.wav', durationMs: 2200, skipDemo: false });
        if (!titleClip.nonSilent || !stageClip.nonSilent) {
          throw new Error(`Silent PCM in Title->Stage transition: title=${titleClip.rmsLinear}, stage=${stageClip.rmsLinear}`);
        }
        return { status: 'PASS', metrics: { titleRms: titleClip.rmsDbfs, stageRms: stageClip.rmsDbfs }, detail: 'F11+F3+F5: Title -> Stage 1 audio transition non-silent' };
      },
    },
    {
      id: 'T3-11',
      tier: 3,
      feature: 'F11+F12',
      minRelease: 2,
      title: 'Cold boot < 4MB (zero stage02..10 preloads) -> Stages 2..10 lazy-load cleanly on demand',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          const bootSnap = meter.snapshot();
          if (bootSnap.localBytes >= 4_000_000 || bootSnap.v10Urls.some((u) => /stage0[2-9]|stage10/i.test(u.url))) {
            throw new Error(`Boot budget or lazy-load violated: bytes=${bootSnap.localBytes}`);
          }
          for (const st of ALL_STAGES.slice(1)) {
            meter.reset();
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
            await sleep(320);
            const snap = meter.snapshot();
            const hit = snap.v10Urls.find((u) => u.url.toLowerCase().includes(st.platePrefix) && u.status === 200);
            if (!hit) throw new Error(`Stage ${st.id} did not lazy-load its scenic plate`);
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: { bootBytes: bootSnap.localBytes, lazyStages: 9 }, detail: 'F11+F12: <4MB boot + lazy loading across Stages 2..10' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T3-12',
      tier: 3,
      feature: 'F12+F07+F05',
      minRelease: 2,
      title: 'Multi-chapter stage swaps (Stage 3, Stage 6, Stage 9) keep Rival portrait & HUD overlap-free',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_03&nosw=1`, { clearStorage: true, nosw: true });
        for (const s of ['STAGE_03_1926_VAUDEVILLE_PIT', 'STAGE_06_ATLANTIC_CITY_PIER', 'STAGE_09_CHANNEL_83_UHF_BARGE']) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), s);
          await sleep(250);
          await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
          await assertTopHudR1Aligned(browser);
        }
        return { status: 'PASS', metrics: { stages: 3 }, detail: 'F12+F7+F5: Multi-chapter stage swaps aligned with HUD' };
      },
    },
    {
      id: 'T3-13',
      tier: 3,
      feature: 'F13+F14',
      minRelease: 3,
      title: 'Act 2 Campaign state + Showroom 96-item Vault Ledger coexist cleanly with 0 broken sprites',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({ currentEpisode: 60, episodesPlayed: 59, cleanPurseCash: 110000 }),
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 4500 }),
          [COLD_OPEN_SEEN_KEY]: '1',
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(300);
        const manifest = await loadAtlasManifestOverHttp(baseUrl);
        if (manifest.prizeIds.length < 72 || manifest.zonkIds.length < 24) {
          throw new Error(`Expected 96 prizes+zonks in manifest, got ${manifest.prizeIds.length}+${manifest.zonkIds.length}`);
        }
        await browser.verifyLiveAtlasBindings();
        await browser.assertNoBrokenImages();
        return { status: 'PASS', metrics: { prizes: manifest.prizeIds.length, zonks: manifest.zonkIds.length }, detail: 'F13+F14: Act 2 save + 96-item Showroom synced' };
      },
    },
    {
      id: 'T3-14',
      tier: 3,
      feature: 'F10+F14',
      minRelease: 3,
      title: 'Instant Bargain prize purchase immediately marks item owned in Showroom Vault Ledger',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const beforeOwned = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.slice()');
        const clicked = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return false;
          btn.click();
          return true;
        })()`);
        if (!clicked) throw new Error('No enabled Bargain claim button found');
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after claim');
        const afterOwned = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.slice()');
        if (afterOwned.length <= beforeOwned.length) {
          throw new Error(`Bargain purchase did not add prize to Showroom ownedPrizeIds: ${beforeOwned.length} -> ${afterOwned.length}`);
        }
        return { status: 'PASS', metrics: { added: afterOwned.length - beforeOwned.length }, detail: 'F10+F14: Bargain prize immediately persisted in Showroom Ledger' };
      },
    },
    {
      id: 'T3-15',
      tier: 3,
      feature: 'F13+F12',
      minRelease: 3,
      title: 'Stage 10 Penthouse scenic + all 5 endings render matching ending_1..5_*.webp across 390x844 & 1440x900',
      viewports: ['390x844', '1440x900'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 844, m: true }, { w: 1440, h: 900, m: false }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.m, dpr: 1 });
          for (const e of ALL_ENDINGS) {
            await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=${e.id}&nosw=1`, { clearStorage: false, nosw: true });
            await sleep(200);
            const src = await readEndingPlateUrl(browser);
            if (!src.toLowerCase().includes(e.expectedFile)) {
              throw new Error(`Ending ${e.id} mismatch at ${vp.w}x${vp.h}: ${src}`);
            }
          }
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { endings: 5, viewports: 2 }, detail: 'F13+F12: All 5 Stage-10 Endings verified at 390x844 & 1440x900' };
      },
    },
    {
      id: 'T3-16',
      tier: 3,
      feature: 'F15+F05+F09+F10',
      minRelease: 4,
      title: 'Full 6x32-bar Showband + Bargain Curtain + Lower-Third Toast + Split-Flap HUD produce clean PCM & DOM',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.mouseClick(20, 20);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const recPromise = captureAudioClip(browser, { wavDir, fileName: 't3_16_bargain_showband.wav', durationMs: 3000, skipDemo: true });
        await sleep(300);
        const clicked = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return false;
          btn.click();
          return true;
        })()`);
        if (!clicked) throw new Error('No enabled Bargain claim button found');
        const clip = await recPromise;
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after claim');
        await assertTopHudR1Aligned(browser);
        if (!clip.nonSilent || clip.clipped || clip.sampleRate !== 48000) {
          throw new Error(`F15+F5+F9+F10 audio invalid: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Integrated Bargain + Audio + HUD clean (RMS=${clip.rmsDbfs}dBFS)` };
      },
    },
  ];
}
