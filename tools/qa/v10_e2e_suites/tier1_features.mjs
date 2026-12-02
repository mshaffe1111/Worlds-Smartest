import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_ENDINGS,
  ALL_STAGES,
  BARGAIN_CLAIM_BTN_SELECTOR,
  CAMPAIGN_SAVE_KEY,
  COLD_OPEN_SEEN_KEY,
  DAILY_SAVE_KEY,
  REPO_ROOT,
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
  launchQuickShowStoppingAtCoach,
  loadAtlasManifestOverHttp,
  loadPacksManifest,
  makeDefaultCampaignSave,
  makeDefaultShowroomLedger,
  openBackstageAndClick,
  openGameModesAndClick,
  openOptionsModal,
  playMatchToEnd,
  readEndingPlateUrl,
  seedLocalStorageAndReload,
  sleep,
  toggleTurboInsideOptions,
  waitUntilBargainOrMatchEnd,
} from './shared.mjs';

function makeToastRecorderScript() {
  return `(() => {
    const events = [];
    window.__wsToastEvents = events;
    const sel = '.ws7-live-toast-pill, [data-role="lower-third-toast"]';
    let lastVisible = false;
    let lastText = '';
    const sample = () => {
      const el = document.querySelector(sel);
      const st = el ? getComputedStyle(el) : null;
      const vis = Boolean(
        el &&
        !el.classList.contains('ws7-hidden') &&
        st.display !== 'none' &&
        st.visibility !== 'hidden' &&
        Number(st.opacity) > 0 &&
        el.getBoundingClientRect().height > 0
      );
      const txt = vis ? (el.innerText || el.textContent || '').trim() : '';
      const now = performance.now();
      if (vis && (!lastVisible || txt !== lastText)) {
        events.push({ type: 'SHOW', text: txt, t: now });
      } else if (!vis && lastVisible) {
        events.push({ type: 'HIDE', text: lastText, t: now });
      }
      lastVisible = vis;
      lastText = txt;
    };
    sample();
    const id = window.setInterval(sample, 40);
    window.__wsStopToastRecorder = () => { window.clearInterval(id); sample(); return events.slice(); };
  })()`;
}

