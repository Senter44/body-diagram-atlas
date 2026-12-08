// Run after build: ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/digestive-pilot.mjs [base URL]
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { openBrowser, delay } from './browser-session.mjs';

const base = process.argv[2] || 'http://127.0.0.1:4323';
const content = JSON.parse(readFileSync(new URL('../../src/content/systems/digestive.json', import.meta.url), 'utf8'));
const wordCounter = readFileSync(new URL('./visible-words.js', import.meta.url), 'utf8');
const browser = await openBrowser(base);
const { evaluate, send, navigate, click, tap, key, waitFor } = browser;
const ids = content.journeys.flatMap(group => group.steps.map(step => step.id));
const root = '#digestive-journey';
const marker = id => `${root} [data-segment="${id}"]`;
const result = { checks: [], visibleWords: {}, syncedRoutes: [] };
const check = (label, condition) => { assert.ok(condition, label); result.checks.push(label); };
const state = () => evaluate(`(() => {
  const r=document.querySelector('${root}');
  return {
    selected:[...r.querySelectorAll('[aria-selected="true"]')].map(e=>e.dataset.segment),
    panels:[...r.querySelectorAll('[data-station-panel]:not([hidden])')].map(e=>e.dataset.stationPanel),
    regions:[...r.querySelectorAll('[data-region].is-active')].map(e=>e.dataset.region),
    tabs:[...r.querySelectorAll('[role="tab"][tabindex="0"]')].map(e=>e.dataset.segment),
    playing:r.querySelector('[data-action="play"]').getAttribute('aria-pressed')
  };
})()`);
const selected = async id => {
  const current = await state();
  for (const field of ['selected', 'panels', 'regions', 'tabs']) assert.deepEqual(current[field], [id], `${field} agrees for ${id}`);
};

