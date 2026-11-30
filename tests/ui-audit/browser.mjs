// Small dependency-free Edge/CDP harness shared by interaction checks.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
export async function openBrowser(base) {
  const restricted = process.env.ATLAS_EDGE_RESTRICTED === '1';
  if (restricted && !['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname)) {
    throw new Error('Restricted Edge test mode is only for the local preview.');
  }
  const executable = [process.env.EDGE_PATH, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => p && existsSync(p));
  if (!executable) throw new Error('Microsoft Edge not found');
  const port = 9800 + Math.floor(Math.random() * 500);
  const edge = spawn(executable, ['--headless=new', '--disable-gpu',
    ...(restricted ? ['--in-process-gpu', '--no-sandbox'] : []),
    '--hide-scrollbars', `--remote-debugging-port=${port}`,
    `--user-data-dir=${join(tmpdir(), 'atlas-interactions-' + port)}`, 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let ws;
  try {
    let target;
    for (let i = 0; i < 80 && !target; i++) {
      try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); }
      catch { /* Edge may still be opening its debugging port. */ }
      if (!target) await sleep(200);
    }
    if (!target) throw new Error('Edge DevTools did not start');
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Edge connection timed out')), 15000);
      ws.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once:true });
      ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('Edge connection failed')); }, { once:true });
    });
    let id = 0;
    const pending = new Map();
    const events = new Map();
    const errors = [];
    const rejectAll = () => {
      for (const entry of pending.values()) { clearTimeout(entry.timer); entry.reject(new Error('Edge connection closed')); }
      pending.clear();
    };
    ws.addEventListener('close', rejectAll);
    ws.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      const entry = pending.get(message.id);
      if (entry) {
        clearTimeout(entry.timer); pending.delete(message.id);
        if (message.error) entry.reject(new Error(JSON.stringify(message.error))); else entry.resolve(message.result);
      }
      for (const handler of events.get(message.method) || []) handler(message.params);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const request = ++id;
      const timer = setTimeout(() => { pending.delete(request); reject(new Error(`CDP timed out: ${method}`)); }, 30000);
      pending.set(request, {resolve, reject, timer});
      ws.send(JSON.stringify({ id:request, method, params }));
    });
    const evaluate = async expression => {
      const result = await send('Runtime.evaluate', { expression, awaitPromise:true, returnByValue:true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
      return result.result?.value;
    };
    const goto = async route => {
      await send('Page.navigate', { url: base + route });
      // Wait on the new document rather than external image completion.
      for (let i = 0; i < 150; i++) {
        if (await evaluate(`location.pathname === ${JSON.stringify(route)} && document.readyState !== 'loading'`)) break;
        await sleep(100);
        if (i === 149) throw new Error('Navigation did not settle: ' + route);
      }
      await evaluate("document.fonts.ready.then(() => { document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); })");
      await sleep(150);
    };
    const resize = async width => {
      await send('Emulation.setDeviceMetricsOverride', { width, height:width < 600 ? 844 : 900, deviceScaleFactor:1, mobile:width < 600 });
      await send('Emulation.setTouchEmulationEnabled', { enabled:width < 600 });
    };
    const motion = value => send('Emulation.setEmulatedMedia', { features:[{name:'prefers-reduced-motion', value}] });
    const key = async (key, code, windowsVirtualKeyCode) => {
      await send('Input.dispatchKeyEvent', {type:'keyDown', key, code, windowsVirtualKeyCode});
      await send('Input.dispatchKeyEvent', {type:'keyUp', key, code, windowsVirtualKeyCode});
    };
    const click = async (selector, touch = false) => {
      const point = await evaluate(`(() => { const e=document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({block:'center',behavior:'instant'}); const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2}; })()`);
      if (touch) {
        await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
        await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      } else {
        await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...point});
        await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...point});
      }
    };
    const screenshot = async selector => {
      await evaluate(`(() => { const el=document.querySelector(${JSON.stringify(selector)}); scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-70),behavior:'instant'}); return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); })()`);
      const clip = await evaluate(`(() => { const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x:Math.max(0,r.left+scrollX),y:Math.max(0,r.top+scrollY),width:r.width,height:r.height,scale:1}; })()`);
      const result = await send('Page.captureScreenshot', {format:'png',captureBeyondViewport:true,clip});
      return Buffer.from(result.data,'base64');
    };
    await send('Page.enable'); await send('Runtime.enable');
    return {send,evaluate,goto,resize,motion,key,click,screenshot,errors,close(){ws.close();edge.kill();}};
  } catch (error) { ws?.close(); edge.kill(); throw error; }
}
