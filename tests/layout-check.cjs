const {
  chromium, assert, path, systemIds, out, launchOptions, route, trackErrors,
} = require('./browser-helpers.cjs');

async function main() {
  const browser = await chromium.launch(launchOptions);
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const errors = [];
    trackErrors(page, errors);
    const pages = ['', ...systemIds];
    const failures = [];
    assert.equal(pages.length, 12);
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of pages) {
        const response = await page.goto(route(id), { waitUntil: 'networkidle' });
        assert.equal(response.status(), 200, `${id || 'hub'} loads`);
        // Expose overflow even when existing body CSS clips the horizontal scrollbar.
        await page.addStyleTag({ content: 'body { overflow-x:visible !important; }' });
        const result = await page.evaluate(() => ({
          width: innerWidth,
          scroll: document.documentElement.scrollWidth,
          offenders: [...document.querySelectorAll('main *, nav *')].filter(element => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && getComputedStyle(element).display !== 'none'
              && (rect.right > innerWidth + 1 || rect.left < -1);
          }).map(element => ({
            tag: element.tagName,
            cls: element.className.baseVal ?? element.className,
            left: element.getBoundingClientRect().left,
            right: element.getBoundingClientRect().right,
          })).slice(0, 8),
        }));
        if (result.scroll > width + 1 || result.offenders.length) failures.push({ id, width, ...result });
        if (width === 375 && id === 'circulatory') {
          await page.screenshot({ path: path.join(out, 'circulatory-mobile.png') });
        }
      }
    }
    if (failures.length) console.error(JSON.stringify(failures, null, 2));
    assert.equal(failures.length, 0, 'all routes fit at both screen widths');
    assert.deepEqual(errors, []);
    console.log('All 12 routes fit at 375px and 1440px, with body clipping disabled.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