let browserError;
try {
  // Keep the initially shuffled quiz card reproducible for the visible-word measure.
  await send('Page.addScriptToEvaluateOnNewDocument', { source:'Math.random = () => 0.5;' });
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await navigate('/digestive/');
  await waitFor(`document.querySelector('${root}').dataset.stageReady === 'true'`);
  await selected(ids[0]);
  check('Six route labels are visible initially', await evaluate(`document.querySelectorAll('${root} .jm-marker-label').length===6 && [...document.querySelectorAll('${root} .jm-marker-label')].every(e=>e.getBoundingClientRect().width>0)`));

  // Compare all immutable body paragraphs, tags and stats directly against the rendered panels.
  const inventory = await evaluate(`(() => {
    const source=${JSON.stringify(content)};
    const normal=s=>s.replace(/\\s+/g,' ').trim();
    const strip=html=>{const d=document.createElement('div');d.innerHTML=html;return normal(d.textContent);};
    return {
      steps:source.journeys.flatMap(g=>g.steps).every(step=>{
        const p=document.querySelector('[data-station-panel="'+step.id+'"]');
        return normal(p.querySelector('details p').textContent)===strip(step.body)
          && JSON.stringify([...p.querySelectorAll('.jm-tags li')].map(e=>e.textContent))===JSON.stringify(step.tags)
          && JSON.stringify([...p.querySelectorAll('.jm-stats > div')].map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})))===JSON.stringify(step.info);
      }),
      facts:source.facts.every(f=>[...document.querySelectorAll('.df-tile')].some(tile=>
        tile.querySelector('h3').textContent===f.label && tile.querySelector('strong').textContent===f.value
        && tile.querySelector('p').textContent===f.description
        && (!f.source || (tile.querySelector('a')?.textContent===f.source && tile.querySelector('a')?.href===f.sourceUrl)))),
      locator:document.querySelectorAll('.scale-locator').length===1 && document.querySelector('.cross-section .scale-locator')!==null,
      scaleNotes:['600+','600×','10×','6-metre','30 m²'].every(value=>document.querySelector('.scale-notes').textContent.includes(value))
    };
  })()`);
  for (const [label, valid] of Object.entries(inventory)) check(`Content retained: ${label}`, valid);
  for (const id of ids) { await click(marker(id)); await selected(id); }
  check('All six stations select by mouse', true);
  await click(marker(ids[0]));
  for (const id of ids.slice(1)) { await key('ArrowRight', 'ArrowRight', 39); await selected(id); }
  await key('ArrowDown', 'ArrowDown', 40); await selected(ids[0]);
  await key('ArrowLeft', 'ArrowLeft', 37); await selected(ids[5]);
  await key('Home', 'Home', 36); await selected(ids[0]);
  await key('End', 'End', 35); await selected(ids[5]);
  await key('Enter', 'Enter', 13); await selected(ids[5]);
  await key(' ', 'Space', 32); await selected(ids[5]);
  check('Arrow keys, wrapping, Home/End, Enter/Space stay synchronized', true);
  check('Focused marker has a visible outline', await evaluate(`parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3`));
  await click(`${root} [data-action="reset"]`); await selected(ids[0]);
  check('Reset preserves control focus', await evaluate(`document.activeElement.dataset.action==='reset'`));
  await click(`${root} [data-action="play"]`);
  for (const id of ids) {
    await waitFor(`document.querySelector('${root} [aria-selected="true"]').dataset.segment===${JSON.stringify(id)}`, 5000);
    await selected(id);
  }
  check('Play visits all six stations with matching panel and aria state', true);
  check('Playback preserves Play/Stop focus', await evaluate(`document.activeElement.dataset.action==='play'`));
  await click(`${root} [data-action="play"]`);
  check('Stop ends playback', (await state()).playing === 'false');
  await click(`${root} [data-action="reset"]`); await selected(ids[0]);

  // Reduced motion preserves manual selection and stops a currently running loop.
  await click(`${root} [data-action="play"]`);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`);
  await click(marker(ids[4])); await selected(ids[4]);
  await click(`${root} [data-action="play"]`); await selected(ids[0]);
  await delay(3200); await selected(ids[0]);
  check('Reduced motion stops animation and keeps stations usable', true);

  // All immutable fact links and native disclosures stay operable on touch.
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  for (const id of ids) { await tap(marker(id)); await selected(id); }
  await tap(`${root} [data-station-panel="rectum"] summary`);
  check('Native Read more opens on touch', await evaluate(`document.querySelector('[data-station-panel="rectum"] details').open`));
  check('All six stations select by touch', true);
  check('Phone route is above its panel without overflow', await evaluate(`(() => {
    const a=document.querySelector('.jm-anatomy').getBoundingClientRect(),p=document.querySelector('.jm-panels').getBoundingClientRect();
    return a.bottom<=p.top && document.documentElement.scrollWidth===390;
  })()`));
  await tap(`${root} [data-action="reset"]`);

  // Anchors remain colocated; including the actual hash navigation catches layout changes.
  for (const hash of ['journey', 'how']) {
    await evaluate(`location.hash='${hash}'`); await delay(100);
    check(`#${hash} reaches the unified route`, await evaluate(`Math.abs(document.getElementById('${hash}').getBoundingClientRect().top)<150`));
  }
  for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await navigate('/digestive/');
    await waitFor(`document.querySelector('${root}').dataset.stageReady==='true'`);
    await evaluate(`document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))`);
    await delay(700);
    result.visibleWords[width] = await evaluate(wordCounter);
  }

  // Existing state and region diagrams: unchanged hover preview, selection, touch and playback.
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  const routes = ['nervous','circulatory','respiratory','skeletal','muscular','endocrine','lymphatic-immune','urinary','reproductive','integumentary'];
  for (const route of routes) {
    await navigate(`/${route}/`);
    // Batch 2 replaces nervous's reflex diagram with a branching JourneyMap.
    if (route === 'nervous') {
      const r = '#nervous-journey';
      await waitFor(`document.querySelector('${r}')?.dataset.stageReady==='true'`);
      check('nervous: one eight-station JourneyMap replaces the legacy reflex diagram', await evaluate(`document.querySelectorAll('[data-synced-config]').length===0 && document.querySelectorAll('${r} [data-segment]').length===8`));
      for (const branch of ['reflex','conscious']) {
        await click(`${r} [data-branch-select="${branch}"]`);
        await click(`${r} [data-segment="muscle"]`);
        check(`nervous/${branch}: mouse selects output`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='muscle'`));
        await key('Home','Home',36);
        check(`nervous/${branch}: keyboard returns to shared start`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='stimulus'`));
        await click(`${r} [data-action="play"]`);
        await waitFor(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='sensory'`, 5000);
        check(`nervous/${branch}: branch Play advances`, await evaluate(`document.querySelector('${r}').dataset.activeBranch===${JSON.stringify(branch)}`));
        await click(`${r} [data-action="reset"]`);
        check(`nervous/${branch}: Reset stops playback and retains selected branch`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='stimulus' && document.querySelector('${r} [data-action="play"]').getAttribute('aria-pressed')==='false' && document.querySelector('${r}').dataset.activeBranch===${JSON.stringify(branch)}`));
      }
      continue;
    }
    // Batch 1 replaces urinary's sole SyncedDiagram. Keep a real interaction
    // regression here; the dedicated urinary suite exercises its full contract.
    if (route === 'urinary') {
      await waitFor(`document.querySelector('#urinary-journey')?.dataset.stageReady==='true'`);
      const r = '#urinary-journey';
      check('urinary: replaced legacy diagram with one six-station JourneyMap', await evaluate(`document.querySelectorAll('[data-synced-config]').length===0 && document.querySelectorAll('${r} [data-segment]').length===6`));
      await click(`${r} [data-segment="drain"]`);
      await key('Home', 'Home', 36);
      check('urinary: JourneyMap keyboard selection', await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='arrive'`));
      await click(`${r} [data-action="play"]`);
      await waitFor(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='filter'`, 5000);
      check('urinary: JourneyMap Play advances', true);
      await click(`${r} [data-action="reset"]`);
      check('urinary: JourneyMap Reset', await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment==='arrive' && document.querySelector('${r} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
      continue;
    }
    // Batch 3 replaces these two legacy diagrams; retain selection, focus and playback checks.
    if (route === 'muscular' || route === 'endocrine') {
      const r = `#${route}-journey`, order = route === 'muscular'
        ? ['signal','junction','calcium','bridges','pull'] : ['release','relay','thyroid','tissues','inhibit'];
      await waitFor(`document.querySelector('${r}')?.dataset.stageReady==='true'`);
      check(`${route}: exactly one replacement JourneyMap`, await evaluate(`document.querySelectorAll('[data-journey-config]').length===1 && !document.querySelector('[data-synced-config]')`));
      await click(`${r} [data-segment="${order.at(-1)}"]`);
      check(`${route}: mouse selects final station and panel`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment===${JSON.stringify(order.at(-1))} && document.querySelector('${r} .jm-panel:not([hidden])').dataset.stationPanel===${JSON.stringify(order.at(-1))}`));
      await key('Home','Home',36); await key(' ','Space',32);
      check(`${route}: keyboard activates first station`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment===${JSON.stringify(order[0])}`));
      await click(`${r} [data-action="play"]`);
      await waitFor(`document.querySelector('${r} [aria-selected="true"]').dataset.segment===${JSON.stringify(order[1])}`, 5000);
      check(`${route}: Play advances and retains focus`, await evaluate(`document.activeElement.dataset.action==='play'`));
      await click(`${r} [data-action="reset"]`);
      check(`${route}: Reset stops and restores first station`, await evaluate(`document.querySelector('${r} [aria-selected="true"]').dataset.segment===${JSON.stringify(order[0])} && document.querySelector('${r} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
      continue;
    }
    // ECG now uses a physiological timeline. Retain selection, hover preview,
    // keyboard, playback, Reset and touch coverage for the replacement figure.
    if (route === 'circulatory') {
      const r='#cardiac-monitor';
      await waitFor(`document.querySelector('${r}')?.dataset.ready==='true'`);
      check('circulatory: exactly one cardiac monitor replaces SyncedDiagram',await evaluate(`document.querySelectorAll('${r}').length===1 && !document.querySelector('[data-synced-config]') && document.querySelectorAll('${r} .cm-card').length===6`));
      await click(`${r} [data-phase-select="p"]`);
      const hover=await browser.point(`${r} [data-phase-select="tp"]`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...hover});
      check('circulatory: hover previews TP heart and narration while preserving P selection',await evaluate(`document.querySelector('${r}').dataset.phase==='tp' && document.querySelector('${r} [data-heart]').dataset.phase==='tp' && document.querySelector('${r} [data-phase-title]').textContent==='TP interval' && document.querySelector('${r} [data-phase-select="p"]').getAttribute('aria-pressed')==='true'`));
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
      check('circulatory: hover exit restores P heart and narration',await evaluate(`document.querySelector('${r}').dataset.phase==='p' && document.querySelector('${r} [data-heart]').dataset.phase==='p' && document.querySelector('${r} [data-phase-title]').textContent==='P wave'`));
      await key('ArrowLeft','ArrowLeft',37);
      check('circulatory: keyboard focuses unselected TP without selecting it',await evaluate(`document.activeElement.dataset.phaseSelect==='tp' && document.querySelector('${r}').dataset.phase==='p' && document.activeElement.getAttribute('aria-pressed')==='false'`));
      await key(' ','Space',32);
      check('circulatory: keyboard activation selects TP filling',await evaluate(`document.querySelector('${r}').dataset.phase==='tp' && document.querySelector('${r}').dataset.av==='open' && document.querySelector('${r}').dataset.semilunar==='closed'`));
      await click(`${r} [data-action="reset"]`);await click(`${r} [data-action="play"]`);
      await waitFor(`document.querySelector('${r}').dataset.phase==='st'`,4000);
      check('circulatory: Play advances ECG and ventricular ejection together',await evaluate(`document.querySelector('${r} [data-heart]').dataset.phase==='st' && document.querySelector('${r}').dataset.av==='closed' && document.querySelector('${r}').dataset.semilunar==='open'`));
      await click(`${r} [data-action="reset"]`);
      check('circulatory: Reset pauses at first phase with control focus',await evaluate(`document.querySelector('${r}').dataset.phase==='p' && document.querySelector('${r}').dataset.playing==='false' && document.activeElement.dataset.action==='reset'`));
      await send('Emulation.setTouchEmulationEnabled',{enabled:true});
      await tap(`${r} [data-phase-select="st"]`);
      check('circulatory: touch selects matching heart state',await evaluate(`document.querySelector('${r}').dataset.phase==='st' && document.querySelector('${r} [data-heart]').dataset.phase==='st'`));
      await send('Emulation.setTouchEmulationEnabled',{enabled:false});
      result.syncedRoutes.push(route);
      continue;
    }
    const diagrams = await evaluate(`[...document.querySelectorAll('[data-synced-config]')].map(r=>({id:r.id,ready:r.dataset.stageReady,config:JSON.parse(r.dataset.syncedConfig)}))`);
    assert.ok(diagrams.length > 0, `${route} has a SyncedDiagram`);
    for (const diagram of diagrams) {
      assert.equal(diagram.ready, 'true');
      const r = `#${diagram.id}`, segments = diagram.config.segments;
      const first = segments[0], last = segments.at(-1);
      await click(`${r} .sd-legend [data-segment="${first.id}"]`);
      const preview = await browser.point(`${r} .sd-legend [data-segment="${last.id}"]`);
      await send('Input.dispatchMouseEvent', { type:'mouseMoved', ...preview });
      check(`${route}/${diagram.id}: hover preview preserves selection`, await evaluate(`document.querySelector('${r} .sd-readout-label').textContent===${JSON.stringify(last.readoutLabel)} && document.querySelector('${r} .sd-legend [data-segment="${first.id}"]').getAttribute('aria-pressed')==='true'`));
      await send('Input.dispatchMouseEvent', { type:'mouseMoved', x:0, y:0 });
      check(`${route}/${diagram.id}: hover exit restores selection`, await evaluate(`document.querySelector('${r} .sd-readout-label').textContent===${JSON.stringify(first.readoutLabel)}`));
      await click(`${r} .sd-legend [data-segment="${last.id}"]`);
      await key(' ', 'Space', 32);
      check(`${route}/${diagram.id}: keyboard activation`, await evaluate(`document.querySelector('${r} .sd-legend [data-segment="${last.id}"]').getAttribute('aria-pressed')==='true'`));
      await click(`${r} [data-action="play"]`);
      await delay(diagram.config.cycleMs / segments.length + 80);
      check(`${route}/${diagram.id}: Play advances`, await evaluate(`document.querySelector('${r} .sd-readout-badge').textContent==='2'`));
      await click(`${r} [data-action="reset"]`);
      check(`${route}/${diagram.id}: Reset`, await evaluate(`document.querySelector('${r} .sd-readout-badge').textContent===${JSON.stringify(diagram.config.mode === 'states' ? '1' : '?')}`));
    }
    result.syncedRoutes.push(route);
    console.log(`SyncedDiagram interactions passed: /${route}/`);
  }

  await send('Emulation.setDeviceMetricsOverride', { width:390, height:844, deviceScaleFactor:1, mobile:true });
  await send('Emulation.setTouchEmulationEnabled', { enabled:true });
  const legacy = await evaluate(`(() => { const r=document.querySelector('.synced-diagram'),s=JSON.parse(r.dataset.syncedConfig).segments.at(-1);return {id:r.id,stage:s.id}; })()`);
  await tap(`#${legacy.id} .sd-legend [data-segment="${legacy.stage}"]`);
  check('Existing SyncedDiagram also selects on touch', await evaluate(`document.querySelector('#${legacy.id} .sd-legend [data-segment="${legacy.stage}"]').getAttribute('aria-pressed')==='true'`));

  await navigate('/digestive/');
  await tap('.flashcard');
  check('Digestive flashcard flips and exposes ratings', await evaluate(`document.querySelector('.flashcard').classList.contains('flipped') && !document.querySelector('.fc-rate').hidden`));
  await tap('.qz-mode[data-mode="mcq"]');
  await tap('.mcq-opt');
  check('Digestive quiz answers and scores', await evaluate(`document.querySelector('.mcq-opt.is-correct')!==null && !document.querySelector('.mcq-next').hidden`));
  check('Hero body map and nav locator remain present', await evaluate(`document.querySelector('.hero .body-map[data-mode="highlight"]')!==null && document.querySelector('.nav-locator .body-map')!==null`));

  await navigate('/');
  await tap('.hub-layer-btn[data-system="digestive"]');
  check('Hub system filter works', await evaluate(`document.querySelector('.body-explorer').dataset.systemFilter==='digestive'`));
  await evaluate(`const picker=document.getElementById('body-organ-choice');picker.value='stomach';`);
  await tap('.organ-picker button');
  check('Hub organ picker opens stomach details', await evaluate(`document.getElementById('selected-organ-name').textContent==='Stomach' && !document.querySelector('.organ-card').hidden`));
  await key('Escape','Escape',27);
  check('Hub details close with Escape', await evaluate(`document.querySelector('.organ-card').hidden`));
  await tap('#body-depth');
  await key('ArrowRight','ArrowRight',39);
  check('Hub depth control updates', await evaluate(`document.getElementById('body-depth').getAttribute('aria-valuetext')===document.querySelector('.depth-value').textContent`));

  // JavaScript disabled: all panels remain a list; details work using the browser alone.
  await send('Emulation.setScriptExecutionDisabled', { value: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await navigate('/digestive/');
  check('No-JS: six readable panels and six route labels', await evaluate(`document.querySelectorAll('.jm-panel:not([hidden])').length===6 && document.querySelectorAll('.jm-marker-label').length===6 && !document.querySelector('${root}').dataset.stageReady`));
  check('No-JS: headings remain visible', await evaluate(`getComputedStyle(document.querySelector('#journey .sec-title')).opacity==='1'`));
  for (const id of ids) {
    await click(`${root} [data-station-panel="${id}"] summary`);
    check(`No-JS: ${id} full paragraph opens`, await evaluate(`document.querySelector('[data-station-panel="${id}"] details').open`));
  }
  check('No-JS: no horizontal overflow', await evaluate('document.documentElement.scrollWidth===390'));
  assert.deepEqual(browser.errors, [], 'No uncaught browser exceptions');
  mkdirSync(new URL('./out/', import.meta.url), { recursive:true });
  writeFileSync(new URL('./out/digestive-pilot.json', import.meta.url), JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ passed: result.checks.length, visibleWords: result.visibleWords, syncedRoutes: result.syncedRoutes.length }));
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
