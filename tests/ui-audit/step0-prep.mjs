// Browser fixtures exercise new capabilities without enabling them on another system page.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { openBrowser, delay } from './browser-session.mjs';
const browser = await openBrowser(process.argv[2] ?? 'http://127.0.0.1:4323');
const { evaluate, navigate, waitFor, send, click, key } = browser;
const checks = [];
const check = (name, condition) => { assert.ok(condition, name); checks.push(name); };
const script = ['stage-controller', 'journey-map'].map(name => stripTypeScriptTypes(
  readFileSync(new URL(`../../src/scripts/${name}.ts`, import.meta.url), 'utf8'))
  .replace(/^import .*?;\s*$/gm, '').replace(/export function /g, 'function ')).join('\n');
const selected = () => evaluate(`document.querySelector('#digestive-journey [aria-selected="true"]')?.dataset.segment`);
const fixture = async (mode, tracks = false) => {
  await navigate('/digestive/');
  await waitFor(`document.querySelector('#digestive-journey').dataset.stageReady==='true'`);
  await evaluate(`(() => {
    ${script}
    const old = document.querySelector('#digestive-journey'), root = old.cloneNode(true);
    old.replaceWith(root); delete root.dataset.stageReady;
    const config = JSON.parse(root.dataset.journeyConfig);
    config.cycleMs = 600;
    config.stages.forEach((stage, i) => { stage.id = 'station-' + i; stage.regions = i===0 ? ['mouth','esophagus'] : ['mouth']; });
    root.querySelectorAll('[data-segment]').forEach((e, i) => { e.dataset.segment = 'station-' + i; e.id = root.id + '-marker-station-' + i; });
    root.querySelectorAll('[data-station-panel]').forEach((e, i) => { e.dataset.stationPanel = 'station-' + i; e.id = root.id + '-panel-station-' + i; });
    config.initialStation = 'station-0';
    config.playback = { mode: ${JSON.stringify(mode)}, order: ['station-2','station-0','station-1'] };
    if (${tracks}) {
      config.stages.forEach((stage,i) => stage.track = i<3?'one':'two');
      config.playback.tracks = [{id:'one',label:'One',order:['station-2','station-0','station-1']},{id:'two',label:'Two',order:['station-5','station-3','station-4']}];
      const tracks = document.createElement('div');
      tracks.innerHTML = '<button data-track-select="one">One</button><button data-track-select="two">Two</button>';
      root.querySelector('.jm-controls').append(tracks);
    }
    if (${JSON.stringify(mode)} === 'select-only') root.querySelector('[data-action="play"]').remove();
    root.dataset.journeyConfig = JSON.stringify(config); initJourneyMaps();
    document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));
  })()`);
};
let browserError;
try {
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, mobile: true, deviceScaleFactor: 1 });
  await fixture('select-only');
  check('select-only has no Play control', await evaluate(`!document.querySelector('#digestive-journey [data-action="play"]')`));
  check('one station highlights multiple regions independently of identity', await evaluate(`document.querySelectorAll('#digestive-journey [data-region].is-active').length===2`));
  await click('#digestive-journey [data-segment="station-1"]');
  check('another station can share the mouth region', await evaluate(`document.querySelector('#digestive-journey [data-region].is-active').dataset.region==='mouth'`));
  await key('ArrowRight', 'ArrowRight', 39);
  check('keyboard follows spatial station order independently of playback', await selected() === 'station-2');
  await click('#digestive-journey [data-action="reset"]');
  check('select-only Reset restores initial station', await selected() === 'station-0');
  await fixture('play-once');
  await click('#digestive-journey [data-action="play"]');
  check('explicit playback order starts at its first station', await selected() === 'station-2');
  check('illustrative timing note is visible while playing', await evaluate(`!document.querySelector('[data-playback-note]').hidden`));
  await waitFor(`document.querySelector('#digestive-journey [data-action="play"]').getAttribute('aria-pressed')==='false'`);
  check('play-once finishes at its final station', await selected() === 'station-1');
  await delay(350);
  check('play-once does not wrap', await selected() === 'station-1');
  check('timing note hides after playback', await evaluate(`document.querySelector('[data-playback-note]').hidden`));
  await fixture('repeat', true);
  await click('#digestive-journey [data-track-select="two"]');
  check('track selector changes the selected track', await selected() === 'station-3');
  // Track buttons retain focus; focus a station before keyboard navigation.
  await click('#digestive-journey [data-segment="station-3"]'); await key('End', 'End', 35);
  assert.equal(await selected(), 'station-5', 'keyboard remains inside the selected track');
  checks.push('keyboard remains inside the selected track');
  await click('#digestive-journey [data-action="play"]');
  check('track playback uses its own order', await selected() === 'station-5');
  await waitFor(`document.querySelector('#digestive-journey [aria-selected="true"]').dataset.segment==='station-4'`);
  await waitFor(`document.querySelector('#digestive-journey [aria-selected="true"]').dataset.segment==='station-5'`);
  check('repeat wraps within the same track', true);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await waitFor(`document.querySelector('#digestive-journey [data-action="play"]').getAttribute('aria-pressed')==='false'`);
  check('changing reduced motion stops playback', await evaluate(`document.querySelector('#digestive-journey [data-action="play"]').getAttribute('aria-pressed')==='false'`));
  await click('#digestive-journey [data-action="play"]'); await delay(700);
  check('reduced motion allows selection without an automatic loop', await selected() === 'station-5');
  await navigate('/digestive/');
  await evaluate(`(() => {
    const locator=document.querySelector('.scale-locator'), list=locator.querySelector('ol'), first=list.firstElementChild;
    const items=Array.from({length:4},()=>{const node=first.cloneNode(true),svg=node.querySelector('svg');svg.setAttribute('viewBox','0 0 300 150');svg.style.width='180px';return node;});
    list.replaceChildren(...items);locator.style.setProperty('--views','4');
    document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));
  })()`);
  await delay(700);
  check('four wide horizontal views fit the phone without overlapping', await evaluate(`(() => {
    const boxes=[...document.querySelectorAll('.scale-locator svg')].map(e=>e.getBoundingClientRect());
    return document.documentElement.scrollWidth===390 && boxes.every((box,i)=>i===0||boxes[i-1].right<=box.left);
  })()`));
  await evaluate(`document.querySelector('.scale-locator').dataset.orientation='vertical'`);
  check('vertical locator stacks an arbitrary view count', await evaluate(`(() => {
    const boxes=[...document.querySelectorAll('.scale-locator li')].map(e=>e.getBoundingClientRect());
    return boxes.length===4 && boxes.every((box,i)=>i===0||boxes[i-1].bottom<box.top);
  })()`));
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  mkdirSync('tests/ui-audit/out', { recursive: true });
  for (const width of [1440,390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: width<600?844:900, mobile: width<600, deviceScaleFactor: 1 });
    await navigate('/digestive/');
    await click('#digestive-journey [data-action="play"]');
    const clip=await evaluate(`(() => {const r=document.querySelector('#digestive-journey').getBoundingClientRect();return {x:r.left,y:r.top+scrollY,width:r.width,height:r.height,scale:1};})()`);
    const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
    writeFileSync('tests/ui-audit/out/digestive-playing-'+width+'.png',Buffer.from(data,'base64'));
    check('real digestive timing note visible at '+width, await evaluate(`!document.querySelector('[data-playback-note]').hidden`));
  }
  check('no browser exceptions', browser.errors.length === 0);
  mkdirSync('tests/ui-audit/out', { recursive: true });
  writeFileSync('tests/ui-audit/out/step0-prep.json', JSON.stringify({ checks }, null, 2));
  console.log(`${checks.length} shared-preparation checks passed`);
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
