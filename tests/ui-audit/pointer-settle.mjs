// Run after build: ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/pointer-settle.mjs [base URL]
// Regression for the shared click/tap helper: a smooth scroll that is still running when a test
// clicks (for example one started by keyboard focus) must not move the target from under the pointer.
import assert from 'node:assert/strict';
import { openBrowser } from './browser-session.mjs';

const base = process.argv[2] || 'http://127.0.0.1:4323';
const TRIALS = 6;
const SMOOTH_SCROLL_PX = 400;
const MOVING_PX = 20;
const root = '#digestive-journey';
const reset = `${root} [data-action="reset"]`;
const browser = await openBrowser(base);
const { evaluate, send, navigate, click, waitFor } = browser;
const checks = [];
const check = (label, condition) => { assert.ok(condition, label); checks.push(label); };

let browserError;
try {
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await navigate('/digestive/');
  await waitFor(`document.querySelector('${root}').dataset.stageReady === 'true'`);
  await evaluate(`document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')); window.__resetClicks=0;
    document.querySelector('${reset}').addEventListener('click',()=>window.__resetClicks++); true`);
  for (let trial = 1; trial <= TRIALS; trial++) {
    // Alternate direction so each trial starts a fresh animation away from the button.
    const direction = trial % 2 ? 1 : -1;
    // Click only once the animation is visibly under way, as when the suites raced it.
    await evaluate(`new Promise(resolve => {
      document.querySelector('${reset}').scrollIntoView({block:'center',behavior:'instant'});
      const start=scrollY;
      scrollBy({top:${direction * SMOOTH_SCROLL_PX},behavior:'smooth'});
      const moving=()=>Math.abs(scrollY-start)>=${MOVING_PX} ? resolve(true) : requestAnimationFrame(moving);
      requestAnimationFrame(moving);
    })`);
    await click(reset);
    check(`Click lands on Reset during a running smooth scroll (trial ${trial})`, await evaluate(`window.__resetClicks===${trial}`));
  }
  assert.deepEqual(browser.errors, [], 'No uncaught browser exceptions');
  console.log(JSON.stringify({ passed: checks.length }));
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
