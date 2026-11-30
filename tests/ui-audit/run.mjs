// UI audit + screenshots with no npm dependencies: Node 22+ (built-in WebSocket) and Microsoft Edge.
//
//   npm run build
//   npm run preview -- --host 127.0.0.1 --port 4322      (separate terminal)
//   node tests/ui-audit/run.mjs                           (all routes, 1440 + 390)
//   node tests/ui-audit/run.mjs --widths 390 --routes /skeletal/
//
// Writes tests/ui-audit/out/report.json plus, per route and width, a full-page PNG and one PNG
// per diagram (every .synced-diagram, figure, and section containing an <svg>).
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const BASE = arg('base', 'http://127.0.0.1:4322');
if (process.env.ATLAS_EDGE_RESTRICTED === '1' && !['127.0.0.1','localhost','[::1]'].includes(new URL(BASE).hostname)) throw new Error('Restricted Edge mode is only allowed for a loopback preview');
const widths = arg('widths', '1440,390').split(',').map(Number);
const routes = arg('routes', '/,/digestive/,/nervous/,/circulatory/,/respiratory/,/skeletal/,/muscular/,/endocrine/,/lymphatic-immune/,/urinary/,/reproductive/,/integumentary/').split(',');
const outDir = arg('out', join(here, 'out'));
mkdirSync(outDir, { recursive: true });

const EDGE = [process.env.EDGE_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => p && existsSync(p));
if (!EDGE) throw new Error('Microsoft Edge not found; set EDGE_PATH');

const port = 9300 + Math.floor(Math.random() * 500);
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', ...(process.env.ATLAS_EDGE_RESTRICTED === '1' ? ['--in-process-gpu', '--no-sandbox'] : []), '--hide-scrollbars', `--remote-debugging-port=${port}`,
  `--user-data-dir=${join(tmpdir(), 'atlas-ui-audit-' + port)}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60 && !targets; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); }
}
if (!targets) { edge.kill(); throw new Error('Edge DevTools did not start'); }
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let nextId = 0;
const pending = new Map(), waiters = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method) for (const w of [...waiters]) if (w.method === m.method) { w.fn(m); waiters.splice(waiters.indexOf(w), 1); }
});
const send = (method, params = {}) => new Promise(r => { const id = ++nextId; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const once = method => new Promise(fn => waiters.push({ method, fn }));
const evaluate = async expression => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

const auditSource = readFileSync(join(here, 'audit-in-page.js'), 'utf8');
const report = [];
await send('Page.enable');
for (const width of widths) {
  const mobile = width < 600;
  await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  for (const route of routes) {
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: BASE + route });
    await loaded;
    await sleep(600);
    // Scroll through once so reveal-on-scroll and lazy images settle, then return to the top.
    await evaluate(`(async () => {
      const H = document.documentElement.scrollHeight;
      for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); }
      document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
      scrollTo(0, 0); await new Promise(r => setTimeout(r, 900));
    })()`);
    const issues = await evaluate(auditSource);
    const name = (route.replace(/\//g, '') || 'hub') + '-' + width;
    const height = await evaluate('document.documentElement.scrollHeight');
    const full = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } });
    writeFileSync(join(outDir, `${name}.png`), Buffer.from(full.result.data, 'base64'));
    const boxes = await evaluate(`[...document.querySelectorAll('.synced-diagram, figure, section')]
      .filter(e => e.querySelector('svg:not(.line-icon)') && !e.parentElement.closest('.synced-diagram, figure') && (e.matches('.synced-diagram, figure') || [...e.querySelectorAll('svg:not(.line-icon)')].some(s => !s.closest('figure, .synced-diagram'))))
      .map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(Math.min(r.height, 2400))]; })`);
    for (const [i, [x, y, w, h]] of boxes.entries()) {
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x, y, width: w, height: h, scale: 1 } });
      writeFileSync(join(outDir, `${name}-diagram-${String(i).padStart(2, '0')}.png`), Buffer.from(shot.result.data, 'base64'));
    }
    const realAnatomy = await evaluate("(() => { const section=document.querySelector('.real-anatomy'); if(!section)return null; const r=section.getBoundingClientRect(); return {x:Math.round(r.left),y:Math.round(r.top+scrollY),width:Math.round(r.width),height:Math.round(r.height),scale:1}; })()");
    if (realAnatomy) {
      const shot = await send('Page.captureScreenshot', { format:'png', captureBeyondViewport:true, clip:realAnatomy });
      writeFileSync(join(outDir, name + '-real-anatomy.png'), Buffer.from(shot.result.data,'base64'));
    }
    report.push({ route, width, issues });
    console.log(`${name}: ${issues.length} issues, ${boxes.length} diagram shots`);
  }
}
writeFileSync(join(outDir, 'report.json'), JSON.stringify(report, null, 2));
ws.close();
edge.kill();
const counts = {};
report.forEach(r => r.issues.forEach(([kind]) => { counts[kind] = (counts[kind] || 0) + 1; }));
console.log('Totals by kind:', counts);
