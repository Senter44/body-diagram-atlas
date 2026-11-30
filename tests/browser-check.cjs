const {
  chromium, assert, path, systemIds, out, launchOptions, route, readContent,
  trackErrors, svgPrimitives,
} = require('./browser-helpers.cjs');

async function main() {
  const browser = await chromium.launch(launchOptions);
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    trackErrors(page, errors);
    await page.goto(route(), { waitUntil: 'networkidle' });
    const sharedArt = await page.locator('.hero .body-map').evaluate(svgPrimitives);
    assert.equal(sharedArt.length, 130, 'the shared body has the expected primitive count');
    await page.screenshot({ path: path.join(out, 'hub-desktop.png'), fullPage: false });

    const organs = page.locator('.body-map-organ:not(.is-filtered)');
    assert.equal(await page.locator('#body-depth').inputValue(), '2', 'Organs is the clean default view');
    await page.locator('#body-depth').focus();
    await page.keyboard.press('Home');
    assert.equal(await organs.count(), 49);
    await page.keyboard.press('End');
    assert.equal(await page.locator('#body-depth').inputValue(), '4');
    assert.equal(await page.locator('#body-depth').getAttribute('aria-valuetext'), 'Skeleton');
    assert.equal(await organs.count(), 7);
    await page.keyboard.press('Home');
    assert.equal(await page.locator('#body-depth').inputValue(), '0');
    assert.equal(await organs.count(), 49);
    const digestivePill = page.locator('.hub-layer-btn[data-layer="digestive"]');
    await digestivePill.focus();
    await page.keyboard.press('Enter');
    assert.equal(await digestivePill.getAttribute('aria-pressed'), 'true');
    assert.equal(await organs.count(), 5);
    // Tab naturally through remaining controls; filtered structures must be skipped.
    let tabbedOrgan = null;
    for (let attempt = 0; attempt < 20 && !tabbedOrgan; attempt++) {
      await page.keyboard.press('Tab');
      tabbedOrgan = await page.evaluate(() => document.activeElement?.getAttribute('data-organ-id'));
    }
    assert.equal(tabbedOrgan, 'esophagus', 'Tab reaches the first visible organ');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#selected-organ-name').textContent(), 'Esophagus');
    await page.keyboard.press('Escape');
    const liver = page.locator('[data-organ-id="liver"]');
    await liver.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#selected-organ-name').textContent(), 'Liver');
    assert.equal(await page.locator('.organ-link').getAttribute('href'), '/digestive/');
    assert.equal(await liver.getAttribute('aria-pressed'), 'true');
    await page.screenshot({ path: path.join(out, 'hub-selected-desktop.png'), fullPage: false });
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.organ-card').isVisible(), false);
    assert.equal(await liver.evaluate(element => element === document.activeElement), true);
    await page.keyboard.press('Space');
    assert.equal(await page.locator('.organ-card').isVisible(), true);
    await page.locator('.close-organ').click();
    await page.locator('.hub-layer-btn[data-layer="all"]').click();
    assert.equal(await organs.count(), 49);
    await page.locator('#body-depth').fill('3');
    assert.equal(await page.locator('#body-depth').getAttribute('aria-valuetext'), 'Networks');
    assert.equal(await liver.getAttribute('tabindex'), '-1');
    assert.equal(await liver.getAttribute('aria-hidden'), 'true');
    assert.equal(await liver.evaluate(element => getComputedStyle(element).pointerEvents), 'none');
    assert.equal(await page.locator('[data-organ-id="heart"]').getAttribute('aria-hidden'), 'true');
    assert.equal(await page.locator('[data-organ-id="veins"]').getAttribute('aria-hidden'), 'false');
    await page.locator('.hub-layer-btn[data-layer="digestive"]').click();
    assert.equal(await organs.count(), 0);
    assert.match(await page.locator('.filter-status').textContent(), /No structures/);
    await page.locator('#body-depth').fill('0');
    assert.equal(await organs.count(), 5);
    await page.locator('.hub-layer-btn[data-layer="lymphatic"]').click();
    await page.selectOption('#body-organ-choice', 'spleen');
    await page.getByRole('button', { name: 'Show', exact: true }).click();
    assert.equal(await page.locator('.organ-link').getAttribute('href'), '/lymphatic-immune/');
    await page.keyboard.press('Escape');

    await page.setViewportSize({ width: 375, height: 812 });
    await page.selectOption('#body-organ-choice', 'spleen');
    await page.getByRole('button', { name: 'Show', exact: true }).click();
    const cardBox = await page.locator('.organ-card').boundingBox();
    assert(cardBox, 'selected card has a visible box');
    assert(Math.abs(cardBox.y + cardBox.height - 812) < 2, 'mobile sheet attaches to viewport bottom');
    assert(cardBox.x >= 0 && cardBox.x + cardBox.width <= 375, 'sheet fits phone');
    await page.screenshot({ path: path.join(out, 'hub-selected-mobile.png'), fullPage: false });
    await page.keyboard.press('Escape');
    await page.locator('.hub-layer-btn[data-layer="all"]').click();
    await page.locator('#body-depth').fill('4');
    assert.equal(await organs.count(), 7);
    assert.equal(await page.locator('[data-organ-id="skull"]').evaluate(
      element => getComputedStyle(element).transitionDuration,
    ), '0s');
    console.log('Hub filters, depth composition, keyboard selection, focus return, canonical links, mobile sheet and reduced motion passed.');

    await page.setViewportSize({ width: 1440, height: 1000 });
    assert.equal(systemIds.length, 11, 'all 11 system content files are checked');
    for (const id of systemIds) {
      const content = readContent(id);
      const response = await page.goto(route(id), { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, `${id} route loads`);
      const hero = page.locator('.hero .body-map');
      assert.equal(await hero.getAttribute('data-mode'), 'highlight');
      assert.equal(await hero.getAttribute('data-system'), id);
      assert.deepEqual(await hero.evaluate(svgPrimitives), sharedArt, `${id} uses the same body geometry and colors`);
      const opacity = await hero.locator('.body-layer').evaluateAll(layers => layers.map(layer => ({
        system: layer.dataset.system,
        opacity: getComputedStyle(layer).opacity,
      })));
      assert.equal(opacity.length, 11);
      opacity.forEach(layer => assert.equal(layer.opacity, layer.system === id ? '1' : '0.15', `${id} highlight`));
      if (content.hero.anatomy) {
        const anatomy = content.hero.anatomy;
        assert.equal(await page.locator('.real-anatomy img').getAttribute('src'), anatomy.src);
        assert.equal(await page.locator('.real-anatomy img').getAttribute('alt'), anatomy.alt);
        assert.equal(await page.locator('.real-anatomy [data-organ]').count(), anatomy.hotspots?.length || 0);
        if (anatomy.credit) {
          const actualCredit = await page.locator('.real-anatomy figcaption').innerHTML();
          const expectedCredit = await page.evaluate(html => {
            const element = document.createElement('div');
            element.innerHTML = html;
            return element.innerHTML;
          }, anatomy.credit);
          assert.equal(actualCredit, expectedCredit);
        } else {
          assert.equal(await page.locator('.real-anatomy figcaption').count(), 0);
        }
        assert.equal(await page.locator('.hero + .real-anatomy').count(), 1);
        await page.locator('.real-anatomy img').scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelector('.real-anatomy img').complete);
        assert.equal(await page.locator('.real-anatomy img').evaluate(image => image.naturalWidth > 0), true, `${id} image loaded`);
      } else {
        assert.equal(await page.locator('.real-anatomy').count(), 0, 'no image is invented for missing anatomy');
      }
      const locator = page.locator('.site-nav .body-map');
      assert.equal(await locator.getAttribute('data-mode'), 'locator');
      assert.equal(await locator.getAttribute('data-system'), id);
      assert.equal(await locator.getAttribute('aria-hidden'), 'true');
      assert.equal(await locator.locator('[tabindex], [data-organ]').count(), 0);
      const locatorOpacity = await locator.locator('.body-layer').evaluateAll(layers => layers.map(layer => ({
        system: layer.dataset.system, opacity: getComputedStyle(layer).opacity,
      })));
      locatorOpacity.forEach(layer => assert.equal(layer.opacity, layer.system === id ? '1' : '0.15', `${id} locator highlight`));
      const box = await locator.boundingBox();
      assert(box && Math.abs(box.height - 36) < 1, '36px locator');
      if (id === 'circulatory') {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: path.join(out, 'circulatory-desktop.png'), fullPage: false });
      }
    }
    await page.goto(route(), { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.hero .body-map[data-mode="explore"]').count(), 1);
    assert.equal(await page.locator('.site-nav .body-map').count(), 0);
    assert.deepEqual(errors, []);
    console.log('All 11 hero/locator highlights, shared artwork, original images, exact credits and hotspots passed; hub remains explore.');
    console.log(`Screenshots: ${out}`);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
