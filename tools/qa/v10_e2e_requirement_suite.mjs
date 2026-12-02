#!/usr/bin/env node
/**
 * World's Smartest v10 — Opaque-Box Requirement-Driven 4-Tier E2E Test Suite
 * Zero external dependencies (Node built-ins only).
 *
 * Flags:
 *   --tier=1|2|3|4|all            Select tier(s) (default: all)
 *   --release=1|2|3|4             Target release milestone (default: 4)
 *   --strict                      Enforce 0 failures (and 0 deferredRelease at --release=4)
 *   --skip-build                  Reuse existing dist/ and :8999 server without running build
 *   --skip-static                 Skip v9_static_gates pre-check
 *   --screenshots-dir=<dir>       Directory for PNG captures
 *   --wav-dir=<dir>               Directory for 48 kHz mono .wav audio captures
 *   --json-out=<path>             Write structured JSON summary report
 *   --list-tests                  Print test inventory & release counts without launching browser
 *   --filter=<regex>              Filter test cases by id, feature, or title
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  REPO_ROOT,
  ensureDistServer8999,
  launchV9Browser,
  loadClueOracle,
  sleep,
} from './v10_e2e_suites/shared.mjs';
import { buildTier1Tests } from './v10_e2e_suites/tier1_features.mjs';
import { buildTier2Tests } from './v10_e2e_suites/tier2_boundaries.mjs';
import { buildTier3Tests } from './v10_e2e_suites/tier3_interactions.mjs';
import { buildTier4Tests } from './v10_e2e_suites/tier4_scenarios.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseCliArgs(argv) {
  const opts = {
    tier: 'all',
    release: 4,
    strict: false,
    skipBuild: false,
    skipStatic: false,
    screenshotsDir: path.join(os.tmpdir(), 'ws_v10_e2e_screenshots'),
    wavDir: path.join(os.tmpdir(), 'ws_v10_e2e_wav'),
    jsonOut: null,
    listTests: false,
    filter: null,
  };

  for (const arg of argv) {
    if (arg.startsWith('--tier=')) {
      const val = arg.slice('--tier='.length).trim().toLowerCase();
      if (!['1', '2', '3', '4', 'all'].includes(val)) {
        throw new Error(`Invalid --tier="${val}". Expected 1|2|3|4|all`);
      }
      opts.tier = val;
    } else if (arg.startsWith('--release=')) {
      const n = Number(arg.slice('--release='.length).trim());
      if (![1, 2, 3, 4].includes(n)) {
        throw new Error(`Invalid --release="${arg}". Expected 1|2|3|4`);
      }
      opts.release = n;
    } else if (arg === '--strict') {
      opts.strict = true;
    } else if (arg === '--skip-build') {
      opts.skipBuild = true;
    } else if (arg === '--skip-static') {
      opts.skipStatic = true;
    } else if (arg === '--list-tests') {
      opts.listTests = true;
    } else if (arg.startsWith('--screenshots-dir=')) {
      const raw = arg.slice('--screenshots-dir='.length);
      opts.screenshotsDir = path.isAbsolute(raw) ? raw : path.resolve(REPO_ROOT, raw);
    } else if (arg.startsWith('--wav-dir=')) {
      const raw = arg.slice('--wav-dir='.length);
      opts.wavDir = path.isAbsolute(raw) ? raw : path.resolve(REPO_ROOT, raw);
    } else if (arg.startsWith('--json-out=')) {
      const raw = arg.slice('--json-out='.length);
      opts.jsonOut = path.isAbsolute(raw) ? raw : path.resolve(REPO_ROOT, raw);
    } else if (arg.startsWith('--filter=')) {
      opts.filter = new RegExp(arg.slice('--filter='.length), 'i');
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node tools/qa/v10_e2e_requirement_suite.mjs [--tier=1|2|3|4|all] [--release=1|2|3|4] [--strict] [--skip-build] [--skip-static] [--screenshots-dir=<dir>] [--wav-dir=<dir>] [--json-out=<path>] [--list-tests] [--filter=<regex>]');
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return opts;
}

function collectSelectedTests(opts) {
  const allByTier = {
    1: buildTier1Tests(),
    2: buildTier2Tests(),
    3: buildTier3Tests(),
    4: buildTier4Tests(),
  };

  const selectedTiers = opts.tier === 'all' ? [1, 2, 3, 4] : [Number(opts.tier)];
  let tests = selectedTiers.flatMap((t) => allByTier[t]);

  if (opts.filter) {
    tests = tests.filter(
      (t) => opts.filter.test(t.id) || opts.filter.test(t.feature) || opts.filter.test(t.title),
    );
  }
  return tests;
}

function summarizeInventory(tests, activeRelease) {
  const byTier = {};
  let active = 0;
  let deferredRelease = 0;
  for (const t of tests) {
    const key = `T${t.tier}`;
    if (!byTier[key]) byTier[key] = { total: 0, active: 0, deferredRelease: 0 };
    byTier[key].total++;
    if (t.minRelease <= activeRelease) {
      active++;
      byTier[key].active++;
    } else {
      deferredRelease++;
      byTier[key].deferredRelease++;
    }
  }
  return { total: tests.length, active, deferredRelease, byTier };
}

function writeJsonReport(jsonOut, payload) {
  if (!jsonOut) return;
  fs.mkdirSync(path.dirname(jsonOut), { recursive: true });
  fs.writeFileSync(jsonOut, JSON.stringify(payload, null, 2), 'utf8');
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const selectedTests = collectSelectedTests(opts);
  if (opts.filter && selectedTests.length === 0) {
    console.error(`[ERROR] --filter=${opts.filter} matched 0 tests.`);
    if (opts.jsonOut) {
      writeJsonReport(opts.jsonOut, {
        timestamp: new Date().toISOString(),
        release: opts.release,
        tier: opts.tier,
        strict: opts.strict,
        filter: String(opts.filter),
        error: 'Filter matched 0 tests',
        counts: { total: 0, active: 0, pass: 0, fail: 0, deferredRelease: 0 },
        byTier: {},
        results: [],
      });
    }
    process.exit(1);
  }
  const inv = summarizeInventory(selectedTests, opts.release);

  if (opts.listTests) {
    console.log(`=== World's Smartest v10 Requirement E2E Inventory (release=${opts.release}, tier=${opts.tier}) ===`);
    console.log(`Total=${inv.total}, Active=${inv.active}, DeferredRelease=${inv.deferredRelease}`);
    console.log(`By Tier: ${JSON.stringify(inv.byTier)}`);
    for (const t of selectedTests) {
      const state = t.minRelease <= opts.release ? 'ACTIVE' : `DEFERRED(R${t.minRelease})`;
      console.log(`  [${t.id}] [T${t.tier}] [${t.feature}] [${state}] ${t.title}`);
    }
    if (opts.jsonOut) {
      writeJsonReport(opts.jsonOut, {
        release: opts.release,
        tier: opts.tier,
        strict: opts.strict,
        inventory: inv,
        tests: selectedTests.map((t) => ({
          id: t.id,
          tier: t.tier,
          feature: t.feature,
          minRelease: t.minRelease,
          title: t.title,
          viewports: t.viewports,
          active: t.minRelease <= opts.release,
        })),
      });
    }
    process.exit(0);
  }

  let staticReport = null;
  let staticError = null;
  if (!opts.skipStatic) {
    try {
      const staticMod = await import('./v9_static_gates.mjs');
      staticReport = staticMod.runAllStaticGates({
        skipBuild: opts.skipBuild,
        baseline: opts.release < 4 && !opts.strict,
        strictV9: opts.strict && !opts.skipBuild,
      });
      if (!staticReport?.passed) {
        console.error('[FAIL] Static gates reported failure (use --skip-static to bypass).');
      }
    } catch (err) {
      staticError = err?.message || String(err);
      staticReport = { passed: false, error: staticError, gates: [] };
      console.error(`[FAIL] Static gates threw: ${staticError}`);
    }
  }

  const oracle = loadClueOracle();
  const server = await ensureDistServer8999(REPO_ROOT);
  const tmpRoot = path.join(os.tmpdir(), `ws_v10_e2e_tmp_${process.pid}`);
  fs.mkdirSync(tmpRoot, { recursive: true });

  let browser = null;
  const results = [];
  let activeExecutedSinceRecycle = 0;

  try {
    browser = await launchV9Browser({
      tmpRoot,
      width: 1440,
      height: 900,
      screenshotsDir: opts.screenshotsDir,
      cdpTimeoutMs: 45_000,
    });

    console.log(`=== Running v10 E2E Requirement Suite: release=${opts.release}, tier=${opts.tier}, active=${inv.active}, deferred=${inv.deferredRelease}, server=${server.baseUrl} ===`);

    for (const tc of selectedTests) {
      if (tc.minRelease > opts.release) {
        results.push({
          id: tc.id,
          tier: tc.tier,
          feature: tc.feature,
          minRelease: tc.minRelease,
          targetRelease: tc.minRelease,
          title: tc.title,
          status: 'DEFERRED_RELEASE',
          durationMs: 0,
          metrics: null,
          detail: `Deferred until Release ${tc.minRelease} (active release=${opts.release})`,
        });
        continue;
      }

      if (activeExecutedSinceRecycle >= 12) {
        activeExecutedSinceRecycle = 0;
        await browser.relaunchBrowser();
      }

      activeExecutedSinceRecycle++;
      const start = Date.now();
      console.log(`-> [${tc.id}] (T${tc.tier}/${tc.feature}/R${tc.minRelease}) ${tc.title}`);
      try {
        const out = await tc.run({
          browser,
          baseUrl: server.baseUrl,
          oracle,
          opts,
          screenshotsDir: opts.screenshotsDir,
          wavDir: opts.wavDir,
          staticReport,
        });
        const durationMs = Date.now() - start;
        const status = out?.status === 'FAIL' ? 'FAIL' : 'PASS';
        console.log(`   [${status}] ${tc.id} (${durationMs}ms): ${String(out?.detail || 'OK').slice(0, 140)}`);
        results.push({
          id: tc.id,
          tier: tc.tier,
          feature: tc.feature,
          minRelease: tc.minRelease,
          title: tc.title,
          status,
          durationMs,
          metrics: out?.metrics ?? null,
          detail: out?.detail || 'OK',
        });
      } catch (err) {
        const durationMs = Date.now() - start;
        const msg = err?.message || String(err);
        console.log(`   [FAIL] ${tc.id} (${durationMs}ms): ${msg.slice(0, 160)}`);
        results.push({
          id: tc.id,
          tier: tc.tier,
          feature: tc.feature,
          minRelease: tc.minRelease,
          title: tc.title,
          status: 'FAIL',
          durationMs,
          metrics: null,
          detail: msg,
        });

        browser.clearDiagnostics?.();
        const cdpLost =
          /CDP socket not open|CDP command timed out|CDP WebSocket closed|CDP WebSocket error|Target closed/i.test(msg) ||
          !browser.isConnected?.();
        if (cdpLost) {
          await browser.relaunchBrowser().catch(() => {});
          await sleep(200);
        }
      }
    }
  } finally {
    await browser?.close().catch(() => {});
    await server?.close().catch(() => {});
    try { fs.rmSync(tmpRoot, { recursive: true, force: true, maxRetries: 6, retryDelay: 250 }); } catch {}
  }

  const counts = {
    total: results.length,
    active: results.filter((r) => r.status !== 'DEFERRED_RELEASE').length,
    pass: results.filter((r) => r.status === 'PASS').length,
    fail: results.filter((r) => r.status === 'FAIL').length,
    deferredRelease: results.filter((r) => r.status === 'DEFERRED_RELEASE').length,
  };

  const byTier = {};
  for (const r of results) {
    const k = `T${r.tier}`;
    if (!byTier[k]) byTier[k] = { total: 0, pass: 0, fail: 0, deferredRelease: 0 };
    byTier[k].total++;
    if (r.status === 'PASS') byTier[k].pass++;
    else if (r.status === 'FAIL') byTier[k].fail++;
    else if (r.status === 'DEFERRED_RELEASE') byTier[k].deferredRelease++;
  }

  const staticFailed = !opts.skipStatic && !staticReport?.passed;
  const summary = {
    timestamp: new Date().toISOString(),
    release: opts.release,
    tier: opts.tier,
    strict: opts.strict,
    staticGates: opts.skipStatic
      ? { skipped: true, passed: true }
      : { skipped: false, passed: Boolean(staticReport?.passed), error: staticError, report: staticReport },
    counts,
    byTier,
    results,
  };

  writeJsonReport(opts.jsonOut, summary);

  console.log('\n=== v10 E2E Requirement Suite Summary ===');
  console.log(`Release=${opts.release} | Tier=${opts.tier} | Total=${counts.total} | Active=${counts.active} | PASS=${counts.pass} | FAIL=${counts.fail} | DEFERRED_RELEASE=${counts.deferredRelease}${!opts.skipStatic ? ` | Static=${staticReport?.passed ? 'PASS' : 'FAIL'}` : ''}`);
  console.log(`By Tier: ${JSON.stringify(byTier)}`);

  const deferredViolation = opts.strict && opts.release === 4 && counts.deferredRelease > 0;
  const exitCode = counts.fail === 0 && !deferredViolation && !staticFailed ? 0 : 1;
  process.exit(exitCode);
}

main().catch((err) => {
  console.error(`[FATAL] v10_e2e_requirement_suite: ${err?.stack || err?.message || err}`);
  process.exit(1);
});
