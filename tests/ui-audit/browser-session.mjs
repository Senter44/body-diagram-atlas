// Dependency-free CDP support for local pilot interaction checks; the UI audit is unchanged.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
export async function openBrowser(base) {
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname)) throw new Error('Local preview only');
  const executable = [process.env.EDGE_PATH, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(path => path && existsSync(path));
  if (!executable) throw new Error('Microsoft Edge not found');
  const port = 9800 + Math.floor(Math.random() * 500);
  const edge = spawn(executable, ['--headless=new', '--disable-gpu', '--hide-scrollbars',
    ...(process.env.ATLAS_EDGE_RESTRICTED === '1' ? ['--in-process-gpu', '--no-sandbox'] : []),
    `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'atlas-pilot-'))}`, 'about:blank'],
  { stdio: 'ignore', windowsHide: true });
  let ws;
  const pending = new Map();
  const events = new Map();
  const errors = [];
  const close = () => { ws?.close(); edge.kill(); };
  try {
    let targets;
    for (let attempt = 0; attempt < 60; attempt++) {
      try {
        targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
        if (targets.some(target => target.type === 'page')) break;
      } catch { /* Edge is starting. */ }
      await delay(250);
    }
    const target = targets?.find(item => item.type === 'page');
    if (!target) throw new Error('Edge DevTools did not start');
    ws = new WebSocket(target.webSocketDebuggerUrl);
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
      const loaded = new Promise((resolve, reject) => {
        const timer = setTimeout(() => { events.delete('Page.loadEventFired'); reject(new Error('Page load timed out')); }, 20000);
        events.set('Page.loadEventFired', () => { clearTimeout(timer); events.delete('Page.loadEventFired'); resolve(); });
      });
      await send('Page.navigate', { url: destination.href });
      await loaded;
      await evaluate('document.fonts.ready.then(() => true)');
    };
    const point = async selector => {
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',behavior:'instant'})`);
      // Wait for the real reveal animation before sending coordinates to Edge.
      await waitFor(`(() => {
        const e=document.querySelector(${JSON.stringify(selector)}).closest('.reveal');
        if(!e)return true;
        const s=getComputedStyle(e);
        return Number(s.opacity)>.99 && (s.transform==='none' || Math.abs(new DOMMatrix(s.transform).m42)<.1);
      })()`);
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
  } catch (error) { close(); throw error; }
}
