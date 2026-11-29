import {
  ALL_ENDINGS,
  ALL_STAGES,
  BARGAIN_CLAIM_BTN_SELECTOR,
  CAMPAIGN_SAVE_KEY,
  COLD_OPEN_SEEN_KEY,
  DAILY_SAVE_KEY,
  SHOWROOM_SAVE_KEY,
  assertDomQuality,
  assertStageLayoutR1Aligned,
  assertTopHudR1Aligned,
  attachNetworkMeter,
  captureAudioClip,
  enterCampaignBoard,
  getOptionsUtilityControls,
  launchBlitz,
  launchDailyBroadcast,
  launchQuickShow,
  loadAtlasManifestOverHttp,
  makeDefaultCampaignSave,
  makeDefaultShowroomLedger,
  openOptionsModal,
  playMatchToEnd,
  readEndingPlateUrl,
  seedLocalStorageAndReload,
  sleep,
  toggleTurboInsideOptions,
  waitUntilBargainOrMatchEnd,
} from './shared.mjs';

export function buildTier4Tests() {
  return [
    {
      id: 'T4-01',
      tier: 4,
      feature: 'F01..F11',
      minRelease: 1,
      title: 'First-Time Mobile Portrait Campaign Episode (390x844): Cold Open -> Turn 1 Hold -> Full Match -> Ceremony',
      viewports: ['390x844'],
      async run({ browser, baseUrl, oracle, screenshotsDir }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.assertTitleHubLayoutIntegrity();
        if (screenshotsDir) await browser.screenshot('t4_01_hub_390x844.png');

        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
        if (screenshotsDir) await browser.screenshot('t4_01_cold_open_390x844.png');

        await browser.clickSelector('button[data-action="skip-cold-open"]');
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
        await assertTopHudR1Aligned(browser);
        if (screenshotsDir) await browser.screenshot('t4_01_board_390x844.png');

        await browser.clickBoardTileFromTelemetry();
        await sleep(1400);
        const turn1Tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (turn1Tel.phase !== 'QUESTION_OPEN' || turn1Tel.playerMatchScore !== 0) {
          throw new Error(`T4-01 Turn-1 auto-answered: ${JSON.stringify(turn1Tel)}`);
        }
        if (screenshotsDir) await browser.screenshot('t4_01_question_390x844.png');

        const res = await playMatchToEnd(browser, oracle, { wantCorrect: true, useTkoIfAvailable: true });
        if (screenshotsDir) await browser.screenshot('t4_01_ceremony_390x844.png');
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { outcome: res.outcome, finalScore: res.tel?.playerMatchScore, fourChoice: res.fourChoiceCount, showcase: res.showcaseCount },
          detail: `390x844 Campaign journey completed (${res.outcome}, $${res.tel?.playerMatchScore})`,
        };
      },
    },
    {
      id: 'T4-02',
      tier: 4,
      feature: 'F01,F02,F05,F06,F08,F09,F10',
      minRelease: 1,
      title: 'Tablet Landscape Full Showdown + Instant Bargain (1024x768)',
      viewports: ['1024x768'],
      async run({ browser, baseUrl, oracle, screenshotsDir }) {
        await browser.setViewport(1024, 768, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        await assertTopHudR1Aligned(browser);

        const bRes = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!bRes.triggered) throw new Error('Instant Bargain never triggered during winning Tablet Showdown');
        if (screenshotsDir) await browser.screenshot('t4_02_bargain_1024x768.png');

        const preScore = bRes.tel.playerMatchScore;
        const prePrizes = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.length');
        const claimRes = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return { clicked: false, cost: null };
          const m = (btn.innerText || '').match(/-\\$(\\d[\\d,]*)/);
          const c = m ? Number(m[1].replace(/,/g, '')) : null;
          btn.click();
          return { clicked: true, cost: c };
        })()`);
        if (!claimRes?.clicked || claimRes.cost === null) {
          throw new Error(`Could not accept Instant Bargain on safe lead: ${JSON.stringify(claimRes)}`);
        }
        const cost = claimRes.cost;
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after claim');
        const postScore = await browser.evalJs('window.__WS_V7__.getTelemetry().playerMatchScore');
        const postPrizes = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.length');
        if (postScore !== preScore - cost || postPrizes <= prePrizes) {
          throw new Error(`Bargain purchase state mismatch: score ${preScore}->${postScore} (cost=${cost}), prizes ${prePrizes}->${postPrizes}`);
        }

        const endRes = await playMatchToEnd(browser, oracle, { wantCorrect: true, useTkoIfAvailable: true });
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { cost, preScore, postScore, outcome: endRes.outcome },
          detail: `1024x768 Showdown + Bargain (-$${cost}) -> ${endRes.outcome}`,
        };
      },
    },
    {
      id: 'T4-03',
      tier: 4,
      feature: 'F03,F05,F06,F08,F09,F10,F11',
      minRelease: 1,
      title: 'Daily 1966 Broadcast Full Run + Deterministic Seed + Emoji Share Card (1440x900 & 390x844)',
      viewports: ['1440x900', '390x844'],
      async run({ browser, baseUrl, oracle, screenshotsDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchDailyBroadcast(browser);
        await browser.clickBoardTileFromTelemetry();
        await sleep(1200);
        const q1 = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (q1.phase !== 'QUESTION_OPEN' || q1.playerMatchScore !== 0) {
          throw new Error('Daily Broadcast Turn 1 auto-answered');
        }
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });

        let dailyBargainLeaked = false;
        await playMatchToEnd(browser, oracle, {
          wantCorrect: true,
          useTkoIfAvailable: false,
          onBargain: async () => { dailyBargainLeaked = true; },
        });
        if (dailyBargainLeaked) throw new Error('Instant Bargain leaked into Daily Broadcast');

        const shareReady = await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"share-daily-card\\"]"))', 8_000);
        if (!shareReady) throw new Error('Daily Broadcast Emoji Share Card button missing after match completion');
        if (screenshotsDir) await browser.screenshot('t4_03_daily_share_1440x900.png');

        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await sleep(200);
        await assertDomQuality(browser, { allowScroll: true });
        const saved = await browser.evalJs(`localStorage.getItem(${JSON.stringify(DAILY_SAVE_KEY)})`);
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { hasSavedDaily: Boolean(saved) },
          detail: 'Daily 1966 Broadcast completed with Share Card & 0 runtime errors',
        };
      },
    },
    {
      id: 'T4-04',
      tier: 4,
      feature: 'F03,F04,F05,F06,F08,F09',
      minRelease: 1,
      title: 'Quick Show (Classic Tote) + 60-Second Blitz + Utility Menu Round-Trip (1440x900)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });

        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        if (!ctrls.turbo || !ctrls.fullscreen || !ctrls.update) {
          throw new Error(`OPTIONS missing controls: ${JSON.stringify(ctrls)}`);
        }
        await browser.pressKey('Escape');
        await toggleTurboInsideOptions(browser, true);

        await launchQuickShow(browser, 'CLASSIC_TOTE');
        await assertTopHudR1Aligned(browser);
        const qsEnd = await playMatchToEnd(browser, oracle, { wantCorrect: true, useTkoIfAvailable: true });

        await browser.evalJs('window.__WS_V7__.openView("hub")');
        const hub1 = await browser.waitFor('Boolean(document.querySelector(".ws9-hub-stage"))', 6_000);
        if (!hub1) throw new Error('Did not return to Hub after Quick Show');
        await launchBlitz(browser);
        const rivalVisible = await browser.evalJs('Boolean(document.querySelector(".ws7-solari-box[data-side=\\"rival\\"]") && getComputedStyle(document.querySelector(".ws7-solari-box[data-side=\\"rival\\"]")).display !== "none" && !document.querySelector(".ws7-solari-box[data-side=\\"rival\\"]").classList.contains("ws7-hidden"))');
        if (rivalVisible) throw new Error('60s Blitz leaked Rival scoreboard chrome');
        await browser.clickSelector('button[data-action="blitz-pass"]');
        await sleep(250);
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.evalJs('window.__WS_V7__.openView("hub")');
        const hub2 = await browser.waitFor('Boolean(document.querySelector(".ws9-hub-stage"))', 6_000);
        if (!hub2) throw new Error('Did not return to Hub after 60-Second Blitz');
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { quickShowOutcome: qsEnd.outcome },
          detail: 'OPTIONS Turbo + Quick Show + 60s Blitz round-trip verified',
        };
      },
    },
    {
      id: 'T4-05',
      tier: 4,
      feature: 'F01..F09',
      minRelease: 1,
      title: 'Mobile Compact 390x660 Cold Playthrough (3 Turns + Layout & Stage Audit)',
      viewports: ['390x660'],
      async run({ browser, baseUrl, oracle, screenshotsDir }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.assertTitleHubLayoutIntegrity();
        await enterCampaignBoard(browser);
        await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
        await assertTopHudR1Aligned(browser);
        if (screenshotsDir) await browser.screenshot('t4_05_board_390x660.png');

        for (let turn = 0; turn < 3; turn++) {
          await browser.clickBoardTileFromTelemetry();
          if (turn === 0) {
            await sleep(1100);
            const t1 = await browser.evalJs('window.__WS_V7__.getTelemetry()');
            if (t1.phase !== 'QUESTION_OPEN') throw new Error('390x660 Turn 1 auto-answered');
            if (screenshotsDir) await browser.screenshot('t4_05_question_390x660.png');
          }
          await assertDomQuality(browser, { allowScroll: false });
          await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
          const deadline = Date.now() + 14_000;
          while (Date.now() < deadline) {
            const hasBargain = await browser.evalJs('Boolean(document.querySelector(".wsv8-ccb-overlay"))');
            if (hasBargain) await browser.clickSelector('button[data-action="bargain-no-sale"]').catch(() => {});
            const ready = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"');
            if (ready) break;
            await sleep(200);
          }
        }
        await assertTopHudR1Aligned(browser);
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { turns: 3, viewport: '390x660' }, detail: '390x660 3-turn playthrough clean' };
      },
    },
    {
      id: 'T4-06',
      tier: 4,
      feature: 'F01,F02,F05,F11,F12',
      minRelease: 2,
      title: 'All 10 Painted Stages Multi-Chapter Tour (<4MB boot + lazy loads + WebGL2 + 1440x900 & 390x844)',
      viewports: ['1440x900', '390x844'],
      async run({ browser, baseUrl, screenshotsDir }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          const boot = meter.snapshot();
          if (boot.localBytes >= 4_000_000) throw new Error(`Boot >=4MB: ${boot.localBytes}`);
          for (const st of ALL_STAGES) {
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
            await sleep(320);
            const snap = meter.snapshot();
            const hit = snap.v10Urls.find((u) => u.url.toLowerCase().includes(st.platePrefix) && u.status === 200);
            if (!hit) throw new Error(`Stage ${st.id} failed lazy-load in tour`);
            await browser.assertWebGL2();
            await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
            await assertTopHudR1Aligned(browser);
            meter.reset();
          }
          await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
          for (const rep of ['STAGE_02_IBC_PRIMETIME_JUBILEE', 'STAGE_07_1969_MONTE_CARLO_CASINO', 'STAGE_10_SOVEREIGN_SANCTUM']) {
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), rep);
            await sleep(240);
            await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
            if (screenshotsDir) await browser.screenshot(`t4_06_${rep.toLowerCase()}_390x844.png`);
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: { bootBytes: boot.localBytes, stagesToured: 10 }, detail: 'All 10 painted stages toured cleanly' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T4-07',
      tier: 4,
      feature: 'F03,F10,F14',
      minRelease: 3,
      title: 'Showroom 96-Item Inspection, Curtain Gamble, Winner Den & Cosmetic Persistence (1440x900 & 390x844)',
      viewports: ['1440x900', '390x844'],
      async run({ browser, baseUrl }) {
        const manifest = await loadAtlasManifestOverHttp(baseUrl);
        if (manifest.prizeIds.length < 72 || manifest.zonkIds.length < 24) {
          throw new Error(`Expected 96 items (72+24), got ${manifest.prizeIds.length}+${manifest.zonkIds.length}`);
        }
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 5000 }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(250);
        await browser.assertNoBrokenImages();
        await browser.assertNoCanvasOrSvgPlaceholders('#ui-root');
        await browser.verifyLiveAtlasBindings();

        await browser.clickSelector('.ws9-curtain-bay-btn');
        const revealed = await browser.waitFor('Boolean(document.querySelector(".ws9-curtain-section .ws9-btn-gold"))', 3_000);
        if (!revealed) throw new Error('Showroom Curtain Gamble did not reveal within 3s');
        await browser.clickByText(/DEN\s*&\s*TROPHIES/i);
        await sleep(250);
        await browser.clickByText(/STUDIO STYLE/i);
        await sleep(200);
        const beforeBuy = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        const bought = await browser.evalJs(`(() => {
          const btn = Array.from(document.querySelectorAll('.ws9-showroom-body button')).find(b => /BUY\\s*&\\s*EQUIP/i.test(b.innerText || '') && !b.disabled);
          if (!btn) return false;
          btn.click();
          return true;
        })()`);
        if (!bought) throw new Error('No enabled BUY & EQUIP cosmetic button found in STUDIO STYLE');
        await sleep(200);

        const beforeReload = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        const addedCosmeticIds = beforeReload.ownedCosmeticIds.filter((id) => !beforeBuy.ownedCosmeticIds.includes(id));
        if (addedCosmeticIds.length === 0) {
          throw new Error(`BUY & EQUIP did not add cosmetic ID: ${JSON.stringify(beforeReload.ownedCosmeticIds)}`);
        }
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: false, nosw: true });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(250);
        await assertDomQuality(browser, { allowScroll: true });
        const afterReload = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        if (
          afterReload.totalCurtainPulls < 1 ||
          !addedCosmeticIds.every((id) => afterReload.ownedCosmeticIds.includes(id))
        ) {
          throw new Error(`Showroom 96-item / cosmetic ${JSON.stringify(addedCosmeticIds)} failed persistence across reload`);
        }
        return {
          status: 'PASS',
          metrics: { pulls: afterReload.totalCurtainPulls, cosmetics: afterReload.ownedCosmeticIds.length, addedCosmeticIds },
          detail: 'Showroom 96-item inspection + Curtain + Cosmetics verified',
        };
      },
    },
    {
      id: 'T4-08',
      tier: 4,
      feature: 'F07,F12,F13,F14',
      minRelease: 3,
      title: 'Multi-Chapter Act 1 -> Act 2 -> 5 Finale Endings Campaign Journey (1440x900)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const checkpoints = [
          { ep: 1, expectedCode: 'S01E01', minStage: 'STAGE_01' },
          { ep: 45, expectedCode: 'S02E45', minStage: 'STAGE_07' },
          { ep: 46, expectedCode: 'S03E46', minStage: 'STAGE_04' },
          { ep: 90, expectedCode: 'S04E90', minStage: 'STAGE_10' },
        ];
        for (const cp of checkpoints) {
          await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
            [COLD_OPEN_SEEN_KEY]: '1',
            [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({
              currentEpisode: cp.ep,
              episodesPlayed: cp.ep - 1,
              cleanPurseCash: 40000,
            }),
            [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 1500 }),
          });
          await enterCampaignBoard(browser);
          const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if (tel.episodeCode !== cp.expectedCode || !String(tel.stageId).startsWith(cp.minStage)) {
            throw new Error(`T4-08 Ep ${cp.ep} mismatch: got ${tel.episodeCode}/${tel.stageId}, expected ${cp.expectedCode}/${cp.minStage}`);
          }
          await assertTopHudR1Aligned(browser);
        }
        for (const e of ALL_ENDINGS) {
          await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=${e.id}&nosw=1`, { clearStorage: false, nosw: true });
          await sleep(250);
          const src = await readEndingPlateUrl(browser);
          if (!src.toLowerCase().includes(e.expectedFile)) {
            throw new Error(`Finale ${e.id} mapped to "${src}" instead of "${e.expectedFile}"`);
          }
        }
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { checkpoints: 4, endings: 5 }, detail: 'Act 1 -> Act 2 -> all 5 Endings verified' };
      },
    },
    {
      id: 'T4-09',
      tier: 4,
      feature: 'F01,F05,F09,F10,F11,F15',
      minRelease: 4,
      title: 'Audio-Visual Broadcast Verification Run (Title Tijuana-Brass + 6x32-Bar + Suspense + Foley)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(720, 450);
        await sleep(400);
        const titleClip = await captureAudioClip(browser, { wavDir, fileName: 't4_09_title_tijuana.wav', durationMs: 3000, skipDemo: true });

        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: false, nosw: true });
        await browser.mouseClick(20, 20);
        await sleep(300);
        const foleyClip = await captureAudioClip(browser, { wavDir, fileName: 't4_09_stage1_foley.wav', durationMs: 4000, skipDemo: false });

        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: false, nosw: true });
        await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount"))', 10_000);
        await browser.mouseClick(20, 20);
        const suspenseClip = await captureAudioClip(browser, { wavDir, fileName: 't4_09_suspense_bed.wav', durationMs: 2500, skipDemo: true });

        for (const [label, c] of [['title', titleClip], ['foley', foleyClip], ['suspense', suspenseClip]]) {
          if (c.sampleRate !== 48000 || !c.nonSilent || c.clipped || c.nanCount > 0) {
            throw new Error(`T4-09 audio gate failed on ${label}: ${JSON.stringify(c)}`);
          }
        }
        await browser.assertWebGL2();
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { title: titleClip.rmsDbfs, foley: foleyClip.rmsDbfs, suspense: suspenseClip.rmsDbfs },
          detail: 'Audio-Visual Broadcast Run verified across Title, Stage+Foley & Suspense Bed',
        };
      },
    },
  ];
}
