// Compare the CURRENT side of two archived compare.mjs captures, without rebuilding either baseline.
// node tests/ui-audit/compare-saved.mjs --old out/compare/before/summary.json --new out/compare/summary.json
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { openBrowser } from './browser-session.mjs';
const arg = (name, fallback) => { const i = process.argv.indexOf('--' + name); return i < 0 ? fallback : process.argv[i + 1]; };
if (!arg('old') || !arg('new')) throw new Error('Supply --old and --new summary.json paths');
const oldPath = resolve(arg('old')), newPath = resolve(arg('new'));
const before = JSON.parse(readFileSync(oldPath, 'utf8')), after = JSON.parse(readFileSync(newPath, 'utf8'));
if (before.state !== after.state) throw new Error('Capture state contracts differ');
const routes = arg('routes', '/digestive/').split(',');
const out = resolve(arg('out', 'tests/ui-audit/out/compare/shared-prep'));
mkdirSync(out, { recursive: true });
const browser = await openBrowser(after.new);
const source = readFileSync(new URL('./pixel-diff.js', import.meta.url), 'utf8');
const report = [];
const png = (name, data) => writeFileSync(join(out, name), Buffer.from(data, 'base64'));
let browserError;
try {
  for (const page of after.pages.filter(page => routes.includes(page.route))) {
    const previous = before.pages.find(item => item.route === page.route && item.width === page.width);
    if (!previous) throw new Error('Missing previous capture for ' + page.route + page.width);
    const name = (page.route.replaceAll('/', '') || 'hub') + '-' + page.width;
    const files = readdirSync(dirname(newPath)).filter(file => file.startsWith(name + '-new-') && file.endsWith('.png'));
    const comparisons = [];
    for (const file of files) {
      const a = readFileSync(join(dirname(oldPath), file)).toString('base64');
      const b = readFileSync(join(dirname(newPath), file)).toString('base64');
      const result = await browser.evaluate(`(async () => {
        globalThis.__atlasDiff = await (${source.replace('async function pixelDiff', 'async function')})(${JSON.stringify(a)},${JSON.stringify(b)});
        const {png,reviews,...summary}=globalThis.__atlasDiff;
        return {...summary,hasPng:Boolean(png),reviews:reviews.map(({y,height})=>({y,height}))};
      })()`);
      const { hasPng, reviews, ...summary } = result;
      const prefix = file.replace('.png', '-prep-diff');
      if (hasPng) png(prefix + '.png', await browser.evaluate('globalThis.__atlasDiff.png'));
      const sheets = [];
      for (const [index, review] of reviews.entries()) {
        const sheet = prefix + '-review-' + index + '.png';
        png(sheet, await browser.evaluate(`globalThis.__atlasDiff.reviews[${index}].png`)); sheets.push({file:sheet,...review});
      }
      comparisons.push({file,...summary,reviews:sheets});
      await browser.evaluate('delete globalThis.__atlasDiff'); await browser.send('HeapProfiler.collectGarbage');
    }
    report.push({route:page.route,width:page.width,oldWords:previous.newWords,newWords:page.newWords,comparisons});
    writeFileSync(join(out,'summary.json'),JSON.stringify(report,null,2));
    console.log(`${name}: ${comparisons.reduce((sum,c)=>sum+c.changedPixels,0)} changed pixels across ${files.length} saved screenshots`);
  }
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
