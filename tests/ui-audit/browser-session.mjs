// Dependency-free CDP support for local pilot interaction checks; the UI audit is unchanged.
import { existsSync } from 'node:fs';
import { launchBrowser, closeBrowser } from './browser-process.mjs';

const SCROLL_IDLE_SAMPLES = 3;
const SCROLL_IDLE_SAMPLE_MS = 20;
const SCROLL_IDLE_TIMEOUT_MS = 5000;

export const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
export async function openBrowser(base, { hideScrollbars = true } = {}) {
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname)) throw new Error('Local preview only');
  const executable = [process.env.EDGE_PATH, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(path => path && existsSync(path));
  if (!executable) throw new Error('Microsoft Edge not found');
  const edge = await launchBrowser(executable, ['--headless=new', '--disable-gpu', ...(hideScrollbars ? ['--hide-scrollbars'] : []),
    ...(process.env.ATLAS_EDGE_RESTRICTED === '1' ? ['--in-process-gpu', '--no-sandbox'] : [])]);
  let ws;
  const pending = new Map();
  const events = new Map();
  const errors = [];
  const close = originalError => closeBrowser(edge, originalError);
  try {
    const target = await edge.pageTarget();
    ws = new WebSocket(target.webSocketDebuggerUrl);
    edge.attachSocket(ws);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('DevTools connection timed out')), 10000);
      ws.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
      ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('DevTools connection failed')); }, { once: true });
    });
    let nextId = 0;
    ws.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const { resolve, reject, timer } = pending.get(message.id);
        clearTimeout(timer); pending.delete(message.id);
        if (message.error) reject(new Error(JSON.stringify(message.error)));
        else resolve(message.result);
      }
      if (message.method) events.get(message.method)?.(message.params);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails);
    });
    ws.addEventListener('close', event => pending.forEach(({ reject, timer }) => {
      clearTimeout(timer); reject(new Error(`DevTools closed during a command (${event.code}: ${event.reason})`));
    }));
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timed out: ${method}`)); }, 20000);
      pending.set(id, { resolve, reject, timer });
      ws.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
      return result.result?.value;
    };
    const waitFor = async (expression, timeout = 7000) => {
      const deadline = Date.now() + timeout;
      while (Date.now() < deadline) {
        if (await evaluate(expression)) return;
        await delay(50);
      }
      throw new Error(`Condition timed out: ${expression}`);
    };
    const navigate = async route => {
      const destination = new URL(route, base);
      if (!['127.0.0.1', 'localhost', '[::1]'].includes(destination.hostname)) throw new Error('Local preview only');
      let cancelLoad;
      const loaded = new Promise((resolve, reject) => {
        const timer = setTimeout(() => { events.delete('Page.loadEventFired'); reject(new Error('Page load timed out')); }, 20000);
        cancelLoad = () => { clearTimeout(timer); events.delete('Page.loadEventFired'); };
        events.set('Page.loadEventFired', () => { clearTimeout(timer); events.delete('Page.loadEventFired'); resolve(); });
      });
      // A navigation command can fail before its load-event promise is awaited.
      loaded.catch(() => {});
      try { await send('Page.navigate', { url: destination.href }); await loaded; }
      finally { cancelLoad(); }
      await evaluate('document.fonts.ready.then(() => true)');
    };
    // Focus moves and anchor jumps start smooth scrolls (the site sets scroll-behavior: smooth).
    // Edge keeps such an animation running after an instant scroll, shifting the target under
    // the pointer, so coordinates are taken only once the window and every scrolling ancestor
    // of the element have held still. Sampling runs here rather than in a page callback so it
    // also works while page scripts are disabled for the no-JS checks.
    const waitForScrollIdle = async selector => {
      const readOffsets = () => evaluate(`(() => {
        const parts=[scrollX,scrollY];
        for(let e=document.querySelector(${JSON.stringify(selector)})?.parentElement;e;e=e.parentElement) parts.push(e.scrollLeft,e.scrollTop);
        return parts.join();
      })()`);
      const deadline = Date.now() + SCROLL_IDLE_TIMEOUT_MS;
      let last = await readOffsets(), stillSamples = 0;
      while (stillSamples < SCROLL_IDLE_SAMPLES) {
        if (Date.now() > deadline) throw new Error(`Page kept scrolling for ${SCROLL_IDLE_TIMEOUT_MS} ms around ${selector}`);
        await delay(SCROLL_IDLE_SAMPLE_MS);
        const now = await readOffsets();
        stillSamples = now === last ? stillSamples + 1 : 0;
        last = now;
      }
    };
    const point = async selector => {
      await waitForScrollIdle(selector);
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',behavior:'instant'})`);
      // Wait for the real reveal animation before sending coordinates to Edge.
      await waitFor(`(() => {
        const e=document.querySelector(${JSON.stringify(selector)}).closest('.reveal');
        if(!e)return true;
        const s=getComputedStyle(e);
        return Number(s.opacity)>.99 && (s.transform==='none' || Math.abs(new DOMMatrix(s.transform).m42)<.1);
      })()`);
      await waitForScrollIdle(selector);
      return evaluate(`(() => { const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2}; })()`);
    };
    const click = async selector => {
      const { x, y } = await point(selector);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    };
    const tap = async selector => {
      const { x, y } = await point(selector);
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    const key = async (key, code, windowsVirtualKeyCode) => {
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode });
    };
    await send('Page.enable');
    await send('Runtime.enable');
    return { send, evaluate, waitFor, navigate, point, click, tap, key, close, errors };
  } catch (error) { await closeBrowser(edge, error); throw error; }
}
