#!/usr/bin/env bash
set -euo pipefail

trap 'playwright-cli close >/dev/null 2>&1 || true' EXIT

mkdir -p .playwright-cli

URL="${LEA_TEST_URL:-http://localhost:3000}"
SHOT_PREFIX="${LEA_SHOT_PREFIX:-fc1}"

echo "[LEA E2E] Opening $URL in headless Chromium..."
playwright-cli open --browser=chromium "$URL" >/dev/null

playwright-cli run-code "async (page) => {
  const errors = [];
  const failed404 = [];
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      if (!txt.includes('WebSocket') && !txt.includes('ws://') && !txt.includes('HMR')) {
        errors.push('CONSOLE_ERROR: ' + txt);
      }
    }
  });
  page.on('response', (res) => {
    if (res.status() === 404 && !res.url().includes('favicon')) {
      failed404.push(res.url());
    }
  });

  // 1. Reset storage for deterministic first-launch onboarding check
  await page.evaluate(async () => {
    localStorage.clear();
    if (window.indexedDB && window.indexedDB.databases) {
      const dbs = await window.indexedDB.databases();
      for (const d of dbs) {
        if (d.name) window.indexedDB.deleteDatabase(d.name);
      }
    }
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('${URL}', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"onboarding-wizard\"]', { timeout: 10000 });
  await page.fill('[data-testid=\"onboarding-name-input\"]', 'Leah');
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(120);
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(120);

  // Step 3: verify ONLY 2 official voices exist (no child voices!)
  const femBtn = await page.locator('[data-testid=\"onboarding-voice-femenina-natural\"]').count();
  const mascBtn = await page.locator('[data-testid=\"onboarding-voice-masculina\"]').count();
  const childVoiceMentions = await page.evaluate(() => /infantil/i.test(document.body.innerText));
  if (femBtn !== 1 || mascBtn !== 1 || childVoiceMentions) {
    throw new Error('Invalid onboarding voice list: fem=' + femBtn + ' masc=' + mascBtn + ' infantil=' + childVoiceMentions);
  }
  await page.click('[data-testid=\"onboarding-next\"]');
  await page.waitForTimeout(120);
  await page.click('[data-testid=\"onboarding-finish\"]');
  await page.waitForSelector('[data-testid=\"home-screen\"]', { timeout: 10000 });

  // Reload to confirm onboardingCompleted persists
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"home-screen\"]', { timeout: 10000 });
  if (await page.locator('[data-testid=\"onboarding-wizard\"]').count() !== 0) {
    throw new Error('Onboarding wizard reappeared after reload!');
  }

  // 2. Visual Capture: Hadas Home (390x844) + Greeting Contrast Verification
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('${URL}/?autostart=1&world=hadas', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"home-screen\"]', { timeout: 10000 });
  await page.waitForTimeout(350);
  const contrastCheck = await page.evaluate(() => {
    const title = document.querySelector('.lea-greeting-title');
    const bubble = document.querySelector('.lea-greeting-bubble');
    if (!title || !bubble) return null;
    const tStyle = getComputedStyle(title);
    const bStyle = getComputedStyle(bubble);
    return { titleColor: tStyle.color, bubbleBg: bStyle.backgroundColor, titleText: title.textContent?.trim() };
  });
  if (!contrastCheck || contrastCheck.titleColor !== 'rgb(51, 39, 64)') {
    throw new Error('Greeting contrast check failed: ' + JSON.stringify(contrastCheck));
  }
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-home-hadas-390.png', timeout: 20000 });

  // 3. Visual Capture: Hielo Home (390x844) — confirm castle landmark + 18 animated falling snowflakes
  await page.goto('${URL}/?autostart=1&world=hielo', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-scene-world=\"hielo\"]', { timeout: 10000 });
  await page.waitForTimeout(350);
  const iceCheck = await page.evaluate(() => {
    const castle = document.querySelector('[data-landmark=\"hielo-crystal-castle\"]');
    const flakes = Array.from(document.querySelectorAll('.animate-lea-snow, .animate-lea-snowfall'));
    const animName = flakes[0] ? getComputedStyle(flakes[0]).animationName : 'none';
    return { hasCastle: !!castle, flakes: flakes.length, animName };
  });
  if (!iceCheck.hasCastle || iceCheck.flakes < 18 || iceCheck.animName !== 'lea-snowfall') {
    throw new Error('Ice world castle or continuous snowfall missing: ' + JSON.stringify(iceCheck));
  }
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-home-hielo-390.png', timeout: 20000 });

  // 4. Visual Capture: Desktop Home (1440x900)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('${URL}/?autostart=1&world=hadas', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"home-screen\"]', { timeout: 10000 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-home-desktop-1440.png', timeout: 20000 });

  // 5. Test Category Submenu -> Matemáticas -> Sumas (visual capture + 12-resolution audit)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  await page.click('[data-home-category=\"math\"]');
  await page.waitForTimeout(200);
  await page.locator('button:has-text(\"Sumas\")').first().click();
  await page.waitForSelector('[data-testid=\"active-gameplay-stage\"]', { timeout: 10000 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-activity-sumas-hadas-390.png', timeout: 20000 });

  // Audit ALL 13 CSS resolutions in active gameplay (zero scroll, zero clipped choices)
  const viewports = [
    [320, 568], [360, 740], [375, 667], [390, 844], [412, 915], [430, 932],
    [667, 375], [768, 1024], [844, 390], [1024, 768], [1280, 720], [1440, 900], [1920, 1080]
  ];
  const vpIssues = [];
  for (const [w, h] of viewports) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(140);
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
      for (const el of opts) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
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
        clippedOpts
      };
    });
    if (metrics.scrollW > metrics.vw + 2 || metrics.scrollH > metrics.vh + 6 || !metrics.hasTopbar || !metrics.hasInstr || !metrics.hasStage || metrics.clippedOpts.length > 0) {
      vpIssues.push({ w, h, ...metrics });
    }
  }

  // 6. Test ExitConfirmModal after answering 1 option
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(120);
  await page.locator('[data-answer-option]').first().click();
  await page.waitForTimeout(200);
  await page.click('[data-testid=\"hud-back\"]');
  await page.waitForSelector('[data-testid=\"exit-confirm-modal\"]', { timeout: 5000 });
  await page.click('[data-testid=\"exit-confirm-btn\"]');
  await page.waitForTimeout(250);

  // 7. Return Home & verify Tesoros (320 rewards) and Parent Panel (2 voices + Music slider)
  await page.goto('${URL}/?autostart=1&world=sirenas', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid=\"home-screen\"]', { timeout: 10000 });
  await page.click('[data-testid=\"open-rewards-album\"]');
  await page.waitForTimeout(250);
  const albumHas320 = await page.evaluate(() => /320/.test(document.body.innerText));
  if (!albumHas320) throw new Error('Rewards album did not display 320 collectibles counter');

  await page.click('[data-testid=\"open-parent-gate\"]');
  await page.waitForTimeout(200);
  const gateText = await page.evaluate(() => document.body.innerText);
  const m = gateText.match(/(\d+)\s*\+\s*(\d+)\s*\?/);
  if (!m) throw new Error('Could not read parent gate arithmetic prompt');
  await page.locator('#adult-math-input').fill(String(Number(m[1]) + Number(m[2])));
  await page.locator('button[type=\"submit\"]').first().click();
  await page.waitForTimeout(250);

  await page.locator('button:has-text(\"Voz\"), button:has-text(\"Audio\")').first().click();
  await page.waitForSelector('[data-testid=\"voice-selector-grid\"]', { timeout: 5000 });
  const parentCheck = await page.evaluate(() => {
    const grid = document.querySelector('[data-testid=\"voice-selector-grid\"]');
    const txt = grid ? grid.textContent || '' : '';
    const cards = grid ? grid.children.length : 0;
    const hasMusicSlider = !!document.querySelector('[data-testid=\"music-volume-slider\"]');
    const hasMusicMute = !!document.querySelector('[data-testid=\"music-mute-toggle\"]');
    return { cards, hasFem: /femenina/i.test(txt), hasMasc: /masculina/i.test(txt), hasInfantil: /infantil/i.test(txt), hasMusicSlider, hasMusicMute };
  });
  if (parentCheck.cards !== 2 || !parentCheck.hasFem || !parentCheck.hasMasc || parentCheck.hasInfantil || !parentCheck.hasMusicSlider || !parentCheck.hasMusicMute) {
    throw new Error('Parent audio/music panel invalid: ' + JSON.stringify(parentCheck));
  }

  // 8. Capture 32-World Composite Visual Gallery (8x4 grid of every single world's living SVG scene)
  const worldIds = [
    'hadas','sirenas','hielo','guerreraDragon','bosque','baile','biblioteca','luciernagas',
    'suenos','milEstrellas','oceano','arquera','deseos','reinoDragones','heroes','trueno',
    'estrellasGuardianes','detectives','legendarios','velocidad','robots','plataformas','campeones','espacio',
    'juguetes','dinosaurios','monstruos','submarinos','construccion','ninja','caballeros','criaturas'
  ];
  await page.setViewportSize({ width: 390, height: 690 });
  const svgs = [];
  for (const wid of worldIds) {
    await page.goto('${URL}/?autostart=1&world=' + wid, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-scene-world=\"' + wid + '\"]', { timeout: 8000 });
    const info = await page.evaluate((id) => {
      const el = document.querySelector('[data-scene-world=\"' + id + '\"] svg');
      const lm = el ? el.querySelector('[data-landmark]')?.getAttribute('data-landmark') : null;
      return { id, landmark: lm, html: el ? el.outerHTML : '' };
    }, wid);
    if (!info.landmark || !info.html) {
      throw new Error('Missing world SVG or landmark for ' + wid);
    }
    svgs.push(info);
  }

  // Render an 8x4 visual gallery of all 32 worlds in one crisp screenshot
  await page.setViewportSize({ width: 1600, height: 1440 });
  await page.setContent(\`<!doctype html><html><head><style>
    body{margin:0;padding:12px;background:#f4f2f8;font-family:system-ui,sans-serif;}
    .grid{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;}
    .cell{position:relative;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.1);aspect-ratio:390/690;}
    .cell svg{width:100%;height:100%;display:block;}
    .lbl{position:absolute;bottom:4px;left:4px;right:4px;background:rgba(255,253,247,.92);color:#332740;font-size:11px;font-weight:800;text-align:center;border-radius:6px;padding:2px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  </style></head><body><div class=\"grid\">\${svgs.map(s => '<div class=\"cell\">' + s.html + '<div class=\"lbl\">' + s.id + '</div></div>').join('')}</div></body></html>\`);
  await page.waitForTimeout(250);
  await page.screenshot({ path: '.playwright-cli/${SHOT_PREFIX}-worlds-32-gallery.png', fullPage: true, timeout: 25000 });

  console.log(JSON.stringify({
    status: vpIssues.length === 0 && errors.length === 0 && failed404.length === 0 ? 'PASS' : 'ISSUES_FOUND',
    contrastCheck,
    iceCheck,
    parentCheck,
    viewportsChecked: viewports.length,
    worldsVerified: svgs.length,
    uniqueLandmarks: new Set(svgs.map(s => s.landmark)).size,
    vpIssues,
    failed404,
    consoleErrors: errors
  }, null, 2));

  if (errors.length > 0 || failed404.length > 0) {
    throw new Error('Runtime errors: ' + JSON.stringify({ errors, failed404 }));
  }
  if (vpIssues.length > 0) {
    throw new Error('Viewport layout issues in ' + vpIssues.length + ' resolutions: ' + JSON.stringify(vpIssues));
  }
}"
