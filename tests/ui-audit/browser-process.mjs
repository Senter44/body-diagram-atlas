// A browser run owns only the fresh profile created here, never an existing profile.
import { spawn } from 'node:child_process';
import { mkdtemp, lstat, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const active = new Set();
let stopping = false;
const signalHandlers = new Map(['SIGINT', 'SIGTERM'].map(signal => [signal, () => onSignal(signal)]));
async function onSignal(signal) {
  if (stopping) return;
  stopping = true;
  const results = await Promise.allSettled([...active].map(browser => browser.close()));
  for (const result of results) if (result.status === 'rejected') console.error(result.reason);
  process.exit(signal === 'SIGINT' ? 130 : 143);
}
function register(browser) {
  if (!active.size) for (const [signal, handler] of signalHandlers) process.on(signal, handler);
  active.add(browser);
}
function unregister(browser) {
  active.delete(browser);
  if (!active.size) for (const [signal, handler] of signalHandlers) process.off(signal, handler);
}

export async function closeBrowser(browser, originalError) {
  try { await browser.close(); }
  catch (cleanupError) {
    if (originalError && originalError !== cleanupError) throw new AggregateError([originalError, cleanupError], 'Browser operation and cleanup both failed');
    throw cleanupError;
  }
}

export async function closeBrowsers(browsers, originalError) {
  const results = await Promise.allSettled(browsers.map(browser => browser.close()));
  const failures = [...new Set(results.filter(result => result.status === 'rejected').map(result => result.reason))].filter(error => error !== originalError);
  if (!failures.length) return;
  if (originalError) throw new AggregateError([originalError, ...failures], 'Browser operation and cleanup both failed');
  if (failures.length === 1) throw failures[0];
  throw new AggregateError(failures, 'Browser cleanup failed');
}

export async function launchBrowser(executable, args, {
  prefix = 'atlas-pilot-', exitTimeoutMs = 10000, spawnProcess = spawn,
} = {}) {
  if (!/^atlas-(pilot|ui-audit|interactions)-$/.test(prefix)) throw new Error('Invalid test profile prefix');
  if (args.some(arg => /^--(user-data-dir|remote-debugging-port)(=|$)/.test(arg))) {
    throw new Error('Browser profile and debugging port must be owned by this run');
  }
  const profilePath = await mkdtemp(join(tmpdir(), prefix));
  const identity = await lstat(profilePath);
  let child, socket, exited = false, launchError, closing, spawned = false;
  let resolveExit;
  const exit = new Promise(resolve => { resolveExit = resolve; });
  const removeProfile = async () => {
    const current = await lstat(profilePath);
    if (!current.isDirectory() || current.isSymbolicLink() || current.ino !== identity.ino || current.dev !== identity.dev) {
      throw new Error(`Profile ownership changed; retained ${profilePath}`);
    }
    await rm(profilePath, { recursive: true, force: false, maxRetries: 8, retryDelay: 200 });
  };
  const waitForExit = async milliseconds => {
    let timer;
    try { return await Promise.race([exit.then(() => true), new Promise(resolve => { timer = setTimeout(() => resolve(false), milliseconds); })]); }
    finally { clearTimeout(timer); }
  };
  const shutdownSocket = async () => {
    if (socket?.readyState === 1) return socket;
    // Startup can fail before a page socket exists. Use only this profile's endpoint.
    const [port, endpoint] = (await readFile(join(profilePath, 'DevToolsActivePort'), 'utf8')).trim().split(/\r?\n/);
    if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535 || !/^\/devtools\/browser\/[\w-]+$/.test(endpoint)) {
      throw new Error('Invalid owned browser debugging endpoint');
    }
    socket?.close();
    socket = new WebSocket(`ws://127.0.0.1:${port}${endpoint}`);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Browser shutdown connection timed out')), 1500);
      socket.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
      socket.addEventListener('error', () => { clearTimeout(timer); reject(new Error('Browser shutdown connection failed')); }, { once: true });
    });
    return socket;
  };
  const browser = {
    profilePath,
    attachSocket(value) { socket = value; },
    async pageTarget() {
      const deadline = Date.now() + 20000;
      while (Date.now() < deadline) {
        if (launchError) throw launchError;
        if (exited) throw new Error('Edge exited before DevTools connected');
        try {
          // Chromium writes the assigned port inside this run's fresh profile.
          const port = Number((await readFile(join(profilePath, 'DevToolsActivePort'), 'utf8')).split('\n')[0]);
          if (Number.isInteger(port) && port > 0 && port < 65536) {
            const response = await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(1000) });
            const target = (await response.json()).find(item => item.type === 'page');
            if (target) return target;
          }
        } catch { /* This run's browser may still be starting. */ }
        await sleep(200);
      }
      throw new Error('Edge DevTools did not start');
    },
    close() {
      closing ??= (async () => {
        try {
          let graceful = false, shutdownError;
          if (!exited) {
            try {
              const connection = await shutdownSocket();
              connection.send(JSON.stringify({ id: -1, method: 'Browser.close' }));
              graceful = await waitForExit(exitTimeoutMs);
            } catch (error) { shutdownError = error; }
          }
          socket?.close();
          if (!exited) {
            if (!child.kill()) throw new Error(`Could not stop owned Edge process; retained ${profilePath}`);
            if (!await waitForExit(exitTimeoutMs)) throw new Error(`Edge exit not confirmed; retained ${profilePath}`);
          }
          // Killing only the root on Windows does not prove its renderers stopped.
          if ((spawned || child?.pid) && !graceful) throw new Error(`Graceful browser shutdown not confirmed; retained ${profilePath}`, { cause: shutdownError });
          await removeProfile();
        } finally { unregister(browser); }
      })();
      return closing;
    },
  };
  try {
    child = spawnProcess(executable, [...args, '--remote-debugging-port=0', `--user-data-dir=${profilePath}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
    child.once('exit', () => { exited = true; resolveExit(); });
    child.on('error', error => { launchError = error; if (!child.pid) { exited = true; resolveExit(); } });
    register(browser);
    await new Promise((resolve, reject) => { child.once('spawn', () => { spawned = true; resolve(); }); child.once('error', reject); });
    return browser;
  } catch (error) {
    if (!child) { exited = true; resolveExit(); }
    await closeBrowser(browser, error);
    throw error;
  }
}