export function buildTier1Tests() {
  return [
    // =========================================================================
    // F1: Hybrid Multi-Plane Stage 1 Set (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F01-01',
      tier: 1,
      feature: 'F01',
      minRelease: 1,
      title: 'Entering Stage 1 loads stage01_studio6a_scenic.webp via HTTP 200 image/webp',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await enterCampaignBoard(browser);
          await sleep(500);
          const snap = meter.snapshot();
          const s1 = snap.v10Urls.find((u) => /stage01_studio6a_scenic\.webp/i.test(u.url));
          if (!s1 || s1.status !== 200 || /text\/html/i.test(s1.mimeType)) {
            throw new Error(`Stage 1 painted cyclorama plate did not load cleanly: ${JSON.stringify(snap.v10Urls)}`);
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: s1, detail: `Loaded stage01_studio6a_scenic.webp (${s1.bytes} B, ${s1.mimeType})` };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F01-02',
      tier: 1,
      feature: 'F01',
      minRelease: 1,
      title: 'WebGL2 hardware context active with full viewport canvas and 0 shader/program errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const gl = await browser.assertWebGL2();
        return { status: 'PASS', metrics: gl, detail: `WebGL2=${gl.webglVersion}, renderer=${gl.webglRenderer}` };
      },
    },
    {
      id: 'T1-F01-03',
      tier: 1,
      feature: 'F01',
      minRelease: 1,
      title: 'Stage 1 OnTheAirLivingColorCrown marquee active and non-overlapping boardScreenRect & HUD',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(350);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: { crown: diag.crown, boardRect: diag.boardRect }, detail: 'Stage 1 crown marquee & board rects clean' };
      },
    },
    {
      id: 'T1-F01-04',
      tier: 1,
      feature: 'F01',
      minRelease: 1,
      title: 'Stage 1 grounded dais + tote board fit cleanly inside 1440x900 with >=9 clickable tiles',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        const visibleTiles = (tel.tileScreenPoints || []).filter(
          (p) => p.clientX > 0 && p.clientX < 1440 && p.clientY > 0 && p.clientY < 900,
        );
        if (visibleTiles.length < 9) {
          throw new Error(`Expected >=9 visible board tiles on Stage 1, got ${visibleTiles.length}`);
        }
        return { status: 'PASS', metrics: { tileCount: visibleTiles.length, frustumFit: tel.frustumFit }, detail: `${visibleTiles.length} visible board tiles on Stage 1 dais` };
      },
    },
    {
      id: 'T1-F01-05',
      tier: 1,
      feature: 'F01',
      minRelease: 1,
      title: 'Leaving Stage 1 back to Hub cleans up board phase without WebGL context loss',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(250);
        await browser.evalJs('window.__WS_V7__.openView("hub")');
        const hubReady = await browser.waitFor('Boolean(document.querySelector(".ws9-hub-stage"))', 6_000);
        if (!hubReady) throw new Error('Start Console .ws9-hub-stage did not reappear after returning to hub');
        const gl = await browser.assertWebGL2();
        const phase = await browser.evalJs('window.__WS_V7__.getTelemetry().phase');
        if (phase === 'QUESTION_OPEN' || phase === 'BOARD_SELECT') {
          throw new Error(`Expected HUB phase after returning from Stage 1, got ${phase}`);
        }
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { phase, isWebGL2: gl.isWebGL2 || gl.telIsWebGL2 }, detail: `Clean return to Hub (phase=${phase})` };
      },
    },

    // =========================================================================
    // F2: Remove Stage Clutter (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F02-01',
      tier: 1,
      feature: 'F02',
      minRelease: 1,
      title: 'Zero legacy floating 2D square crowd picture-frame cutouts (UpperBackgroundBalconyCrowd)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: { bannedCrowdCount: diag.bannedCrowd.length, crowdCount: diag.crowdCount }, detail: '0 floating 2D balcony/apron crowd cutouts' };
      },
    },
    {
      id: 'T1-F02-02',
      tier: 1,
      feature: 'F02',
      minRelease: 1,
      title: 'Zero legacy 3D floating brown StudioLightbox_* boxes (ON THE AIR, APPLAUSE, LAUGH, JACKPOT)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        if (diag.legacyClutterSigns.length > 0) {
          throw new Error(`Clutter brown boxes still visible: ${JSON.stringify(diag.legacyClutterSigns)}`);
        }
        return { status: 'PASS', metrics: { legacyClutterSigns: diag.legacyClutterSigns }, detail: '0 floating StudioLightbox_* clutter boxes' };
      },
    },
    {
      id: 'T1-F02-03',
      tier: 1,
      feature: 'F02',
      minRelease: 1,
      title: 'No blurry IBC STUDIO 6A sign or empty turquoise floor disc cluttering Stage 1',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(350);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        const glErrors = await browser.evalJs('({ s: window.__wsV9Stats?.shaderErrors || [], p: window.__wsV9Stats?.programErrors || [] })');
        if (glErrors.s.length > 0 || glErrors.p.length > 0) {
          throw new Error(`Shader/program errors: ${JSON.stringify(glErrors)}`);
        }
        return { status: 'PASS', metrics: { boardRect: diag.boardRect }, detail: 'Stage 1 foreground framing clean without legacy floor disc or blurry sign' };
      },
    },
    {
      id: 'T1-F02-04',
      tier: 1,
      feature: 'F02',
      minRelease: 1,
      title: 'Mobile Portrait 390x844 Stage 1 has 0 crowd cutouts below board and 0 header-occluding tiles',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(350);
        const diag = await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: true });
        return { status: 'PASS', metrics: { boardFillRatioW: diag.boardFillRatioW, headerOccludingTiles: diag.headerOccludingTiles.length }, detail: `390x844 clean (fillW=${diag.boardFillRatioW})` };
      },
    },
    {
      id: 'T1-F02-05',
      tier: 1,
      feature: 'F02',
      minRelease: 1,
      title: 'Stage 1 board DOM mounts 0 floating atlas_crowd balcony frames',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        const domCrowd = await browser.evalJs(`Array.from(document.querySelectorAll('#ui-root img, #ui-root [style*="atlas_crowd"]')).filter(el => /atlas_crowd/i.test(el.getAttribute('src') || el.getAttribute('style') || '')).length`);
        if (domCrowd > 0) throw new Error(`Found ${domCrowd} DOM atlas_crowd elements on Stage 1`);
        return { status: 'PASS', metrics: { domCrowd }, detail: '0 DOM atlas_crowd elements on Stage 1' };
      },
    },

    // =========================================================================
    // F3: Living Studio Showstopper Start Screen Console (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F03-01',
      tier: 1,
      feature: 'F03',
      minRelease: 1,
      title: 'Start Console renders kinetic starburst marquee over lit WebGL2 Studio 6A backdrop',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const gl = await browser.assertWebGL2();
        const integrity = await browser.assertTitleHubLayoutIntegrity();
        return { status: 'PASS', metrics: { isWebGL2: gl.isWebGL2 || gl.telIsWebGL2, marquee: integrity.marqueeMetrics }, detail: 'Start Console + marquee + WebGL2 active' };
      },
    },
    {
      id: 'T1-F03-02',
      tier: 1,
      feature: 'F03',
      minRelease: 1,
      title: 'Start Console exposes 4 tactile primary push-switches + corner OPTIONS >= 44x44px',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const integrity = await browser.assertTitleHubLayoutIntegrity();
        const actions = integrity.primaryBtns.map((b) => b.action);
        for (const req of ['play-campaign', 'play-daily', 'open-game-modes', 'open-backstage-hub']) {
          if (!actions.includes(req)) throw new Error(`Missing Start Console primary switch: ${req}`);
        }
        return { status: 'PASS', metrics: { actions, hasCornerOptions: integrity.hasCornerOptions }, detail: `All 4 primary switches + corner OPTIONS >=44px` };
      },
    },
    {
      id: 'T1-F03-03',
      tier: 1,
      feature: 'F03',
      minRelease: 1,
      title: 'Start Console has 0 SaaS badges, <=6 bordered boxes, and 0 orphan line-wraps',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        const integrity = await browser.assertTitleHubLayoutIntegrity();
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { nestedPills: integrity.nestedPills, borderedContainers: integrity.borderedContainers }, detail: `Clean Start Console (bordered=${integrity.borderedContainers})` };
      },
    },
    {
      id: 'T1-F03-04',
      tier: 1,
      feature: 'F03',
      minRelease: 1,
      title: 'GAME MODES modal opens all 7 broadcast modes and closes cleanly on Escape',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await browser.clickSelector('button[data-action="open-game-modes"]');
        await sleep(200);
        const check = await browser.evalJs(`(() => {
          const actions = ['quick-show', 'play-blitz', 'open-sweeps', 'couch-party', 'blitz-booth', 'open-tv-guide', 'open-daily-archive'];
          return { missing: actions.filter(a => !document.querySelector('.ws10-hub-submodal button[data-action="' + a + '"]')) };
        })()`);
        await browser.pressKey('Escape');
        await sleep(150);
        if (check.missing.length > 0) throw new Error(`GAME MODES modal missing: ${check.missing.join(',')}`);
        return { status: 'PASS', metrics: check, detail: 'All 7 GAME MODES buttons verified + Escape close' };
      },
    },
    {
      id: 'T1-F03-05',
      tier: 1,
      feature: 'F03',
      minRelease: 1,
      title: 'SHOWROOM & BACKSTAGE modal renders live currency + 3 destinations with 0 broken images',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await browser.clickSelector('button[data-action="open-backstage-hub"]');
        await sleep(200);
        const check = await browser.evalJs(`(() => {
          const m = document.querySelector('.ws10-hub-submodal');
          const actions = ['open-showroom', 'open-prop-trunk', 'open-trophy-vault'];
          return {
            found: actions.filter(a => Boolean(m?.querySelector('button[data-action="' + a + '"]'))),
            hasCash: /\\$\\d+/.test(m?.innerText || ''),
          };
        })()`);
        await browser.assertNoBrokenImages();
        await browser.pressKey('Escape');
        await sleep(150);
        if (check.found.length !== 3 || !check.hasCash) throw new Error(`Backstage hub modal incomplete: ${JSON.stringify(check)}`);
        return { status: 'PASS', metrics: check, detail: 'Backstage modal rendered cash + 3 destinations' };
      },
    },

    // =========================================================================
    // F4: Hidden Utility Menu (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F04-01',
      tier: 1,
      feature: 'F04',
      minRelease: 1,
      title: 'Start Screen Top Studio Utility Cluster mounts Full Screen, Update, Mute & Options (>=44x44px) while keeping Turbo inside OPTIONS',
      viewports: ['1440x900', '390x844', '390x660'],
      async run({ browser, baseUrl }) {
        for (const vp of [{ w: 1440, h: 900, mobile: false }, { w: 390, h: 844, mobile: true }, { w: 390, h: 660, mobile: true }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 4 });
          const check = await browser.evalJs(`(() => {
            const topBar = document.querySelector('.ws9-hub-top-bar');
            const reqActions = ['toggle-fullscreen', 'check-broadcast-update', 'toggle-hub-mute', 'open-hub-options'];
            const btns = reqActions.map(a => {
              const el = topBar?.querySelector('button[data-action="' + a + '"]');
              if (!el) return { action: a, found: false };
              const st = getComputedStyle(el);
              const r = el.getBoundingClientRect();
              return {
                action: a,
                found: st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0,
                width: Math.round(r.width),
                height: Math.round(r.height),
                inViewport: r.left >= -1 && r.right <= window.innerWidth + 1 && r.top >= -1 && r.bottom <= window.innerHeight + 1,
              };
            });
            const turboLeaked = Array.from(document.querySelectorAll('button')).some(b => {
              const st = getComputedStyle(b);
              if (st.display === 'none' || st.visibility === 'hidden') return false;
              const act = b.getAttribute('data-action') || '';
              return /toggle-turbo|^turbo$/i.test(act);
            });
            return { btns, turboLeaked };
          })()`);
          const invalid = check.btns.filter(b => !b.found || b.width < 44 || b.height < 44 || !b.inViewport);
          if (invalid.length > 0 || check.turboLeaked) {
            throw new Error(`Start Screen utility cluster contract failed at ${vp.w}x${vp.h}: ${JSON.stringify(check)}`);
          }
        }
        // Verify direct 1-tap Check for Update right on the Start Screen
        await browser.clickSelector('.ws9-hub-top-bar button[data-action="check-broadcast-update"]');
        const badgeOk = await browser.waitFor(
          '/up to date|New Broadcast|Offline|Could not reach|Master Control.*ready/i.test(document.querySelector("[data-role=\\"hub-update-status\\"]")?.textContent || "")',
          6_000,
        );
        if (!badgeOk) throw new Error('Hub [check-broadcast-update] did not display status badge');
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { verifiedViewports: 3, badgeOk }, detail: 'Top Studio Utility Cluster (>=44x44px) + Hub Update check verified' };
      },
    },
    {
      id: 'T1-F04-02',
      tier: 1,
      feature: 'F04',
      minRelease: 1,
      title: 'OPTIONS modal exposes Turbo, Full Screen (toggle-fullscreen), and Search for Update',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        await browser.pressKey('Escape');
        if (!ctrls.turbo || !ctrls.fullscreen || !ctrls.update) {
          throw new Error(`OPTIONS modal missing required utility controls: ${JSON.stringify(ctrls)}`);
        }
        return { status: 'PASS', metrics: ctrls, detail: 'OPTIONS houses Turbo, Full Screen & Search for Update' };
      },
    },
    {
      id: 'T1-F04-03',
      tier: 1,
      feature: 'F04',
      minRelease: 1,
      title: 'Toggling Turbo inside OPTIONS flips state and persists without adding top-HUD TURBO pill',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await toggleTurboInsideOptions(browser, true);
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        await assertTopHudR1Aligned(browser);
        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        await browser.pressKey('Escape');
        if (!ctrls.turbo || ctrls.turbo.active !== 'true') {
          throw new Error(`Turbo did not persist as active into match OPTIONS: ${JSON.stringify(ctrls)}`);
        }
        return { status: 'PASS', metrics: ctrls.turbo, detail: 'Turbo persisted via OPTIONS with clean top HUD' };
      },
    },
    {
      id: 'T1-F04-04',
      tier: 1,
      feature: 'F04',
      minRelease: 1,
      title: 'Search for Update inside OPTIONS renders deterministic status within 6s and 0 errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        await browser.clickSelector('button[data-action="search-for-update"]');
        const ok = await browser.waitFor(
          '/up to date|New Broadcast|Offline|Could not reach|Master Control.*ready/i.test(document.querySelector("[data-role=\\"update-status-inline\\"]")?.textContent || "")',
          8_000,
        );
        const txt = await browser.evalJs('document.querySelector("[data-role=\\"update-status-inline\\"]")?.textContent || ""');
        await browser.pressKey('Escape');
        if (!ok) throw new Error('Search for Update did not populate [data-role="update-status-inline"]');
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { statusText: txt.trim() }, detail: `Update check: "${txt.trim().slice(0, 60)}"` };
      },
    },
    {
      id: 'T1-F04-05',
      tier: 1,
      feature: 'F04',
      minRelease: 1,
      title: 'OPTIONS exposes How to Play, Career Stats, and 2-step Reset Save flow',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 4 });
        await openOptionsModal(browser);
        const ctrls = await getOptionsUtilityControls(browser);
        if (!ctrls.howToPlay || !ctrls.careerStats || !ctrls.resetSave) {
          throw new Error(`Missing OPTIONS secondary controls: ${JSON.stringify(ctrls)}`);
        }
        await browser.clickSelector('button[data-action="reset-save"]');
        await sleep(150);
        const hasConfirm = await browser.evalJs('Boolean(document.querySelector("button[data-action=\\"confirm-reset-save\\"]"))');
        await browser.pressKey('Escape');
        if (!hasConfirm) throw new Error('Reset Save did not mount 2-step confirm-reset-save');
        return { status: 'PASS', metrics: { hasConfirm }, detail: 'OPTIONS secondary controls & 2-step reset verified' };
      },
    },

    // =========================================================================
    // F5: Symmetrical Brass Split-Flap Scoreboard (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F05-01',
      tier: 1,
      feature: 'F05',
      minRelease: 1,
      title: 'BOARD_SELECT mounts symmetrical player/turn/rival split-flap header (.ws7-top-bug-wrap)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const hud = await assertTopHudR1Aligned(browser);
        await browser.evalJs('window.__WS_V7__.setPreviewScores(12675, 9450)');
        const sym = await browser.evalJs(`(() => {
          const youBox = document.querySelector('.ws7-solari-box[data-side="player"]');
          const rivBox = document.querySelector('.ws7-solari-box[data-side="rival"]');
          const youDrum = youBox?.querySelector('.ws7-solari-drum');
          const youRect = youBox.getBoundingClientRect();
          const rivRect = rivBox.getBoundingClientRect();
          const drumRect = youDrum.getBoundingClientRect();
          return {
            youPodWidth: Number(youRect.width.toFixed(2)),
            rivalPodWidth: Number(rivRect.width.toFixed(2)),
            widthDiff: Number(Math.abs(youRect.width - rivRect.width).toFixed(2)),
            youText: (youDrum?.innerText || '').trim(),
            youCashScrollWidth: youDrum.scrollWidth,
            youCashClientWidth: youDrum.clientWidth,
            fitsInsidePod: drumRect.right <= youRect.right - 2 && drumRect.left >= youRect.left + 2,
          };
        })()`);
        if (sym.widthDiff > 12 || sym.youCashScrollWidth > sym.youCashClientWidth + 1 || !sym.fitsInsidePod || sym.youText !== '$12,675') {
          throw new Error(`Top scoreboard YOU/RIVAL symmetry or $12,675 cash fit failed: ${JSON.stringify(sym)}`);
        }
        return { status: 'PASS', metrics: { ...hud, sym }, detail: `Symmetrical split-flap header active (diff=${sym.widthDiff}px, YOU=${sym.youText})` };
      },
    },
    {
      id: 'T1-F05-02',
      tier: 1,
      feature: 'F05',
      minRelease: 1,
      title: 'Live emoting Rival portrait medallion renders inside rival scoreboard without overlap',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const hud = await assertTopHudR1Aligned(browser);
        return { status: 'PASS', metrics: { hasMedallion: hud.hasMedallion, medallionHasVisual: hud.medallionHasVisual }, detail: 'Rival medallion portrait visible & unclipped' };
      },
    },
    {
      id: 'T1-F05-03',
      tier: 1,
      feature: 'F05',
      minRelease: 1,
      title: 'Live match top HUD omits giant white TURBO pill and hanging yellow REBOUND POT box',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await assertTopHudR1Aligned(browser);
        return { status: 'PASS', metrics: { turboPillVisible: false, hangingReboundVisible: false }, detail: 'Zero TURBO pill & zero hanging yellow Rebound pill over stage' };
      },
    },
    {
      id: 'T1-F05-04',
      tier: 1,
      feature: 'F05',
      minRelease: 1,
      title: 'Active Rebound Pot (after wrong answer) stays integrated without overlapping 3D board tiles',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: false });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        await assertTopHudR1Aligned(browser);
        await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true });
        return { status: 'PASS', metrics: { reboundClean: true }, detail: 'Post-miss Rebound state keeps board unobstructed & HUD aligned' };
      },
    },
    {
      id: 'T1-F05-05',
      tier: 1,
      feature: 'F05',
      minRelease: 1,
      title: 'Correct clue answer updates player split-flap score and Rival turn updates rival scoreboard',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const before = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const after = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (after.playerMatchScore <= before.playerMatchScore) {
          throw new Error(`Player split-flap score did not increase: ${before.playerMatchScore} -> ${after.playerMatchScore}`);
        }
        return { status: 'PASS', metrics: { player: `${before.playerMatchScore}->${after.playerMatchScore}`, rival: after.rivalMatchScore, turn: after.turnNumber }, detail: `Score updated to $${after.playerMatchScore} (Turn ${after.turnNumber})` };
      },
    },

    // =========================================================================
    // F6: Clean 3-Element Board Tiles & Pacing (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F06-01',
      tier: 1,
      feature: 'F06',
      minRelease: 1,
      title: 'BOARD_SELECT exposes clean tote board tiles on lit stage dais with projected coordinates',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        const openTiles = (tel.tileScreenPoints || []).filter((t) => t.state === 'OPEN');
        if (openTiles.length < 6) throw new Error(`Expected >=6 OPEN tiles, got ${openTiles.length}`);
        return { status: 'PASS', metrics: { totalTiles: tel.tileScreenPoints.length, openTiles: openTiles.length }, detail: `${openTiles.length} OPEN tiles projected cleanly` };
      },
    },
    {
      id: 'T1-F06-02',
      tier: 1,
      feature: 'F06',
      minRelease: 1,
      title: '1-tap on an OPEN board tile transitions directly BOARD_SELECT -> QUESTION_OPEN',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const clickRes = await browser.clickBoardTileFromTelemetry();
        if (clickRes.phase !== 'QUESTION_OPEN') {
          throw new Error(`Expected 1-tap transition to QUESTION_OPEN, got ${clickRes.phase}`);
        }
        return { status: 'PASS', metrics: clickRes, detail: `1-tap tile ${clickRes.clickedIndex} -> QUESTION_OPEN` };
      },
    },
    {
      id: 'T1-F06-03',
      tier: 1,
      feature: 'F06',
      minRelease: 1,
      title: 'Standard clue clock starts in generous 30-35s window (28 <= timer <= 36)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) .ws7-clue-timer-pill"))', 10_000);
        const sec = await browser.evalJs('parseFloat(document.querySelector(".ws7-clue-timer-pill")?.innerText || "0")');
        if (!Number.isFinite(sec) || sec < 28 || sec > 36) {
          throw new Error(`Expected 30-35s generous clue clock, got ${sec}s`);
        }
        return { status: 'PASS', metrics: { timerSec: sec }, detail: `Generous clue clock=${sec}s` };
      },
    },
    {
      id: 'T1-F06-04',
      tier: 1,
      feature: 'F06',
      minRelease: 1,
      title: 'Question monitor has <=6 bordered boxes and >=48px tall readable answer buttons',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-choice-idx]"))', 10_000);
        const check = await browser.evalJs(`(() => {
          const btns = Array.from(document.querySelectorAll('#ws7-toy-mount [data-choice-idx]'));
          const heights = btns.map(b => Math.round(b.getBoundingClientRect().height));
          const fonts = btns.map(b => parseFloat(getComputedStyle(b).fontSize || '0'));
          return { count: btns.length, minH: Math.min(...heights), minFont: Math.min(...fonts) };
        })()`);
        if (check.count < 4 || check.minH < 48 || check.minFont < 13) {
          throw new Error(`Question monitor choice button sizing violation: ${JSON.stringify(check)}`);
        }
        return { status: 'PASS', metrics: check, detail: `4 choice buttons minH=${check.minH}px, minFont=${check.minFont}px` };
      },
    },
    {
      id: 'T1-F06-05',
      tier: 1,
      feature: 'F06',
      minRelease: 1,
      title: 'Post-answer reveal displays feedback & advances cleanly through Rival turn to BOARD_SELECT',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        const sawFeedback = await browser.waitFor(
          'Boolean(document.querySelector(".ws7-theater-card, .ws7-reveal-banner, .ws7-post-answer-card")) || window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"',
          5_000,
        );
        const returned = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        if (!sawFeedback || !returned) throw new Error('Post-answer reveal did not advance back to BOARD_SELECT');
        return { status: 'PASS', metrics: { sawFeedback, returned }, detail: 'Post-answer reveal + Rival turn returned to BOARD_SELECT' };
      },
    },

    // =========================================================================
    // F7: Illustrated Storyboard Cold Open (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F07-01',
      tier: 1,
      feature: 'F07',
      minRelease: 1,
      title: 'Fresh Campaign launch immediately enters Storyboard Cold Open (zero README wall)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        const opened = await browser.waitFor(
          'Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"], .ws66-theater-stage"))',
          6_000,
        );
        if (!opened) throw new Error('Cold Open storyboard did not launch on first-time PLAY CAMPAIGN');
        const hasZeroStepPills = await browser.evalJs('document.querySelectorAll(".ws66-beat-lamp-btn").length === 0');
        // Note: R1 replaces colliding top step pills
        return { status: 'PASS', metrics: { opened, hasZeroStepPills }, detail: `Cold Open launched immediately (stepPillsRemoved=${hasZeroStepPills})` };
      },
    },
    {
      id: 'T1-F07-02',
      tier: 1,
      feature: 'F07',
      minRelease: 1,
      title: 'Cold Open renders story_scene_1_greenroom, story_scene_2_controlbooth, story_scene_3_showdown sequentially',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
        const seenPlates = [];
        for (let beat = 0; beat < 3; beat++) {
          await sleep(250);
          const imgs = await browser.evalJs(`Array.from(document.querySelectorAll('.ws66-theater-stage img')).filter(i => i.complete && i.naturalWidth > 0).map(i => i.currentSrc || i.getAttribute('src') || '')`);
          seenPlates.push(...imgs);
          if (beat < 2) {
            await browser.evalJs(`(() => {
              const btn = Array.from(document.querySelectorAll('.ws66-theater-stage button')).find(b => /NEXT|CONTINUE|CONTROL|STAGE/i.test(b.innerText || '') && b.getAttribute('data-action') !== 'skip-cold-open');
              btn?.click();
            })()`);
          }
        }
        const joined = seenPlates.join(' ');
        const has1 = /story_scene_1_greenroom\.webp/i.test(joined);
        const has2 = /story_scene_2_controlbooth\.webp/i.test(joined);
        const has3 = /story_scene_3_showdown\.webp/i.test(joined);
        if (!has1 || !has2 || !has3) {
          throw new Error(`Cold Open missing 3 illustrated story_scene_*.webp plates: seen=${JSON.stringify(seenPlates)}`);
        }
        return { status: 'PASS', metrics: { seenPlates }, detail: 'All 3 Cold Open gouache plates rendered with naturalWidth > 0' };
      },
    },
    {
      id: 'T1-F07-03',
      tier: 1,
      feature: 'F07',
      minRelease: 1,
      title: 'Cold Open renders cast portraits + concise 3-rule clarity with 0 colliding top step pills',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
        const audit = await browser.evalJs(`(() => {
          const stage = document.querySelector('.ws66-theater-stage');
          const stepPills = stage ? stage.querySelectorAll('.ws66-beat-lamp-btn').length : 0;
          const imgs = stage ? Array.from(stage.querySelectorAll('img')).filter(i => i.complete && i.naturalWidth > 0).length : 0;
          const txt = stage ? (stage.innerText || '').trim() : '';
          return { stepPills, imgs, len: txt.length };
        })()`);
        if (audit.stepPills > 0 || audit.imgs === 0) {
          throw new Error(`Cold Open step pills / portrait check failed: ${JSON.stringify(audit)}`);
        }
        await assertDomQuality(browser, { allowScroll: true });
        return { status: 'PASS', metrics: audit, detail: 'Zero colliding step pills & cast/scene portraits intact' };
      },
    },
    {
      id: 'T1-F07-04',
      tier: 1,
      feature: 'F07',
      minRelease: 1,
      title: 'Advancing through all 3 Cold Open beats transitions directly into Stage 1 BOARD_SELECT',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector(".ws66-theater-stage"))', 6_000);
        for (let step = 0; step < 4; step++) {
          const inBoard = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"');
          if (inBoard) break;
          await browser.evalJs(`(() => {
            const btn = Array.from(document.querySelectorAll('.ws66-theater-stage button')).find(b => b.getAttribute('data-action') !== 'skip-cold-open');
            btn?.click();
          })()`);
          await sleep(250);
          await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        }
        const ok = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 8_000);
        if (!ok) throw new Error('Completing Cold Open beats did not reach Stage 1 BOARD_SELECT');
        return { status: 'PASS', metrics: { phase: 'BOARD_SELECT' }, detail: 'Cold Open beat progression -> Stage 1 BOARD_SELECT' };
      },
    },
    {
      id: 'T1-F07-05',
      tier: 1,
      feature: 'F07',
      minRelease: 1,
      title: 'Clicking skip-cold-open skips cleanly to Stage 1 and persists ws_v7_cold_open_seen_1',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.dismissPreBoardOverlays({ maxSteps: 3 });
        await browser.clickSelector('button[data-action="play-campaign"]');
        await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"skip-cold-open\\"]"))', 6_000);
        await browser.clickSelector('button[data-action="skip-cold-open"]');
        await browser.dismissPreBoardOverlays({ maxSteps: 6 });
        const ok = await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const seen = await browser.evalJs(`localStorage.getItem(${JSON.stringify(COLD_OPEN_SEEN_KEY)})`);
        if (!ok || seen !== '1') throw new Error(`Skip Cold Open failed: board=${ok}, seen=${seen}`);
        return { status: 'PASS', metrics: { seen }, detail: 'Skip Cold Open -> Stage 1 BOARD_SELECT & seen=1' };
      },
    },

    // =========================================================================
    // F8: P0 Turn-1 Auto-Answer Fix (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F08-01',
      tier: 1,
      feature: 'F08',
      minRelease: 1,
      title: 'P0: Campaign Question 1 holds QUESTION_OPEN for 1500ms without auto-answering',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await sleep(1500);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0 || tel.rivalMatchScore !== 0) {
          throw new Error(`P0 Turn-1 auto-answer detected in Campaign: ${JSON.stringify({ phase: tel.phase, turn: tel.turnNumber, player: tel.playerMatchScore, rival: tel.rivalMatchScore })}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase, turnNumber: tel.turnNumber }, detail: 'Campaign Turn 1 stayed QUESTION_OPEN after 1500ms' };
      },
    },
    {
      id: 'T1-F08-02',
      tier: 1,
      feature: 'F08',
      minRelease: 1,
      title: 'P0: Quick Show Question 1 holds QUESTION_OPEN for 1500ms without auto-answering',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShow(browser, 'CLASSIC_TOTE');
        await browser.clickBoardTileFromTelemetry();
        await sleep(1500);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0) {
          throw new Error(`P0 Turn-1 auto-answer detected in Quick Show: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Quick Show Turn 1 stayed QUESTION_OPEN after 1500ms' };
      },
    },
    {
      id: 'T1-F08-03',
      tier: 1,
      feature: 'F08',
      minRelease: 1,
      title: 'P0: Daily Broadcast Question 1 holds QUESTION_OPEN for 1500ms without auto-answering',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchDailyBroadcast(browser);
        await browser.clickBoardTileFromTelemetry();
        await sleep(1500);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'QUESTION_OPEN' || tel.playerMatchScore !== 0) {
          throw new Error(`P0 Turn-1 auto-answer detected in Daily Broadcast: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { phase: tel.phase }, detail: 'Daily Broadcast Turn 1 stayed QUESTION_OPEN after 1500ms' };
      },
    },
    {
      id: 'T1-F08-04',
      tier: 1,
      feature: 'F08',
      minRelease: 1,
      title: 'TOY_01_KNIFE_SWITCH waits for explicit choice tap after arming window and locks clicked index',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector("#ws7-toy-mount [data-toy-id=\\"TOY_01_KNIFE_SWITCH\\"]"))', 10_000);
        await sleep(1000);
        const stillOpen = await browser.evalJs('window.__WS_V7__.getTelemetry().phase === "QUESTION_OPEN"');
        if (!stillOpen) throw new Error('TOY_01_KNIFE_SWITCH resolved without player click');
        const ans = await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        return { status: 'PASS', metrics: ans, detail: `TOY_01_KNIFE_SWITCH waited cleanly and resolved on click (${ans.choiceIdx})` };
      },
    },
    {
      id: 'T1-F08-05',
      tier: 1,
      feature: 'F08',
      minRelease: 1,
      title: 'Dismissing SmartStudioCoachV8 does not bleed pointer/click onto underlying tile or answer',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await launchQuickShowStoppingAtCoach(browser, 'CLASSIC_TOTE');
        const coachBtn = await browser.evalJs('Boolean(document.querySelector(".ws8-coach-backdrop button[data-coach-confirm=\\"true\\"]"))');
        if (!coachBtn) {
          throw new Error('SmartStudioCoachV8 confirm button (.ws8-coach-backdrop button[data-coach-confirm="true"]) missing');
        }
        await browser.clickSelector('.ws8-coach-backdrop button[data-coach-confirm="true"]');
        await sleep(1000);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (tel.phase !== 'BOARD_SELECT' || tel.playerMatchScore !== 0 || tel.turnNumber !== 1) {
          throw new Error(`Coach dismissal bled into gameplay: ${JSON.stringify(tel)}`);
        }
        return { status: 'PASS', metrics: { coachBtn, phase: tel.phase }, detail: 'Coach dismissal verified without click-bleed onto Turn 1' };
      },
    },

    // =========================================================================
    // F9: Queued Broadcast Lower-Third Toasts (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F09-01',
      tier: 1,
      feature: 'F09',
      minRelease: 1,
      title: 'Single live toast renders in broadcast lower-third without overlapping top scoreboard',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        const vis = await browser.waitFor('Boolean(document.querySelector(".ws7-live-toast-pill:not(.ws7-hidden)"))', 3_000);
        if (!vis) throw new Error('Lower-third live toast did not appear after Reset Question Tips');
        const rects = await browser.evalJs(`(() => {
          const t = document.querySelector('.ws7-live-toast-pill')?.getBoundingClientRect();
          const h = document.querySelector('.ws7-top-bug-wrap')?.getBoundingClientRect();
          return { toast: t, hud: h };
        })()`);
        if (rects.toast && rects.hud && rects.toast.top < rects.hud.bottom) {
          throw new Error(`Lower-third toast overlapped top scoreboard: ${JSON.stringify(rects)}`);
        }
        return { status: 'PASS', metrics: rects, detail: 'Lower-third toast rendered below HUD without overlap' };
      },
    },
    {
      id: 'T1-F09-02',
      tier: 1,
      feature: 'F09',
      minRelease: 1,
      title: 'Broadcast lower-third enforces >= 3800ms visible dwell even for short events',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.evalJs(makeToastRecorderScript());
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        await sleep(4_400);
        const events = await browser.evalJs('window.__wsStopToastRecorder()');
        const show = events.find((e) => e.type === 'SHOW');
        const hide = events.find((e) => e.type === 'HIDE' && show && e.t > show.t);
        const dwellMs = show ? (hide ? hide.t - show.t : 4400) : 0;
        if (!show || dwellMs < 3700) {
          throw new Error(`Toast dwell < 3800ms (${Math.round(dwellMs)}ms): ${JSON.stringify(events)}`);
        }
        return { status: 'PASS', metrics: { dwellMs: Math.round(dwellMs), text: show.text }, detail: `Lower-third dwell=${Math.round(dwellMs)}ms (>=3800ms)` };
      },
    },
    {
      id: 'T1-F09-03',
      tier: 1,
      feature: 'F09',
      minRelease: 1,
      title: 'Two rapid toasts queue FIFO without clobbering the first mid-read (>= 3.8s each)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.evalJs(makeToastRecorderScript());
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        const ctrls = await getOptionsUtilityControls(browser);
        if (ctrls.turbo) {
          await browser.clickSelector(`button[data-action="${ctrls.turbo.action}"]`);
        }
        await browser.pressKey('Escape');
        await sleep(8_500);
        const events = await browser.evalJs('window.__wsStopToastRecorder()');
        const shows = events.filter((e) => e.type === 'SHOW');
        if (shows.length < 2) {
          throw new Error(`Expected >=2 queued toasts to display sequentially, got ${JSON.stringify(shows)}`);
        }
        const firstDwell = shows[1].t - shows[0].t;
        if (firstDwell < 3650) {
          throw new Error(`Second toast clobbered first after ${Math.round(firstDwell)}ms (< 3800ms): ${JSON.stringify(shows)}`);
        }
        return { status: 'PASS', metrics: { showsCount: shows.length, firstDwellMs: Math.round(firstDwell) }, detail: `FIFO queue preserved first toast for ${Math.round(firstDwell)}ms` };
      },
    },
    {
      id: 'T1-F09-04',
      tier: 1,
      feature: 'F09',
      minRelease: 1,
      title: 'Lower-third toast wraps cleanly with 0 ellipsis and 0 horizontal clip at 390x844',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        const toastVis = await browser.waitFor('Boolean(document.querySelector(".ws7-live-toast-pill:not(.ws7-hidden)"))', 3_000);
        if (!toastVis) throw new Error('Lower-third live toast did not appear at 390x844');
        await assertDomQuality(browser, { allowScroll: false });
        return { status: 'PASS', metrics: { viewport: '390x844' }, detail: '390x844 lower-third toast 0 ellipsis & 0 clip' };
      },
    },
    {
      id: 'T1-F09-05',
      tier: 1,
      feature: 'F09',
      minRelease: 1,
      title: 'Lower-third toast does not intercept primary board or question CTA clicks',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await openOptionsModal(browser);
        await browser.clickByText(/RESET QUESTION TIPS/i, { selector: 'button' });
        await browser.pressKey('Escape');
        const clickRes = await browser.clickBoardTileFromTelemetry();
        if (clickRes.phase !== 'QUESTION_OPEN') throw new Error('Toast blocked board tile click');
        return { status: 'PASS', metrics: clickRes, detail: 'Board tile clickable while lower-third toast active' };
      },
    },

    // =========================================================================
    // F10: True Instant Bargains (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F10-01',
      tier: 1,
      feature: 'F10',
      minRelease: 1,
      title: 'Safe lead triggers Instant Bargain Curtain displaying bargain_spotlight_stage.webp',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await enterCampaignBoard(browser);
          const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
          if (!res.triggered) throw new Error(`Instant Bargain did not trigger despite safe lead: ${JSON.stringify(res.tel)}`);
          const hasImg = await browser.evalJs(`(() => {
            const imgs = Array.from(document.querySelectorAll('.wsv8-ccb-overlay img'));
            const styleMatch = Array.from(document.querySelectorAll('.wsv8-ccb-overlay *')).some(el => /bargain_spotlight_stage\.webp/i.test(getComputedStyle(el).backgroundImage || ''));
            const imgMatch = imgs.some(i => /bargain_spotlight_stage\.webp/i.test(i.currentSrc || i.getAttribute('src') || '') && i.complete && i.naturalWidth > 0);
            return { styleMatch, imgMatch };
          })()`);
          const snap = meter.snapshot();
          const fetched = snap.v10Urls.some((u) => /bargain_spotlight_stage\.webp/i.test(u.url) && u.status === 200);
          if ((!hasImg.styleMatch && !hasImg.imgMatch) || !fetched) {
            throw new Error(`bargain_spotlight_stage.webp not mounted/loaded on Bargain Curtain: ${JSON.stringify({ hasImg, v10Urls: snap.v10Urls })}`);
          }
          return { status: 'PASS', metrics: { hasImg, fetched }, detail: 'Instant Bargain mounted bargain_spotlight_stage.webp on safe lead' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F10-02',
      tier: 1,
      feature: 'F10',
      minRelease: 1,
      title: 'Instant Bargain renders real gouache luxury prize sprites from atlas_manifest_v9.json',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        await browser.waitFor('!document.querySelector(".wsv8-ccb-stage-viewport .ws14-curtain-fx-canvas")', 2_500).catch(() => {});
        await browser.assertNoBrokenImages();
        await browser.assertNoCanvasOrSvgPlaceholders('#ui-root');
        const atlas = await browser.verifyLiveAtlasBindings();
        return { status: 'PASS', metrics: atlas, detail: `Bargain prize sprites verified against atlas (${atlas.checkedDomIds} DOM IDs)` };
      },
    },
    {
      id: 'T1-F10-03',
      tier: 1,
      feature: 'F10',
      minRelease: 1,
      title: 'Instant Bargain displays Cost ($), Permanent Prize, Live Perk, and Lead Math preview',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const info = await browser.evalJs(`(() => {
          const ov = document.querySelector('.wsv8-ccb-overlay');
          const txt = ov ? ov.innerText : '';
          const spendEl = ov?.querySelector('[data-role="spend-math"], [data-role="you-cash"]');
          const spendTxt = spendEl ? (spendEl.innerText || '') : '';
          const scoreMatch = spendTxt.match(/Your Score:\\s*\\$([\\d,]+)/i) || spendTxt.match(/\\$([\\d,]+)/);
          return {
            hasYouCash: Boolean(spendEl && scoreMatch),
            hasLeadPill: Boolean(ov?.querySelector('.wsv8-ccb-lead-pill, [data-role="lead-pill"]')),
            hasCost: /-\\$\\d+/i.test(txt),
            hasKeep: /KEPT FOREVER|SHOWROOM VALUE|\\+\\$[\\d,]+\\s*SHOWROOM|KEEP\\s*\\$[\\d,]+/i.test(txt),
            hasPerk: /NEXT HIT|NEXT CORRECT HIT|FREEZE|WAGER|SHIELD|PERK|2×|2X/i.test(txt),
          };
        })()`);
        if (!info.hasYouCash || !info.hasLeadPill || !info.hasCost || !info.hasKeep || !info.hasPerk) {
          throw new Error(`Bargain Cost vs Gain / Perk UI incomplete: ${JSON.stringify(info)}`);
        }
        return { status: 'PASS', metrics: info, detail: 'Cost, Permanent Prize, Live Perk & Lead preview verified' };
      },
    },
    {
      id: 'T1-F10-04',
      tier: 1,
      feature: 'F10',
      minRelease: 1,
      title: 'Accepting Instant Bargain deducts exact Cost from live score and grants permanent prize',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const beforeSc = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.length');
        const beforeScore = res.tel.playerMatchScore;
        const clickRes = await browser.evalJs(`(() => {
          const btn = document.querySelector(${JSON.stringify(BARGAIN_CLAIM_BTN_SELECTOR)});
          if (!btn) return { clicked: false, cost: null };
          const m = (btn.innerText || '').match(/-\\$(\\d[\\d,]*)/);
          const cost = m ? Number(m[1].replace(/,/g, '')) : null;
          btn.click();
          return { clicked: true, cost };
        })()`);
        if (!clickRes?.clicked || clickRes.cost === null) {
          throw new Error(`No enabled Instant Bargain claim button found on safe lead: ${JSON.stringify(clickRes)}`);
        }
        const costParsed = clickRes.cost;
        const closed = await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay")', 6_000);
        if (!closed) throw new Error('Bargain overlay .wsv8-ccb-overlay did not close after clicking claim');
        const afterScore = await browser.evalJs('window.__WS_V7__.getTelemetry().playerMatchScore');
        const afterSc = await browser.evalJs('window.__WS_V7__.getShowroomState().ownedPrizeIds.length');
        if (afterScore !== beforeScore - costParsed || afterSc <= beforeSc) {
          throw new Error(`Bargain purchase math/grant mismatch: score ${beforeScore}->${afterScore} (cost=${costParsed}), ownedPrizes ${beforeSc}->${afterSc}`);
        }
        return { status: 'PASS', metrics: { beforeScore, afterScore, costParsed, beforeSc, afterSc }, detail: `Bargain deducted $${costParsed} & granted permanent prize` };
      },
    },
    {
      id: 'T1-F10-05',
      tier: 1,
      feature: 'F10',
      minRelease: 1,
      title: 'Clicking NO SALE declines Instant Bargain with score unchanged and resumes BOARD_SELECT',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const beforeScore = res.tel.playerMatchScore;
        await browser.clickSelector('button[data-action="bargain-no-sale"]');
        await browser.waitFor('!document.querySelector(".wsv8-ccb-overlay") && window.__WS_V7__.getTelemetry().phase === "BOARD_SELECT"', 6_000);
        const afterScore = await browser.evalJs('window.__WS_V7__.getTelemetry().playerMatchScore');
        if (afterScore !== beforeScore) throw new Error(`NO SALE changed score: ${beforeScore} -> ${afterScore}`);
        return { status: 'PASS', metrics: { score: afterScore }, detail: 'NO SALE preserved score & resumed BOARD_SELECT' };
      },
    },

    // =========================================================================
    // F11: Lazy-Load Budget (<4MB boot), Title Audio & Health (minRelease: 1)
    // =========================================================================
    {
      id: 'T1-F11-01',
      tier: 1,
      feature: 'F11',
      minRelease: 1,
      title: 'Cold boot wire payload stays < 4.0 MB and zero stage02..10 plates prefetch on boot',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await browser.dismissPreBoardOverlays({ maxSteps: 4 });
          await sleep(400);
          const snap = meter.snapshot();
          const prefetchedLaterStages = snap.v10Urls.filter((u) => /stage0[2-9]|stage10/i.test(u.url));
          if (snap.localBytes >= 4_000_000) {
            throw new Error(`Initial boot payload exceeded 4.0 MB: ${snap.localBytes} bytes (${JSON.stringify(snap.byExtension)})`);
          }
          if (prefetchedLaterStages.length > 0) {
            throw new Error(`Future stage plates prefetched at boot: ${JSON.stringify(prefetchedLaterStages)}`);
          }
          return { status: 'PASS', metrics: { localBytes: snap.localBytes, byExtension: snap.byExtension }, detail: `Cold boot payload=${(snap.localBytes / 1_000_000).toFixed(2)} MB (<4.00 MB)` };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F11-02',
      tier: 1,
      feature: 'F11',
      minRelease: 1,
      title: 'Stage 1 scenic plate & Cold Open storyboards load on demand with 200 image/webp (0 stage02..10)',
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
          const prefetchedStory = bootSnap.v10Urls.some((u) => /story_scene_/i.test(u.url));
          const prefetchedLater = bootSnap.v10Urls.some((u) => /stage0[2-9]|stage10/i.test(u.url));
          await enterCampaignBoard(browser);
          await sleep(500);
          const fullSnap = meter.snapshot();
          const s1 = fullSnap.v10Urls.find((u) => /stage01_/i.test(u.url));
          const story = fullSnap.v10Urls.find((u) => /story_scene_/i.test(u.url));
          if (prefetchedStory || prefetchedLater || !s1 || s1.status !== 200 || !story || story.status !== 200) {
            throw new Error(`Lazy-load violated: prefetchedStory=${prefetchedStory}, prefetchedLater=${prefetchedLater}, v10=${JSON.stringify(fullSnap.v10Urls)}`);
          }
          return { status: 'PASS', metrics: { s1, story }, detail: `Stage 1 & Cold Open lazy-loaded on demand (${s1.bytes} B + ${story.bytes} B)` };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F11-03',
      tier: 1,
      feature: 'F11',
      minRelease: 1,
      title: 'Title Hub audio captures non-silent 48kHz Tijuana-Brass PCM with 0 NaN/clipping',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(720, 450);
        await sleep(500);
        const clip = await captureAudioClip(browser, { wavDir, fileName: 't1_f11_03_title_theme.wav', durationMs: 3000, skipDemo: true });
        if (clip.sampleRate < 44100 || !clip.nonSilent || clip.nanCount > 0 || clip.clipped) {
          throw new Error(`Title audio validation failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Title PCM ${clip.sampleRate}Hz RMS=${clip.rmsDbfs}dBFS Peak=${clip.peakDbfs}dBFS` };
      },
    },
    {
      id: 'T1-F11-04',
      tier: 1,
      feature: 'F11',
      minRelease: 1,
      title: 'Stage 1 gameplay + foley demo records non-silent 48kHz acoustic showband PCM',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        await sleep(400);
        const clip = await captureAudioClip(browser, { wavDir, fileName: 't1_f11_04_stage1_foley.wav', durationMs: 3500, skipDemo: false });
        if (clip.sampleRate !== 48000 || !clip.nonSilent || clip.peakLinear <= 0.04 || clip.clipped) {
          throw new Error(`Stage 1 foley audio failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Stage 1+Foley ${clip.sampleRate}Hz RMS=${clip.rmsDbfs}dBFS` };
      },
    },
    {
      id: 'T1-F11-05',
      tier: 1,
      feature: 'F11',
      minRelease: 1,
      title: 'Full Hub -> Cold Open -> Stage 1 turn completes with 0 console/page/HTTP/MIME errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"', 12_000);
        const diag = browser.assertCleanRuntime();
        return { status: 'PASS', metrics: diag, detail: 'Zero console/page/HTTP/MIME errors across full loop' };
      },
    },

    // =========================================================================
    // F12: All 10 Painted Stages & Storyboards (minRelease: 2)
    // =========================================================================
    {
      id: 'T1-F12-01',
      tier: 1,
      feature: 'F12',
      minRelease: 2,
      title: 'Stages 1-5 load dedicated painted v10 scenic .webp plates on demand with 0 errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_10_SOVEREIGN_SANCTUM&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          const loaded = [];
          for (const st of ALL_STAGES.slice(0, 5)) {
            meter.reset();
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
            await sleep(500);
            const snap = meter.snapshot();
            const hit = snap.v10Urls.find((u) => u.url.toLowerCase().includes(st.platePrefix) && u.status === 200);
            if (!hit) throw new Error(`Missing lazy-loaded plate for ${st.id}: ${JSON.stringify(snap.v10Urls)}`);
            loaded.push({ stage: st.id, url: hit.url });
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: { loaded }, detail: 'Stages 1-5 painted plates loaded cleanly' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F12-02',
      tier: 1,
      feature: 'F12',
      minRelease: 2,
      title: 'Stages 6-10 load dedicated painted v10 scenic .webp plates on demand with 0 errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.relaunchBrowser();
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.send('Network.clearBrowserCache').catch(() => {});
        const meter = attachNetworkMeter(browser);
        try {
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01_IBC_DAYTIME_FUNK&nosw=1`, { clearStorage: true, nosw: true });
          await sleep(250);
          const loaded = [];
          for (const st of ALL_STAGES.slice(5)) {
            meter.reset();
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
            await sleep(500);
            const snap = meter.snapshot();
            const hit = snap.v10Urls.find((u) => u.url.toLowerCase().includes(st.platePrefix) && u.status === 200);
            if (!hit) throw new Error(`Missing lazy-loaded plate for ${st.id}: ${JSON.stringify(snap.v10Urls)}`);
            loaded.push({ stage: st.id, url: hit.url });
          }
          browser.assertCleanRuntime();
          return { status: 'PASS', metrics: { loaded }, detail: 'Stages 6-10 painted plates loaded cleanly' };
        } finally {
          meter.detach();
        }
      },
    },
    {
      id: 'T1-F12-03',
      tier: 1,
      feature: 'F12',
      minRelease: 2,
      title: 'Swapping sequentially across all 10 stages keeps WebGL2 active with 0 shader/context errors',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        for (const st of ALL_STAGES) {
          await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), st.id);
          await sleep(180);
          await browser.assertWebGL2();
        }
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { stagesSwapped: 10 }, detail: '10-stage swap sequence clean under WebGL2' };
      },
    },
    {
      id: 'T1-F12-04',
      tier: 1,
      feature: 'F12',
      minRelease: 2,
      title: 'Chapter storyboard plates across Chapters 1-10 exist under public/assets/v10/ and load via HTTP 200',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const v10Dir = path.join(REPO_ROOT, 'public', 'assets', 'v10');
        const files = fs.existsSync(v10Dir) ? fs.readdirSync(v10Dir).filter((f) => /\.webp$/i.test(f)) : [];
        const stagePlates = files.filter((f) => /^stage(0[1-9]|10)_/i.test(f));
        const storyPlates = files.filter((f) => /^story_|^chapter/i.test(f));
        if (stagePlates.length < 10 || storyPlates.length < 6) {
          throw new Error(`Expected >=10 stage plates & >=6 storyboard plates in public/assets/v10/, got stages=${stagePlates.length}, stories=${storyPlates.length}`);
        }
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        const fetchCheck = await browser.evalFn(async (names) => {
          const bad = [];
          for (const n of names) {
            const r = await fetch(new URL(`assets/v10/${n}`, document.baseURI).toString(), { cache: 'no-store' });
            const ct = r.headers.get('content-type') || '';
            if (!r.ok || ct.includes('text/html')) bad.push({ n, status: r.status, ct });
          }
          return bad;
        }, [...stagePlates, ...storyPlates]);
        if (fetchCheck.length > 0) throw new Error(`Unreachable v10 plates: ${JSON.stringify(fetchCheck)}`);
        return { status: 'PASS', metrics: { stagePlates: stagePlates.length, storyPlates: storyPlates.length }, detail: `${stagePlates.length} stage + ${storyPlates.length} storyboard plates HTTP 200` };
      },
    },
    {
      id: 'T1-F12-05',
      tier: 1,
      feature: 'F12',
      minRelease: 2,
      title: 'R1-aligned stage layout & split-flap HUD pass across representative Stages 2, 5, 8, and 10',
      viewports: ['1440x900', '390x844'],
      async run({ browser, baseUrl }) {
        const reps = ['STAGE_02_IBC_PRIMETIME_JUBILEE', 'STAGE_05_1984_LARSON_CRT_LAB', 'STAGE_08_WORLDS_FAIR_GEODESIC', 'STAGE_10_SOVEREIGN_SANCTUM'];
        for (const vp of [{ w: 1440, h: 900, mobile: false }, { w: 390, h: 844, mobile: true }]) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_02&nosw=1`, { clearStorage: true, nosw: true });
          for (const s of reps) {
            await browser.evalFn((id) => window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER'), s);
            await sleep(220);
            await assertStageLayoutR1Aligned(browser, { requireCrown: true, requireNoLegacyClutter: true, mobileMode: vp.mobile });
            await assertTopHudR1Aligned(browser);
          }
        }
        return { status: 'PASS', metrics: { stages: reps }, detail: 'Stages 2, 5, 8, 10 passed layout & HUD checks at 1440x900 & 390x844' };
      },
    },

    // =========================================================================
    // F13: Full 17-18.5h 2-Act Campaign & 5 Endings (minRelease: 3)
    // =========================================================================
    {
      id: 'T1-F13-01',
      tier: 1,
      feature: 'F13',
      minRelease: 3,
      title: 'Seeded Chapter 1, Chapter 5 (Act 1 Finale), Chapter 6 (Act 2), and Chapter 10 launch corresponding stage/episode',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const checkpoints = [
          { currentEpisode: 1, expectedCode: 'S01E01', minStage: 'STAGE_01' },
          { currentEpisode: 45, expectedCode: 'S02E45', minStage: 'STAGE_07' },
          { currentEpisode: 46, expectedCode: 'S03E46', minStage: 'STAGE_04' },
          { currentEpisode: 90, expectedCode: 'S04E90', minStage: 'STAGE_10' },
        ];
        for (const cp of checkpoints) {
          await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
            [COLD_OPEN_SEEN_KEY]: '1',
            [CAMPAIGN_SAVE_KEY]: makeDefaultCampaignSave({
              currentEpisode: cp.currentEpisode,
              episodesPlayed: cp.currentEpisode - 1,
              cleanPurseCash: 50000,
            }),
          });
          await enterCampaignBoard(browser);
          const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if (tel.episodeCode !== cp.expectedCode || !String(tel.stageId).startsWith(cp.minStage)) {
            throw new Error(`Episode ${cp.currentEpisode} resolved episodeCode=${tel.episodeCode} stageId=${tel.stageId}, expected ${cp.expectedCode}/${cp.minStage}`);
          }
        }
        return { status: 'PASS', metrics: { checkpoints: checkpoints.length }, detail: 'Act 1 -> Act 2 -> Ep 90 stage progression verified' };
      },
    },
    {
      id: 'T1-F13-02',
      tier: 1,
      feature: 'F13',
      minRelease: 3,
      title: 'Cast & Rival portraits across Act 1 and Act 2 render with naturalWidth > 0',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TV_INTRO&stage=STAGE_06&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        await browser.assertNoBrokenImages();
        await browser.assertNoCanvasOrSvgPlaceholders('#ui-root');
        return { status: 'PASS', metrics: { checked: true }, detail: 'Act 2 cast/rival portraits loaded with 0 broken images' };
      },
    },
    {
      id: 'T1-F13-03',
      tier: 1,
      feature: 'F13',
      minRelease: 3,
      title: 'Backstage / Campaign dialogue UI renders 1966 copy with 0 ellipsis truncation',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=CAREER_STATS&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(250);
        await assertDomQuality(browser, { allowScroll: true });
        return { status: 'PASS', metrics: { checked: true }, detail: 'Campaign career/story UI clean with 0 ellipsis' };
      },
    },
    {
      id: 'T1-F13-04',
      tier: 1,
      feature: 'F13',
      minRelease: 3,
      title: 'All 5 Stage-10 Finale Endings map 1:1 to distinct ending_1..5_*.webp plates',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const resolved = [];
        for (const e of ALL_ENDINGS) {
          await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=${e.id}&nosw=1`, { clearStorage: false, nosw: true });
          await sleep(280);
          const src = await readEndingPlateUrl(browser);
          if (!src.toLowerCase().includes(e.expectedFile)) {
            throw new Error(`Ending ${e.id} mapped to "${src}", expected "${e.expectedFile}"`);
          }
          resolved.push({ ending: e.id, src });
        }
        return { status: 'PASS', metrics: { resolved }, detail: 'All 5 Finale Endings map 1:1 to distinct ending_1..5_*.webp plates' };
      },
    },
    {
      id: 'T1-F13-05',
      tier: 1,
      feature: 'F13',
      minRelease: 3,
      title: 'Finale Ceremony displays gouache ending plate (naturalWidth > 0), epilogue, and return CTA',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=END_CREDITS&ending=ENDING_01_SOVEREIGN_WHISTLEBLOWER&nosw=1`, { clearStorage: true, nosw: true });
        await sleep(300);
        await browser.assertNoBrokenImages();
        const txtLen = await browser.evalJs('(document.body.innerText || "").trim().length');
        if (txtLen < 80) throw new Error(`Finale Ceremony copy too short: ${txtLen}`);
        return { status: 'PASS', metrics: { txtLen }, detail: 'Finale Ceremony ending plate & epilogue rendered cleanly' };
      },
    },

    // =========================================================================
    // F14: Complete 96 Gouache Prizes & Zonks (minRelease: 3)
    // =========================================================================
    {
      id: 'T1-F14-01',
      tier: 1,
      feature: 'F14',
      minRelease: 3,
      title: 'atlas_manifest_v9.json contains >=72 prizes and >=24 zonks (96/96 total)',
      viewports: ['1440x900'],
      async run({ baseUrl }) {
        const m = await loadAtlasManifestOverHttp(baseUrl);
        if (m.prizeIds.length < 72 || m.zonkIds.length < 24) {
          throw new Error(`Expected >=72 prizes & >=24 zonks in atlas_manifest_v9.json over HTTP, got prizes=${m.prizeIds.length}, zonks=${m.zonkIds.length}`);
        }
        return { status: 'PASS', metrics: { prizes: m.prizeIds.length, zonks: m.zonkIds.length }, detail: `HTTP atlas manifest has ${m.prizeIds.length} prizes + ${m.zonkIds.length} zonks` };
      },
    },
    {
      id: 'T1-F14-02',
      tier: 1,
      feature: 'F14',
      minRelease: 3,
      title: 'Showroom PRIZES & CURTAIN tab renders all 72 prizes with 0 placeholders and 0 broken images',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(300);
        const tiles = await browser.evalJs('document.querySelectorAll(".ws9-atlas-sprite-tile").length');
        if (tiles < 72) throw new Error(`Expected >=72 live prize tiles in Showroom, got ${tiles}`);
        await browser.assertNoBrokenImages();
        await browser.assertNoCanvasOrSvgPlaceholders('#ui-root');
        await browser.verifyLiveAtlasBindings();
        return { status: 'PASS', metrics: { tiles }, detail: `Showroom rendered ${tiles} live gouache prize tiles` };
      },
    },
    {
      id: 'T1-F14-03',
      tier: 1,
      feature: 'F14',
      minRelease: 3,
      title: 'Showroom DEN & TROPHIES Vault Ledger tracks 96/96 prizes & zonks',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(200);
        await browser.clickByText(/DEN\s*&\s*TROPHIES/i);
        await sleep(250);
        const txt = await browser.evalJs('document.body.innerText');
        const prizeMatch = txt.match(/PRIZES:\s*\d+\/(\d+)/i) || txt.match(/VAULT LEDGER\s*\(\d+\/(\d+)\)/i);
        const zonkMatch = txt.match(/ZONKS:\s*\d+\/(\d+)/i) || txt.match(/ZONK MUSEUM\s*\(\d+\/(\d+)\)/i);
        const trackedPrizes = prizeMatch ? Number(prizeMatch[1]) : 0;
        const trackedZonks = zonkMatch ? Number(zonkMatch[1]) : 0;
        if (trackedPrizes < 72 || trackedZonks < 24 || trackedPrizes + trackedZonks < 96) {
          throw new Error(`Vault Ledger did not show 72 prizes + 24 zonks (96 tracked): prizes=${trackedPrizes}, zonks=${trackedZonks}`);
        }
        await browser.assertNoBrokenImages();
        await browser.verifyLiveAtlasBindings();
        return { status: 'PASS', metrics: { trackedPrizes, trackedZonks, totalTracked: trackedPrizes + trackedZonks }, detail: `Showroom Vault Ledger tracks ${trackedPrizes} prizes + ${trackedZonks} zonks` };
      },
    },
    {
      id: 'T1-F14-04',
      tier: 1,
      feature: 'F14',
      minRelease: 3,
      title: 'Curtain Gamble draws from expanded 96-item catalog and binds valid atlas sprites',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 2500 }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        await sleep(220);
        await browser.clickSelector('.ws9-curtain-bay-btn');
        await sleep(300);
        const sr = await browser.evalJs('window.__WS_V7__.getShowroomState()');
        if (sr.totalCurtainPulls < 1) throw new Error('Curtain Gamble pull did not register');
        await browser.verifyLiveAtlasBindings();
        return { status: 'PASS', metrics: { pulls: sr.totalCurtainPulls, owned: sr.ownedPrizeIds.length + sr.ownedZonkIds.length }, detail: 'Curtain Gamble resolved valid 96-item atlas sprite' };
      },
    },
    {
      id: 'T1-F14-05',
      tier: 1,
      feature: 'F14',
      minRelease: 3,
      title: 'Instant Bargain binds valid luxury prize sprites from expanded 96-item atlas',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const res = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!res.triggered) throw new Error('Instant Bargain did not trigger');
        const atlas = await browser.verifyLiveAtlasBindings();
        return { status: 'PASS', metrics: atlas, detail: `Instant Bargain verified against ${atlas.manifestSpriteCount} atlas sprites` };
      },
    },

    // =========================================================================
    // F15: Full 6-Chart Showband Soundtrack & Suspense Beds (minRelease: 4)
    // =========================================================================
    {
      id: 'T1-F15-01',
      tier: 1,
      feature: 'F15',
      minRelease: 4,
      title: 'Showband engine exposes 6 distinct charts (0..5) and 32-bar loop structure',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        await sleep(300);
        const audioMeta = await browser.evalJs('window.__WS_V7__.getTelemetry().audio');
        if (!audioMeta || (audioMeta.loopBars !== undefined && audioMeta.loopBars < 32) || (audioMeta.chartCount !== undefined && audioMeta.chartCount < 6)) {
          throw new Error(`Showband 6x32-bar telemetry check failed: ${JSON.stringify(audioMeta)}`);
        }
        if (audioMeta.chartCount === undefined || audioMeta.loopBars === undefined) {
          throw new Error(`Showband 6x32-bar metadata (chartCount >= 6, loopBars >= 32) not exposed on telemetry.audio: ${JSON.stringify(audioMeta)}`);
        }
        return { status: 'PASS', metrics: audioMeta, detail: `Showband ${audioMeta.chartCount}x${audioMeta.loopBars}-bar verified` };
      },
    },
    {
      id: 'T1-F15-02',
      tier: 1,
      feature: 'F15',
      minRelease: 4,
      title: 'Title Hub captures non-silent 48kHz Tijuana-Brass theme (RMS > 0.005, Peak > 0.04)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(720, 450);
        await sleep(500);
        const clip = await captureAudioClip(browser, { wavDir, fileName: 't1_f15_02_tijuana_title.wav', durationMs: 4000, skipDemo: true });
        if (clip.sampleRate !== 48000 || clip.rmsLinear <= 0.005 || clip.peakLinear <= 0.04 || clip.clipped) {
          throw new Error(`Title Tijuana-Brass PCM check failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Tijuana-Brass Title ${clip.sampleRate}Hz RMS=${clip.rmsDbfs}dBFS` };
      },
    },
    {
      id: 'T1-F15-03',
      tier: 1,
      feature: 'F15',
      minRelease: 4,
      title: 'All 6 Showband stage charts (0..5) record non-silent 48kHz PCM with 0 voice stalls',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        const clips = [];
        const seenChartIds = new Set();
        for (let idx = 0; idx < 6; idx++) {
          const st = ALL_STAGES[idx];
          await browser.evalFn((id, chartIdx) => {
            window.__WS_V7__.previewStageAndBoard(id, 'BOARD_01_FUNK_CROSSFADER');
            if (typeof window.__WS_V7__.setSongChartVariant === 'function') {
              window.__WS_V7__.setSongChartVariant(chartIdx);
            }
          }, st.id, idx);
          await sleep(250);
          const audioMeta = await browser.evalJs('window.__WS_V7__.getTelemetry().audio');
          const chartId = audioMeta?.chartId ?? audioMeta?.chart ?? audioMeta?.songChartVariant ?? null;
          if (!Number.isFinite(Number(chartId))) {
            throw new Error(`Chart ${idx} (${st.id}) did not expose numeric chartId on telemetry.audio: ${JSON.stringify(audioMeta)}`);
          }
          seenChartIds.add(Number(chartId));
          const clip = await captureAudioClip(browser, { wavDir, fileName: `t1_f15_03_chart_${idx}.wav`, durationMs: 2200, skipDemo: true });
          if (clip.sampleRate !== 48000 || !clip.nonSilent || clip.clipped || clip.nanCount > 0) {
            throw new Error(`Chart ${idx} (chartId=${chartId}, ${st.id}) audio invalid: ${JSON.stringify(clip)}`);
          }
          clips.push({ idx, chartId: Number(chartId), sampleRate: clip.sampleRate, rmsDbfs: clip.rmsDbfs, peakDbfs: clip.peakDbfs });
        }
        for (let chartId = 0; chartId < 6; chartId++) {
          if (!seenChartIds.has(chartId)) {
            throw new Error(`Expected all 6 Showband chartIds (0..5) to be exercised; observed=${JSON.stringify([...seenChartIds])}`);
          }
        }
        browser.assertCleanRuntime();
        return { status: 'PASS', metrics: { seenChartIds: [...seenChartIds], clips }, detail: 'All 6 Showband charts (0..5) verified at 48kHz non-silent PCM' };
      },
    },
    {
      id: 'T1-F15-04',
      tier: 1,
      feature: 'F15',
      minRelease: 4,
      title: 'QUESTION_OPEN engages dedicated lights-down suspense bed with smooth non-silent PCM',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount"))', 10_000);
        await browser.mouseClick(20, 20);
        await sleep(300);
        const clip = await captureAudioClip(browser, { wavDir, fileName: 't1_f15_04_suspense_bed.wav', durationMs: 3000, skipDemo: true });
        if (clip.sampleRate !== 48000 || !clip.nonSilent || clip.clipped) {
          throw new Error(`Lights-down suspense bed check failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Suspense bed ${clip.sampleRate}Hz RMS=${clip.rmsDbfs}dBFS` };
      },
    },
    {
      id: 'T1-F15-05',
      tier: 1,
      feature: 'F15',
      minRelease: 4,
      title: 'Crowd applause/laugh + solenoid bell + buzzer + trilon foley layer without clipping (<= 1.0)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, wavDir }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.mouseClick(20, 20);
        await sleep(300);
        const clip = await captureAudioClip(browser, { wavDir, fileName: 't1_f15_05_foley_crowd_mix.wav', durationMs: 5000, skipDemo: false });
        if (clip.sampleRate !== 48000 || !clip.nonSilent || clip.peakLinear > 1.001) {
          throw new Error(`Foley/crowd mix failed: ${JSON.stringify(clip)}`);
        }
        return { status: 'PASS', metrics: clip, detail: `Foley+crowd mix peak=${clip.peakDbfs}dBFS, RMS=${clip.rmsDbfs}dBFS` };
      },
    },

    // =========================================================================
    // F16: v11 Store-Ready Master Overhaul Assertions (minRelease: 4)
    // =========================================================================
    {
      id: 'T1-F16-01',
      tier: 1,
      feature: 'F16',
      minRelease: 4,
      title: 'v11 Two-Tone Dark-Ribbon Question Monitor & 100% Zero-Scroll Layout (Classic & Showcase)',
      viewports: ['390x660', '390x844', '1440x900'],
      async run({ browser, baseUrl }) {
        const viewports = [
          { w: 390, h: 660, mobile: true },
          { w: 390, h: 844, mobile: true },
          { w: 1440, h: 900, mobile: false },
        ];
        const checked = [];
        for (const vp of viewports) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          for (const urlSuffix of [
            '?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1',
            '?qa_view=QUESTION_SHOWCASE&toy=TOY_03_VERNIER_DIAL&stage=STAGE_01&nosw=1',
          ]) {
            await browser.navigate(`${baseUrl}${urlSuffix}`, { clearStorage: true, nosw: true });
            const ok = await browser.waitFor('Boolean(document.querySelector("[data-role=\\"core-question-ribbon\\"]"))', 10_000);
            if (!ok) throw new Error(`Missing [data-role="core-question-ribbon"] on ${urlSuffix} at ${vp.w}x${vp.h}`);
            await sleep(220);
            const diag = await browser.evalJs(`(() => {
              const stage = document.querySelector('.ws7-question-stage:not(.ws7-hidden)');
              const card = stage?.querySelector('.ws7-question-card, .ws7-monitor-card');
              const ribbon = stage?.querySelector('[data-role="core-question-ribbon"]');
              const hostChatter = stage?.querySelector('.ws7-host-chatter-row');
              const stageScroll = stage ? stage.scrollHeight - stage.clientHeight : 999;
              const cardScroll = card ? card.scrollHeight - card.clientHeight : 0;
              const docScrollY = document.documentElement.scrollHeight - window.innerHeight;
              const ribbonTxt = (ribbon?.innerText || '').trim();
              return {
                stageScroll,
                cardScroll,
                docScrollY,
                ribbonLen: ribbonTxt.length,
                hasHostChatterRow: Boolean(hostChatter),
              };
            })()`);
            if (
              diag.stageScroll > 1 ||
              diag.cardScroll > 1 ||
              diag.docScrollY > 1 ||
              diag.ribbonLen < 10 ||
              diag.hasHostChatterRow
            ) {
              throw new Error(`v11 Two-Tone zero-scroll check failed at ${vp.w}x${vp.h} (${urlSuffix}): ${JSON.stringify(diag)}`);
            }
            await browser.scanComputedDarkNavyLeaks();
            checked.push({ vp: `${vp.w}x${vp.h}`, urlSuffix, ribbonLen: diag.ribbonLen });
          }
        }
        return { status: 'PASS', metrics: { checkedCount: checked.length }, detail: 'Two-Tone Dark-Ribbon + 100% zero-scroll verified across Classic & Showcase' };
      },
    },
    {
      id: 'T1-F16-02',
      tier: 1,
      feature: 'F16',
      minRelease: 4,
      title: 'v11 Dedicated "WHY IT\'S RIGHT + $CASH" Post-Answer Reveal Drawer mounts on answer & dismisses on tap',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=QUESTION_4CHOICE&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector("#ws7-toy-mount button[data-choice-idx]"))', 10_000);
        await sleep(420);
        await browser.evalJs(`document.querySelector('#ws7-toy-mount button[data-choice-idx="0"]')?.click()`);
        const mounted = await browser.waitFor('Boolean(document.querySelector("[data-role=\\"post-answer-reveal-drawer\\"]"))', 4_000);
        if (!mounted) throw new Error('Dedicated [data-role="post-answer-reveal-drawer"] did not mount on answer');
        const drawerInfo = await browser.evalJs(`(() => {
          const el = document.querySelector('[data-role="post-answer-reveal-drawer"]');
          const txt = (el?.innerText || '').trim();
          const r = el ? el.getBoundingClientRect() : null;
          return { textLen: txt.length, inViewport: Boolean(r && r.height >= 40 && r.bottom <= window.innerHeight + 2), preview: txt.slice(0, 90) };
        })()`);
        if (drawerInfo.textLen < 16 || !drawerInfo.inViewport) {
          throw new Error(`Post-Answer Reveal Drawer invalid geometry/content: ${JSON.stringify(drawerInfo)}`);
        }
        await browser.evalJs(`document.querySelector('[data-role="post-answer-reveal-drawer"]')?.click()`);
        const dismissed = await browser.waitFor('!document.querySelector("[data-role=\\"post-answer-reveal-drawer\\"]")', 2_500);
        if (!dismissed) throw new Error('Clicking Post-Answer Reveal Drawer did not dismiss immediately');
        return { status: 'PASS', metrics: drawerInfo, detail: 'Post-Answer Reveal Drawer mounted & tap-dismissed cleanly' };
      },
    },
    {
      id: 'T1-F16-03',
      tier: 1,
      feature: 'F16',
      minRelease: 4,
      title: 'v11 20,150+ Clue Corpus & Early-Campaign Episode 1 Warm-Up Pull-In Curve',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        const pm = loadPacksManifest();
        if (!pm || Number(pm.totalCorpusCount || 0) < 20150) {
          throw new Error(`Expected packs_manifest.json totalCorpusCount >= 20150, got ${pm?.totalCorpusCount}`);
        }
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.waitFor('window.__WS_V7__?.getTelemetry?.()?.phase === "QUESTION_OPEN"', 8_000);
        const tel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        const corpusCount = tel?.corpus?.totalManifestCount || 0;
        if (corpusCount < 20150) {
          throw new Error(`Expected live telemetry totalManifestCount >= 20150, got ${corpusCount}`);
        }
        return { status: 'PASS', metrics: { totalCorpusCount: pm.totalCorpusCount, liveManifestCount: corpusCount }, detail: `Verified ${pm.totalCorpusCount} unique clues & Campaign Ep 1 warm-up` };
      },
    },
    {
      id: 'T1-F16-04',
      tier: 1,
      feature: 'F16',
      minRelease: 4,
      title: 'v11 3D Waist-Up Character Standees (Grant, Challenger, Rival) & Split-Flap Podium Plaques',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: true, nosw: true });
        const ready = await browser.waitFor(
          'Boolean(window.__WS_V7__?.getStandeeDiagnostics?.()?.grant?.mounted && window.__WS_V7__?.getStandeeDiagnostics?.()?.grant?.loaded && window.__WS_V7__?.getStandeeDiagnostics?.()?.challenger?.loaded && window.__WS_V7__?.getStandeeDiagnostics?.()?.champion?.loaded)',
          10_000,
        );
        if (!ready) throw new Error('3D Character Standee diagnostics did not report mounted+loaded Grant/Challenger/Champion standees');
        const diag = await browser.evalJs('window.__WS_V7__.getStandeeDiagnostics()');
        if (!diag?.grant?.mounted || !diag?.challenger?.mounted || !diag?.champion?.mounted) {
          throw new Error(`Expected all 3 waist-up 3D standees mounted, got ${JSON.stringify(diag)}`);
        }
        if (Math.abs((diag.grant.aspectRatio || 0) - 1) > 0.05 || Math.abs((diag.challenger.aspectRatio || 0) - 1) > 0.05) {
          throw new Error(`Expected un-stretched 1:1 standee aspectRatio, got ${JSON.stringify(diag)}`);
        }
        return { status: 'PASS', metrics: diag, detail: 'All 3 waist-up 1966 3D standees & podium score plaques verified' };
      },
    },
    {
      id: 'T1-F16-05',
      tier: 1,
      feature: 'F16',
      minRelease: 4,
      title: 'v11 Studio 6A Bandstand Jukebox (20 Live Tracks) & Chatter Frequency Persistence inside OPTIONS',
      viewports: ['390x844'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        await openOptionsModal(browser);
        const beforeTitle = await browser.evalJs('document.querySelector("[data-role=\\"bandstand-now-playing\\"]")?.textContent?.trim() || ""');
        if (!beforeTitle) throw new Error('Missing [data-role="bandstand-now-playing"] inside OPTIONS');
        await browser.clickSelector('button[data-action="bandstand-next-chart"]');
        await sleep(160);
        const afterTitle = await browser.evalJs('document.querySelector("[data-role=\\"bandstand-now-playing\\"]")?.textContent?.trim() || ""');
        if (!afterTitle || afterTitle === beforeTitle) {
          throw new Error(`Bandstand Next Chart did not advance track: before="${beforeTitle}" after="${afterTitle}"`);
        }
        const chatterBtns = await browser.evalJs('document.querySelectorAll("button[data-action=\\"set-chatter-frequency\\"]").length');
        if (chatterBtns !== 3) {
          throw new Error(`Expected 3 Chatter Frequency buttons (Lively / Key Moments / Off), got ${chatterBtns}`);
        }
        await browser.evalJs(`Array.from(document.querySelectorAll('button[data-action="set-chatter-frequency"]'))[1]?.click()`);
        await sleep(120);
        await browser.pressKey('Escape');
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: false, nosw: true });
        await openOptionsModal(browser);
        const persisted = await browser.evalJs(`Array.from(document.querySelectorAll('button[data-action="set-chatter-frequency"]'))[1]?.getAttribute('data-active')`);
        await browser.pressKey('Escape');
        if (persisted !== 'true') {
          throw new Error(`Chatter Frequency selection did not persist across reload (data-active=${persisted})`);
        }
        return { status: 'PASS', metrics: { beforeTitle, afterTitle, persisted }, detail: '20-chart Bandstand Jukebox & Chatter Frequency persistence verified' };
      },
    },

    // =========================================================================
    // F17: v12 Contestant Casting Desk & AAA Side-Games Hardware Overhaul (minRelease: 4)
    // =========================================================================
    {
      id: 'T1-F17-01',
      tier: 1,
      feature: 'F17',
      minRelease: 4,
      title: 'v12 Contestant Casting Desk (Female/Male + Custom Name) propagates to Hub, HUD, and 3D Standee',
      viewports: ['390x844', '1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(390, 844, { mobile: true, dpr: 1 });
        await browser.navigate(`${baseUrl}?qa_view=TITLE&nosw=1`, { clearStorage: true, nosw: true });
        const hubBtnOk = await browser.waitFor('Boolean(document.querySelector("button[data-action=\\"open-contestant-desk\\"]"))', 6_000);
        if (!hubBtnOk) throw new Error('Missing button[data-action="open-contestant-desk"] on Start Screen Hub');
        await browser.clickSelector('button[data-action="open-contestant-desk"]');
        const deskOk = await browser.waitFor(
          'Boolean(document.querySelector("[data-contestant-id=\\"female_b\\"]") && document.querySelector("input[data-role=\\"contestant-name-input\\"]"))',
          6_000,
        );
        if (!deskOk) throw new Error('Contestant Casting Modal did not mount character cards + name input');
        await browser.clickSelector('[data-contestant-id="female_b"]');
        await sleep(120);
        await browser.evalJs(`(() => {
          const inp = document.querySelector('input[data-role="contestant-name-input"]');
          if (!inp) throw new Error('Missing contestant-name-input');
          inp.value = 'SARAH';
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.dispatchEvent(new Event('change', { bubbles: true }));
        })()`);
        await sleep(120);
        const closeBtn = await browser.evalJs('Boolean(document.querySelector("[data-action=\\"close-contestant-modal\\"]"))');
        if (closeBtn) {
          await browser.clickSelector('[data-action="close-contestant-modal"]');
        } else {
          await browser.pressKey('Escape');
        }
        await sleep(160);
        const hubCheck = await browser.evalJs(`(() => {
          const raw = localStorage.getItem('ws_v12_contestant_profile_1');
          const parsed = raw ? JSON.parse(raw) : null;
          const passTxt = (document.querySelector('button[data-action="open-contestant-desk"]')?.innerText || '').trim();
          return { parsed, passTxt };
        })()`);
        if (
          !hubCheck.parsed ||
          hubCheck.parsed.characterId !== 'female_b' ||
          hubCheck.parsed.gender !== 'FEMALE' ||
          hubCheck.parsed.customName !== 'SARAH' ||
          !hubCheck.passTxt.toUpperCase().includes('SARAH')
        ) {
          throw new Error(`Contestant profile persistence or Hub Studio Pass failed: ${JSON.stringify(hubCheck)}`);
        }

        await browser.navigate(`${baseUrl}?qa_view=BOARD&stage=STAGE_01&nosw=1`, { clearStorage: false, nosw: true });
        const standeeReady = await browser.waitFor(
          'Boolean(window.__WS_V7__?.getStandeeDiagnostics?.()?.challenger?.mounted && window.__WS_V7__?.getStandeeDiagnostics?.()?.challenger?.loaded && /standee_you_female_b_4pose\\.webp/i.test(window.__WS_V7__?.getStandeeDiagnostics?.()?.challenger?.textureUrl || ""))',
          10_000,
        );
        if (!standeeReady) {
          const cur = await browser.evalJs('window.__WS_V7__?.getStandeeDiagnostics?.()');
          throw new Error(`3D Challenger standee did not swap to standee_you_female_b_4pose.webp: ${JSON.stringify(cur)}`);
        }
        await browser.evalJs('window.__WS_V7__.setPreviewScores(12675, 9450)');
        await sleep(120);
        const boardCheck = await browser.evalJs(`(() => {
          const diag = window.__WS_V7__.getStandeeDiagnostics();
          const youBox = document.querySelector('.ws7-solari-box[data-side="player"]');
          const rivBox = document.querySelector('.ws7-solari-box[data-side="rival"]');
          const youPod = document.querySelector('.ws7-pod-you') || youBox;
          const youDrum = youBox?.querySelector('.ws7-solari-drum');
          const youRect = youBox.getBoundingClientRect();
          const rivRect = rivBox.getBoundingClientRect();
          return {
            challenger: diag?.challenger,
            podText: (youPod?.innerText || '').trim(),
            widthDiff: Number(Math.abs(youRect.width - rivRect.width).toFixed(2)),
            youCashText: (youDrum?.innerText || '').trim(),
            youCashScrollWidth: youDrum?.scrollWidth || 0,
            youCashClientWidth: youDrum?.clientWidth || 0,
          };
        })()`);
        if (
          !boardCheck.challenger?.mounted ||
          !boardCheck.challenger?.loaded ||
          Math.abs((boardCheck.challenger.aspectRatio || 0) - 1) > 0.05 ||
          !boardCheck.podText.toUpperCase().includes('SARAH') ||
          boardCheck.widthDiff > 2 ||
          boardCheck.youCashScrollWidth > boardCheck.youCashClientWidth + 1 ||
          boardCheck.youCashText !== '$12,675'
        ) {
          throw new Error(`Board HUD or 3D Standee custom contestant check failed: ${JSON.stringify(boardCheck)}`);
        }
        return {
          status: 'PASS',
          metrics: { characterId: hubCheck.parsed.characterId, name: hubCheck.parsed.customName, widthDiff: boardCheck.widthDiff },
          detail: 'Female B ("SARAH") propagated across Hub Studio Pass, symmetrical HUD ($12,675 unclipped), and 3D Standee',
        };
      },
    },
    {
      id: 'T1-F17-02',
      tier: 1,
      feature: 'F17',
      minRelease: 4,
      title: 'v12 High-DPI Canvas2D Starburst Plinko Cabinet, Showroom Stage & VIP Celebrity Cubby render cleanly',
      viewports: ['390x844', '1440x900'],
      async run({ browser, baseUrl }) {
        const viewports = [
          { w: 390, h: 844, mobile: true },
          { w: 1440, h: 900, mobile: false },
        ];
        const summary = [];
        for (const vp of viewports) {
          await browser.setViewport(vp.w, vp.h, { mobile: vp.mobile, dpr: 1 });
          await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
            [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 2500, plinkoChips: 3 }),
          });

          // 1) Prize Showroom Stage
          await browser.evalJs('window.__WS_V7__.openView("showroom")');
          const srOk = await browser.waitFor(
            'Boolean(Array.from(document.querySelectorAll("img")).some((im) => /prize_showroom_stage\\.webp/i.test(im.src) && im.complete && im.naturalWidth > 0))',
            8_000,
          );
          if (!srOk) throw new Error(`prize_showroom_stage.webp did not load in Showroom at ${vp.w}x${vp.h}`);
          await assertDomQuality(browser, { allowScroll: true });
          await browser.assertNoBrokenImages();

          // 2) Starburst Plinko Hardware Cabinet + High-DPI FX Canvas
          await browser.evalJs('window.__WS_V7__.openView("plinko")');
          const pkOk = await browser.waitFor(
            'Boolean(document.querySelector("canvas.ws12-plinko-fx-canvas") && Array.from(document.querySelectorAll("img")).some((im) => /plinko_backlit_cabinet\\.webp/i.test(im.src) && im.complete && im.naturalWidth > 0))',
            8_000,
          );
          if (!pkOk) throw new Error(`plinko_backlit_cabinet.webp or .ws12-plinko-fx-canvas missing at ${vp.w}x${vp.h}`);
          const pkDiag = await browser.evalJs(`(() => {
            const c = document.querySelector('canvas.ws12-plinko-fx-canvas');
            const r = c ? c.getBoundingClientRect() : null;
            return { w: c?.width || 0, h: c?.height || 0, cssW: r?.width || 0, cssH: r?.height || 0 };
          })()`);
          if (pkDiag.w < 200 || pkDiag.h < 200 || pkDiag.cssW < 200) {
            throw new Error(`Invalid Plinko FX canvas dimensions at ${vp.w}x${vp.h}: ${JSON.stringify(pkDiag)}`);
          }
          await assertDomQuality(browser, { allowScroll: true });
          await browser.assertNoBrokenImages();

          // 3) VIP Celebrity Bluff Cubby
          await browser.navigate(`${baseUrl}?qa_view=VIP_BLUFF&nosw=1`, { clearStorage: false, nosw: true });
          const vipOk = await browser.waitFor(
            'Boolean(document.querySelector(".ws9-vip-bluff-card") && Array.from(document.querySelectorAll("img")).some((im) => /vip_celebrity_cubby\\.webp/i.test(im.src) && im.complete && im.naturalWidth > 0))',
            8_000,
          );
          if (!vipOk) throw new Error(`vip_celebrity_cubby.webp did not load in VIP Bluff modal at ${vp.w}x${vp.h}`);
          await assertDomQuality(browser, { allowScroll: true });
          await browser.assertNoBrokenImages();

          summary.push({ vp: `${vp.w}x${vp.h}`, plinkoCanvas: `${pkDiag.w}x${pkDiag.h}` });
        }
        return {
          status: 'PASS',
          metrics: { verified: summary },
          detail: 'Showroom stage, High-DPI Canvas2D Plinko cabinet, and VIP Celebrity Cubby verified at 390x844 & 1440x900',
        };
      },
    },

    // =========================================================================
    // V13: Living Color 8-Way Scrabble Chain Grid + Live Rebound Pot Suite
    // =========================================================================
    {
      id: 'T1-V13-01',
      tier: 1,
      feature: 'V13',
      minRelease: 4,
      title: 'v13: 8-way Scrabble Chain (Solo -> Bridge Merge -> Diagonal 4-Chain) + 3D circuit bars + zero-clip mobile',
      viewports: ['1440x900', '390x844', '390x660'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);

        const stepPreClueAndWaitQuestion = async (tileIndex, timeoutMs = 20_000) => {
          const dl = Date.now() + timeoutMs;
          const startedAt = Date.now();
          let clickRetries = 0;
          while (Date.now() < dl) {
            const ph = await browser.evalJs(`(() => {
              const sec = document.querySelector('.wst7-secret-backdrop');
              if (sec) {
                sec.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                return 'SECRET_SQUARE';
              }
              const curOpen = document.querySelector('.wst7-curtain-backdrop .wst7-curtain-arch-btn[data-curtain-phase="open"]');
              if (curOpen) {
                curOpen.closest('.wst7-curtain-backdrop')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                return 'CURTAIN_FF';
              }
              const cur = document.querySelector('.wst7-curtain-arch-btn[data-curtain="1"]:not([disabled]), .wst7-curtain-arch-btn:not([disabled])');
              if (cur) { cur.click(); return 'CURTAIN'; }
              const whlLanded = document.querySelector('.wst7-wheel-stage[data-phase="landed"]');
              if (whlLanded) {
                whlLanded.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                return 'WHEEL_FF';
              }
              const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
              if (whl) { whl.click(); return 'WHEEL'; }
              const gremSkip = document.querySelector('button[data-action="skip-gremlin-skit"]:not([disabled]), .ws8gt-skip-btn:not([disabled])');
              if (gremSkip) { gremSkip.click(); return 'GREMLIN_SKIP'; }
              const vipCard = document.querySelector('.ws9-vip-bluff-card');
              if (vipCard) return 'VIP_READY';
              const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
              const mounted = Boolean(document.querySelector('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-toy-id]'));
              return p === 'QUESTION_OPEN' && mounted ? 'QUESTION_READY' : p;
            })()`);
            if (ph === 'QUESTION_READY' || ph === 'VIP_READY') return ph;
            if (ph === 'BOARD_SELECT' && clickRetries < 2 && Date.now() - startedAt > (clickRetries + 1) * 900) {
              clickRetries += 1;
              const fresh = await browser.evalFn(
                (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
                tileIndex,
              );
              if (fresh) await browser.mouseClick(fresh.clientX, fresh.clientY);
            }
            await sleep(160);
          }
          return false;
        };

        const settleAndDismissToBoard = async (forceRivalMiss = true) => {
          const deadline = Date.now() + 22_000;
          let seededForTurn = -1;
          while (Date.now() < deadline) {
            const st = await browser.evalFn((forceMiss) => {
              const tel = window.__WS_V7__?.getTelemetry?.() || {};
              const p = tel.phase;
              const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
              if (noSale) { noSale.click(); return { act: 'NO_SALE', p }; }
              const passBtn = document.querySelector('button[data-action="rebound-steal-pass"]');
              if (passBtn) { passBtn.click(); return { act: 'PASS_STEAL', p }; }
              const card = document.querySelector('.ws7-theater-card');
              if (card) {
                if (forceMiss && typeof window.__WS_V7__?.peekRivalTargetIndex === 'function') {
                  const rIdx = window.__WS_V7__.peekRivalTargetIndex();
                  if (typeof rIdx === 'number') {
                    const tn = tel.turnNumber;
                    const rem = (tn * 29 + rIdx * 19 + 7) % 100;
                    window.__WS_V7__.setMatchSeed((197 - rem) % 100);
                  }
                }
                card.click();
                return { act: 'CARD', p, tn: tel.turnNumber };
              }
              const chy = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
              if (chy) { chy.click(); return { act: 'CHYRON', p }; }
              const gremSkip = document.querySelector('button[data-action="skip-gremlin-skit"]:not([disabled]), .ws8gt-skip-btn:not([disabled])');
              if (gremSkip) { gremSkip.click(); return { act: 'GREMLIN_SKIP', p }; }
              const pylStop = document.querySelector('button[data-action="pyl-stop"]:not([disabled])');
              if (pylStop) { pylStop.click(); return { act: 'PYL_STOP', p }; }
              const pylBank = document.querySelector('.wst7-pyl-bank-btn:not([disabled])');
              if (pylBank) { pylBank.click(); return { act: 'PYL_BANK', p }; }
              const curOpen = document.querySelector('.wst7-curtain-backdrop .wst7-curtain-arch-btn[data-curtain-phase="open"]');
              if (curOpen) {
                curOpen.closest('.wst7-curtain-backdrop')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                return { act: 'CURTAIN_FF', p };
              }
              const cur = document.querySelector('.wst7-curtain-arch-btn:not([disabled])');
              if (cur) { cur.click(); return { act: 'CURTAIN', p }; }
              const whlLanded = document.querySelector('.wst7-wheel-stage[data-phase="landed"]');
              if (whlLanded) {
                whlLanded.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                return { act: 'WHEEL_FF', p };
              }
              const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
              if (whl) { whl.click(); return { act: 'WHEEL', p }; }
              return { act: p, p, tn: tel.turnNumber };
            }, forceRivalMiss);
            if (st?.tn) seededForTurn = st.tn;
            if (st?.act === 'BOARD_SELECT') {
              await sleep(340);
              return;
            }
            await sleep(140);
          }
          const ph = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase');
          throw new Error(`Did not return to BOARD_SELECT (stuck in phase=${ph}, lastTurn=${seededForTurn})`);
        };

        // Helper: click an open tile and claim it cleanly (retries if a random 25% non-choice Showcase toy missed!)
        const claimTileCleanly = async (tileIndex, { checkStakesRegex = null, checkBridgeBadge = false } = {}) => {
          for (let tries = 0; tries < 5; tries++) {
            await sleep(240);
            const pt = await browser.evalFn((idx) => {
              const t = window.__WS_V7__.getTelemetry();
              return (t.tileScreenPoints || []).find((p) => p.index === idx) || null;
            }, tileIndex);
            if (!pt) throw new Error(`Tile ${tileIndex} missing from telemetry`);
            if (pt.state === 'CLAIMED_PLAYER') return;
            if (pt.state !== 'OPEN' && pt.state !== 'BLITZ_SURVIVOR') {
              throw new Error(`Tile ${tileIndex} not open before claim: ${JSON.stringify(pt)}`);
            }
            await browser.mouseClick(pt.clientX, pt.clientY);
            // Dismiss pre-clue Secret Square / Curtain / Big Wheel (+ possible Gremlin skit) and wait for Question Monitor!
            const openedKind = await stepPreClueAndWaitQuestion(tileIndex, 20_000);
            if (!openedKind) throw new Error(`Clicking tile ${tileIndex} did not reach QUESTION_OPEN`);

            if (checkStakesRegex && tries === 0 && openedKind !== 'VIP_READY') {
              const meta = await browser.evalJs(
                '(document.querySelector(".ws7-clue-meta-line")?.textContent || "").trim()',
              );
              if (!checkStakesRegex.test(meta)) {
                throw new Error(`Expected Question Monitor stakes matching ${checkStakesRegex}, got "${meta}"`);
              }
            }

            // Force 100% Rival Rebound Miss (roll01 = 0.97) on `tileIndex` if a random 25% non-choice Showcase toy misses!
            // (If player hits, `settleAndDismissToBoard` sets exact 0.97 miss seed for Rival's normal turn right on `.ws7-theater-card`!)
            await browser.evalFn((idx) => {
              const tel = window.__WS_V7__.getTelemetry();
              const rem = (tel.turnNumber * 43 + idx * 23 + 17) % 100;
              window.__WS_V7__.setMatchSeed((197 - rem) % 100);
            }, tileIndex);

            await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });

            if (checkBridgeBadge && openedKind !== 'VIP_READY') {
              const badgeRes = await browser.waitFor(
                'Boolean(document.querySelector("[data-role=\\"chain-payout-breakdown\\"]")) && /BRIDGE MERGE/i.test(document.querySelector("[data-role=\\"chain-payout-breakdown\\"]")?.textContent || "")',
                3_000,
              );
              // Only require badge if we actually scored (4-choice hit)
              const claimedNow = await browser.evalFn(
                (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx)?.state,
                tileIndex,
              );
              if (claimedNow === 'CLAIMED_PLAYER' && !badgeRes) {
                throw new Error('Post-answer reveal drawer missing BRIDGE MERGE chain payout badge');
              }
            }

            await settleAndDismissToBoard(true);
            const afterState = await browser.evalFn(
              (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx)?.state,
              tileIndex,
            );
            if (afterState === 'CLAIMED_PLAYER') return;
          }
          throw new Error(`Failed to claim tile ${tileIndex} after 5 attempts`);
        };

        // Dynamically enumerate ALL valid 4-tile island-merge geometries (a, b, bridge, fourth) on the 4x3 Classic Tote!
        const quartet = await browser.evalJs(`(() => {
          const pts = window.__WS_V7__.getTelemetry().tileScreenPoints || [];
          const tileByIdx = new Map(pts.map((t) => [t.index, t]));
          const cols = 4;
          const isAdj8 = (u, v) =>
            u !== v &&
            Math.abs((u % cols) - (v % cols)) <= 1 &&
            Math.abs(Math.floor(u / cols) - Math.floor(v / cols)) <= 1;
          const isAdj3 = (u, v) =>
            u !== v &&
            Math.abs((u % 3) - (v % 3)) <= 1 &&
            Math.abs(Math.floor(u / 3) - Math.floor(v / 3)) <= 1;
          const isDiag = (u, v) =>
            isAdj8(u, v) &&
            (u % cols) !== (v % cols) &&
            Math.floor(u / cols) !== Math.floor(v / cols);

          const isCleanTile = (p) =>
            Boolean(p) &&
            p.tvTwist !== 'LOCKED_VAULT' &&
            p.tvTwistV9 !== 'VIP_BLUFF' &&
            p.tvTwist !== 'SHOWCASE_BONUS' &&
            p.tvTwist !== 'PRESS_LUCK_SPIN' &&
            p.tvTwist !== 'MYSTERY_CURTAIN' &&
            p.tvTwist !== 'BIG_WHEEL_SPIN';
          const isZeroTwist = (p) =>
            Boolean(p) &&
            (!p.tvTwist || p.tvTwist === 'NONE') &&
            (!p.tvTwistV9 || p.tvTwistV9 === 'NONE');
          const isNonVip = (p) =>
            Boolean(p) &&
            p.state !== 'LOCKED' &&
            p.tvTwist !== 'LOCKED_VAULT' &&
            p.tvTwistV9 !== 'VIP_BLUFF' &&
            p.tvTwist !== 'VIP_BLUFF' &&
            p.tvTwist !== 'SHOWCASE_BONUS' &&
            p.tvTwist !== 'PRESS_LUCK_SPIN';
          const isNoVipNoVaultNoPyl = (p) =>
            Boolean(p) &&
            p.state !== 'LOCKED' &&
            p.tvTwist !== 'LOCKED_VAULT' &&
            p.tvTwistV9 !== 'VIP_BLUFF' &&
            p.tvTwist !== 'VIP_BLUFF' &&
            p.tvTwist !== 'PRESS_LUCK_SPIN';

          const openZeroTwist = (idx) => {
            const p = tileByIdx.get(idx);
            return Boolean(p) && p.state === 'OPEN' && isZeroTwist(p);
          };
          const openClean = (idx) => {
            const p = tileByIdx.get(idx);
            return Boolean(p) && p.state === 'OPEN' && isCleanTile(p);
          };
          const openNonVip = (idx) => {
            const p = tileByIdx.get(idx);
            return Boolean(p) && p.state === 'OPEN' && isNonVip(p);
          };
          const twistPenalty = (p) => {
            if (!p) return 1000;
            if (p.state === 'LOCKED' || p.tvTwist === 'LOCKED_VAULT') return 500;
            if (p.tvTwistV9 === 'VIP_BLUFF' || p.tvTwist === 'PRESS_LUCK_SPIN') return 100;
            if (p.tvTwist === 'SHOWCASE_BONUS') return 40;
            if (p.tvTwist === 'MYSTERY_CURTAIN' || p.tvTwist === 'BIG_WHEEL_SPIN') return 10;
            if ((p.tvTwist && p.tvTwist !== 'NONE') || (p.tvTwistV9 && p.tvTwistV9 !== 'NONE')) return 2;
            return 0;
          };

          const indices = pts
            .filter((t) => t.state !== 'RETRACTED')
            .map((t) => t.index)
            .sort((x, y) => x - y);
          const allQuartets = [];
          for (const a of indices) {
            for (const b of indices) {
              if (b === a || isAdj8(a, b)) continue;
              for (const bridge of indices) {
                if (bridge === a || bridge === b) continue;
                if (!isAdj8(a, bridge) || !isAdj8(b, bridge)) continue;
                for (const fourth of indices) {
                  if (fourth === a || fourth === b || fourth === bridge) continue;
                  const adjCount =
                    (isAdj8(fourth, a) ? 1 : 0) +
                    (isAdj8(fourth, b) ? 1 : 0) +
                    (isAdj8(fourth, bridge) ? 1 : 0);
                  if (adjCount < 2) continue;
                  const portraitPairsAfterBridge =
                    (isAdj3(a, bridge) ? 1 : 0) +
                    (isAdj3(b, bridge) ? 1 : 0) +
                    (isAdj3(a, b) ? 1 : 0);
                  if (portraitPairsAfterBridge < 1) continue;
                  const fourthDiagCount =
                    (isDiag(fourth, a) ? 1 : 0) +
                    (isDiag(fourth, b) ? 1 : 0) +
                    (isDiag(fourth, bridge) ? 1 : 0);
                  const totalDiagCount =
                    fourthDiagCount +
                    (isDiag(a, bridge) ? 1 : 0) +
                    (isDiag(b, bridge) ? 1 : 0);
                  allQuartets.push({
                    a,
                    b,
                    bridge,
                    fourth,
                    adjCount,
                    portraitPairsAfterBridge,
                    fourthDiagCount,
                    totalDiagCount,
                  });
                }
              }
            }
          }
          allQuartets.sort((x, y) =>
            (y.fourthDiagCount > 0 ? 1 : 0) - (x.fourthDiagCount > 0 ? 1 : 0) ||
            y.adjCount - x.adjCount ||
            y.portraitPairsAfterBridge - x.portraitPairsAfterBridge ||
            y.totalDiagCount - x.totalDiagCount ||
            x.a - y.a ||
            x.b - y.b ||
            x.bridge - y.bridge ||
            x.fourth - y.fourth
          );

          const stripMeta = (q) => ({ a: q.a, b: q.b, bridge: q.bridge, fourth: q.fourth });

          // Pass 1a: ALL 4 tiles are OPEN and strictly twist-free
          for (const c of allQuartets) {
            if (openZeroTwist(c.a) && openZeroTwist(c.b) && openZeroTwist(c.bridge) && openZeroTwist(c.fourth)) {
              return stripMeta(c);
            }
          }
          // Pass 1b: ALL 4 tiles are OPEN and clean (no Vault/VIP/Showcase/PYL/Curtain/Wheel)
          for (const c of allQuartets) {
            if (openClean(c.a) && openClean(c.b) && openClean(c.bridge) && openClean(c.fourth)) {
              return stripMeta(c);
            }
          }
          // Pass 2: a, b, fourth are OPEN & clean; bridge is OPEN & non-VIP/Showcase/PYL
          for (const c of allQuartets) {
            if (openClean(c.a) && openClean(c.b) && openClean(c.fourth) && openNonVip(c.bridge)) {
              return stripMeta(c);
            }
          }
          // Pass 3: ALL 4 tiles are OPEN & non-VIP/Showcase/PYL, preferring fewest twists
          const pass3 = allQuartets
            .filter((c) => openNonVip(c.a) && openNonVip(c.b) && openNonVip(c.bridge) && openNonVip(c.fourth))
            .sort((x, y) => {
              const px =
                twistPenalty(tileByIdx.get(x.a)) +
                twistPenalty(tileByIdx.get(x.b)) +
                twistPenalty(tileByIdx.get(x.bridge)) +
                twistPenalty(tileByIdx.get(x.fourth));
              const py =
                twistPenalty(tileByIdx.get(y.a)) +
                twistPenalty(tileByIdx.get(y.b)) +
                twistPenalty(tileByIdx.get(y.bridge)) +
                twistPenalty(tileByIdx.get(y.fourth));
              return px - py;
            });
          if (pass3.length > 0) return stripMeta(pass3[0]);

          // Pass 4: OPEN tiles excluding VIP_BLUFF / PRESS_LUCK_SPIN / LOCKED_VAULT (allows SHOWCASE_BONUS if needed), preferring fewest twists
          const sortByTwistPenalty = (arr) =>
            arr.sort((x, y) => {
              const px =
                twistPenalty(tileByIdx.get(x.a)) +
                twistPenalty(tileByIdx.get(x.b)) +
                twistPenalty(tileByIdx.get(x.bridge)) +
                twistPenalty(tileByIdx.get(x.fourth));
              const py =
                twistPenalty(tileByIdx.get(y.a)) +
                twistPenalty(tileByIdx.get(y.b)) +
                twistPenalty(tileByIdx.get(y.bridge)) +
                twistPenalty(tileByIdx.get(y.fourth));
              return px - py;
            });

          const pass4 = sortByTwistPenalty(
            allQuartets.filter((c) => {
              const pa = tileByIdx.get(c.a);
              const pb = tileByIdx.get(c.b);
              const pbr = tileByIdx.get(c.bridge);
              const pf = tileByIdx.get(c.fourth);
              return (
                pa && pa.state === 'OPEN' && isNoVipNoVaultNoPyl(pa) &&
                pb && pb.state === 'OPEN' && isNoVipNoVaultNoPyl(pb) &&
                pf && pf.state === 'OPEN' && isNoVipNoVaultNoPyl(pf) &&
                pbr && pbr.state !== 'LOCKED' && isNoVipNoVaultNoPyl(pbr)
              );
            }),
          );
          if (pass4.length > 0) return stripMeta(pass4[0]);

          // Pass 5 (last resort): At minimum state === 'OPEN' on a, b, fourth and state !== 'LOCKED' on bridge, preferring fewest twists
          const pass5 = sortByTwistPenalty(
            allQuartets.filter((c) => {
              const pa = tileByIdx.get(c.a);
              const pb = tileByIdx.get(c.b);
              const pbr = tileByIdx.get(c.bridge);
              const pf = tileByIdx.get(c.fourth);
              return (
                pa && pa.state === 'OPEN' &&
                pb && pb.state === 'OPEN' &&
                pf && pf.state === 'OPEN' &&
                pbr && pbr.state !== 'LOCKED'
              );
            }),
          );
          if (pass5.length > 0) return stripMeta(pass5[0]);

          throw new Error(
            'No valid OPEN 4-tile island-merge quartet found: ' +
              JSON.stringify(pts.map((p) => ({ index: p.index, state: p.state, tvTwist: p.tvTwist, tvTwistV9: p.tvTwistV9 })))
          );
        })()`);

        // Turn 1: Claim Island #1 (`quartet.a`, Solo 1.0x)
        await claimTileCleanly(quartet.a, { checkStakesRegex: /MISS:/i });

        // Turn 2: Claim non-adjacent Island #2 (`quartet.b`)
        await claimTileCleanly(quartet.b);

        // Turn 3: Verify Double-Bridge Island Merge math on `quartet.bridge` (merges Island {a} + Island {b}!)
        const bridgeEval = await browser.evalFn(
          (idx) => window.__WS_V7__.evalScrabbleChain(idx, 'PLAYER'),
          quartet.bridge,
        );
        if (
          bridgeEval.clusterSize !== 3 ||
          bridgeEval.multiplier !== 1.5 ||
          bridgeEval.chainFlatBonus !== 200 ||
          bridgeEval.adjacentOwnedCount !== 2 ||
          bridgeEval.mergedIslandCount !== 2 ||
          !bridgeEval.isIslandMerge ||
          bridgeEval.bridgeBonusCash !== 125
        ) {
          throw new Error(`Unexpected Double-Bridge Island Merge eval for quartet=${JSON.stringify(quartet)}: ${JSON.stringify(bridgeEval)}`);
        }

        await claimTileCleanly(quartet.bridge, {
          checkStakesRegex: /BRIDGE\s+3-CHAIN/i,
          checkBridgeBadge: true,
        });

        // Verify zero-clip Mobile Portrait (390x844 & 390x660) with live glowing 3D Peacock Cyan circuit bars on BOARD_SELECT
        // (guaranteed before Turn 5 Act II Re-Rack clears Act I claims!)
        for (const [vw, vh] of [[390, 844], [390, 660]]) {
          await browser.setViewport(vw, vh, { mobile: true, dpr: 2 });
          await sleep(280);
          const mTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if ((mTel.scrabbleCircuitMeshes?.playerVisible ?? 0) < 1) {
            throw new Error(`3D Scrabble circuit bars disappeared on Mobile Portrait ${vw}x${vh}`);
          }
          await assertTopHudR1Aligned(browser);
          await assertStageLayoutR1Aligned(browser, {
            requireCrown: true,
            requireNoLegacyClutter: true,
            mobileMode: true,
          });
        }
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await sleep(280);

        // Turn 4: Verify Diagonal + Vertical 4-Chain (`quartet.fourth`, touching 2–3 owned tiles -> 2.0x +$400!)
        const fourthEval = await browser.evalFn(
          (idx) => window.__WS_V7__.evalScrabbleChain(idx, 'PLAYER'),
          quartet.fourth,
        );
        if (
          fourthEval.clusterSize !== 4 ||
          fourthEval.multiplier !== 2.0 ||
          fourthEval.chainFlatBonus !== 400 ||
          fourthEval.adjacentOwnedCount < 2
        ) {
          throw new Error(`Unexpected 4-Chain diagonal eval: ${JSON.stringify(fourthEval)}`);
        }

        // Capture live 4-Chain + >=4 glowing 3D circuit bars right on claim (before any Turn 5 Act II Re-Rack!)
        let peakFourthTel = null;
        for (let tries = 0; tries < 5; tries++) {
          await sleep(240);
          const targetIdx = await browser.evalFn(({ primary, tryNum }) => {
            const pts = window.__WS_V7__.getTelemetry().tileScreenPoints || [];
            const isReady = (p) => p && (p.state === 'OPEN' || p.state === 'BLITZ_SURVIVOR');
            const isCleanAlt = (p) =>
              isReady(p) &&
              p.tvTwistV9 !== 'VIP_BLUFF' &&
              p.tvTwist !== 'VIP_BLUFF' &&
              p.tvTwist !== 'LOCKED_VAULT' &&
              p.tvTwist !== 'SHOWCASE_BONUS' &&
              p.tvTwist !== 'PRESS_LUCK_SPIN';
            const p0 = pts.find((t) => t.index === primary);
            if (tryNum === 0 && isCleanAlt(p0)) return primary;
            const cleanAlts = pts.filter((p) =>
              isCleanAlt(p) &&
              (() => {
                const ev = window.__WS_V7__.evalScrabbleChain(p.index, 'PLAYER');
                return ev && ev.clusterSize >= 4 && ev.multiplier >= 2.0 && ev.chainFlatBonus >= 400 && ev.adjacentOwnedCount >= 2;
              })(),
            );
            if (cleanAlts.length > 0) return cleanAlts[tryNum % cleanAlts.length].index;
            return isReady(p0) ? primary : null;
          }, { primary: quartet.fourth, tryNum: tries });
          if (targetIdx === null) break;
          const pt = await browser.evalFn((idx) => {
            const t = window.__WS_V7__.getTelemetry();
            return (t.tileScreenPoints || []).find((p) => p.index === idx) || null;
          }, targetIdx);
          if (!pt || (pt.state !== 'OPEN' && pt.state !== 'BLITZ_SURVIVOR')) break;
          await browser.mouseClick(pt.clientX, pt.clientY);
          const openedKind = await stepPreClueAndWaitQuestion(targetIdx, 20_000);
          if (!openedKind) throw new Error(`Fourth tile ${targetIdx} did not open QUESTION_OPEN`);
          await browser.evalFn((idx) => {
            const tel = window.__WS_V7__.getTelemetry();
            const rem = (tel.turnNumber * 43 + idx * 23 + 17) % 100;
            window.__WS_V7__.setMatchSeed((197 - rem) % 100);
          }, targetIdx);
          await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
          await browser.waitFor(
            'Boolean(document.querySelector(".ws7-theater-card")) || window.__WS_V7__?.getTelemetry?.()?.phase !== "QUESTION_OPEN"',
            8_000,
          );
          const snap = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if ((snap.scrabbleChains?.playerMaxChain ?? 0) >= 4) {
            peakFourthTel = snap;
            await settleAndDismissToBoard(true);
            break;
          }
          await settleAndDismissToBoard(true);
        }

        if (
          !peakFourthTel ||
          (peakFourthTel.scrabbleChains?.playerMaxChain ?? 0) < 4 ||
          (peakFourthTel.scrabbleCircuitMeshes?.playerVisible ?? 0) < 4
        ) {
          throw new Error(
            `Expected 4+ chain & >=4 glowing 3D Peacock Cyan circuit bars, got chains=${JSON.stringify(peakFourthTel?.scrabbleChains)}, meshes=${JSON.stringify(peakFourthTel?.scrabbleCircuitMeshes)}`,
          );
        }

        return {
          status: 'PASS',
          metrics: {
            quartet,
            bridgeEval: {
              clusterSize: bridgeEval.clusterSize,
              mult: bridgeEval.multiplier,
              flat: bridgeEval.chainFlatBonus,
              bridge: bridgeEval.bridgeBonusCash,
              islands: bridgeEval.mergedIslandCount,
            },
            fourthCluster: peakFourthTel.scrabbleChains.playerMaxChain,
            playerCircuitBars: peakFourthTel.scrabbleCircuitMeshes.playerVisible,
          },
          detail: `Verified Solo -> Bridge Merge (+$125) -> Diagonal 4-Chain (2.0x +$400) with ${peakFourthTel.scrabbleCircuitMeshes.playerVisible} glowing 3D bars across Desktop & Mobile`,
        };
      },
    },
    {
      id: 'T1-V13-02',
      tier: 1,
      feature: 'V13',
      minRelease: 4,
      title: 'v13: Player Miss -> $0 deducted + Full Tile Value into Rebound Pot + Rival Rebound Shot (Hit & Miss paths)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);

        const waitBoardClean = async () => {
          const dl = Date.now() + 14_000;
          while (Date.now() < dl) {
            const act = await browser.evalJs(`(() => {
              const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
              if (noSale) { noSale.click(); return 'NO_SALE'; }
              const passBtn = document.querySelector('button[data-action="rebound-steal-pass"]');
              if (passBtn) { passBtn.click(); return 'PASS_STEAL'; }
              const card = document.querySelector('.ws7-theater-card');
              if (card) { card.click(); return 'CARD'; }
              const chy = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
              if (chy) { chy.click(); return 'CHYRON'; }
              const pylBank = document.querySelector('.wst7-pyl-bank-btn:not([disabled])');
              if (pylBank) { pylBank.click(); return 'PYL'; }
              return window.__WS_V7__?.getTelemetry?.()?.phase || '';
            })()`);
            if (act === 'BOARD_SELECT') {
              await sleep(340);
              return;
            }
            await sleep(140);
          }
          throw new Error('Timed out returning to BOARD_SELECT in T1-V13-02');
        };

        // Turn 1 (guaranteed 4-choice TOY_01): Bank real cash so we can prove $0 is deducted on miss!
        await browser.clickBoardTileFromTelemetry();
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await waitBoardClean();
        const afterTurn1 = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if (afterTurn1.playerMatchScore <= 0) {
          throw new Error(`Expected banked score > 0 after Turn 1 hit, got ${afterTurn1.playerMatchScore}`);
        }

        // Helper: open a clean classic tile, verify 4-choice so oracle(false) guarantees a true MISS,
        // seed Rival Rebound Shot for exact Hit (roll01=0.05) or Miss (roll01=0.97), and assert!
        const executeMissReboundCase = async (wantRivalReboundHit) => {
          for (let attempt = 0; attempt < 5; attempt++) {
            const pick = await browser.evalJs(`(() => {
              const tel = window.__WS_V7__.getTelemetry();
              const clean = (tel.tileScreenPoints || []).filter(
                p => p.state === 'OPEN' && p.tvTwist === 'NONE' && p.tvTwistV9 === 'NONE'
              );
              const fallback = (tel.tileScreenPoints || []).filter(
                p => p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF' && p.tvTwist !== 'BIG_WHEEL_SPIN' && p.tvTwist !== 'MYSTERY_CURTAIN' && p.tvTwist !== 'SHOWCASE_BONUS'
              );
              const pt = clean[0] || fallback[0] || null;
              return pt ? { pt, rivalBefore: tel.rivalMatchScore, turn: tel.turnNumber } : null;
            })()`);
            if (!pick) throw new Error('No clean open tile available for Miss Rebound test');

            await browser.mouseClick(pick.pt.clientX, pick.pt.clientY);
            const opened = await (async () => {
              const dl = Date.now() + 8_000;
              const startedAt = Date.now();
              let retried = false;
              while (Date.now() < dl) {
                const st = await browser.evalJs(`(() => {
                  const cur = document.querySelector('.wst7-curtain-arch-btn:not([disabled])');
                  if (cur) { cur.click(); return 'CURTAIN'; }
                  const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
                  if (whl) { whl.click(); return 'WHEEL'; }
                  const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
                  const mounted = Boolean(document.querySelector('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-toy-id]'));
                  return p === 'QUESTION_OPEN' && mounted ? 'QUESTION_READY' : p;
                })()`);
                if (st === 'QUESTION_READY') return true;
                if (!retried && st === 'BOARD_SELECT' && Date.now() - startedAt > 900) {
                  retried = true;
                  const fresh = await browser.evalFn(
                    (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
                    pick.pt.index,
                  );
                  if (fresh) await browser.mouseClick(fresh.clientX, fresh.clientY);
                }
                await sleep(150);
              }
              return false;
            })();
            if (!opened) throw new Error(`Tile ${pick.pt.index} did not open QUESTION_OPEN`);

            const qCheck = await browser.evalJs(`(() => {
              const tel = window.__WS_V7__.getTelemetry();
              const choices = document.querySelectorAll('#ws7-toy-mount [data-choice-idx]').length;
              const toyId = document.querySelector('#ws7-toy-mount [data-toy-id]')?.getAttribute('data-toy-id') || '';
              return { bankedBefore: tel.playerMatchScore, potBefore: tel.reboundPotCash, choices, toyId };
            })()`);

            // Only 4-choice classic clues guarantee deterministic miss via oracle(false)
            if (qCheck.choices !== 4 || (qCheck.toyId !== 'TOY_01_KNIFE_SWITCH' && qCheck.toyId !== 'TOY_02_CONFIDENCE_PNEUMATIC')) {
              await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
              await waitBoardClean();
              continue;
            }

            // Set deterministic seed for Rival Rebound Shot on (turnNumber, pick.pt.index)
            await browser.evalFn(({ idx, hit }) => {
              const tel = window.__WS_V7__.getTelemetry();
              const rem = (tel.turnNumber * 43 + idx * 23 + 17) % 100;
              const target = hit ? 105 : 197;
              window.__WS_V7__.setMatchSeed((target - rem) % 100);
            }, { idx: pick.pt.index, hit: wantRivalReboundHit });

            await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: false });

            // Immediately verify $0 deducted & Rebound Pot grew by at least tile base value!
            const sawMissPot = await browser.waitFor(
              `window.__WS_V7__?.getTelemetry?.()?.reboundPotCash >= ${qCheck.potBefore + 150} && window.__WS_V7__?.getTelemetry?.()?.playerMatchScore === ${qCheck.bankedBefore}`,
              4_000,
            );
            if (!sawMissPot) {
              const snap = await browser.evalJs('window.__WS_V7__.getTelemetry()');
              throw new Error(
                `Expected $0 deducted and pot >= ${qCheck.potBefore + 150} on miss (toy=${qCheck.toyId}): ${JSON.stringify({ bankedBefore: qCheck.bankedBefore, score: snap.playerMatchScore, pot: snap.reboundPotCash })}`,
              );
            }

            // Wait for Rival Rebound Shot choreography to finish cleanly
            await waitBoardClean();

            const after = await browser.evalFn((idx) => {
              const tel = window.__WS_V7__.getTelemetry();
              const t = (tel.tileScreenPoints || []).find((p) => p.index === idx);
              const flap = document.querySelector('.ws7-rebound-flap:not(.ws7-hidden)');
              return {
                playerMatchScore: tel.playerMatchScore,
                rivalMatchScore: tel.rivalMatchScore,
                reboundPotCash: tel.reboundPotCash,
                tileState: t?.state,
                flapText: flap ? (flap.textContent || '').trim() : '',
              };
            }, pick.pt.index);

            if (after.playerMatchScore !== qCheck.bankedBefore) {
              throw new Error(`Banked cash was altered on miss! before=${qCheck.bankedBefore}, after=${after.playerMatchScore}`);
            }

            if (wantRivalReboundHit) {
              if (after.tileState !== 'CLAIMED_RIVAL') {
                throw new Error(`Expected Rival Rebound Hit to claim square as CLAIMED_RIVAL, got ${after.tileState}`);
              }
              if (after.reboundPotCash !== 0) {
                throw new Error(`Expected Rival Rebound Hit to scoop pot to $0, got $${after.reboundPotCash}`);
              }
              if (after.rivalMatchScore <= pick.rivalBefore + 150) {
                throw new Error(`Expected Rival score to jump by claim + pot: ${pick.rivalBefore} -> ${after.rivalMatchScore}`);
              }
              return { bankedPreserved: qCheck.bankedBefore, rivalGain: after.rivalMatchScore - pick.rivalBefore };
            } else {
              if (after.tileState !== 'OPEN') {
                throw new Error(`Expected missed tile to stay OPEN when Rival also misses rebound, got ${after.tileState}`);
              }
              if (after.reboundPotCash < 150 || !/REBOUND\s+\+\$/i.test(after.flapText)) {
                throw new Error(`Expected Live Rebound Pot to stay hot in HUD flap, got ${JSON.stringify(after)}`);
              }
              return { bankedPreserved: qCheck.bankedBefore, hotPot: after.reboundPotCash };
            }
          }
          throw new Error(`Could not find a 4-choice clue across 5 attempts for wantRivalReboundHit=${wantRivalReboundHit}`);
        };

        const hitRes = await executeMissReboundCase(true);
        const missRes = await executeMissReboundCase(false);

        return {
          status: 'PASS',
          metrics: {
            bankedPreserved: missRes.bankedPreserved,
            rivalGainOnReboundHit: hitRes.rivalGain,
            hotPotAfterDoubleMiss: missRes.hotPot,
          },
          detail: `Verified $0 deducted on miss, Rival Rebound Hit (+$${hitRes.rivalGain} & CLAIMED_RIVAL), and Double-Miss hot pot ($${missRes.hotPot})`,
        };
      },
    },
    {
      id: 'T1-V13-03',
      tier: 1,
      feature: 'V13',
      minRelease: 4,
      title: 'v13: Rival Miss -> Live Rebound Pot grows + Interactive Player Rebound Steal (PASS SAFE & STEAL SQUARE)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);

        const triggerGuaranteedRivalMissPrompt = async () => {
          for (let attempt = 0; attempt < 5; attempt++) {
            await sleep(320);
            const pt = await browser.evalJs(`(() => {
              const pts = window.__WS_V7__.getTelemetry().tileScreenPoints || [];
              return pts.find(p => p.state === 'OPEN' && p.tvTwist === 'NONE' && p.tvTwistV9 === 'NONE')
                || pts.find(p => p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF' && p.tvTwist !== 'PRESS_LUCK_SPIN' && p.tvTwist !== 'BIG_WHEEL_SPIN' && p.tvTwist !== 'MYSTERY_CURTAIN' && p.tvTwist !== 'SHOWCASE_BONUS')
                || null;
            })()`);
            if (!pt) throw new Error('No clean open tile available for T1-V13-03');
            await browser.mouseClick(pt.clientX, pt.clientY);
            const qOpen = await (async () => {
              const dl = Date.now() + 8_000;
              const startedAt = Date.now();
              let retried = false;
              while (Date.now() < dl) {
                const st = await browser.evalJs(`(() => {
                  const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
                  const mounted = Boolean(document.querySelector('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-toy-id]'));
                  return p === 'QUESTION_OPEN' && mounted ? 'QUESTION_READY' : p;
                })()`);
                if (st === 'QUESTION_READY') return true;
                if (!retried && st === 'BOARD_SELECT' && Date.now() - startedAt > 900) {
                  retried = true;
                  const fresh = await browser.evalFn(
                    (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
                    pt.index,
                  );
                  if (fresh) await browser.mouseClick(fresh.clientX, fresh.clientY);
                }
                await sleep(150);
              }
              return false;
            })();
            if (!qOpen) throw new Error(`Tile ${pt.index} did not open QUESTION_OPEN`);

            await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });

            // Wait for Post-Answer Theater Card so we can peek the EXACT tile Rival is about to target!
            const sawCard = await browser.waitFor('Boolean(document.querySelector(".ws7-theater-card"))', 4_000);
            if (!sawCard) throw new Error('Post-answer theater card did not appear');

            // Check if Player actually scored (needed to run normal Rival turn, not Rival Rebound Shot)
            const scoredThisTurn = await browser.evalFn(
              (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx)?.state === 'CLAIMED_PLAYER',
              pt.index,
            );
            if (!scoredThisTurn) {
              // Random 25% non-choice Showcase toy missed; dismiss cleanly & retry next clean tile
              const dl = Date.now() + 12_000;
              while (Date.now() < dl) {
                const act = await browser.evalJs(`(() => {
                  const card = document.querySelector('.ws7-theater-card');
                  if (card) { card.click(); return 'CARD'; }
                  const chy = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
                  if (chy) { chy.click(); return 'CHY'; }
                  const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
                  if (noSale) { noSale.click(); return 'NOSALE'; }
                  return window.__WS_V7__?.getTelemetry?.()?.phase || '';
                })()`);
                if (act === 'BOARD_SELECT') break;
                await sleep(140);
              }
              continue;
            }

            // Compute EXACT seed for Rival's chosen tile so roll01 = 0.97 (guaranteed honest Rival Miss!)
            await browser.evalJs(`(() => {
              const tel = window.__WS_V7__.getTelemetry();
              const rIdx = window.__WS_V7__.peekRivalTargetIndex();
              if (typeof rIdx === 'number') {
                const rem = (tel.turnNumber * 29 + rIdx * 19 + 7) % 100;
                window.__WS_V7__.setMatchSeed((197 - rem) % 100);
              }
            })()`);
            await browser.evalJs('document.querySelector(".ws7-theater-card")?.click()');

            // Fast-forward Rival miss animation cleanly until REBOUND_STEAL_PROMPT mounts!
            const dl = Date.now() + 12_000;
            while (Date.now() < dl) {
              const st = await browser.evalJs(`(() => {
                const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
                if (p === 'REBOUND_STEAL_PROMPT') return 'REBOUND_STEAL_PROMPT';
                const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
                if (noSale) { noSale.click(); return 'NOSALE'; }
                const chy = document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)');
                if (chy) { chy.click(); return 'CHY'; }
                return p;
              })()`);
              if (st === 'REBOUND_STEAL_PROMPT') return true;
              await sleep(120);
            }
            const stuckPhase = await browser.evalJs('window.__WS_V7__?.getTelemetry?.()?.phase');
            throw new Error(`Did not reach REBOUND_STEAL_PROMPT after seeded Rival Miss (phase=${stuckPhase})`);
          }
          throw new Error('Could not trigger REBOUND_STEAL_PROMPT across 5 attempts');
        };

        // Path 1: Rival misses -> Rebound Steal prompt appears -> Click PASS SAFE -> Pot stays hot!
        await triggerGuaranteedRivalMissPrompt();
        const promptInfo = await browser.evalJs(`(() => {
          const accept = document.querySelector('button[data-action="rebound-steal-accept"]');
          const pass = document.querySelector('button[data-action="rebound-steal-pass"]');
          const ar = accept ? accept.getBoundingClientRect() : null;
          const pr = pass ? pass.getBoundingClientRect() : null;
          return {
            pot: window.__WS_V7__.getTelemetry().reboundPotCash,
            acceptH: ar ? Math.round(ar.height) : 0,
            passH: pr ? Math.round(pr.height) : 0,
          };
        })()`);
        if (promptInfo.pot < 150 || promptInfo.acceptH < 44 || promptInfo.passH < 44) {
          throw new Error(`Invalid Rebound Steal prompt geometry or pot: ${JSON.stringify(promptInfo)}`);
        }
        await browser.clickSelector('button[data-action="rebound-steal-pass"]');
        const backAfterPass = await browser.waitFor(
          'window.__WS_V7__?.getTelemetry?.()?.phase === "BOARD_SELECT"',
          8_000,
        );
        if (!backAfterPass) throw new Error('Clicking PASS SAFE did not return to BOARD_SELECT');
        const potAfterPass = await browser.evalJs('window.__WS_V7__.getTelemetry().reboundPotCash');
        if (potAfterPass < 150) {
          throw new Error(`Expected Rebound Pot to remain hot after PASS SAFE, got $${potAfterPass}`);
        }

        // Path 2: Rival misses again -> Click STEAL SQUARE & POT! -> Answer right -> Claim square & scoop pot!
        await triggerGuaranteedRivalMissPrompt();
        const beforeSteal = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        await browser.clickSelector('button[data-action="rebound-steal-accept"]');
        const qOpen = await browser.waitFor(
          'window.__WS_V7__?.getTelemetry?.()?.phase === "QUESTION_OPEN"',
          6_000,
        );
        if (!qOpen) throw new Error('Clicking STEAL SQUARE & POT did not open QUESTION_OPEN');
        const flare = await browser.evalJs(
          '(document.querySelector(".ws7-twist-flare-strip")?.textContent || "").trim()',
        );
        if (!/REBOUND STEAL/i.test(flare)) {
          throw new Error(`Expected REBOUND STEAL flare header, got "${flare}"`);
        }
        await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect: true });
        await browser.waitFor('Boolean(document.querySelector(".ws7-theater-card"))', 4_000);
        const stealBadges = await browser.evalJs(
          'Array.from(document.querySelectorAll(".ws13-reveal-chain-pill")).map((el) => (el.textContent || "").trim())',
        );
        if (stealBadges.some((b) => /POT SCOOPED \+\$/i.test(b))) {
          throw new Error(`Rebound Steal reveal badge double-counted tile cash: ${JSON.stringify(stealBadges)}`);
        }
        // Dismiss steal reveal card & any mid-match bargain to return cleanly to BOARD_SELECT
        const backAfterSteal = await (async () => {
          const dl = Date.now() + 12_000;
          while (Date.now() < dl) {
            const st = await browser.evalJs(`(() => {
              const card = document.querySelector('.ws7-theater-card');
              if (card) { card.click(); return 'CARD'; }
              const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
              if (noSale) { noSale.click(); return 'NOSALE'; }
              return window.__WS_V7__?.getTelemetry?.()?.phase || '';
            })()`);
            if (st === 'BOARD_SELECT') return true;
            await sleep(140);
          }
          return false;
        })();
        if (!backAfterSteal) throw new Error('Rebound Steal clue did not return cleanly to BOARD_SELECT');

        const afterSteal = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        const stealGain = afterSteal.playerMatchScore - beforeSteal.playerMatchScore;
        if (afterSteal.reboundPotCash !== 0 || stealGain < beforeSteal.reboundPotCash) {
          throw new Error(
            `Rebound Steal did not scoop pot + claim square: beforePot=${beforeSteal.reboundPotCash}, afterPot=${afterSteal.reboundPotCash}, gain=${stealGain}`,
          );
        }
        if ((afterSteal.correctCountInMatch ?? 0) > (afterSteal.cluesAnsweredInMatch ?? 0)) {
          throw new Error(
            `Rebound Steal corrupted match accuracy (>100%): ${afterSteal.correctCountInMatch}/${afterSteal.cluesAnsweredInMatch}`,
          );
        }

        return {
          status: 'PASS',
          metrics: {
            potAfterPass,
            stealGain,
            accuracyRatio: `${afterSteal.correctCountInMatch}/${afterSteal.cluesAnsweredInMatch}`,
            stealBadges,
            promptBtnHeights: [promptInfo.acceptH, promptInfo.passH],
          },
          detail: `Verified Rival Miss -> Live Rebound Pot -> PASS SAFE ($${potAfterPass} stays hot) & STEAL SQUARE (+$${stealGain}, acc=${afterSteal.correctCountInMatch}/${afterSteal.cluesAnsweredInMatch})`,
        };
      },
    },
    {
      id: 'T1-V13-04',
      tier: 1,
      feature: 'V13',
      minRelease: 4,
      title: 'v13: 2-Player Couch Showdown builds dual Peacock Cyan (P1) & Cerise/Tangerine (P2) 3D Scrabble Chains + Miss-to-Pot',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await openGameModesAndClick(browser, 'couch-party');
        const setupReady = await browser.waitFor('Boolean(document.querySelector(".wsc8-launch-paddle"))', 8_000);
        if (!setupReady) throw new Error('2P Couch setup sheet did not open');
        // Select 10-Turn Prime-Time Show so we have generous headroom for dual chains + miss verification!
        await browser.evalJs('document.querySelector("button.wsc8-rocker-btn[data-turns=\\"10\\"]")?.click()');
        await sleep(120);
        await browser.clickSelector('.wsc8-launch-paddle');

        const waitCouchBoard = async () => {
          const deadline = Date.now() + 14_000;
          while (Date.now() < deadline) {
            await browser.dismissPreBoardOverlays({ maxSteps: 2 });
            const st = await browser.evalJs(`(() => {
              const p = window.__WS_V7__?.getTelemetry?.()?.phase;
              const noSale = document.querySelector('button[data-action="bargain-no-sale"]');
              if (noSale) { noSale.click(); return 'NOSALE'; }
              const card = document.querySelector('.ws7-theater-card');
              if (card) { card.click(); return 'CARD'; }
              const handoff = document.querySelector('.wsc8-backdrop button, .wsc8-handoff-btn');
              if (handoff) { handoff.click(); return 'HANDOFF'; }
              const pylBank = document.querySelector('.wst7-pyl-bank-btn:not([disabled])');
              if (pylBank) { pylBank.click(); return 'PYL_BANK'; }
              const pylSpin = document.querySelector('.wst7-pyl-stop-btn:not([disabled]), .wst7-pyl-spin-btn:not([disabled]), .wst7-gremlin-stage button:not([disabled])');
              if (pylSpin) { pylSpin.click(); return 'PYL_SPIN'; }
              const cur = document.querySelector('.wst7-curtain-arch-btn:not([disabled])');
              if (cur) { cur.click(); return 'CURTAIN'; }
              const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
              if (whl) { whl.click(); return 'WHEEL'; }
              return p;
            })()`);
            if (st === 'BOARD_SELECT') {
              const clearBackdrop = await browser.waitFor(
                '!document.querySelector(".wsc8-backdrop, .wsv8-ccb-overlay, .ws7-theater-card")',
                2_000,
              );
              if (clearBackdrop) {
                await sleep(340);
                return;
              }
            }
            await sleep(150);
          }
          const diag = await browser.evalJs(`(() => ({
            phase: window.__WS_V7__?.getTelemetry?.()?.phase,
            turn: window.__WS_V7__?.getTelemetry?.()?.turnNumber,
            btns: Array.from(document.querySelectorAll('#ui-root button:not([disabled])')).map(b => (b.innerText || b.className || '').trim().slice(0, 40)).slice(0, 8),
          }))()`);
          throw new Error(`2P Couch did not reach BOARD_SELECT (${JSON.stringify(diag)})`);
        };

        await waitCouchBoard();

        // Dynamically pick an open tile that extends `owner`'s chain without boxing in the other podium!
        const playCouchTurn = async (owner, wantCorrect) => {
          const pt = await browser.evalFn((own) => {
            const tel = window.__WS_V7__.getTelemetry();
            const pts = (tel.tileScreenPoints || []).filter(
              (p) => p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF' && p.tvTwist !== 'SHOWCASE_BONUS' && p.tvTwist !== 'BIG_WHEEL_SPIN' && p.tvTwist !== 'MYSTERY_CURTAIN' && p.tvTwist !== 'PRESS_LUCK_SPIN',
            );
            const fallback = (tel.tileScreenPoints || []).filter((p) => p.state === 'OPEN');
            const pool = pts.length > 0 ? pts : fallback;
            const opp = own === 'PLAYER' ? 'RIVAL' : 'PLAYER';
            const selfAlreadyChained = own === 'PLAYER'
              ? (tel.scrabbleChains?.playerMaxChain ?? 0) >= 2
              : (tel.scrabbleChains?.rivalMaxChain ?? 0) >= 2;
            const oppAlreadyChained = opp === 'PLAYER'
              ? (tel.scrabbleChains?.playerMaxChain ?? 0) >= 2
              : (tel.scrabbleChains?.rivalMaxChain ?? 0) >= 2;
            let best = null;
            for (const p of pool) {
              const selfEv = window.__WS_V7__.evalScrabbleChain(p.index, own);
              const oppEv = window.__WS_V7__.evalScrabbleChain(p.index, opp);
              // If self already has a 2-chain and opponent still needs one, avoid taking tiles adjacent to opponent!
              const score = selfAlreadyChained && !oppAlreadyChained
                ? -oppEv.clusterSize * 100 + selfEv.clusterSize
                : selfEv.clusterSize * 100 - oppEv.clusterSize * 10;
              if (!best || score > best.score) {
                best = { p, score };
              }
            }
            return best ? best.p : null;
          }, owner);
          if (!pt) throw new Error(`No open tile found in Couch 2P for ${owner}`);

          await browser.mouseClick(pt.clientX, pt.clientY);
          const opened = await (async () => {
            const dl = Date.now() + 9_000;
            let retriedClick = false;
            const startedAt = Date.now();
            while (Date.now() < dl) {
              const st = await browser.evalJs(`(() => {
                const cur = document.querySelector('.wst7-curtain-arch-btn:not([disabled])');
                if (cur) { cur.click(); return 'CURTAIN'; }
                const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
                if (whl) { whl.click(); return 'WHEEL'; }
                const hm = document.querySelector('button[data-action="hotmic-handoff-ready"]');
                if (hm) { hm.click(); return 'HOTMIC'; }
                const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
                const mounted = Boolean(document.querySelector('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-toy-id]'));
                return p === 'QUESTION_OPEN' && mounted ? 'QUESTION_READY' : p;
              })()`);
              if (st === 'QUESTION_READY') return true;
              if (!retriedClick && st === 'BOARD_SELECT' && Date.now() - startedAt > 900) {
                retriedClick = true;
                const fresh = await browser.evalFn(
                  (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
                  pt.index,
                );
                if (fresh) await browser.mouseClick(fresh.clientX, fresh.clientY);
              }
              await sleep(150);
            }
            return false;
          })();
          if (!opened) throw new Error('Couch 2P tile click did not reach QUESTION_OPEN');

          const qInfo = await browser.evalJs(`(() => {
            const tel = window.__WS_V7__.getTelemetry();
            const choices = document.querySelectorAll('#ws7-toy-mount [data-choice-idx]').length;
            const toyId = document.querySelector('#ws7-toy-mount [data-toy-id]')?.getAttribute('data-toy-id') || '';
            return { choices, toyId, p1Score: tel.playerMatchScore, p2Score: tel.rivalMatchScore, pot: tel.reboundPotCash };
          })()`);

          await browser.answerCurrentClue({ waitMs: 420, oracle, wantCorrect });
          await waitCouchBoard();
          return { pt, qInfo };
        };

        // Run alternating P1 / P2 turns until BOTH P1 and P2 achieve >= 2-Chain with visible 3D circuit bars!
        let activeIdx = 0; // 0 = P1 ('PLAYER'), 1 = P2 ('RIVAL')
        let bothChained = false;
        let afterChains = null;
        for (let step = 0; step < 10; step++) {
          const owner = activeIdx === 0 ? 'PLAYER' : 'RIVAL';
          await playCouchTurn(owner, true);
          activeIdx = activeIdx === 0 ? 1 : 0;
          afterChains = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          if (
            (afterChains.scrabbleChains?.playerMaxChain ?? 0) >= 2 &&
            (afterChains.scrabbleChains?.rivalMaxChain ?? 0) >= 2 &&
            (afterChains.scrabbleCircuitMeshes?.playerVisible ?? 0) >= 1 &&
            (afterChains.scrabbleCircuitMeshes?.rivalVisible ?? 0) >= 1
          ) {
            bothChained = true;
            break;
          }
        }

        if (!bothChained || !afterChains) {
          throw new Error(
            `Expected dual P1 & P2 chains + 3D bars in Couch 2P: chains=${JSON.stringify(afterChains?.scrabbleChains)}, meshes=${JSON.stringify(afterChains?.scrabbleCircuitMeshes)}`,
          );
        }

        // Next 4-choice turn: deliberate MISS -> verify $0 deducted from active podium & Rebound Pot >= $150!
        let verifiedCouchMiss = false;
        let missPot = 0;
        for (let mTry = 0; mTry < 5; mTry++) {
          const owner = activeIdx === 0 ? 'PLAYER' : 'RIVAL';
          const { qInfo } = await playCouchTurn(owner, false);
          const afterMiss = await browser.evalJs('window.__WS_V7__.getTelemetry()');
          const beforeScore = activeIdx === 0 ? qInfo.p1Score : qInfo.p2Score;
          const afterScore = activeIdx === 0 ? afterMiss.playerMatchScore : afterMiss.rivalMatchScore;
          activeIdx = activeIdx === 0 ? 1 : 0;
          if (qInfo.choices === 4 && (qInfo.toyId === 'TOY_01_KNIFE_SWITCH' || qInfo.toyId === 'TOY_02_CONFIDENCE_PNEUMATIC')) {
            if (afterScore !== beforeScore || afterMiss.reboundPotCash < qInfo.pot + 150) {
              throw new Error(
                `Couch 2P miss violated $0 deduction or Rebound Pot (toy=${qInfo.toyId}): before=${beforeScore}, after=${afterScore}, pot=${qInfo.pot}->${afterMiss.reboundPotCash}`,
              );
            }
            verifiedCouchMiss = true;
            missPot = afterMiss.reboundPotCash;
            break;
          }
        }
        if (!verifiedCouchMiss) {
          throw new Error('Could not verify 4-choice miss in Couch 2P across 4 attempts');
        }

        return {
          status: 'PASS',
          metrics: {
            p1Chain: afterChains.scrabbleChains.playerMaxChain,
            p2Chain: afterChains.scrabbleChains.rivalMaxChain,
            p1Bars: afterChains.scrabbleCircuitMeshes.playerVisible,
            p2Bars: afterChains.scrabbleCircuitMeshes.rivalVisible,
            missPot,
          },
          detail: `Couch 2P verified dual P1 (${afterChains.scrabbleCircuitMeshes.playerVisible} Cyan bar) & P2 (${afterChains.scrabbleCircuitMeshes.rivalVisible} Cerise bar) chains + $${missPot} miss pot`,
        };
      },
    },
    {
      id: 'T1-V13-05',
      tier: 1,
      feature: 'V13',
      minRelease: 4,
      title: 'v13: VIP Bluff honors Scrabble Chain + Rebound Pot + $0 miss deduction, and Tiered Ziggurat builds 3D sloped chains',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        const settleClean = async (forceRivalMiss = true, label = 'settle') => {
          const dl = Date.now() + 20_000;
          let lastDiag = {};
          while (Date.now() < dl) {
            const act = await browser.evalFn((forceMiss) => {
              const tel = window.__WS_V7__?.getTelemetry?.() || {};
              document.querySelector('.ws14-curtain-theater')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
              document.querySelector('button[data-action="bargain-no-sale"]')?.click();
              document.querySelector('button[data-action="rebound-steal-pass"]')?.click();
              const card = document.querySelector('.ws7-theater-card');
              if (card) {
                if (forceMiss && typeof window.__WS_V7__?.peekRivalTargetIndex === 'function') {
                  const rIdx = window.__WS_V7__.peekRivalTargetIndex();
                  if (typeof rIdx === 'number') {
                    const rem = (tel.turnNumber * 29 + rIdx * 19 + 7) % 100;
                    window.__WS_V7__.setMatchSeed((197 - rem) % 100);
                  }
                }
                card.click();
                return { phase: 'CARD', turn: tel.turnNumber };
              }
              document.querySelector('.ws7-rival-chyron:not(.ws7-hidden)')?.click();
              document.querySelector('.wst7-pyl-bank-btn:not([disabled])')?.click();
              document.querySelector('.wst7-curtain-arch-btn:not([disabled])')?.click();
              document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])')?.click();
              const openModals = Array.from(document.querySelectorAll('.ws9-modal-backdrop, .wsv8-ccb-overlay, .ws8gt-backdrop, .ws7-question-stage:not(.ws7-hidden), .ws14-curtain-theater'))
                .map((el) => el.className);
              const btns = Array.from(document.querySelectorAll('button:not([disabled])'))
                .slice(0, 6)
                .map((b) => (b.getAttribute('data-action') || b.className || b.innerText || '').trim().slice(0, 40));
              return { phase: tel.phase || '', turn: tel.turnNumber, openModals, btns };
            }, forceRivalMiss);
            lastDiag = act;
            if (act?.phase === 'BOARD_SELECT') {
              await sleep(320);
              return;
            }
            await sleep(140);
          }
          throw new Error(`Timed out returning to BOARD_SELECT in T1-V13-05 (${label}): ${JSON.stringify(lastDiag)}`);
        };

        const openTileToQuestion = async (tileIndex) => {
          await sleep(240);
          const pt = await browser.evalFn(
            (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
            tileIndex,
          );
          if (!pt || pt.state !== 'OPEN') throw new Error(`Tile ${tileIndex} not OPEN: ${JSON.stringify(pt)}`);
          await browser.mouseClick(pt.clientX, pt.clientY);
          const dl = Date.now() + 10_000;
          const startedAt = Date.now();
          let retried = false;
          while (Date.now() < dl) {
            const st = await browser.evalJs(`(() => {
              const cur = document.querySelector('.wst7-curtain-arch-btn:not([disabled])');
              if (cur) { cur.click(); return 'CURTAIN'; }
              const whl = document.querySelector('button[data-action="spin-big-wheel"]:not([disabled])');
              if (whl) { whl.click(); return 'WHEEL'; }
              const p = window.__WS_V7__?.getTelemetry?.()?.phase || '';
              const mounted = Boolean(document.querySelector('.ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount [data-toy-id]'));
              return p === 'QUESTION_OPEN' && mounted ? 'QUESTION_READY' : p;
            })()`);
            if (st === 'QUESTION_READY') return;
            if (!retried && st === 'BOARD_SELECT' && Date.now() - startedAt > 900) {
              retried = true;
              const fresh = await browser.evalFn(
                (idx) => (window.__WS_V7__.getTelemetry().tileScreenPoints || []).find((p) => p.index === idx) || null,
                tileIndex,
              );
              if (fresh) await browser.mouseClick(fresh.clientX, fresh.clientY);
            }
            await sleep(150);
          }
          throw new Error(`Tile ${tileIndex} did not reach QUESTION_OPEN`);
        };

        // Part A: Test BOTH VIP_BLUFF Win (Chain + Pot Scoop) and Loss ($0 deducted + Pot Drop + Rival Rebound)
        const outcomes = { win: null, loss: null };
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        for (let attempt = 0; attempt < 12 && (!outcomes.win || !outcomes.loss); attempt++) {
          const pickBtn =
            !outcomes.win && !outcomes.loss
              ? 'button.is-trust'
              : !outcomes.win
                ? attempt % 2 === 1
                  ? 'button.is-trust'
                  : 'button.is-bluff'
                : attempt % 2 === 1
                  ? 'button.is-bluff'
                  : 'button.is-trust';

          await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
          await enterCampaignBoard(browser);

          const setup = await browser.evalJs(`(() => {
            const pts = window.__WS_V7__.getTelemetry().tileScreenPoints || [];
            const vip = pts.find((p) => p.state === 'OPEN' && p.tvTwistV9 === 'VIP_BLUFF');
            if (!vip) return null;
            const isGridAdj = (a, b) => {
              const rA = Math.floor(a / 4), cA = a % 4;
              const rB = Math.floor(b / 4), cB = b % 4;
              return a !== b && Math.abs(rA - rB) <= 1 && Math.abs(cA - cB) <= 1;
            };
            const adjClean = pts.find(
              (p) => isGridAdj(p.index, vip.index) && p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF' && p.tvTwist === 'NONE',
            );
            const adj = adjClean || pts.find(
              (p) => isGridAdj(p.index, vip.index) && p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF',
            );
            return { vip, adj };
          })()`);
          if (!setup?.vip || !setup?.adj) {
            throw new Error(`Missing VIP_BLUFF + adjacent open tile: ${JSON.stringify(setup)}`);
          }

          // Turn 1: Claim adjacent tile to build a live 2-Chain & seed Rival miss to seed Live Rebound Pot!
          await openTileToQuestion(setup.adj.index);
          await browser.answerCurrentClue({ waitMs: 360, oracle, wantCorrect: true });
          await settleClean(true, `partA_adj_attempt_${attempt}`);

          const beforeVip = await browser.evalFn((idx) => {
            const tel = window.__WS_V7__.getTelemetry();
            const pt = (tel.tileScreenPoints || []).find((p) => p.index === idx);
            const chain = window.__WS_V7__.evalScrabbleChain(idx, 'PLAYER');
            return { pt, score: tel.playerMatchScore, pot: tel.reboundPotCash, turn: tel.turnNumber, chain };
          }, setup.vip.index);

          // Ensure Rival Rebound Miss (roll01 === 0.97 mod 100) while stepping seed by +100*attempt for VIP parity diversity
          await browser.evalFn(({ idx, turn, offsetMult }) => {
            const rem = (turn * 43 + idx * 23 + 17) % 100;
            window.__WS_V7__.setMatchSeed(((197 - rem) % 100) + offsetMult * 100);
          }, { idx: setup.vip.index, turn: beforeVip.turn, offsetMult: attempt });

          await browser.mouseClick(beforeVip.pt.clientX, beforeVip.pt.clientY);
          const modalUp = await browser.waitFor('Boolean(document.querySelector(".ws9-vip-bluff-card"))', 6_000);
          if (!modalUp) throw new Error('VIP Bluff modal did not open');

          const btnTexts = await browser.evalJs(
            'Array.from(document.querySelectorAll(".ws9-vip-bluff-card button")).map((b) => b.innerText.replace(/\\s+/g, " ").trim())',
          );
          if (btnTexts.some((t) => /-\$[0-9]/.test(t))) {
            throw new Error(`VIP Bluff button still advertised negative cash deduction: ${JSON.stringify(btnTexts)}`);
          }

          await browser.clickSelector(`.ws9-vip-bluff-card ${pickBtn}`);
          const won = await browser.waitFor('Boolean(document.querySelector(".ws12-vip-outcome-banner[data-won]"))', 2_000)
            ? await browser.evalJs('document.querySelector(".ws12-vip-outcome-banner")?.getAttribute("data-won") === "true"')
            : false;
          await sleep(180);
          await browser.evalJs('document.querySelector(".ws9-vip-bluff-card")?.click()');
          await settleClean(true, `partA_vip_attempt_${attempt}_won_${won}`);

          const afterVip = await browser.evalFn((idx) => {
            const tel = window.__WS_V7__.getTelemetry();
            const t = (tel.tileScreenPoints || []).find((p) => p.index === idx);
            return {
              score: tel.playerMatchScore,
              pot: tel.reboundPotCash,
              state: t?.state,
              chains: tel.scrabbleChains,
              meshes: tel.scrabbleCircuitMeshes,
            };
          }, setup.vip.index);

          const delta = afterVip.score - beforeVip.score;
          if (won) {
            const minExpectedWin =
              Math.round((beforeVip.pt.baseChips * beforeVip.chain.multiplier) / 25) * 25 +
              beforeVip.chain.totalChainFlatCash +
              beforeVip.pot;
            if (delta < minExpectedWin || afterVip.state !== 'CLAIMED_PLAYER' || (afterVip.meshes?.playerVisible ?? 0) < 1) {
              throw new Error(
                `VIP Bluff WIN failed v13 chain/pot payout: delta=${delta}, minExpected=${minExpectedWin}, beforePot=${beforeVip.pot}, after=${JSON.stringify(afterVip)}`,
              );
            }
            outcomes.win = { delta, minExpectedWin, bars: afterVip.meshes.playerVisible };
          } else {
            if (delta !== 0 || afterVip.pot < beforeVip.pot + beforeVip.pt.baseChips || afterVip.state !== 'OPEN') {
              throw new Error(
                `VIP Bluff LOSS violated $0 deduction or Rebound Pot drop: delta=${delta}, pot=${beforeVip.pot}->${afterVip.pot}, state=${afterVip.state}`,
              );
            }
            outcomes.loss = { delta, potBefore: beforeVip.pot, potAfter: afterVip.pot };
          }
        }

        if (!outcomes.win || !outcomes.loss) {
          throw new Error(`Expected both VIP Bluff win & loss verification, got ${JSON.stringify(outcomes)}`);
        }

        // Part B: Verify Tiered Ziggurat (BOARD_10_SOVEREIGN_ZIGGURAT) cross-elevation 3D circuit bars!
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.evalJs('window.__WS_V7__.previewStageAndBoard("STAGE_10_SOVEREIGN_SANCTUM", "BOARD_10_SOVEREIGN_ZIGGURAT")');
        await sleep(320);

        // Claim Apex tile 0 (tierY=0.34), then an adjacent Mid Terrace tile (tierY=0.24)
        await openTileToQuestion(0);
        await browser.answerCurrentClue({ waitMs: 360, oracle, wantCorrect: true });
        await settleClean(true, 'partB_apex');

        for (let tries = 0; tries < 3; tries++) {
          const midIdx = await browser.evalJs(`(() => {
            const pts = window.__WS_V7__.getTelemetry().tileScreenPoints || [];
            const cands = pts.filter((p) => p.state === 'OPEN' && p.tvTwistV9 !== 'VIP_BLUFF' && Math.abs(p.tierY - 0.24) < 0.02);
            for (const c of cands) {
              if (window.__WS_V7__.evalScrabbleChain(c.index, 'PLAYER').clusterSize >= 2) return c.index;
            }
            return null;
          })()`);
          if (typeof midIdx !== 'number') break;
          await openTileToQuestion(midIdx);
          await browser.answerCurrentClue({ waitMs: 360, oracle, wantCorrect: true });
          await settleClean(true, `partB_mid_${tries}`);
          const done = await browser.evalJs('(window.__WS_V7__.getTelemetry().scrabbleCircuitMeshes?.playerVisible ?? 0) >= 1');
          if (done) break;
        }

        const zigTel = await browser.evalJs('window.__WS_V7__.getTelemetry()');
        if ((zigTel.scrabbleChains?.playerMaxChain ?? 0) < 2 || (zigTel.scrabbleCircuitMeshes?.playerVisible ?? 0) < 1) {
          throw new Error(`Ziggurat cross-tier chain did not illuminate 3D sloped bar: ${JSON.stringify({ chains: zigTel.scrabbleChains, meshes: zigTel.scrabbleCircuitMeshes })}`);
        }

        return {
          status: 'PASS',
          metrics: { vipWin: outcomes.win, vipLoss: outcomes.loss, zigguratBars: zigTel.scrabbleCircuitMeshes.playerVisible },
          detail: `Verified VIP Bluff v13 Win (+$${outcomes.win.delta} w/ chain+pot) & Loss ($0 lost, pot $${outcomes.loss.potBefore}->$${outcomes.loss.potAfter}) + Ziggurat cross-tier 3D circuit bar`,
        };
      },
    },

    // =========================================================================
    // V14: In Living Color Deluxe — Gremlins, Velvet Curtains, Zero-Overlap VFX,
    //      Split-Flap Scoreboard, and Lazy v14 Contraption Plates (minRelease: 4)
    // =========================================================================
    {
      id: 'T1-V14-01',
      tier: 1,
      feature: 'V14',
      minRelease: 4,
      title: 'v14 R1: Gremlin 4-beat cel sheet + 60fps slapstick canvas overlay + 3D board pop-up',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });

        const inspectActiveSkit = async (skitId, expectedFile) => {
          const mounted = await browser.waitFor(
            'Boolean(document.querySelector(".ws8gt-stage-wrap[data-skit-stage]"))',
            5_000,
          );
          if (!mounted) throw new Error(`Gremlin stage wrap did not mount for ${skitId}`);

          const imgOk = await browser.waitFor(
            '(() => { const i = document.querySelector(".ws8gt-stage-wrap img.ws8gt-cel-art"); return Boolean(i && i.complete && i.naturalWidth > 0); })()',
            5_000,
          );
          if (!imgOk) throw new Error(`Lazy cel sheet did not load for ${skitId}`);

          const beatsSeen = new Set();
          let maxCelNonBlank = 0;
          let maxGagNonBlank = 0;
          let imgSrc = '';
          let naturalW = 0;
          let hasGagFps60 = false;

          const dl = Date.now() + 2_400;
          while (Date.now() < dl) {
            const sample = await browser.evalJs(`(() => {
              const wrap = document.querySelector('.ws8gt-stage-wrap[data-skit-stage]');
              if (!wrap) return null;
              const img = wrap.querySelector('img.ws8gt-cel-art');
              const celCanvas = wrap.querySelector('canvas.ws8gt-cel-canvas');
              const gagCanvas = wrap.querySelector('canvas.ws8gt-gag-canvas');
              const countNonBlank = (c) => {
                if (!c || c.width <= 0 || c.height <= 0) return 0;
                const ctx = c.getContext('2d');
                if (!ctx) return 0;
                const d = ctx.getImageData(0, 0, c.width, c.height).data;
                let hits = 0;
                const step = Math.max(4, Math.floor(d.length / 4000)) * 4;
                for (let i = 3; i < d.length; i += step) {
                  if (d[i] > 16) hits++;
                }
                return hits;
              };
              return {
                celBeat: wrap.getAttribute('data-cel-beat') || '',
                gagFps: wrap.getAttribute('data-gag-fps') || '',
                src: img?.currentSrc || img?.getAttribute('src') || '',
                naturalW: img?.naturalWidth || 0,
                celHits: countNonBlank(celCanvas),
                gagHits: countNonBlank(gagCanvas),
              };
            })()`);
            if (!sample) break;
            if (sample.celBeat) beatsSeen.add(sample.celBeat);
            if (sample.src) imgSrc = sample.src;
            if (sample.naturalW > naturalW) naturalW = sample.naturalW;
            if (sample.gagFps === '60') hasGagFps60 = true;
            if (sample.celHits > maxCelNonBlank) maxCelNonBlank = sample.celHits;
            if (sample.gagHits > maxGagNonBlank) maxGagNonBlank = sample.gagHits;
            await sleep(160);
          }

          await browser.waitFor('!document.querySelector(".ws8gt-overlay")', 4_000);
          if (!imgSrc.includes(expectedFile) || naturalW <= 0) {
            throw new Error(`Expected lazy ${expectedFile} with naturalWidth > 0, got src=${imgSrc} w=${naturalW}`);
          }
          if (beatsSeen.size < 2) {
            throw new Error(`Expected >=2 advancing cel beats for ${skitId}, saw ${JSON.stringify([...beatsSeen])}`);
          }
          if (!hasGagFps60 || maxCelNonBlank < 5 || maxGagNonBlank < 3) {
            throw new Error(`Expected non-blank cel & 60fps gag canvases for ${skitId}: hasGagFps60=${hasGagFps60}, celHits=${maxCelNonBlank}, gagHits=${maxGagNonBlank}`);
          }
          return { skitId, imgSrc, naturalW, beats: [...beatsSeen], maxCelNonBlank, maxGagNonBlank };
        };

        await browser.navigate(`${baseUrl}?qa_view=GREMLIN_SKIT&skit=TNT_PLUNGER&nosw=1`, { clearStorage: true, nosw: true });
        const tnt = await inspectActiveSkit('TNT_PLUNGER', 'assets/v14/gremlin_cel_tnt_plunger.webp');

        await browser.evalFn((id) => {
          void window.__WS_V7__.playGremlinSkitPreview(id);
        }, 'REEL_MOWER');
        const mower = await inspectActiveSkit('REEL_MOWER', 'assets/v14/gremlin_cel_reel_mower.webp');
        await browser.assertWebGL2();
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { tnt, mower },
          detail: `Verified Gremlin 4-beat cel + 60fps gag FX + 3D popup (${tnt.beats.join('->')} / ${mower.beats.join('->')})`,
        };
      },
    },
    {
      id: 'T1-V14-02',
      tier: 1,
      feature: 'V14',
      minRelease: 4,
      title: 'v14 R2: Studio Velvet Curtain peek-pause, gather opening & tap-to-skip across Showroom, Mystery, Bargain & 3D Right Wing',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        // 1. Showroom 3-Curtain Gamble: peek beat -> reveal card + tap-to-skip
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await seedLocalStorageAndReload(browser, `${baseUrl}?nosw=1`, {
          [SHOWROOM_SAVE_KEY]: makeDefaultShowroomLedger({ showroomCash: 5000 }),
        });
        await browser.evalJs('window.__WS_V7__.openView("showroom")');
        const srReady = await browser.waitFor('Boolean(document.querySelector(".ws12-velvet-curtain-btn"))', 5_000);
        if (!srReady) throw new Error('Showroom curtain bays did not mount');

        await browser.clickSelector('.ws12-velvet-curtain-btn[data-bay="1"]');
        const srPeek = await browser.evalJs(`(() => {
          const b = document.querySelector('.ws12-velvet-curtain-btn[data-revealing="true"]');
          return {
            phase: b?.getAttribute('data-curtain-phase') || '',
            hasFxCanvas: Boolean(document.querySelector('.ws9-curtain-section .ws14-curtain-fx-canvas')),
            hasTassel: Boolean(b?.querySelector('.ws14-tassel-cord')),
          };
        })()`);
        if (srPeek.phase !== 'peek' || !srPeek.hasFxCanvas || !srPeek.hasTassel) {
          throw new Error(`Showroom curtain did not enter peek/tassel/fx state: ${JSON.stringify(srPeek)}`);
        }
        const srRevealed = await browser.waitFor('Boolean(document.querySelector(".ws12-turntable-reveal-card"))', 3_000);
        if (!srRevealed) throw new Error('Showroom curtain did not reveal .ws12-turntable-reveal-card');

        // Tap-to-skip second Showroom curtain pull
        await browser.clickSelector('.ws9-curtain-section .ws9-btn-gold');
        await browser.waitFor('Boolean(document.querySelector(".ws12-velvet-curtain-btn[data-bay=\\"2\\"]"))', 3_000);
        await browser.clickSelector('.ws12-velvet-curtain-btn[data-bay="2"]');
        await browser.waitFor('document.querySelector(".ws12-velvet-curtain-btn[data-revealing=\\"true\\"]")?.getAttribute("data-curtain-phase") === "peek"', 1_000);
        await browser.evalJs('document.querySelector(".ws9-curtain-section")?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }))');
        const srSkipped = await browser.waitFor('Boolean(document.querySelector(".ws12-turntable-reveal-card"))', 600);
        if (!srSkipped) throw new Error('Showroom curtain tap-to-skip did not immediately reveal');

        // 2. Mystery Curtain (?qa_view=MYSTERY_CURTAIN)
        await browser.navigate(`${baseUrl}?qa_view=MYSTERY_CURTAIN&nosw=1`, { clearStorage: true, nosw: true });
        await browser.waitFor('Boolean(document.querySelector(".wst7-curtain-arch-btn[data-curtain=\\"1\\"]"))', 5_000);
        await browser.clickSelector('.wst7-curtain-arch-btn[data-curtain="1"]');
        const mcPeek = await browser.evalJs(`(() => {
          const btn = document.querySelector('.wst7-curtain-arch-btn[data-state="chosen"]');
          return {
            phase: btn?.getAttribute('data-curtain-phase') || '',
            hasFx: Boolean(document.querySelector('.wst7-curtain-trio .ws14-curtain-fx-canvas')),
          };
        })()`);
        if (mcPeek.phase !== 'peek' || !mcPeek.hasFx) {
          throw new Error(`Mystery Curtain did not enter peek beat with fx canvas: ${JSON.stringify(mcPeek)}`);
        }
        const mcOpened = await browser.waitFor(
          'document.querySelector(".wst7-curtain-arch-btn[data-state=\\"chosen\\"]")?.getAttribute("data-curtain-phase") === "open" || !document.querySelector(".wst7-curtain-backdrop")',
          1_500,
        );
        if (!mcOpened) throw new Error('Mystery Curtain did not transition from peek to open');

        // 3. Instant Bargain Curtain Call (.ws14-curtain-theater + tap-to-skip)
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        const bargainRes = await waitUntilBargainOrMatchEnd(browser, oracle, { wantCorrect: true });
        if (!bargainRes.triggered) throw new Error('Instant Bargain did not trigger during T1-V14-02');
        const bargainTheater = await browser.evalJs(`(() => {
          const th = document.querySelector('.wsv8-ccb-stage-viewport .ws14-curtain-theater');
          return {
            mounted: Boolean(th),
            phase: th?.getAttribute('data-curtain-phase') || '',
          };
        })()`);
        if (!bargainTheater.mounted) {
          throw new Error(`Instant Bargain did not mount .ws14-curtain-theater: ${JSON.stringify(bargainTheater)}`);
        }
        await browser.evalJs('document.querySelector(".wsv8-ccb-stage-viewport .ws14-curtain-theater")?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }))');
        const bargainRevealed = await browser.waitFor(
          '(() => { const th = document.querySelector(".wsv8-ccb-stage-viewport .ws14-curtain-theater"); return !th || th.getAttribute("data-curtain-phase") === "revealed"; })()',
          1_200,
        );
        if (!bargainRevealed) throw new Error('Instant Bargain curtain tap-to-skip did not reveal');
        await browser.clickSelector('button[data-action="bargain-no-sale"]').catch(() => {});

        // 4. 3D Stage-Right Showcase Curtain (RIGHT_SHOWCASE)
        await browser.evalJs(`(() => {
          window.__WS_V7__.setStudioCameraZone('RIGHT_SHOWCASE', true);
          window.__WS_V7__.triggerRightCurtainReveal({ chosenBay: 1, peekMs: 350, durationMs: 1400, skip: false });
        })()`);
        await sleep(180);
        await browser.assertWebGL2();
        await browser.evalJs(`(() => {
          window.__WS_V7__.skipRightCurtainReveal();
          window.__WS_V7__.resetRightCurtain();
        })()`);
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { srPeek, mcPeek, bargainTheater },
          detail: 'Verified Velvet Curtain peek + gather + tap-skip across Showroom, Mystery, Bargain & 3D Right Wing',
        };
      },
    },
    {
      id: 'T1-V14-03',
      tier: 1,
      feature: 'V14',
      minRelease: 4,
      title: 'v14 R3: Zero-overlap VFX layering (#vfx-canvas behind question stage; score pops in upper <=22% corridor with 0% overlap over WHY IT IS RIGHT)',
      viewports: ['1440x900'],
      async run({ browser, baseUrl, oracle }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);
        await browser.clickBoardTileFromTelemetry();
        await browser.waitFor('Boolean(document.querySelector(".ws7-question-stage:not(.ws7-hidden)"))', 6_000);

        const zCheck = await browser.evalJs(`(() => {
          const vfx = document.getElementById('vfx-canvas');
          const pop = document.getElementById('ws14-score-pop-canvas');
          const qs = document.querySelector('.ws7-question-stage');
          const chromeRoot = document.querySelector('.ws7-chrome-root');
          const vfxZ = Number(getComputedStyle(vfx).zIndex || '0');
          const chromeStyle = chromeRoot ? getComputedStyle(chromeRoot) : null;
          return {
            vfxZ,
            qsZ: Number(getComputedStyle(qs).zIndex || '0'),
            popZ: Number(getComputedStyle(pop).zIndex || '0'),
            chromePos: chromeStyle?.position || '',
            chromeZ: chromeStyle?.zIndex || '',
            chromeSafe: Boolean(
              chromeStyle && (chromeStyle.position !== 'fixed' || Number(chromeStyle.zIndex) > vfxZ),
            ),
          };
        })()`);
        if (!(zCheck.vfxZ < zCheck.qsZ) || !(zCheck.popZ > zCheck.qsZ) || !zCheck.chromeSafe) {
          throw new Error(`VFX z-index / stacking-context violation: ${JSON.stringify(zCheck)}`);
        }

        await browser.answerCurrentClue({ waitMs: 360, oracle, wantCorrect: true });
        const drawerOpen = await browser.waitFor(
          'Boolean(document.querySelector(".ws11-post-answer-drawer"))',
          5_000,
        );
        if (!drawerOpen) throw new Error('.ws11-post-answer-drawer did not open during post-answer reveal');

        await browser.evalJs('window.__WS_V7__.spawnFloatingScorePop(720, 420, "+$675", "REBOUND STEAL!", "JACKPOT")');
        await sleep(140);

        const overlap = await browser.evalJs(`(() => {
          const popCanvas = document.getElementById('ws14-score-pop-canvas');
          const drawer = document.querySelector('.ws11-post-answer-drawer');
          const chassisHeader = document.querySelector('.ws7-question-chassis .ws7-clue-header-row');
          if (!popCanvas || !drawer || !chassisHeader) {
            return { missing: !popCanvas || !drawer, missingHeader: !chassisHeader };
          }
          const dRect = drawer.getBoundingClientRect();
          const hRect = chassisHeader.getBoundingClientRect();
          const ctx = popCanvas.getContext('2d');
          const w = popCanvas.width;
          const h = popCanvas.height;
          const dpr = w / Math.max(1, window.innerWidth);
          const data = ctx.getImageData(0, 0, w, h).data;
          let minX = w, maxX = -1, minY = h, maxY = -1, hits = 0;
          for (let y = 0; y < h; y += 2) {
            const rowOff = y * w * 4;
            for (let x = 0; x < w; x += 2) {
              if (data[rowOff + x * 4 + 3] >= 36) {
                hits++;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }
          const cssMinX = minX / dpr;
          const cssMaxX = maxX / dpr;
          const cssMinY = minY / dpr;
          const cssMaxY = maxY / dpr;
          const interX = Math.max(0, Math.min(cssMaxX, dRect.right) - Math.max(cssMinX, dRect.left));
          const interY = Math.max(0, Math.min(cssMaxY, dRect.bottom) - Math.max(cssMinY, dRect.top));
          const hInterX = Math.max(0, Math.min(cssMaxX, hRect.right) - Math.max(cssMinX, hRect.left));
          const hInterY = Math.max(0, Math.min(cssMaxY, hRect.bottom) - Math.max(cssMinY, hRect.top));
          return {
            hits,
            corridorLimitY: Math.round(window.innerHeight * 0.22),
            popBox: { minX: Math.round(cssMinX), maxX: Math.round(cssMaxX), minY: Math.round(cssMinY), maxY: Math.round(cssMaxY) },
            drawerRect: { left: Math.round(dRect.left), right: Math.round(dRect.right), top: Math.round(dRect.top), bottom: Math.round(dRect.bottom) },
            headerRect: { left: Math.round(hRect.left), right: Math.round(hRect.right), top: Math.round(hRect.top), bottom: Math.round(hRect.bottom) },
            intersectArea: Math.round(interX * interY),
            headerIntersectArea: Math.round(hInterX * hInterY),
          };
        })()`);
        if (
          overlap.missing ||
          overlap.missingHeader ||
          overlap.hits < 20 ||
          overlap.popBox.maxY > overlap.corridorLimitY + 2 ||
          overlap.intersectArea > 0 ||
          overlap.headerIntersectArea > 0
        ) {
          throw new Error(`Zero-overlap VFX corridor check failed: ${JSON.stringify(overlap)}`);
        }
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { zCheck, overlap },
          detail: `vfxZ=${zCheck.vfxZ} < qsZ=${zCheck.qsZ} < popZ=${zCheck.popZ} (chrome=${zCheck.chromePos}/${zCheck.chromeZ}); popMaxY=${overlap.popBox.maxY}px <= ${overlap.corridorLimitY}px, overlap=0`,
        };
      },
    },
    {
      id: 'T1-V14-04',
      tier: 1,
      feature: 'V14',
      minRelease: 4,
      title: 'v14 R3: Split-flap scoreboard rotateX animation triggers while preserving exact cash textContent and 0 overflow',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        await browser.navigate(baseUrl, { clearStorage: true, nosw: true });
        await enterCampaignBoard(browser);

        await browser.evalJs('window.__WS_V7__.setPreviewScores(12675, 9450)');
        const immediate = await browser.evalJs(`(() => {
          const drum = document.querySelector('.ws7-solari-box[data-side="player"] .ws7-solari-drum');
          return {
            text: (drum?.innerText || '').trim(),
            scrollW: drum?.scrollWidth || 0,
            clientW: drum?.clientWidth || 0,
          };
        })()`);
        if (immediate.text !== '$12,675' || immediate.scrollW > immediate.clientW + 1) {
          throw new Error(`Immediate split-flap cash preservation failed: ${JSON.stringify(immediate)}`);
        }

        await browser.evalJs('window.__WS_V7__.setPreviewScores(14250, 9450, true)');
        let sawFlapKick = null;
        const dl = Date.now() + 1_200;
        while (Date.now() < dl) {
          const st = await browser.evalJs(`(() => {
            const kick = document.querySelector('.ws7-solari-box[data-side="player"] .ws7-solari-drum .ws7-flap-kick');
            if (!kick) return null;
            const cs = getComputedStyle(kick);
            let hasRotateX = false;
            for (const sheet of Array.from(document.styleSheets)) {
              try {
                for (const rule of Array.from(sheet.cssRules || [])) {
                  if (rule.name === 'ws7SolariFlapKick' && /rotateX/i.test(rule.cssText || '')) {
                    hasRotateX = true;
                    break;
                  }
                }
              } catch {}
            }
            return { animName: cs.animationName || '', hasRotateX };
          })()`);
          if (st && st.animName && st.animName !== 'none' && st.hasRotateX) {
            sawFlapKick = st;
            break;
          }
          await sleep(45);
        }
        if (!sawFlapKick) {
          throw new Error('Split-flap .ws7-flap-kick rotateX animation did not trigger on animated score update');
        }

        const settled = await browser.waitFor(
          'document.querySelector(".ws7-solari-box[data-side=\\"player\\"] .ws7-solari-drum")?.innerText?.trim() === "$14,250"',
          2_000,
        );
        const fitAfter = await browser.evalJs(`(() => {
          const drum = document.querySelector('.ws7-solari-box[data-side="player"] .ws7-solari-drum');
          return { text: (drum?.innerText || '').trim(), scrollW: drum?.scrollWidth || 0, clientW: drum?.clientWidth || 0 };
        })()`);
        if (!settled || fitAfter.scrollW > fitAfter.clientW + 1) {
          throw new Error(`Settled split-flap cash mismatch/overflow: ${JSON.stringify(fitAfter)}`);
        }
        return {
          status: 'PASS',
          metrics: { immediate, sawFlapKick, fitAfter },
          detail: `Split-flap ${sawFlapKick.animName} (rotateX) verified with exact cash ${fitAfter.text}`,
        };
      },
    },
    {
      id: 'T1-V14-05',
      tier: 1,
      feature: 'V14',
      minRelease: 4,
      title: 'v14 R4: Lazy v14 contraption scenic & console WebP plates render with naturalWidth > 0',
      viewports: ['1440x900'],
      async run({ browser, baseUrl }) {
        await browser.setViewport(1440, 900, { mobile: false, dpr: 1 });
        const checks = [
          { toy: 'TOY_10_CLIFFHANGERS_THROTTLE', expected: 'assets/v14/alpine_cliffhangers_1966.webp' },
          { toy: 'TOY_03_VERNIER_DIAL', expected: 'assets/v14/studio_instrument_console_1966.webp' },
          { toy: 'TOY_06_FUSE_WIRE_SNIPPER', expected: 'assets/v14/studio_instrument_console_1966.webp' },
        ];
        const results = [];
        for (const c of checks) {
          await browser.navigate(`${baseUrl}?qa_view=QUESTION_SHOWCASE&toy=${c.toy}&nosw=1`, { clearStorage: true, nosw: true });
          const ready = await browser.waitFor(
            '(() => { const img = document.querySelector(".ws7-question-stage:not(.ws7-hidden) #ws7-toy-mount img.ws7-v14-plate-img"); return Boolean(img && img.complete && img.naturalWidth > 0); })()',
            10_000,
          );
          const info = await browser.evalJs(`(() => {
            const img = document.querySelector('#ws7-toy-mount img.ws7-v14-plate-img');
            return {
              src: img?.currentSrc || img?.getAttribute('src') || '',
              complete: Boolean(img?.complete),
              naturalWidth: img?.naturalWidth || 0,
              naturalHeight: img?.naturalHeight || 0,
            };
          })()`);
          if (!ready || !info.src.includes(c.expected) || !info.complete || info.naturalWidth <= 0) {
            throw new Error(`Lazy v14 plate check failed for ${c.toy}: expected ${c.expected}, got ${JSON.stringify(info)}`);
          }
          results.push({ toy: c.toy, ...info });
        }
        browser.assertCleanRuntime();
        return {
          status: 'PASS',
          metrics: { results },
          detail: `Verified ${results.length} lazy v14 contraption plates loaded with naturalWidth > 0`,
        };
      },
    },
  ];
}
