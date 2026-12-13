#!/usr/bin/env bash
set -euo pipefail

trap 'playwright-cli close >/dev/null 2>&1 || true' EXIT

mkdir -p .playwright-cli

URL="${LEA_TEST_URL:-http://localhost:3000}"
SHOT_PREFIX="${LEA_SHOT_PREFIX:-r2}"

echo "[LEA E2E] Opening $URL in headless Chromium..."
playwright-cli open --browser=chromium "$URL" >/dev/null

playwright-cli run-code "async (page) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      if (!txt.includes('WebSocket') && !txt.includes('ws://') && !txt.includes('HMR')) {
        errors.push('CONSOLE_ERROR: ' + txt);
      }
    }
  });

  // Reset storage for deterministic first-launch onboarding check
  await page.evaluate(async () => {
    localStorage.clear();
    if (window.indexedDB && window.indexedDB.databases) {
      const dbs = await window.indexedDB.databases();
      for (const d of dbs) {
        if (d.name) window.indexedDB.deleteDatabase(d.name);
      }
    }
  });

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('${URL}', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"onboarding-wizard\"]', { timeout: 10000 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-onboarding.png', timeout: 20000 });

  // Step 1: enter name
  await page.fill('[data-testid=\"onboarding-name-input\"]', 'Sofía');
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(150);

  // Step 2: worlds
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(150);

  // Step 3: verify ONLY 2 official voices exist (no child voices!)
  const femBtn = await page.locator('[data-testid=\"onboarding-voice-femenina-natural\"]').count();
  const mascBtn = await page.locator('[data-testid=\"onboarding-voice-masculina\"]').count();
  const childVoiceMentions = await page.evaluate(() => /infantil/i.test(document.body.innerText));
  if (femBtn !== 1 || mascBtn !== 1 || childVoiceMentions) {
    throw new Error('Invalid onboarding voice list: fem=' + femBtn + ' masc=' + mascBtn + ' infantil=' + childVoiceMentions);
  }
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(150);

  // Step 4: finish onboarding
  await page.click('[data-testid=\"onboarding-finish\"]');
  await page.waitForSelector('[data-testid=\"home-primary-cta\"]', { timeout: 10000 });

  // Reload to confirm onboardingCompleted persists
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"home-primary-cta\"]', { timeout: 10000 });
  const onboardingAfterReload = await page.locator('[data-testid=\"onboarding-wizard\"]').count();
  if (onboardingAfterReload !== 0) {
    throw new Error('Onboarding wizard reappeared after reload!');
  }

  // Open Adventure Map and launch recommended level (Counting stage 1)
  await page.click('[data-testid=\"open-adventure-map\"]');
  await page.waitForSelector('[data-testid=\"play-recommended-level\"]', { timeout: 10000 });
  await page.click('[data-testid=\"play-recommended-level\"]');
  await page.waitForSelector('[data-testid=\"active-gameplay-stage\"]', { timeout: 10000 });
  await page.waitForTimeout(300);

  // Audit ALL 12 target CSS resolutions in active gameplay
  const viewports = [
    [320, 568], [360, 640], [390, 844], [412, 915],
    [640, 360], [844, 390], [768, 1024], [1024, 768],
    [800, 1280], [1280, 800], [1440, 900], [1920, 1080]
  ];
  const vpIssues = [];
  for (const [w, h] of viewports) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(150);
    if (w === 360 && h === 640) {
      await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-play-mobile-portrait.png', timeout: 20000 });
    }
    if (w === 640 && h === 360) {
      await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-play-mobile-landscape.png', timeout: 20000 });
    }
    const metrics = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docEl = document.documentElement;
      const scrollW = docEl.scrollWidth;
      const scrollH = docEl.scrollHeight;
      const topbar = document.querySelector('[data-hud-topbar]');
      const instr = document.querySelector('[data-hud-instruction]');
      const stage = document.querySelector('[data-game-stage]');
      const opts = Array.from(document.querySelectorAll('[data-answer-option]'));
      const clippedOpts = [];
      let minTouch = 999;
      for (const el of opts) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        minTouch = Math.min(minTouch, r.width, r.height);
        if (r.bottom > vh + 6 || r.right > vw + 4 || r.top < -2 || r.left < -2) {
          clippedOpts.push({ text: el.textContent?.trim(), top: Math.round(r.top), bottom: Math.round(r.bottom) });
        }
      }
      return {
        vw, vh, scrollW, scrollH,
        hasTopbar: !!topbar,
        hasInstr: !!instr,
        hasStage: !!stage,
        optCount: opts.length,
        minTouch: Math.round(minTouch),
        clippedOpts
      };
    });
    if (metrics.scrollW > metrics.vw + 2 || metrics.scrollH > metrics.vh + 6 || !metrics.hasTopbar || !metrics.hasInstr || !metrics.hasStage || metrics.clippedOpts.length > 0) {
      vpIssues.push({ w, h, ...metrics });
    }
  }

  // Trigger an interactive attempt so session has active progress, then test ExitConfirmModal
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(150);
  await page.locator('[data-answer-option]').first().click();
  await page.waitForTimeout(200);
  await page.click('[data-testid=\"hud-back\"]');
  await page.waitForSelector('[data-testid=\"exit-confirm-modal\"]', { timeout: 5000 });
  await page.click('[data-testid=\"exit-confirm-btn\"]');
  await page.waitForTimeout(250);

  // Return Home and open Rompecabezas (verify split-image jigsaw board & screenshot)
  if (await page.locator('[data-testid=\"hud-home\"]').count() > 0) {
    await page.click('[data-testid=\"hud-home\"]');
  } else if (await page.locator('[data-testid=\"hud-back\"]').count() > 0) {
    await page.click('[data-testid=\"hud-back\"]');
  }
  await page.waitForSelector('[data-testid=\"home-primary-cta\"]', { timeout: 10000 });
  await page.locator('button:has-text(\"Rompecabezas\")').first().click();
  await page.waitForTimeout(250);
  // Launch 6-piece puzzle from Rompecabezas area submenu
  await page.locator('button:has-text(\"6 piezas\"), button:has-text(\"4 piezas\")').first().click();
  await page.waitForSelector('[data-game-stage=\"rompecabezas\"]', { timeout: 8000 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-puzzle-desktop.png', timeout: 20000 });

  // Return Home (untouched puzzle exits immediately)
  await page.click('[data-testid=\"hud-home\"]');
  await page.waitForSelector('[data-testid=\"open-parent-gate\"]', { timeout: 10000 });

  // Open Parent Panel via math gate & verify ONLY 2 official voices exist
  await page.click('[data-testid=\"open-parent-gate\"]');
  await page.waitForTimeout(200);
  const gateText = await page.evaluate(() => document.body.innerText);
  const m = gateText.match(/(\d+)\s*\+\s*(\d+)\s*\?/);
  if (!m) throw new Error('Could not read parent gate arithmetic prompt');
  const ans = String(Number(m[1]) + Number(m[2]));
  await page.locator('#adult-math-input').fill(ans);
  await page.locator('button[type=\"submit\"]').first().click();
  await page.waitForTimeout(300);

  await page.locator('button:has-text(\"Voz\"), button:has-text(\"Audio\")').first().click();
  await page.waitForSelector('[data-testid=\"voice-selector-grid\"]', { timeout: 5000 });
  const voiceInfo = await page.evaluate(() => {
    const grid = document.querySelector('[data-testid=\"voice-selector-grid\"]');
    const txt = grid ? grid.textContent || '' : '';
    const cards = grid ? grid.children.length : 0;
    return { cards, hasFem: /femenina/i.test(txt), hasMasc: /masculina/i.test(txt), hasInfantil: /infantil/i.test(txt) };
  });

  if (voiceInfo.cards !== 2 || !voiceInfo.hasFem || !voiceInfo.hasMasc || voiceInfo.hasInfantil) {
    throw new Error('Parent voice grid invalid: ' + JSON.stringify(voiceInfo));
  }

  console.log(JSON.stringify({
    status: vpIssues.length === 0 && errors.length === 0 ? 'PASS' : 'ISSUES_FOUND',
    viewportsChecked: viewports.length,
    vpIssues,
    voiceInfo,
    consoleErrors: errors
  }, null, 2));

  if (errors.length > 0) {
    throw new Error('Runtime console/page errors: ' + errors.join(' | '));
  }
  if (vpIssues.length > 0) {
    throw new Error('Viewport layout issues found in ' + vpIssues.length + ' resolutions: ' + JSON.stringify(vpIssues));
  }
}"
