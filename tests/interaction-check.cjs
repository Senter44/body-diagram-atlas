const {
  chromium, assert, path, systemIds, out, launchOptions, route, trackErrors,
} = require('./browser-helpers.cjs');

async function main() {
  const browser = await chromium.launch(launchOptions);
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    trackErrors(page, errors);
    let diagrams = 0;
    for (const id of systemIds) {
      await page.goto(route(id), { waitUntil: 'networkidle' });
      assert.equal(await page.locator('.synced-diagram').count(), 1, `${id} retains its synced diagram`);
      for (const diagram of await page.locator('.synced-diagram').all()) {
        diagrams++;
        const first = diagram.locator('.sd-seg').first();
        const last = diagram.locator('.sd-seg').last();
        const firstId = await first.getAttribute('data-segment');
        const lastId = await last.getAttribute('data-segment');
        await first.focus();
        assert.equal(await first.getAttribute('aria-pressed'), 'true');
        await page.keyboard.press('Enter');
        assert.equal(await diagram.locator('.sd-readout-badge').textContent(), '1');
        await last.click();
        await page.mouse.move(0, 0);
        assert.equal(await last.getAttribute('aria-pressed'), 'true', `${id} selection persists`);
        assert.equal(await diagram.locator('[data-segment].is-active').first().getAttribute('data-segment'), lastId);
        const svgSegment = diagram.locator('.sd-svg-host [data-segment]:not([aria-hidden=true])').first();
        await svgSegment.focus();
        assert.equal(await svgSegment.getAttribute('role'), 'button');
        await page.keyboard.press('Space');
        assert.equal(await svgSegment.getAttribute('aria-pressed'), 'true');
        await diagram.locator('[data-action="reset"]').click();
        const resetIds = await diagram.locator('.sd-seg.is-active').evaluateAll(elements => elements.map(e => e.dataset.segment));
        assert.deepEqual(resetIds, (await diagram.getAttribute('data-mode')) === 'states' ? [firstId] : []);
        await diagram.locator('[data-action="play"]').click();
        assert.equal(await diagram.locator('[data-action="play"]').getAttribute('aria-pressed'), 'false', 'reduced motion must not start animation');
        assert.equal(await diagram.locator('.sd-seg[aria-pressed="true"]').getAttribute('data-segment'), firstId);
      }
    }
    assert.equal(diagrams, 11, 'all eleven system diagrams were checked');

    // Playback must stop when the user enables reduced motion during a cycle.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(route('circulatory'), { waitUntil: 'networkidle' });
    const diagram = page.locator('.synced-diagram').first();
    const play = diagram.locator('[data-action="play"]');
    await play.click();
    assert.equal(await play.getAttribute('aria-label'), 'Stop animation');
    const initial = await diagram.locator('.sd-readout-label').textContent();
    await page.waitForFunction(({ id, initial }) => (
      document.getElementById(id).querySelector('.sd-readout-label').textContent !== initial
    ), { id: await diagram.getAttribute('id'), initial });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(id => (
      document.getElementById(id).querySelector('[data-action="play"]').getAttribute('aria-pressed') === 'false'
    ), await diagram.getAttribute('id'));
    assert.match(await diagram.locator('.sd-status').textContent(), /reduced motion/);

    // Select actual SVG geometry with the mouse, not only programmatic focus.
    await page.goto(route(), { waitUntil: 'networkidle' });
    await page.locator('.hub-layer-btn[data-layer="digestive"]').click();
    await page.locator('[data-organ-id="liver"] path').click();
    assert.equal(await page.locator('#selected-organ-name').textContent(), 'Liver');
    await page.keyboard.press('Escape');

    // On a short desktop, a low structure must expose its focused details.
    await page.setViewportSize({ width: 1440, height: 500 });
    await page.locator('.hub-layer-btn[data-layer="skeletal"]').click();
    const legs = page.locator('[data-organ-id="leg-bones"]');
    await legs.scrollIntoViewIfNeeded();
    await legs.focus();
    await page.keyboard.press('Enter');
    const heading = await page.locator('#selected-organ-name').boundingBox();
    assert(heading && heading.y >= 58 && heading.y + heading.height <= 500, 'selected heading stays in view');
    await page.keyboard.press('Escape');
    assert.equal(await legs.evaluate(element => element === document.activeElement), true);

    // Real touch events on phone controls and SVG must not depend on hover.
    const phone = await browser.newContext({
      viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce',
    });
    const mobile = await phone.newPage();
    trackErrors(mobile, errors);
    await mobile.goto(route(), { waitUntil: 'networkidle' });
    await mobile.locator('.hub-layer-btn[data-layer="digestive"]').tap();
    await mobile.locator('[data-organ-id="liver"] path').tap();
    assert.equal(await mobile.locator('#selected-organ-name').textContent(), 'Liver');
    await mobile.locator('.close-organ').tap();
    assert.equal(await mobile.locator('.organ-card').isVisible(), false);
    await mobile.goto(route('circulatory'), { waitUntil: 'networkidle' });
    const phoneDiagram = mobile.locator('.synced-diagram').first();
    const phoneSegment = phoneDiagram.locator('.sd-seg').last();
    await phoneSegment.tap();
    assert.equal(await phoneSegment.getAttribute('aria-pressed'), 'true');
    assert(await phoneDiagram.locator('[data-segment].is-active').count() >= 2, 'touch syncs diagram and legend');
    await phoneDiagram.scrollIntoViewIfNeeded();
    await mobile.screenshot({ path: path.join(out, 'synced-mobile.png') });
    assert.deepEqual(errors, []);
    console.log(`${diagrams} synced diagrams passed focus, Enter/Space, persistent selection, reset and reduced-motion checks; live playback preferences, direct organ clicks/taps, and short-screen focus passed.`);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
