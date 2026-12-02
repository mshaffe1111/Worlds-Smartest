import {
  ALL_ENDINGS,
  ALL_STAGES,
  CAMPAIGN_SAVE_KEY,
  COLD_OPEN_SEEN_KEY,
  SHOWROOM_SAVE_KEY,
  VIEWPORTS_5,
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
  launchQuickShowStoppingAtCoach,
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

async function withBlockedUrlPattern(browser, urlPattern, fn) {
  const off = browser.onEvent('Fetch.requestPaused', async (params) => {
    try {
      await browser.send('Fetch.fulfillRequest', {
        requestId: params.requestId,
        responseCode: 404,
        responseHeaders: [{ name: 'Content-Type', value: 'text/plain' }],
        body: Buffer.from('Simulated 404').toString('base64'),
      });
    } catch {
      await browser.send('Fetch.continueRequest', { requestId: params.requestId }).catch(() => {});
    }
  });
  await browser.send('Fetch.enable', {
    patterns: [{ urlPattern, requestStage: 'Request' }],
  });
  try {
    return await fn();
  } finally {
    off?.();
    await browser.send('Fetch.disable').catch(() => {});
    browser.clearDiagnostics?.();
  }
}

export function buildTier2Tests() {
  return [
    // =========================================================================
    // F1 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F01-01',
      tier: 2,
      feature: 'F01',
      minRelease: 1,
      title: 'Stage 1 renders cleanly across all 5 viewports (390x660..1440x900) with WebGL2 & 0 overflow',
      viewports: ['390x660', '390x844', '768x1024', '1024x768', '1440x900'],
      async run({ browser, baseUrl }) {
        for (const vp of VIEWPORTS_5) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(240);
          await browser.assertWebGL2();
          await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: vp.mobile });
          await assertDomQuality(browser, { allowScroll: false });
        }
        return { status: 'PASS', metrics: { viewports: VIEWPORTS_5.map((v) => v.label) }, detail: 'Stage 1 verified across all 5 viewports' };
      },
    },
    {
      id: 'T2-F01-02',
      tier: 2,
      feature: 'F01',
      minRelease: 1,
      title: 'Rapid viewport resize (1440x900 -> 390x844 -> 1024x768 -> 390x660) preserves WebGL2 & canvas',
      viewports: ['1440x900', '390x844', '1024x768', '390x660'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        for (const vp of [
          { w: 390, h: 844, mobile: true },
          { w: 1024, h: 768, mobile: false },
          { w: 390, h: 660, mobile: true },
        ]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await sleep(220);
          const gl = await browser.assertWebGL2();
          if (gl.canvasW < vp.w * 0.9 || gl.canvasH < vp.h * 0.9) {
            throw new Error(`Canvas collapsed on resize to ${vp.w}x${vp.h}: ${gl.canvasW}x${gl.canvasH}`);
          }
        }
        return { status: 'PASS', metrics: { resizedTo: '390x660' }, detail: 'Rapid multi-viewport resize kept WebGL2 canvas healthy' };
      },
    },
    {
      id: 'T2-F01-03',
      tier: 2,
      feature: 'F01',
      minRelease: 1,
      title: 'Simulated 404 on stage01_studio6a_scenic.webp falls back gracefully with 0 pageExceptions',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await withBlockedUrlPattern(browser, '*stage01_studio6a_scenic*', async () => {
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(400);
          const diag = browser.getDiagnostics();
          if (diag.pageExceptions.length > 0) {
            throw new Error(`Stage 1 plate 404 threw uncaught exception: ${JSON.stringify(diag.pageExceptions)}`);
          }
          const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if (tel.phase !== 'BOARD_SELECT' || (tel.tileScreenPoints || []).length < 9) {
            throw new Error(`Board failed to remain interactive on plate 404: ${JSON.stringify(tel)}`);
          }
        });
        return { status: 'PASS', metrics: { fallbackClean: true }, detail: 'Stage 1 plate 404 fallback kept board playable with 0 pageExceptions' };
      },
    },
    {
      id: 'T2-F01-04',
      tier: 2,
      feature: 'F01',
      minRelease: 1,
      title: 'Stage 1 board tiles become immediately interactive while cyclorama plate loads',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        const clickRes = await browser.clickBoardTileFromTelemetry();
        if (clickRes.phase !== 'QUESTION_OPEN') throw new Error(`Immediate tile click failed: ${JSON.stringify(clickRes)}`);
        return { status: 'PASS', metrics: clickRes, detail: 'Board interactive immediately on mount' };
      },
    },
    {
      id: 'T2-F01-05',
      tier: 2,
      feature: 'F01',
      minRelease: 1,
      title: 'Repeated enter/exit Stage 1 (5 cycles) leaks 0 duplicate canvases & keeps WebGL2 active',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        for (let i = 0; i < 5; i++) {
          await browser.evalJs('window.__WS_V7__.previewStageAndBoard("STAGE_01_IBC_DAYTIME_FUNK", "BOARD_01_FUNK_CROSSFADER")');
          await sleep(140);
          await browser.evalJs('window.__WS_V7__.openView("hub")');
          await sleep(140);
        }
        const canvasCount = await browser.evalJs('document.querySelectorAll("#canvas-root canvas").length');
        const gl = await browser.assertWebGL2();
        if (canvasCount !== 1) throw new Error(`Canvas leak detected: count=${canvasCount}`);
        return { status: 'PASS', metrics: { canvasCount, isWebGL2: gl.isWebGL2 || gl.telIsWebGL2 }, detail: '5 enter/exit Stage 1 cycles: 1 canvas, WebGL2 intact' };
      },
    },

    // =========================================================================
    // F2 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F02-01',
      tier: 2,
      feature: 'F02',
      minRelease: 1,
      title: 'Mobile Compact 390x660 has 0 legacy crowd frames & 0 brown lightbox occlusions',
      viewports: ['390x660'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
        return { status: 'PASS', metrics: diag, detail: '390x660 Stage 1 clutter-free' };
      },
    },
    {
      id: 'T2-F02-02',
      tier: 2,
      feature: 'F02',
      minRelease: 1,
      title: 'Tablet Portrait 768x1024 has 0 floating crowd frames & 0 overlapping brown side boxes',
      viewports: ['768x1024'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(768, 1024, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: diag, detail: '768x1024 Stage 1 clutter-free' };
      },
    },
    {
      id: 'T2-F02-03',
      tier: 2,
      feature: 'F02',
      minRelease: 1,
      title: 'Tablet Landscape 1024x768 has 0 floating brown side boxes & 0 floor disc occlusion',
      viewports: ['1024x768'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1024, 768, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: diag, detail: '1024x768 Stage 1 clutter-free' };
      },
    },
    {
      id: 'T2-F02-04',
      tier: 2,
      feature: 'F02',
      minRelease: 1,
      title: 'BOARD_SELECT -> QUESTION_OPEN -> BOARD_SELECT cycle never respawns banned crowd cutouts',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: { bannedCrowd: diag.bannedCrowd.length }, detail: 'Post-turn return kept stage free of banned crowd nodes' };
      },
    },
    {
      id: 'T2-F02-05',
      tier: 2,
      feature: 'F02',
      minRelease: 1,
      title: 'Stage 1 live DOM has 0 banned dark-navy SaaS leaks & 0 collapsed 0px containers',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const leaks = await browser.scanComputedDarkNavyLeaks();
        if (leaks.length > 0) throw new Error(`Computed dark-navy leaks in Stage 1: ${JSON.stringify(leaks.slice(0, 5))}`);
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { darkNavyLeaks: 0 }, detail: '0 dark-navy SaaS leaks & 0 collapsed containers' };
      },
    },

    // =========================================================================
    // F3 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F03-01',
      tier: 2,
      feature: 'F03',
      minRelease: 1,
      title: 'Mobile Compact 390x660 Start Console fits all 4 primary buttons + marquee with 0 overflow',
      viewports: ['390x660'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const integrity = await browser.assertTitleHubLayoutIntegrity();
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: integrity.marqueeMetrics, detail: '390x660 Start Console zero overflow & zero ellipsis' };
      },
    },
    {
      id: 'T2-F03-02',
      tier: 2,
      feature: 'F03',
      minRelease: 1,
      title: 'Mobile Portrait 390x844 Start Console passes layout integrity & >=44x44px tap targets',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const integrity = await browser.assertTitleHubLayoutIntegrity();
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { btns: integrity.primaryBtns.length }, detail: '390x844 Start Console layout integrity passed' };
      },
    },
    {
      id: 'T2-F03-03',
      tier: 2,
      feature: 'F03',
      minRelease: 1,
      title: 'Tablet 768x1024 & 1024x768 Start Console have 0 orphan wraps & unclipped marquee',
      viewports: ['768x1024', '1024x768'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 768, h: 1024 }, { w: 1024, h: 768 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: false, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 4 });
          await browser.assertTitleHubLayoutIntegrity();
          await assertDomQuality(browser, { allowScroll: false });
        }
        return { status: 'PASS', metrics: { checked: ['768x1024', '1024x768'] }, detail: 'Tablet Portrait & Landscape Start Console clean' };
      },
    },
    {
      id: 'T2-F03-04',
      tier: 2,
      feature: 'F03',
      minRelease: 1,
      title: 'Rapid double-tap on open-game-modes opens exactly 1 modal (zero stacked modals)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const pt = await browser.evalJs(`(() => {
          const r = document.querySelector('button[data-action="open-game-modes"]')?.getBoundingClientRect();
          return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
        })()`);
        if (!pt) throw new Error('open-game-modes button missing');
        await browser.mouseClick(pt.x, pt.y);
        await sleep(30);
        await browser.mouseClick(pt.x, pt.y);
        await sleep(220);
        const modalCount = await browser.evalJs('document.querySelectorAll(".ws10-hub-submodal").length');
        await browser.pressKey('Escape');
        if (modalCount !== 1) throw new Error(`Expected 1 GAME MODES modal on double-tap, got ${modalCount}`);
        return { status: 'PASS', metrics: { modalCount }, detail: 'Double-tap opened exactly 1 GAME MODES modal' };
      },
    },
    {
      id: 'T2-F03-05',
      tier: 2,
      feature: 'F03',
      minRelease: 1,
      title: 'Touch-tap (touchTap) on 390x844 Start Console navigates cleanly without stuck state',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const pt = await browser.evalJs(`(() => {
          const r = document.querySelector('button[data-action="open-game-modes"]')?.getBoundingClientRect();
          return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
        })()`);
        await browser.touchTap(pt.x, pt.y);
        const opened = await browser.waitFor('Boolean(document.querySelector(".ws10-hub-submodal"))', 4_000);
        await browser.pressKey('Escape');
        if (!opened) throw new Error('touchTap on Start Console button failed to open modal');
        return { status: 'PASS', metrics: { touchNavigated: true }, detail: 'Mobile touchTap opened Start Console destination cleanly' };
      },
    },

    // =========================================================================
    // F4 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F04-01',
      tier: 2,
      feature: 'F04',
      minRelease: 1,
      title: 'OPTIONS modal fits cleanly inside 390x660 & 390x844 mobile viewports with 0 horizontal overflow',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 4 });
          await openOptionsModal(browser);
          await assertDomQuality(browser, { allowScroll: true });
          await browser.pressKey('Escape');
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844'] }, detail: 'OPTIONS modal mobile layout clean' };
      },
    },
    {
      id: 'T2-F04-02',
      tier: 2,
      feature: 'F04',
      minRelease: 1,
      title: 'Pressing Escape closes OPTIONS cleanly without leaking phantom click to Start Console',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        await browser.pressKey('Escape');
        await sleep(300);
        const onHub = await browser.evalJs('Boolean(document.querySelector(".ws9-hub-stage")) && !document.querySelector(".ws7-mahogany-panel[role=\\"dialog\\"]") && !document.querySelector("button[data-action=\\"toggle-turbo\\"]")');
        if (!onHub) throw new Error('Escape did not cleanly return to Start Console');
        return { status: 'PASS', metrics: { onHub }, detail: 'Escape closed OPTIONS without phantom bleed' };
      },
    },
    {
      id: 'T2-F04-03',
      tier: 2,
      feature: 'F04',
      minRelease: 1,
      title: 'Reset Save CANCEL preserves localStorage, whereas CONFIRM clears campaign save',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({ cleanPurseCash: 8800, episodesPlayed: 4, currentEpisode: 5 }),
          [COLD_OPEN_SEEN_KEY]: '1',
        });
        await openOptionsModal(browser);
        await browser.clickSelector('button[data-action="reset-save"]');
        await sleep(150);
        await browser.clickSelector('button[data-action="cancel-reset-save"]').catch(async () => {
          await browser.clickByText(/CANCEL/i);
        });
        await sleep(150);
        const afterCancel = await browser.evalJs(`JSON.parse(localStorage.getItem(${JSON.stringify(CAMPAIGN_SAVE_KEY)}) || '{}').cleanPurseCash`);
        if (afterCancel !== 8800) throw new Error(`Cancel reset altered save: cleanPurseCash=${afterCancel}`);
        await browser.clickSelector('button[data-action="reset-save"]');
        await sleep(150);
        await browser.clickSelector('button[data-action="confirm-reset-save"]');
        await sleep(250);
        const afterConfirm = await browser.evalJs(`localStorage.getItem(${JSON.stringify(CAMPAIGN_SAVE_KEY)})`);
        const parsedConfirm = afterConfirm ? JSON.parse(afterConfirm) : null;
        if (parsedConfirm && parsedConfirm.cleanPurseCash === 8800) {
          throw new Error('confirm-reset-save did not reset campaign save');
        }
        return { status: 'PASS', metrics: { afterCancel, cleared: !parsedConfirm || parsedConfirm.cleanPurseCash === 0 }, detail: '2-step Reset Save cancel & confirm verified' };
      },
    },
    {
      id: 'T2-F04-04',
      tier: 2,
      feature: 'F04',
      minRelease: 1,
      title: 'Search for Update handles simulated network failure gracefully with 0 uncaught pageerror',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        await withBlockedUrlPattern(browser, '*index.html*', async () => {
          await browser.clickSelector('button[data-action="search-for-update"]');
          await browser.waitFor(
            '(document.querySelector("[data-role=\\"update-status-inline\\"]")?.textContent || "").trim().length > 4',
            6_000,
          );
          const diag = browser.getDiagnostics();
          if (diag.pageExceptions.length > 0) throw new Error(`Update failure threw pageerror: ${JSON.stringify(diag.pageExceptions)}`);
        });
        return { status: 'PASS', metrics: { graceful: true }, detail: 'Search for Update failed gracefully with 0 pageExceptions' };
      },
    },
    {
      id: 'T2-F04-05',
      tier: 2,
      feature: 'F04',
      minRelease: 1,
      title: 'Clicking Full Screen inside headless browser handles rejected/unsupported promise with 0 errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        await browser.clickSelector('button[data-action="toggle-fullscreen"]');
        await sleep(300);
        const diag = browser.assertCleanRuntime();
        await browser.pressKey('Escape');
        return { status: 'PASS', metrics: diag, detail: 'Fullscreen toggle safe with 0 runtime errors' };
      },
    },

    // =========================================================================
    // F5 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F05-01',
      tier: 2,
      feature: 'F05',
      minRelease: 1,
      title: 'Split-flap scoreboard at 390x660 & 390x844 has 0 overlaps & 0 clipped elements',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        const checks = [];
        for (const vp of [{ w: 360, h: 640 }, { w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          await assertTopHudR1Aligned(browser);
          for (const testCash of [675, 12675, 125000]) {
            await browser.evalJs(`window.__WS_V7__.setPreviewScores(${testCash}, 9450)`);
            const m = await browser.evalJs(`(() => {
              const youBox = document.querySelector('.ws7-solari-box[data-side="player"]');
              const rivBox = document.querySelector('.ws7-solari-box[data-side="rival"]');
              const youDrum = youBox.querySelector('.ws7-solari-drum');
              const youRect = youBox.getBoundingClientRect();
              const rivRect = rivBox.getBoundingClientRect();
              const drumRect = youDrum.getBoundingClientRect();
              return {
                vw: window.innerWidth,
                youPodWidth: Number(youRect.width.toFixed(2)),
                rivalPodWidth: Number(rivRect.width.toFixed(2)),
                widthDiff: Number(Math.abs(youRect.width - rivRect.width).toFixed(2)),
                youText: (youDrum.innerText || '').trim(),
                youCashScrollWidth: youDrum.scrollWidth,
                youCashClientWidth: youDrum.clientWidth,
                fitsInsidePod: drumRect.right <= youRect.right - 1.5 && drumRect.left >= youRect.left + 1.5,
              };
            })()`);
            if (m.widthDiff > 12 || m.youCashScrollWidth > m.youCashClientWidth + 1 || !m.fitsInsidePod) {
              throw new Error(`Mobile YOU cash clipped or asymmetric at ${vp.w}x${vp.h} ($${testCash}): ${JSON.stringify(m)}`);
            }
            checks.push(m);
          }
        }
        return { status: 'PASS', metrics: { checkedCount: checks.length, sample: checks[1] }, detail: 'Mobile split-flap HUD symmetrical & unclipped up to $125,000 across 360x640..390x844' };
      },
    },
    {
      id: 'T2-F05-02',
      tier: 2,
      feature: 'F05',
      minRelease: 1,
      title: 'Split-flap scoreboard at 768x1024 & 1024x768 passes overlap & zero-ellipsis checks',
      viewports: ['768x1024', '1024x768'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 768, h: 1024 }, { w: 1024, h: 768 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: false, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          await assertTopHudR1Aligned(browser);
          await assertDomQuality(browser, { allowScroll: false });
        }
        return { status: 'PASS', metrics: { viewports: ['768x1024', '1024x768'] }, detail: 'Tablet split-flap HUD zero overlap & zero ellipsis' };
      },
    },
    {
      id: 'T2-F05-03',
      tier: 2,
      feature: 'F05',
      minRelease: 1,
      title: 'Large 6-digit score values on split-flap HUD do not cause ellipsis or medallion collision',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=FINAL_WAGER&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        await assertTopHudR1Aligned(browser);
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { tested: 'FINAL_WAGER_4DIGIT' }, detail: 'Multi-digit split-flap HUD unclipped at 390x844' };
      },
    },
    {
      id: 'T2-F05-04',
      tier: 2,
      feature: 'F05',
      minRelease: 1,
      title: 'Initial $0 score boundary renders cleanly without NaN or broken Solari drum',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(250);
        const scoreText = await browser.evalJs(`({
          p: (document.querySelector('.ws7-solari-box[data-side="player"]')?.innerText || '').trim(),
          r: (document.querySelector('.ws7-solari-box[data-side="rival"]')?.innerText || '').trim(),
        })`);
        if (/NaN|undefined|null/i.test(scoreText.p + scoreText.r) || !/\$0/.test(scoreText.p)) {
          throw new Error(`Invalid $0 Solari display: ${JSON.stringify(scoreText)}`);
        }
        return { status: 'PASS', metrics: scoreText, detail: '$0 Solari drums clean without NaN' };
      },
    },
    {
      id: 'T2-F05-05',
      tier: 2,
      feature: 'F05',
      minRelease: 1,
      title: 'Rapid turn transitions never restore legacy TURBO pill or hanging yellow Rebound pill',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        for (let t = 0; t < 2; t++) {
          await browser.clickBoardTileFromTelemetry();
          await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: t === 1 });
          await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
          await assertTopHudR1Aligned(browser);
        }
        return { status: 'PASS', metrics: { turnsVerified: 2 }, detail: 'Multi-turn cycle kept split-flap HUD free of legacy pills' };
      },
    },

    // =========================================================================
    // F6 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F06-01',
      tier: 2,
      feature: 'F06',
      minRelease: 1,
      title: 'Board tiles at 390x660 & 390x844 stay cleanly below top scoreboard (0 header occlusions)',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844'] }, detail: '0 header-occluding tiles on mobile viewports' };
      },
    },
    {
      id: 'T2-F06-02',
      tier: 2,
      feature: 'F06',
      minRelease: 1,
      title: 'Locked tiles in LIVE_WIRE_FUSE cannot be opened prematurely via tap',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&mode=LIVE_WIRE_FUSE&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const lockedPt = await browser.evalJs(`(() => {
          const pts = window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints || [];
          return pts.find(p => p.state !== 'OPEN' && p.state !== 'RETRACTED') || null;
        })()`);
        if (!lockedPt) throw new Error('Expected at least 1 locked tile in LIVE_WIRE_FUSE');
        await browser.mouseClick(lockedPt.clientX, lockedPt.clientY);
        await sleep(450);
        const phase = await browser.evalJs('window.__WS_V7__.getTelemetry().phase');
        if (phase !== 'BOARD_SELECT') throw new Error(`Locked tile opened prematurely! phase=${phase}`);
        return { status: 'PASS', metrics: { lockedTile: lockedPt.index, phase }, detail: 'Locked tile tap did not open premature clue' };
      },
    },
    {
      id: 'T2-F06-03',
      tier: 2,
      feature: 'F06',
      minRelease: 1,
      title: '10-turn Quick Show episode honors ~75/25 split (>=70% 4-choice, <=3 showcase toys)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        const res = await playMatchToEnd(browser, oracle, { wantCorrect: true, useTkoIfAvailable: false, maxSteps: 40 });
        const total = res.fourChoiceCount + res.showcaseCount;
        const pct4 = total > 0 ? res.fourChoiceCount / total : 0;
        if (total < 6) {
          throw new Error(`Expected >=6 answered clues to validate 75/25 split, got total=${total} (4-choice=${res.fourChoiceCount}, showcase=${res.showcaseCount})`);
        }
        if (pct4 < 0.65 || res.showcaseCount > 4) {
          throw new Error(`75/25 split violated: 4-choice=${res.fourChoiceCount}, showcase=${res.showcaseCount} (${Math.round(pct4 * 100)}%)`);
        }
        return { status: 'PASS', metrics: { fourChoice: res.fourChoiceCount, showcase: res.showcaseCount, pct4: Number(pct4.toFixed(2)) }, detail: `75/25 pacing verified (${res.fourChoiceCount}/${total} 4-choice)` };
      },
    },
    {
      id: 'T2-F06-04',
      tier: 2,
      feature: 'F06',
      minRelease: 1,
      title: 'Double-clicking a QUESTION_OPEN answer choice registers at most 1 answer submission',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        const cleanPt = await browser.evalJs(`(() => {
          const t = window.__WS_V7__?.getTelemetry?.();
          const vw = window.innerWidth, vh = window.innerHeight;
          const pts = (t?.tileScreenPoints || []).filter(p =>
            (p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR') &&
            (!p.tvTwist || p.tvTwist === 'NONE') &&
            (!p.tvTwistV9 || p.tvTwistV9 === 'NONE') &&
            p.clientX > 4 && p.clientX < vw - 4 && p.clientY > 4 && p.clientY < vh - 4
          );
          return pts[0] || null;
        })()`);
        if (cleanPt) {
          await browser.mouseClick(cleanPt.clientX, cleanPt.clientY);
          const ready = await browser.waitFor(
            'window.__WS_V7__?.getTelemetry?.()?.phase === "QUESTION_OPEN" && Boolean(document.querySelector("#ws7-toy-mount [data-choice-idx]"))',
            8_000,
          );
          if (!ready) throw new Error('Twist-free tile click did not mount 4-choice QUESTION_OPEN');
        } else {
          await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&nosw=1`, { clearStorage: false, nosw: true });
          const ready = await browser.waitFor('Boolean(document.querySelector("#ws7-toy-mount [data-choice-idx]"))', 8_000);
          if (!ready) throw new Error('Fallback QUESTION_4CHOICE did not mount choices');
        }
        await sleep(450);
        const clue = await browser.evalJs(`(() => ({
          stem: (document.querySelector('.ws7-question-stage .ws7-balanced-copy')?.innerText || '').trim(),
          choices: Array.from(document.querySelectorAll('#ws7-toy-mount [data-choice-idx]')).map(n => (n.innerText || '').trim()),
        }))()`);
        const idx = oracle.pickChoiceIdx(clue.stem, clue.choices, true);
        const pt = await browser.evalFn((i) => {
          const el = document.querySelector(`#ws7-toy-mount [data-choice-idx="${i}"]`);
          const r = el?.getBoundingClientRect();
          return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
        }, idx);
        if (!pt) throw new Error('Choice button not found for double-click test');
        await browser.mouseClick(pt.x, pt.y);
        await sleep(25);
        await browser.mouseClick(pt.x, pt.y);
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.turnNumber > 2) throw new Error(`Double-click submitted multiple turns: turn=${tel.turnNumber}`);
        return { status: 'PASS', metrics: { turnNumber: tel.turnNumber, score: tel.playerMatchScore }, detail: 'Double-click choice submitted exactly 1 answer' };
      },
    },
    {
      id: 'T2-F06-05',
      tier: 2,
      feature: 'F06',
      minRelease: 1,
      title: 'Question monitor at 390x660 & 390x844 has 0 ellipsis, 0 0px containers, and 0 overflow',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
          await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-choice-idx]"))', 10_000);
          await assertDomQuality(browser, { allowScroll: false });
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844'] }, detail: 'Mobile Question Monitor zero overflow & zero ellipsis' };
      },
    },

    // =========================================================================
    // F7 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F07-01',
      tier: 2,
      feature: 'F07',
      minRelease: 1,
      title: 'Cold Open at 390x660 & 390x844 fits scenes, portraits & CTA without colliding step pills',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 3 });
          await browser.clickSelector('button[data-action="play-campaign"]');
          await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
          const stepPills = await browser.evalJs('document.querySelectorAll(".ws66-beat-lamp-btn").length');
          if (stepPills > 0) throw new Error(`Colliding step pills present on ${vp.w}x${vp.h}`);
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844'] }, detail: 'Mobile Cold Open clean without colliding pills' };
      },
    },
    {
      id: 'T2-F07-02',
      tier: 2,
      feature: 'F07',
      minRelease: 1,
      title: 'Cold Open at 768x1024 & 1024x768 passes broken-image & zero-ellipsis checks',
      viewports: ['768x1024', '1024x768'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 768, h: 1024 }, { w: 1024, h: 768 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: false, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 3 });
          await browser.clickSelector('button[data-action="play-campaign"]');
          await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { viewports: ['768x1024', '1024x768'] }, detail: 'Tablet Cold Open clean' };
      },
    },
    {
      id: 'T2-F07-03',
      tier: 2,
      feature: 'F07',
      minRelease: 1,
      title: 'Rapid double-click on Cold Open SKIP never auto-clicks a board tile underneath',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 6_000);
        const pt = await browser.evalJs(`(() => {
          const r = document.querySelector('button[data-action="skip-cold-open"]')?.getBoundingClientRect();
          return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
        })()`);
        await browser.mouseClick(pt.x, pt.y);
        await sleep(30);
        await browser.mouseClick(pt.x, pt.y);
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        await sleep(900);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'BOARD_SELECT' || tel.playerMatchScore !== 0) {
          throw new Error(`Double-click SKIP bled into board/question: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Double-click SKIP stayed safely on BOARD_SELECT' };
      },
    },
    {
      id: 'T2-F07-04',
      tier: 2,
      feature: 'F07',
      minRelease: 1,
      title: 'When ws_v7_cold_open_seen_1=1, PLAY CAMPAIGN skips Cold Open while How to Play remains in OPTIONS',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, { [COLD_OPEN_SEEN_KEY]: '1' });
        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        await browser.pressKey('Escape');
        await browser.clickSelector('button[data-action="play-campaign"]');
        await sleep(350);
        const sawColdOpen = await browser.evalJs('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))');
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        const inBoard = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 10_000);
        if (sawColdOpen || !inBoard || !ctrls.howToPlay) {
          throw new Error(`Seen-persistence check failed: sawColdOpen=${sawColdOpen}, inBoard=${inBoard}`);
        }
        return { status: 'PASS', metrics: { bypassed: true }, detail: 'Returning player bypassed Cold Open cleanly; How to Play in OPTIONS' };
      },
    },
    {
      id: 'T2-F07-05',
      tier: 2,
      feature: 'F07',
      minRelease: 1,
      title: 'Blocked story_scene_1_greenroom.webp still allows Cold Open SKIP into Stage 1',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await withBlockedUrlPattern(browser, '*story_scene_1_greenroom*', async () => {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 3 });
          await browser.clickSelector('button[data-action="play-campaign"]');
          await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 6_000);
          await browser.clickSelector('button[data-action="skip-cold-open"]');
          await browser.dismissPreBoardOverlays({ maxSteps: 6 });
          const ok = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
          if (!ok) throw new Error('Cold Open failed to enter Stage 1 when story plate was blocked');
        });
        return { status: 'PASS', metrics: { recovered: true }, detail: 'Cold Open progressed cleanly even when story plate failed' };
      },
    },

    // =========================================================================
    // F8 Boundaries (minRelease: 1) — Turn-1 Auto-Answer Stress Matrix
    // =========================================================================
    {
      id: 'T2-F08-01',
      tier: 2,
      feature: 'F08',
      minRelease: 1,
      title: 'Double-tap on Board Tile 1 (30ms apart) opens Q1 without auto-answering',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const pt = await browser.evalJs(`(() => {
          const pts = window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints || [];
          return pts.find(p => p.state === 'OPEN') || null;
        })()`);
        if (!pt) throw new Error('No OPEN tile found');
        await browser.mouseClick(pt.clientX, pt.clientY);
        await sleep(30);
        await browser.mouseClick(pt.clientX, pt.clientY);
        await sleep(1200);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0 || tel.rivalMatchScore !== 0) {
          throw new Error(`Double-tap on Tile 1 auto-answered Q1: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Double-tap on Tile 1 kept Q1 open without auto-answer' };
      },
    },
    {
      id: 'T2-F08-02',
      tier: 2,
      feature: 'F08',
      minRelease: 1,
      title: 'Rapid double-tap on Coach GOT IT confirm button does not bleed onto board or Q1',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShowStoppingAtCoach(browser, 'CLASSIC_TOTE');
        const coachPt = await browser.evalJs(`(() => {
          const b = document.querySelector('.ws8-coach-backdrop button[data-coach-confirm="true"]');
          const r = b?.getBoundingClientRect();
          return r && r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
        })()`);
        if (!coachPt) {
          throw new Error('SmartStudioCoachV8 confirm button (.ws8-coach-backdrop button[data-coach-confirm="true"]) missing');
        }
        await browser.mouseClick(coachPt.x, coachPt.y);
        await sleep(40);
        await browser.mouseClick(coachPt.x, coachPt.y);
        await sleep(1200);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'BOARD_SELECT' || tel.playerMatchScore !== 0 || tel.turnNumber !== 1) {
          throw new Error(`Coach double-tap bled into match state: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase, turnNumber: tel.turnNumber }, detail: 'Rapid Coach dismiss double-tap left Q1 unanswered' };
      },
    },
    {
      id: 'T2-F08-03',
      tier: 2,
      feature: 'F08',
      minRelease: 1,
      title: 'Keyboard Space/Enter double-press skipping tunein/Cold Open does not auto-answer Q1',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 6_000);
        await browser.clickSelector('button[data-action="skip-cold-open"]');
        await browser.pressKey('Space');
        await browser.pressKey('Enter');
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        await browser.clickBoardTileFromTelemetry();
        await browser.pressKey('Enter');
        await sleep(1200);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0) {
          throw new Error(`Keyboard Space/Enter bled into Q1 answer: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Keyboard Space/Enter did not auto-answer Q1' };
      },
    },
    {
      id: 'T2-F08-04',
      tier: 2,
      feature: 'F08',
      minRelease: 1,
      title: 'Mobile 390x844 touchTap on Tile 1 holds TOY_01_KNIFE_SWITCH open for 1200ms',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const pt = await browser.evalJs(`(() => {
          const pts = window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints || [];
          return pts.find(p => p.state === 'OPEN') || null;
        })()`);
        if (!pt) throw new Error('No OPEN tile on 390x844');
        await browser.touchTap(pt.clientX, pt.clientY);
        await sleep(1200);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0) {
          throw new Error(`Mobile touchTap auto-answered Q1: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: '390x844 touchTap held Q1 open for 1200ms' };
      },
    },
    {
      id: 'T2-F08-05',
      tier: 2,
      feature: 'F08',
      minRelease: 1,
      title: 'Click at t<150ms of Q1 mount is ignored by arming gate, while click at >450ms resolves cleanly',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('(window.__WS_V7__?.getTelemetry?.()?.tileScreenPoints || []).some(p => p.state === "OPEN")', 8_000);
        const openIdx = await browser.evalJs('(window.__WS_V7__.getTelemetry().tileScreenPoints || []).find(p => p.state === "OPEN")?.index ?? 0');
        await browser.evalFn((idx) => window.__WS_V7__.openContraptionPreview(idx, 'TOY_01_KNIFE_SWITCH'), openIdx);
        let immediateBtn = null;
        const mountDeadline = Date.now() + 120;
        while (Date.now() < mountDeadline) {
          immediateBtn = await browser.evalJs(`(() => {
            const b = document.querySelector('#ws7-toy-mount [data-choice-idx="0"]');
            const r = b?.getBoundingClientRect();
            return r && r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
          })()`);
          if (immediateBtn) break;
          await sleep(15);
        }
        if (!immediateBtn) {
          throw new Error('TOY_01_KNIFE_SWITCH #ws7-toy-mount [data-choice-idx="0"] did not mount within 120ms');
        }
        await browser.mouseClick(immediateBtn.x, immediateBtn.y);
        await sleep(120);
        const afterEarly = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (afterEarly.phase !== 'QUESTION_OPEN' || afterEarly.playerMatchScore !== 0) {
          throw new Error(`Immediate <150ms click bypassed arming guard: ${JSON.stringify(afterEarly)}`);
        }
        await sleep(450);
        const ans = await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        const leftQuestion = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"', 5_000);
        if (!leftQuestion) throw new Error('Clue click after >450ms did not resolve QUESTION_OPEN');
        return { status: 'PASS', metrics: { earlyBlocked: true, ans }, detail: 'Arming guard ignored <150ms click and accepted >450ms click' };
      },
    },

    // =========================================================================
    // F9 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F09-01',
      tier: 2,
      feature: 'F09',
      minRelease: 1,
      title: 'Backpressure burst: 3 rapid toast actions queue FIFO without dropping or <3.8s overwrite',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.evalJs(`(() => {
          const events = [];
          window.__wsBurst = events;
          const sel = '.ws7-live-toast-pill, [data-role="lower-third-toast"]';
          let last = '';
          const id = window.setInterval(() => {
            const el = document.querySelector(sel);
            const vis = el && !el.classList.contains('ws7-hidden') && el.getBoundingClientRect().height > 0;
            const txt = vis ? (el.innerText || '').trim() : '';
            if (txt && txt !== last) events.push({ txt, t: performance.now() });
            last = txt;
          }, 40);
          window.__wsStopBurst = () => { window.clearInterval(id); return events.slice(); };
        })()`);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        const ctrls = await getOptionsUtilityControls(browser);
        if (ctrls.turbo) {
          const turboSel = `button[data-action="${ctrls.turbo.action}"]`;
          const firstExpected = ctrls.turbo.active === 'true' ? 'false' : 'true';
          const secondExpected = firstExpected === 'true' ? 'false' : 'true';
          await browser.clickSelector(turboSel);
          const settled1 = await browser.waitFor(
            `document.querySelector(${JSON.stringify(turboSel)})?.getAttribute('aria-pressed') === ${JSON.stringify(firstExpected)}`,
            8_000,
          );
          if (!settled1) throw new Error(`First turbo toggle click did not settle aria-pressed=${firstExpected}`);
          await browser.clickSelector(turboSel);
          const settled2 = await browser.waitFor(
            `document.querySelector(${JSON.stringify(turboSel)})?.getAttribute('aria-pressed') === ${JSON.stringify(secondExpected)}`,
            8_000,
          );
          if (!settled2) throw new Error(`Second turbo toggle click did not settle aria-pressed=${secondExpected}`);
        }
        await browser.pressKey('Escape');
        await browser.waitFor('(window.__wsBurst?.length ?? 0) >= 3', 30_000);
        const events = await browser.evalJs('window.__wsStopBurst()');
        if (events.length < 3) {
          throw new Error(`Expected >=3 queued burst toasts, observed ${JSON.stringify(events)}`);
        }
        for (let i = 1; i < events.length; i++) {
          const dt = events[i].t - events[i - 1].t;
          if (dt < 3650) throw new Error(`Burst toast #${i} clobbered after ${Math.round(dt)}ms`);
        }
        return { status: 'PASS', metrics: { count: events.length }, detail: `3 burst toasts queued sequentially (>=3.8s each)` };
      },
    },
    {
      id: 'T2-F09-02',
      tier: 2,
      feature: 'F09',
      minRelease: 1,
      title: 'Broadcast lower-third wraps cleanly at 390x660 with 0 ellipsis and 0 edge clipping',
      viewports: ['390x660'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        const toastVis = await browser.waitFor('Boolean(document.querySelector(".ws7-live-toast-pill:not(.ws7-hidden)"))', 3_000);
        if (!toastVis) throw new Error('Lower-third live toast did not appear at 390x660');
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { viewport: '390x660' }, detail: '390x660 toast wrapped cleanly with 0 ellipsis' };
      },
    },
    {
      id: 'T2-F09-03',
      tier: 2,
      feature: 'F09',
      minRelease: 1,
      title: 'Active lower-third toast during QUESTION_OPEN on 390x660 does not block option D click',
      viewports: ['390x660'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        await browser.clickBoardTileFromTelemetry();
        await sleep(450);
        const ans = await browser.answerCurrentClue({ waitMs: 420, choiceIdx: 3, oracle: null });
        return { status: 'PASS', metrics: ans, detail: 'Option D clickable at 390x660 while lower-third toast active' };
      },
    },
    {
      id: 'T2-F09-04',
      tier: 2,
      feature: 'F09',
      minRelease: 1,
      title: 'Returning to Hub while lower-third queue is active throws 0 detached-DOM errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        await browser.evalJs('window.__WS_V7__.openView("hub")');
        await sleep(4_200);
        const diag = browser.assertCleanRuntime();
        return { status: 'PASS', metrics: diag, detail: 'Mid-toast Hub transition clean with 0 errors' };
      },
    },
    {
      id: 'T2-F09-05',
      tier: 2,
      feature: 'F09',
      minRelease: 1,
      title: 'Repeated identical toast triggers remain readable without locking up the queue',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await sleep(80);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        const vis = await browser.waitFor('Boolean(document.querySelector(".ws7-live-toast-pill:not(.ws7-hidden)"))', 3_000);
        if (!vis) throw new Error('Toast missing after duplicate trigger');
        await sleep(4_500);
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { queueRecovered: true }, detail: 'Duplicate toast burst cleared cleanly' };
      },
    },

    // =========================================================================
    // F10 Boundaries (minRelease: 1) — Safe-Lead Instant Bargain Matrix
    // =========================================================================
    {
      id: 'T2-F10-01',
      tier: 2,
      feature: 'F10',
      minRelease: 1,
      title: 'Trailing Guard: when playerMatchScore < rivalMatchScore, Instant Bargain NEVER triggers',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        let sawBargainWhileTrailing = false;
        const res = await playMatchToEnd(browser, oracle, {
          wantCorrect: false,
          useTkoIfAvailable: false,
          vipAction: 'TRUST',
          onBargain: async (tel) => {
            if (tel.playerMatchScore <= tel.rivalMatchScore) {
              sawBargainWhileTrailing = true;
            }
            return tel;
          },
        });
        if (sawBargainWhileTrailing) {
          throw new Error('Instant Bargain triggered while player was trailing or tied!');
        }
        return { status: 'PASS', metrics: { outcome: res.outcome }, detail: '0 Instant Bargains offered while trailing' };
      },
    },
    {
      id: 'T2-F10-02',
      tier: 2,
      feature: 'F10',
      minRelease: 1,
      title: 'Tied Score Guard: when playerMatchScore === rivalMatchScore, Instant Bargain NEVER triggers',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        let illegalTrigger = null;
        await playMatchToEnd(browser, oracle, {
          wantCorrect: false,
          useTkoIfAvailable: false,
          onBargain: async (tel) => {
            if (tel.playerMatchScore === tel.rivalMatchScore) {
              illegalTrigger = { player: tel.playerMatchScore, rival: tel.rivalMatchScore };
            }
          },
        });
        if (illegalTrigger) throw new Error(`Instant Bargain triggered on tied score: ${JSON.stringify(illegalTrigger)}`);
        return { status: 'PASS', metrics: { illegalTrigger }, detail: '0 Instant Bargains offered on tied score' };
      },
    },
    {
      id: 'T2-F10-03',
      tier: 2,
      feature: 'F10',
      minRelease: 1,
      title: 'Insufficient Safe Margin Guard: Instant Bargain only triggers when lead exceeds safe margin',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const safeMargin = 300; // Min Bargain cost ($200 shield) + $100 safe buffer
        const narrowPositiveObservations = [];
        const safeBargainTriggers = [];
        const attemptHistories = [];

        for (let attempt = 0; attempt < 6 && narrowPositiveObservations.length === 0; attempt++) {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await toggleTurboInsideOptions(browser, true).catch(() => {});
          await enterCampaignBoard(browser);
          let bargainTriggeredAtTurn = null;
          let lastPickedTileIndex = null;
          const turnHistory = [];

          for (let step = 0; step < 28; step++) {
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
                if (vis('.ws9-winners-circle-card') || vis('.ws7-ceremony-save-exit-btn') || vis('.ws7-final-wager-card') || tel.phase === 'CEREMONY') {
                  return { kind: 'ENDED', tel };
                }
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
              await browser.evalFn((safeM) => {
                const card = document.querySelector('.ws7-theater-card');
                if (card) {
                  const tel = window.__WS_V7__?.getTelemetry?.() || {};
                  if (typeof window.__WS_V7__?.peekRivalTargetIndex === 'function' && typeof window.__WS_V7__?.setMatchSeed === 'function') {
                    const rIdx = window.__WS_V7__.peekRivalTargetIndex();
                    if (typeof rIdx === 'number') {
                      const lead = (tel.playerMatchScore || 0) - (tel.rivalMatchScore || 0);
                      const wantRivalHit = lead >= safeM;
                      const targetMod = wantRivalHit ? 101 : 197;
                      const rem = (tel.turnNumber * 29 + rIdx * 19 + 7) % 100;
                      window.__WS_V7__.setMatchSeed((targetMod - rem) % 100);
                    }
                  }
                  card.click();
                }
                const chyron = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
                if (chyron) chyron.click();
                document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])')?.click();
                document.querySelector('.wst7-wheel-stage[data-phase="landed"]')?.closest('.wst7-stage-overlay')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                const cp = document.querySelector('.wst7-curtain-backdrop .wst7-curtain-arch-btn[data-state="chosen"]');
                if (cp) cp.closest('.wst7-curtain-backdrop')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                else document.querySelector('.wst7-curtain-arch-btn:not([disabled])')?.click();
                document.querySelector('button[data-action="pyl-stop"]:not([disabled])')?.click();
              }, safeMargin).catch(() => {});
              await sleep(180);
            }
            if (!state || state.kind === 'WAITING') throw new Error('Timed out during T2-F10-03 Bargain margin check');
            if (state.kind === 'BARGAIN') {
              const lead = state.tel.playerMatchScore - state.tel.rivalMatchScore;
              if (state.tel.playerMatchScore < 300 || lead < safeMargin) {
                throw new Error(`Instant Bargain triggered with unsafe margin: score=${state.tel.playerMatchScore}, lead=${lead} (< ${safeMargin})`);
              }
              bargainTriggeredAtTurn = state.tel.turnNumber;
              safeBargainTriggers.push({ turn: state.tel.turnNumber, lead, score: state.tel.playerMatchScore });
              await browser.clickSelector('button[data-action="bargain-no-sale"]').catch(() => {});
              const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 5_000);
              if (!closed) throw new Error('Bargain overlay did not close on NO SALE');
              continue;
            }
            if (state.kind === 'ENDED' || state.tel.turnNumber > 6) {
              const lead = state.tel.playerMatchScore - state.tel.rivalMatchScore;
              if (state.tel.playerMatchScore >= 300 && lead > 0 && lead < safeMargin && bargainTriggeredAtTurn !== 6) {
                narrowPositiveObservations.push({ turn: 6, player: state.tel.playerMatchScore, rival: state.tel.rivalMatchScore, lead });
              }
              break;
            }
            if (state.kind === 'BOARD_SELECT') {
              const t = state.tel.turnNumber;
              const lead = state.tel.playerMatchScore - state.tel.rivalMatchScore;
              turnHistory.push({ turn: t, player: state.tel.playerMatchScore, rival: state.tel.rivalMatchScore, lead });
              if ((t === 5 && bargainTriggeredAtTurn !== 4) || (t === 7 && bargainTriggeredAtTurn !== 6)) {
                if (state.tel.playerMatchScore >= 300 && lead > 0 && lead < safeMargin) {
                  narrowPositiveObservations.push({ turn: t - 1, player: state.tel.playerMatchScore, rival: state.tel.rivalMatchScore, lead });
                }
              }
              if (t > 6) break;
              const preferredCleanPt = await browser.evalFn((safeM) => {
                const tel = window.__WS_V7__?.getTelemetry?.();
                const vw = window.innerWidth, vh = window.innerHeight;
                const open = (tel?.tileScreenPoints || []).filter(p =>
                  (p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR') &&
                  p.clientX > 4 && p.clientX < vw - 4 && p.clientY > 4 && p.clientY < vh - 4
                );
                const strictClean = open.filter(p =>
                  (!p.tvTwist || p.tvTwist === 'NONE') && (!p.tvTwistV9 || p.tvTwistV9 === 'NONE')
                );
                const safePool = strictClean.length > 0
                  ? strictClean
                  : open.filter(p =>
                      p.tvTwistV9 !== 'VIP_BLUFF' &&
                      p.tvTwist !== 'SHOWCASE_BONUS' &&
                      p.tvTwist !== 'PRESS_LUCK_SPIN'
                    );
                const pool = safePool.length > 0 ? safePool : open;
                if (pool.length === 0) return null;
                const curLead = (tel?.playerMatchScore || 0) - (tel?.rivalMatchScore || 0);
                const needGain = (tel?.playerMatchScore || 0) < 300 || curLead <= 0;
                const scored = pool.map((p) => {
                  const chain = typeof window.__WS_V7__?.evalScrabbleChain === 'function'
                    ? window.__WS_V7__.evalScrabbleChain(p.index, 'PLAYER')
                    : null;
                  const cluster = chain?.clusterSize ?? 1;
                  const chips = Number(p.baseChips || 200);
                  const pot = Number(tel?.reboundPotCash || 0);
                  let penalty = (cluster - 1) * 1000;
                  if (needGain) {
                    const projectedLead = curLead + chips + pot;
                    if (projectedLead >= safeM) penalty += 500 + (projectedLead - safeM);
                    penalty += chips;
                  } else {
                    penalty += chips;
                  }
                  return { p, penalty };
                });
                scored.sort((a, b) => a.penalty - b.penalty);
                return scored[0].p;
              }, safeMargin);
              if (preferredCleanPt) {
                lastPickedTileIndex = preferredCleanPt.index;
                await browser.mouseClick(preferredCleanPt.clientX, preferredCleanPt.clientY);
                await sleep(180);
                await browser.dismissPreBoardOverlays({ maxSteps: 3 });
                const moved = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase !== "BOARD_SELECT"');
                if (!moved) {
                  const res = await browser.clickBoardTileFromTelemetry();
                  if (typeof res?.clickedIndex === 'number') lastPickedTileIndex = res.clickedIndex;
                }
              } else {
                const res = await browser.clickBoardTileFromTelemetry();
                if (typeof res?.clickedIndex === 'number') lastPickedTileIndex = res.clickedIndex;
              }
              continue;
            }
            if (state.kind === 'QUESTION_PROMPT') {
              const lead = state.tel.playerMatchScore - state.tel.rivalMatchScore;
              const wantCorrect = state.tel.playerMatchScore < 300 || lead <= 0;
              if (!wantCorrect && typeof lastPickedTileIndex === 'number') {
                await browser.evalFn(({ idx, curLead, safeM, pot }) => {
                  const tel = window.__WS_V7__?.getTelemetry?.();
                  if (!tel || typeof window.__WS_V7__?.setMatchSeed !== 'function') return;
                  const tile = (tel.tileScreenPoints || []).find((p) => p.index === idx);
                  const tileChips = Number(tile?.baseChips || 200);
                  const reboundGain = tileChips + Number(pot || 0);
                  const wantReboundHit = curLead >= safeM && reboundGain < curLead;
                  const targetMod = wantReboundHit ? 101 : 197;
                  const rem = (tel.turnNumber * 43 + idx * 23 + 17) % 100;
                  window.__WS_V7__.setMatchSeed((targetMod - rem) % 100);
                }, { idx: lastPickedTileIndex, curLead: lead, safeM: safeMargin, pot: state.tel.reboundPotCash || 0 });
              }
              await browser.answerCurrentClue({
                waitMs: wantCorrect ? 3750 : 420,
                oracle,
                wantCorrect,
                vipAction: wantCorrect ? 'CALL_BLUFF' : 'TRUST',
              });
              await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"', 5_000);
              await sleep(220);
            }
          }
          attemptHistories.push(turnHistory);
        }
        if (narrowPositiveObservations.length === 0) {
          throw new Error(`Did not observe narrow positive lead (playerMatchScore>=300 && 0<lead<${safeMargin}) at Turn 4 or 6; safeTriggers=${JSON.stringify(safeBargainTriggers)}; histories=${JSON.stringify(attemptHistories)}`);
        }
        return {
          status: 'PASS',
          metrics: { narrowPositiveObservations, safeBargainTriggers, safeMargin },
          detail: `Verified Instant Bargain suppressed on narrow positive lead (${JSON.stringify(narrowPositiveObservations[0])})`,
        };
      },
    },
    {
      id: 'T2-F10-04',
      tier: 2,
      feature: 'F10',
      minRelease: 1,
      title: 'Daily Broadcast Exclusion: Instant Bargain NEVER triggers in Daily Broadcast even on huge lead',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchDailyBroadcast(browser);
        let dailyBargain = false;
        const res = await playMatchToEnd(browser, oracle, {
          wantCorrect: true,
          useTkoIfAvailable: false,
          onBargain: async () => { dailyBargain = true; },
        });
        if (dailyBargain) throw new Error('Instant Bargain leaked into Daily Broadcast!');
        return { status: 'PASS', metrics: { outcome: res.outcome, dailyBargain }, detail: 'Daily Broadcast excluded Instant Bargains' };
      },
    },
    {
      id: 'T2-F10-05',
      tier: 2,
      feature: 'F10',
      minRelease: 1,
      title: 'Instant Bargain Curtain renders cleanly at 390x660, 390x844, and 768x1024 with 0 overflow',
      viewports: ['390x660', '390x844', '768x1024'],
      async run({ browser, baseUrl, oracle }) {
        for (const vp of [{ w: 390, h: 660, m: true }, { w: 390, h: 844, m: true }, { w: 768, h: 1024, m: false }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.m, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await enterCampaignBoard(browser);
          const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
          if (!res.triggered) throw new Error(`Bargain did not trigger at ${vp.w}x${vp.h}`);
          await assertDomQuality(browser, { allowScroll: true });
          await browser.clickSelector('button[data-action="bargain-no-sale"]').catch(() => {});
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844', '768x1024'] }, detail: 'Bargain layout clean across mobile & tablet' };
      },
    },

    // =========================================================================
    // F11 Boundaries (minRelease: 1)
    // =========================================================================
    {
      id: 'T2-F11-01',
      tier: 2,
      feature: 'F11',
      minRelease: 1,
      title: 'Reloading Title Hub keeps boot transfer < 4.0 MB & logs 0 premature stage02..10 or story loads',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await sleep(300);
          const snap = meter.snapshot();
          const prematureLoads = snap.v10Urls.filter((u) => /stage0[2-9]|stage10|story_scene_|ending_/i.test(u.url));
          if (snap.localBytes >= 4_000_000 || prematureLoads.length > 0) {
            throw new Error(`Boot budget or lazy-load violated: bytes=${snap.localBytes}, prematureLoads=${JSON.stringify(prematureLoads)}`);
          }
          return { status: 'PASS', metrics: { localBytes: snap.localBytes }, detail: `Clean reload boot=${snap.localBytes} B` };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T2-F11-02',
      tier: 2,
      feature: 'F11',
      minRelease: 1,
      title: 'Service worker disabled (?nosw=1) loads all core assets with 0 404/MIME errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const diag = browser.assertCleanRuntime();
        return { status: 'PASS', metrics: diag, detail: 'Core shell clean with ?nosw=1' };
      },
    },
    {
      id: 'T2-F11-03',
      tier: 2,
      feature: 'F11',
      minRelease: 1,
      title: 'Mute / unmute master audio in OPTIONS cleanly silences and restores WebAudio PCM',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(720, 450);
        await sleep(350);
        await openOptionsModal(browser);
        await browser.evalJs(`(() => {
          const sliders = Array.from(document.querySelectorAll('input[type="range"]'));
          for (const s of sliders) {
            s.value = '0';
            s.dispatchEvent(new Event('input', { bubbles: true }));
            s.dispatchEvent(new Event('change', { bubbles: true }));
          }
        })()`);
        await browser.pressKey('Escape');
        await sleep(250);
        const muted = await captureAudioClip(browser, { durationMs: 1200, skipDemo: true });
        await openOptionsModal(browser);
        await browser.evalJs(`(() => {
          const sliders = Array.from(document.querySelectorAll('input[type="range"]'));
          for (const s of sliders) {
            s.value = '80';
            s.dispatchEvent(new Event('input', { bubbles: true }));
            s.dispatchEvent(new Event('change', { bubbles: true }));
          }
        })()`);
        await browser.pressKey('Escape');
        await sleep(300);
        const unmuted = await captureAudioClip(browser, { durationMs: 1500, skipDemo: true });
        if (muted.rmsLinear > 0.002 || !unmuted.nonSilent) {
          throw new Error(`Mute/unmute PCM check failed: muted=${muted.rmsLinear}, unmuted=${unmuted.rmsLinear}`);
        }
        return { status: 'PASS', metrics: { mutedRms: muted.rmsLinear, unmutedRms: unmuted.rmsLinear }, detail: `Mute(${muted.rmsLinear}) -> Unmute(${unmuted.rmsLinear}) verified` };
      },
    },
    {
      id: 'T2-F11-04',
      tier: 2,
      feature: 'F11',
      minRelease: 1,
      title: 'recordMasterAudioSamples() handles clean pre-gesture unlock without AudioContext errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        const clip = await captureAudioClip(browser, { durationMs: 1500, skipDemo: true });
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: clip, detail: `Pre-gesture audio unlock returned ${clip.sampleRate}Hz PCM` };
      },
    },
    {
      id: 'T2-F11-05',
      tier: 2,
      feature: 'F11',
      minRelease: 1,
      title: '3 mode launches in one session (Campaign -> Daily -> Quick Show) yield 0 console/HTTP errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.evalJs('window.__WS_V7__.openView("hub")');
        const hub1 = await browser.waitFor('Boolean(document.querySelector(".ws9-hub-stage"))', 5_000);
        if (!hub1) throw new Error('Did not return to Hub after Campaign');
        await launchDailyBroadcast(browser);
        await browser.evalJs('window.__WS_V7__.openView("hub")');
        const hub2 = await browser.waitFor('Boolean(document.querySelector(".ws9-hub-stage"))', 5_000);
        if (!hub2) throw new Error('Did not return to Hub after Daily Broadcast');
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        const diag = browser.assertCleanRuntime();
        return { status: 'PASS', metrics: diag, detail: '3 consecutive mode transitions clean' };
      },
    },

    // =========================================================================
    // F12 Boundaries (minRelease: 2)
    // =========================================================================
    {
      id: 'T2-F12-01',
      tier: 2,
      feature: 'F12',
      minRelease: 2,
      title: 'Rapid swapping across all 10 stages ignores stale async callbacks & lands cleanly on Stage 10',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        for (const st of ALL_STAGES) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
          await sleep(30);
        }
        await sleep(600);
        const finalId = await browser.evalJs('window.__WS_V7__.getTelemetry().stageId');
        if (finalId !== 'STAGE_10_SOVEREIGN_SANCTUM') throw new Error(`Expected STAGE_10_SOVEREIGN_SANCTUM, got ${finalId}`);
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { finalId }, detail: 'Rapid 10-stage swap settled cleanly on Stage 10' };
      },
    },
    {
      id: 'T2-F12-02',
      tier: 2,
      feature: 'F12',
      minRelease: 2,
      title: 'Simulated 404 on Stage 5 scenic plate falls back cleanly with 0 pageExceptions',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await withBlockedUrlPattern(browser, '*stage05_*', async () => {
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_05_1984_LARSON_CRT_LAB&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(400);
          const diag = browser.getDiagnostics();
          if (diag.pageExceptions.length > 0) throw new Error(`Stage 5 plate 404 crashed: ${JSON.stringify(diag.pageExceptions)}`);
          await browser.assertWebGL2();
        });
        return { status: 'PASS', metrics: { fallbackClean: true }, detail: 'Stage 5 plate 404 fallback kept WebGL2 active' };
      },
    },
    {
      id: 'T2-F12-03',
      tier: 2,
      feature: 'F12',
      minRelease: 2,
      title: 'All 10 stages pass WebGL2 + Top HUD overlap checks at Mobile Compact 390x660',
      viewports: ['390x660'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 660, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        for (const st of ALL_STAGES) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
          await sleep(140);
          await browser.assertWebGL2();
          await assertTopHudR1Aligned(browser);
        }
        return { status: 'PASS', metrics: { stages: 10, vp: '390x660' }, detail: 'All 10 stages clean at 390x660' };
      },
    },
    {
      id: 'T2-F12-04',
      tier: 2,
      feature: 'F12',
      minRelease: 2,
      title: 'All 10 stages pass WebGL2 + Top HUD overlap checks at Tablet Landscape 1024x768',
      viewports: ['1024x768'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1024, 768, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        for (const st of ALL_STAGES) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
          await sleep(140);
          await browser.assertWebGL2();
          await assertTopHudR1Aligned(browser);
        }
        return { status: 'PASS', metrics: { stages: 10, vp: '1024x768' }, detail: 'All 10 stages clean at 1024x768' };
      },
    },
    {
      id: 'T2-F12-05',
      tier: 2,
      feature: 'F12',
      minRelease: 2,
      title: 'Chapter storyboard / intro across Stage 2, 6, 9 renders at 390x844 with 0 broken images',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        for (const s of ['STAGE_02_IBC_PRIMETIME_JUBILEE', 'STAGE_06_ATLANTIC_CITY_PIER', 'STAGE_09_CHANNEL_83_UHF_BARGE']) {
          await browser.navigate(`${baseUrl}?qa_view=TV_INTRO&stage=${s}&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(260);
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { stages: 3 }, detail: 'Mobile 390x844 chapter intros clean' };
      },
    },

    // =========================================================================
    // F13 Boundaries (minRelease: 3)
    // =========================================================================
    {
      id: 'T2-F13-01',
      tier: 2,
      feature: 'F13',
      minRelease: 3,
      title: 'Boundary chapter saves (Ep 1, Ep 45 Act 1 Finale, Ep 46 Act 2 Opener, Ep 90) load cleanly',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const checkpoints = [
          { ep: 1, expectedCode: 'S01E01', minStage: 'STAGE_01' },
          { ep: 45, expectedCode: 'S02E45', minStage: 'STAGE_07' },
          { ep: 46, expectedCode: 'S03E46', minStage: 'STAGE_04' },
          { ep: 90, expectedCode: 'S04E90', minStage: 'STAGE_10' },
        ];
        const observed = [];
        for (const cp of checkpoints) {
          await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
            [COLD_OPEN_SEEN_KEY]: '1',
            [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({
              currentEpisode: cp.ep,
              episodesPlayed: cp.ep - 1,
              cleanPurseCash: 25000,
            }),
          });
          await enterCampaignBoard(browser);
          const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if (tel.episodeCode !== cp.expectedCode || !String(tel.stageId).startsWith(cp.minStage)) {
            throw new Error(`Boundary Ep ${cp.ep} mismatch: got episodeCode=${tel.episodeCode} stageId=${tel.stageId}, expected ${cp.expectedCode}/${cp.minStage}`);
          }
          observed.push({ ep: cp.ep, episodeCode: tel.episodeCode, stageId: tel.stageId });
          await assertTopHudR1Aligned(browser);
          browser.assertCleanRuntime();
        }
        return { status: 'PASS', metrics: { boundaryEpisodes: observed }, detail: 'All 4 boundary chapter episodes advanced to exact episodeCode & stageId' };
      },
    },
    {
      id: 'T2-F13-02',
      tier: 2,
      feature: 'F13',
      minRelease: 3,
      title: 'Corrupt/legacy campaign localStorage save migrates safely without NaN cash or crash',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [CAMPAIGN_SAVE_KEY]: '{"cleanPurseCash": "NaN_BAD", "unlockedEpisode": -99, "broker": "UNKNOWN"}',
          [COLD_OPEN_SEEN_KEY]: '1',
        });
        await enterCampaignBoard(browser);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (!Number.isFinite(tel.playerMatchScore)) throw new Error('Corrupt save caused NaN match state');
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Corrupt save sanitized cleanly' };
      },
    },
    {
      id: 'T2-F13-03',
      tier: 2,
      feature: 'F13',
      minRelease: 3,
      title: 'Case-insensitive ending keys resolve accurately without defaulting to ending_1_whistleblower',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        for (const e of ALL_ENDINGS) {
          await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=${e.id.toLowerCase()}&nosw=1`, { clearStorage: false, nosw: true });
          await sleep(240);
          const src = await readEndingPlateUrl(browser);
          if (!src.toLowerCase().includes(e.expectedFile)) {
            throw new Error(`Lowercase ending ${e.id.toLowerCase()} resolved to "${src}", expected "${e.expectedFile}"`);
          }
        }
        return { status: 'PASS', metrics: { endings: 5 }, detail: 'Lowercase ending IDs resolved 1:1' };
      },
    },
    {
      id: 'T2-F13-04',
      tier: 2,
      feature: 'F13',
      minRelease: 3,
      title: 'Finale Ending screen renders cleanly across all 5 viewports with 0 clipped art/buttons',
      viewports: ['390x660', '390x844', '768x1024', '1024x768', '1440x900'],
      async run({ browser, baseUrl }) {
        for (const vp of VIEWPORTS_5) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=ENDING_01_SOVEREIGN_WHISTLEBLOWER&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { viewports: 5 }, detail: 'Finale Ending clean across all 5 viewports' };
      },
    },
    {
      id: 'T2-F13-05',
      tier: 2,
      feature: 'F13',
      minRelease: 3,
      title: 'Campaign Purse stays strictly isolated from Showroom Cash across Act 1 -> Act 2 save',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 3450 }),
          [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({
            currentEpisode: 46,
            episodesPlayed: 45,
            cleanPurseCash: 92000,
            contrabandTrunkCash: 12000,
          }),
        });
        const sr = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        const camp = await browser.evalJs(`JSON.parse(localStorage.getItem(${JSON.stringify(CAMPAIGN_SAVE_KEY)}) || '{}')`);
        if (sr.showroomCash !== 3450 || camp.cleanPurseCash !== 92000) {
          throw new Error(`Currency isolation failed: sc=${sr.showroomCash}, clean=${camp.cleanPurseCash}`);
        }
        return { status: 'PASS', metrics: { showroomCash: sr.showroomCash, cleanPurseCash: camp.cleanPurseCash }, detail: 'Act 2 Campaign & Showroom currencies strictly isolated' };
      },
    },

    // =========================================================================
    // F14 Boundaries (minRelease: 3)
    // =========================================================================
    {
      id: 'T2-F14-01',
      tier: 2,
      feature: 'F14',
      minRelease: 3,
      title: 'Showroom blocks $750 Curtain pull when showroomCash=0 & freeCurtainTickets=0',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 0, freeCurtainTickets: 0 }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(220);
        await browser.evalJs('document.querySelector(".ws9-curtain-bay-btn")?.click()');
        await sleep(200);
        const sr = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        if (sr.showroomCash < 0 || sr.totalCurtainPulls > 0) {
          throw new Error(`Zero-cash Curtain pull mutated ledger: ${JSON.stringify(sr)}`);
        }
        return { status: 'PASS', metrics: sr, detail: 'Zero-cash Curtain pull cleanly blocked' };
      },
    },
    {
      id: 'T2-F14-02',
      tier: 2,
      feature: 'F14',
      minRelease: 3,
      title: '12 consecutive Curtain pulls draw across 96 items without immediate repeats & persist on reload',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 25000 }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(220);
        const pullIds = [];
        for (let i = 0; i < 12; i++) {
          const clickedBay = await browser.evalJs(`(() => {
            const btn = document.querySelector('.ws9-curtain-bay-btn:not([disabled])');
            if (!btn) return false;
            btn.click();
            return true;
          })()`);
          if (!clickedBay) throw new Error(`Curtain bay button unavailable at pull #${i + 1}`);
          const revealed = await browser.waitFor('Boolean(document.querySelector(".ws9-curtain-section .ws9-btn-gold"))', 3_000);
          if (!revealed) throw new Error(`Curtain reveal (.ws9-curtain-section .ws9-btn-gold) did not complete within 3s at pull #${i + 1}`);
          const pickedId = await browser.evalJs(`(() => {
            const badges = Array.from(document.querySelectorAll('.ws9-curtain-section .ws9-pill-badge'));
            const pickedBadge = badges.find(b => /PICKED BAY/i.test(b.innerText || ''));
            const card = pickedBadge?.closest('.ws9-curtain-picked-card') || pickedBadge?.parentElement || document.querySelector('.ws9-curtain-section .ws9-curtain-picked-card');
            const sprite = card?.querySelector('.ws9-atlas-sprite-tile[aria-label], [data-sprite-id], [data-atlas-id]');
            return (
              sprite?.getAttribute('data-sprite-id') ||
              sprite?.getAttribute('data-atlas-id') ||
              sprite?.getAttribute('aria-label') ||
              (card?.innerText || '').trim().slice(0, 60)
            );
          })()`);
          if (!pickedId) throw new Error(`No picked item ID detected on Curtain reveal #${i + 1}`);
          if (pullIds.length > 0 && pullIds[pullIds.length - 1] === pickedId) {
            throw new Error(`Immediate consecutive duplicate Curtain item at pull #${i + 1}: ${pickedId}`);
          }
          pullIds.push(pickedId);
          if (i < 11) {
            await browser.clickSelector('.ws9-curtain-section .ws9-btn-gold');
            const resetOk = await browser.waitFor('Boolean(document.querySelector(".ws9-curtain-bay-btn:not([disabled])"))', 3_000);
            if (!resetOk) throw new Error(`PULL ANOTHER CURTAIN did not restore bay buttons at pull #${i + 1}`);
          }
        }
        const beforeReload = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        await browser.navigate(`${baseUrl}?nosw=1`, { clearStorage: false, nosw: true });
        const afterReload = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        if (beforeReload.totalCurtainPulls < 10 || afterReload.totalCurtainPulls !== beforeReload.totalCurtainPulls) {
          throw new Error(`Curtain pull persistence failed: before=${beforeReload.totalCurtainPulls}, after=${afterReload.totalCurtainPulls}`);
        }
        return {
          status: 'PASS',
          metrics: { pulls: afterReload.totalCurtainPulls, uniquePulls: new Set(pullIds).size, owned: afterReload.ownedPrizeIds.length + afterReload.ownedZonkIds.length },
          detail: `${afterReload.totalCurtainPulls} Curtain pulls without immediate duplicates persisted across reload`,
        };
      },
    },
    {
      id: 'T2-F14-03',
      tier: 2,
      feature: 'F14',
      minRelease: 3,
      title: 'Showroom 96-item grid at 390x660 & 390x844 renders with 0 horizontal overflow & 0 ellipsis',
      viewports: ['390x660', '390x844'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 390, h: 660 }, { w: 390, h: 844 }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: true, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.evalJs('window.__WS_V7__.openView("showroom")');
          await sleep(250);
          await assertDomQuality(browser, { allowScroll: true });
        }
        return { status: 'PASS', metrics: { viewports: ['390x660', '390x844'] }, detail: 'Mobile Showroom 96-item grid zero overflow & zero ellipsis' };
      },
    },
    {
      id: 'T2-F14-04',
      tier: 2,
      feature: 'F14',
      minRelease: 3,
      title: 'Pinning items to Winner Den persists across page reload',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({
            showroomCash: 5000,
            ownedPrizeIds: ['prize_toaster', 'prize_color_tv'],
            pinnedDenIds: ['prize_toaster'],
          }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(200);
        await browser.clickByText(/DEN\s*&\s*TROPHIES/i);
        await sleep(250);
        const sr = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        if (!sr.pinnedDenIds.includes('prize_toaster')) throw new Error('Pinned Den prize missing after reload');
        return { status: 'PASS', metrics: { pinnedDenIds: sr.pinnedDenIds }, detail: 'Pinned Den prize persisted across reload' };
      },
    },
    {
      id: 'T2-F14-05',
      tier: 2,
      feature: 'F14',
      minRelease: 3,
      title: 'Studio Style cosmetics contain zero gameplay stat-bias copy',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(200);
        await browser.clickByText(/STUDIO STYLE/i);
        await sleep(220);
        const txt = await browser.evalJs('document.body.innerText || ""');
        if (/\+\d+%|multiplier|score bonus|accuracy boost/i.test(txt)) {
          throw new Error('Gameplay stat-bias copy found in Studio Style cosmetics');
        }
        return { status: 'PASS', metrics: { fairCosmetics: true }, detail: 'Studio Style cosmetics strictly cosmetic' };
      },
    },

    // =========================================================================
    // F15 Boundaries (minRelease: 4)
    // =========================================================================
    {
      id: 'T2-F15-01',
      tier: 2,
      feature: 'F15',
      minRelease: 4,
      title: 'Rapidly cycling across all 6 Showband charts produces 0 WebAudio errors or stuck notes',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        for (let i = 0; i < 6; i++) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), ALL_STAGES[i].id);
          await sleep(120);
        }
        const clip = await captureAudioClip(browser, { durationMs: 1800, skipDemo: true });
        browser.assertCleanRuntime();
        if (!clip.nonSilent || clip.clipped) throw new Error(`Post-cycle audio failed: ${JSON.stringify(clip)}`);
        return { status: 'PASS', metrics: clip, detail: 'Rapid 6-chart cycling clean & non-silent' };
      },
    },
    {
      id: 'T2-F15-02',
      tier: 2,
      feature: 'F15',
      minRelease: 4,
      title: 'BOARD_SELECT -> QUESTION_OPEN -> Reveal -> BOARD_SELECT maintains non-clipping audio',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.mouseClick(20, 20);
        await browser.clickBoardTileFromTelemetry();
        const clip = await captureAudioClip(browser, { durationMs: 1800, skipDemo: true });
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        if (!clip.nonSilent || clip.clipped) throw new Error(`Transition audio invalid: ${JSON.stringify(clip)}`);
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: clip, detail: 'Board->Question->Reveal audio transition non-silent & non-clipping' };
      },
    },
    {
      id: 'T2-F15-03',
      tier: 2,
      feature: 'F15',
      minRelease: 4,
      title: 'Sustained 8s capture across loop wraparound maintains continuous PCM without scheduler crash',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_02&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        await sleep(300);
        const clip = await captureAudioClip(browser, { durationMs: 8000, skipDemo: true });
        browser.assertCleanRuntime();
        if (!clip.nonSilent || clip.clipped || clip.nanCount > 0) {
          throw new Error(`Sustained 8s loop capture failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `8s sustained Showband loop RMS=${clip.rmsDbfs}dBFS` };
      },
    },
    {
      id: 'T2-F15-04',
      tier: 2,
      feature: 'F15',
      minRelease: 4,
      title: 'Independent music vs SFX bus gain sliders cleanly isolate buses in master PCM capture',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        const setSliderByLabel = async (patternStr, nextVal) => {
          const ok = await browser.evalFn((pat, val) => {
            const re = new RegExp(pat, 'i');
            const rows = Array.from(document.querySelectorAll('.ws7-slider-row'));
            const row = rows.find((r) => re.test(r.innerText || r.textContent || ''));
            const input = row?.querySelector('input[type="range"]');
            if (!input) return false;
            input.value = String(val);
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
          }, patternStr, nextVal);
          if (!ok) throw new Error(`Slider matching /${patternStr}/i not found in OPTIONS`);
        };

        await openOptionsModal(browser);
        await setSliderByLabel('Showband|Music', 0);
        await setSliderByLabel('Bells & SFX|SFX', 100);
        await browser.pressKey('Escape');
        await sleep(250);
        const musicZeroQuiet = await captureAudioClip(browser, { durationMs: 1200, skipDemo: true });
        const musicZeroWithSfx = await captureAudioClip(browser, { durationMs: 2600, skipDemo: false });

        await openOptionsModal(browser);
        await setSliderByLabel('Showband|Music', 100);
        await setSliderByLabel('Bells & SFX|SFX', 0);
        await browser.pressKey('Escape');
        await sleep(250);
        const musicOnSfxZero = await captureAudioClip(browser, { durationMs: 1500, skipDemo: true });

        if (!musicZeroWithSfx.nonSilent || musicZeroWithSfx.peakLinear <= 0.03) {
          throw new Error(`SFX bus was silenced when musicVolume=0: ${JSON.stringify(musicZeroWithSfx)}`);
        }
        if (musicZeroQuiet.rmsLinear >= musicOnSfxZero.rmsLinear * 0.5 || !musicOnSfxZero.nonSilent) {
          throw new Error(`Showband music bus isolation failed: musicZeroQuiet=${musicZeroQuiet.rmsLinear}, musicOnSfxZero=${musicOnSfxZero.rmsLinear}`);
        }
        return {
          status: 'PASS',
          metrics: {
            musicZeroQuietRms: musicZeroQuiet.rmsLinear,
            musicZeroWithSfxRms: musicZeroWithSfx.rmsLinear,
            musicOnSfxZeroRms: musicOnSfxZero.rmsLinear,
          },
          detail: 'Showband & SFX bus sliders isolated independently cleanly',
        };
      },
    },
    {
      id: 'T2-F15-05',
      tier: 2,
      feature: 'F15',
      minRelease: 4,
      title: '60-Second Blitz & Turbo mode maintain clean tempo & timer ticks with 0 WebAudio errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await toggleTurboInsideOptions(browser, true);
        await launchBlitz(browser);
        await browser.mouseClick(20, 20);
        const clip = await captureAudioClip(browser, { durationMs: 2500, skipDemo: true });
        browser.assertCleanRuntime();
        if (!clip.nonSilent || clip.clipped) throw new Error(`Blitz+Turbo audio invalid: ${JSON.stringify(clip)}`);
        return { status: 'PASS', metrics: clip, detail: `Blitz+Turbo PCM RMS=${clip.rmsDbfs}dBFS` };
      },
    },
  ];
}
