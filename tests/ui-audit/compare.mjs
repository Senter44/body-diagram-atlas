// node tests/ui-audit/compare.mjs --old http://127.0.0.1:4325 --new http://127.0.0.1:4323
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { openBrowser } from './browser-session.mjs';
import { closeBrowsers } from './browser-process.mjs';
import { routes as allRoutes, installInitialState, prepareCapture, diagramBoxes } from './capture-state.mjs';

const arg = (key, fallback) => { const i = process.argv.indexOf('--' + key); return i < 0 ? fallback : process.argv[i + 1]; };
const oldBase = arg('old'), newBase = arg('new');
if (!oldBase || !newBase) throw new Error('Usage: compare.mjs --old <loopback URL> --new <loopback URL>');
const widths = arg('widths', '1440,390').split(',').map(Number);
const routes = arg('routes', allRoutes.join(',')).split(',');
const out = resolve(arg('out', 'tests/ui-audit/out/compare'));
mkdirSync(out, { recursive: true });
const counter = readFileSync(new URL('./visible-words.js', import.meta.url), 'utf8');
const diffSource = readFileSync(new URL('./pixel-diff.js', import.meta.url), 'utf8');
const browsers = [];
const reportFile = join(out, 'summary.json');
const report = process.argv.includes('--resume') && existsSync(reportFile) ? JSON.parse(readFileSync(reportFile, 'utf8')) : { old: oldBase, new: newBase, capturedAt: new Date().toISOString(),
  state: 'source-first flashcard, empty storage, initial stations, closed disclosures, reveal settled, decorative loops at t=0', pages: [] };
if (report.old !== oldBase || report.new !== newBase) throw new Error('Cannot resume a comparison with different preview URLs');
const savePng = (file, data) => writeFileSync(join(out, file), Buffer.from(data, 'base64'));

let comparisonError;
try {
  for (const width of widths) for (const route of routes) {
    if (report.pages.some(page => page.route === route && page.width === width)) continue;
    // Bound browser memory even when full pages exceed 30,000px at phone width.
    const browser = await openBrowser(oldBase); browsers.push(browser); await installInitialState(browser);
    const name = (route.replaceAll('/', '') || 'hub') + '-' + width;
    const captures = [];
    for (const [i, base] of [oldBase, newBase].entries()) {
      await prepareCapture(browser, new URL(route, base).href, width);
      const height = await browser.evaluate('document.documentElement.scrollHeight');
      const words = await browser.evaluate(counter);
      const state = await browser.evaluate(`({ flashcard: document.querySelector('.fc-front')?.textContent.trim() || null,
        stations: [...document.querySelectorAll('[data-segment][aria-selected="true"]')].map(e=>e.dataset.segment),
        openDisclosures: document.querySelectorAll('details[open]').length })`);
      const boxes = [{ key: 'full', label: 'Full page', clip: { x: 0, y: 0, width, height, scale: 1 } }, ...await browser.evaluate(diagramBoxes)];
      const shots = [];
      for (const [index, box] of boxes.entries()) {
        const file = `${name}-${i ? 'new' : 'old'}-${index ? 'diagram-' + String(index - 1).padStart(2, '0') : 'full'}.png`;
        const { data } = await browser.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: box.clip });
        savePng(file, data); shots.push({ ...box, file, data });
      }
      captures.push({ words, height, state, shots });
    }
    const [old, current] = captures;
    const comparisons = [];
    const keys = [...new Set([...old.shots, ...current.shots].map(s => s.key))];
    for (const [index, key] of keys.entries()) {
      const a = old.shots.find(s => s.key === key), b = current.shots.find(s => s.key === key);
      if (!a || !b) { comparisons.push({ key, status: a ? 'removed' : 'added', old: a?.file, new: b?.file }); continue; }
      // Retrieve PNGs separately: returning all sheets in one CDP message exceeds Edge's limit.
      const result = await browser.evaluate(`(async () => {
        globalThis.__atlasDiff = await (${diffSource.replace('async function pixelDiff', 'async function')})(${JSON.stringify(a.data)},${JSON.stringify(b.data)});
        const { png, reviews, ...summary } = globalThis.__atlasDiff;
        return { ...summary, hasPng: Boolean(png), reviews: reviews.map(({ y, height }) => ({ y, height })) };
      })()`);
      const { hasPng, reviews, ...summary } = result;
      const prefix = `${name}-diff-${String(index).padStart(2, '0')}`;
      if (hasPng) savePng(prefix + '.png', await browser.evaluate('globalThis.__atlasDiff.png'));
      const reviewFiles = [];
      for (const [j, review] of reviews.entries()) {
        const file = `${prefix}-review-${j}.png`;
        savePng(file, await browser.evaluate(`globalThis.__atlasDiff.reviews[${j}].png`));
        reviewFiles.push({ file, y: review.y, height: review.height });
      }
      comparisons.push({ key, status: summary.changedPixels ? 'differs' : 'identical', old: a.file, new: b.file,
        oldLabel: a.label, newLabel: b.label, oldClip: a.clip, newClip: b.clip, ...summary,
        diff: hasPng ? prefix + '.png' : null, reviews: reviewFiles });
      await browser.evaluate('delete globalThis.__atlasDiff');
      await browser.send('HeapProfiler.collectGarbage');
    }
    const page = { route, width, oldWords: old.words, newWords: current.words, oldHeight: old.height, newHeight: current.height,
      oldState: old.state, newState: current.state, comparisons };
    report.pages.push(page);
    writeFileSync(reportFile, JSON.stringify(report, null, 2));
    console.log(`${name}: ${comparisons[0].status}, ${comparisons[0].changedPixels} changed pixels; words ${old.words} -> ${current.words}`);
    for (const browser of browsers) {
      if (browser.errors.length) throw new Error('Browser exceptions: ' + JSON.stringify(browser.errors));
      await browser.close();
    }
    browsers.length = 0;
  }
  for (const browser of browsers) if (browser.errors.length) throw new Error('Browser exceptions: ' + JSON.stringify(browser.errors));
  console.log(`Saved ${report.pages.length} route/width pairs to ${out}`);
} catch (error) { comparisonError = error; throw error; }
finally { await closeBrowsers(browsers, comparisonError); }
