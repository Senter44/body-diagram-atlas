import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { launchBrowser, closeBrowser, closeBrowsers } from './browser-process.mjs';

// Fake children cannot touch another browser. Profiles are real, uniquely owned temp dirs.
async function fixture(t, options = {}) {
  const child = new EventEmitter();
  child.pid = 123;
  let killCalls = 0;
  child.kill = () => { killCalls++; if (options.exitOnKill !== false) queueMicrotask(() => child.emit('exit', 0)); return true; };
  const browser = await launchBrowser('fake-edge', [], {
    exitTimeoutMs: 20,
    spawnProcess: (_executable, args) => {
      assert.ok(args.includes('--remote-debugging-port=0'));
      queueMicrotask(() => child.emit('spawn'));
      return child;
    },
  });
  t.after(async () => { await rm(browser.profilePath, { recursive: true, force: true }); });
  let closeRequests = 0;
  browser.attachSocket({
    readyState: 1,
    send(message) { assert.equal(JSON.parse(message).method, 'Browser.close'); closeRequests++; if (options.exitOnClose !== false) setTimeout(() => child.emit('exit', 0), 5); },
    close() {},
  });
  return { browser, child, get killCalls() { return killCalls; }, get closeRequests() { return closeRequests; } };
}

test('profiles are unique; close waits for exit and removes only its own profile', async t => {
  const first = await fixture(t), second = await fixture(t);
  assert.notEqual(first.browser.profilePath, second.browser.profilePath);
  await writeFile(join(second.browser.profilePath, 'keep.txt'), 'other run');
  const closing = first.browser.close();
  assert.equal(existsSync(first.browser.profilePath), true);
  assert.equal(first.browser.close(), closing, 'close is idempotent');
  await closing;
  assert.equal(existsSync(first.browser.profilePath), false);
  assert.equal(existsSync(join(second.browser.profilePath, 'keep.txt')), true);
  assert.equal(first.killCalls, 0);
  assert.equal(first.closeRequests, 1);
  await second.browser.close();
});

test('rejects preexisting/user-supplied profiles before starting any process', async t => {
  const existing = await mkdtemp(join(tmpdir(), 'atlas-lifecycle-test-'));
  t.after(() => rm(existing, { recursive: true, force: true }));
  const marker = join(existing, 'project.txt');
  await writeFile(marker, 'preserve');
  await assert.rejects(launchBrowser('fake', [`--user-data-dir=${existing}`]), /must be owned/);
  assert.equal(existsSync(marker), true);
  await assert.rejects(launchBrowser('fake', [], { prefix: '../unsafe-' }), /Invalid test profile prefix/);
});

test('forced root termination retains profile because descendant shutdown is unknown', async t => {
  const run = await fixture(t, { exitOnClose: false });
  await assert.rejects(run.browser.close(), /Graceful browser shutdown not confirmed/);
  assert.equal(run.killCalls, 1);
  assert.equal(existsSync(run.browser.profilePath), true);
});

test('unconfirmed exit retains profile and reports the failure', async t => {
  const run = await fixture(t, { exitOnClose: false, exitOnKill: false });
  await assert.rejects(run.browser.close(), /exit not confirmed/);
  assert.equal(existsSync(run.browser.profilePath), true);
});

test('failed spawn removes the newly created unused profile and keeps original error', async () => {
  const failure = new Error('executable missing');
  let profilePath;
  await assert.rejects(launchBrowser('fake', [], { spawnProcess: (_executable, args) => {
    profilePath = args.find(arg => arg.startsWith('--user-data-dir=')).slice('--user-data-dir='.length);
    const child = new EventEmitter();
    queueMicrotask(() => child.emit('error', failure));
    return child;
  } }), error => error === failure);
  assert.equal(existsSync(profilePath), false);
});

test('startup/audit failure and cleanup failure are both reported', async t => {
  const run = await fixture(t, { exitOnClose: false });
  const original = new Error('audit failed');
  await assert.rejects(closeBrowser(run.browser, original), error => {
    assert.ok(error instanceof AggregateError);
    assert.equal(error.errors[0], original);
    assert.match(error.errors[1].message, /retained/);
    return true;
  });
});

test('missing or replaced owned profile is an explicit cleanup failure', async t => {
  const run = await fixture(t);
  await rm(run.browser.profilePath, { recursive: true });
  await writeFile(run.browser.profilePath, 'replacement');
  await assert.rejects(run.browser.close(), /ownership changed/);
  assert.equal(existsSync(run.browser.profilePath), true);
});

test('finally cleanup preserves the original operation failure and reports shutdown failure too', async t => {
  for (const exitOnClose of [true, false]) {
    const run = await fixture(t, { exitOnClose });
    const original = new Error('assertion failed');
    const caller = async () => {
      let operationError;
      try { throw original; }
      catch (error) { operationError = error; throw error; }
      finally { await closeBrowser(run.browser, operationError); }
    };
    await assert.rejects(caller(), error => {
      if (exitOnClose) assert.equal(error, original);
      else { assert.ok(error instanceof AggregateError); assert.equal(error.errors[0], original); assert.equal(error.errors.length, 2); }
      return true;
    });
  }
});

test('multiple-browser cleanup waits for every browser and retains all distinct errors', async () => {
  const original = new Error('comparison failed'), first = new Error('first close failed'), second = new Error('second close failed');
  let lastFinished = false;
  await assert.rejects(closeBrowsers([
    { close: async () => { throw first; } },
    { close: async () => { await new Promise(resolve => setTimeout(resolve, 10)); lastFinished = true; throw second; } },
    { close: async () => { throw original; } },
  ], original), error => {
    assert.equal(lastFinished, true);
    assert.deepEqual(error.errors, [original, first, second]);
    return true;
  });
});

test('handled termination awaits cleanup of all owned profiles before exit', () => {
  const script = `
    import { EventEmitter } from 'node:events';
    import { launchBrowser } from ${JSON.stringify(new URL('./browser-process.mjs', import.meta.url).href)};
    const runs = [];
    for (let i = 0; i < 2; i++) {
      const child = new EventEmitter(); child.pid = 123;
      const browser = await launchBrowser('fake', [], { spawnProcess() { queueMicrotask(() => child.emit('spawn')); return child; } });
      browser.attachSocket({ readyState: 1, send() { setTimeout(() => child.emit('exit', 0), 5); }, close() {} });
      runs.push(browser.profilePath);
    }
    console.log(JSON.stringify(runs));
    process.emit('SIGTERM');
  `;
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8', timeout: 10000, windowsHide: true });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 143, result.stderr);
  for (const profilePath of JSON.parse(result.stdout.trim())) assert.equal(existsSync(profilePath), false);
});
