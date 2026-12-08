// ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/urinary-batch.mjs [loopback URL]
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { openBrowser, delay } from './browser-session.mjs';
import { installInitialState, prepareCapture } from './capture-state.mjs';

const base = process.argv[2] || 'http://127.0.0.1:4323';
const content = JSON.parse(readFileSync(new URL('../../src/content/systems/urinary.json', import.meta.url), 'utf8'));
const counter = readFileSync(new URL('./visible-words.js', import.meta.url), 'utf8');
const out = new URL('./out/urinary-batch/', import.meta.url);
mkdirSync(out, { recursive:true });
const browser = await openBrowser(base);
const { evaluate, send, navigate, click, tap, key, waitFor } = browser;
const root = '#urinary-journey';
const ids = ['arrive','filter','reclaim','gradient','tune','drain'];
const marker = id => `${root} [data-segment="${id}"]`;
const result = { checks:[], visibleWords:{}, screenshots:[] };
const check = (label, condition) => { assert.ok(condition, label); result.checks.push(label); };
const selected = async id => {
  const state = await evaluate(`(() => {
    const r=document.querySelector('${root}'), s=JSON.parse(r.dataset.journeyConfig).stages.find(s=>s.id===${JSON.stringify(id)});
    return {
      selected:[...r.querySelectorAll('[aria-selected="true"]')].map(e=>e.dataset.segment),
      panels:[...r.querySelectorAll('[data-station-panel]:not([hidden])')].map(e=>e.dataset.stationPanel),
      tabs:[...r.querySelectorAll('[role="tab"][tabindex="0"]')].map(e=>e.dataset.segment),
      regions:[...r.querySelectorAll('[data-region].is-active')].map(e=>e.dataset.region).sort(),
      expected:s.regions.slice().sort()
    };
  })()`);
  for (const field of ['selected','panels','tabs']) assert.deepEqual(state[field], [id], `${field} synchronized for ${id}`);
  assert.deepEqual(state.regions, state.expected, `all mapped regions synchronized for ${id}`);
};
const staticView = async label => {
  const checks = await evaluate(`(() => {
    const r=document.querySelector('${root}'), svg=r.querySelector('.urinary-route');
    // A horizontal SVG path has a zero-height geometry box even with a visible stroke.
    const visible=e=>{const b=e.getBoundingClientRect();return (b.width>0 || b.height>0) && getComputedStyle(e).visibility!=='hidden' && getComputedStyle(e).display!=='none' && Number(getComputedStyle(e).opacity)===1;};
    const exchanges=[...svg.querySelectorAll('[data-exchange]')];
    const direction=e=>Math.sign(e.getPointAtLength(e.getTotalLength()).x-e.getPointAtLength(0).x);
    const styles=exchanges.map(e=>getComputedStyle(e).strokeDasharray);
    const bounds=svg.getBoundingClientRect();
    return {
      paths:svg.querySelectorAll('[data-flow]').length===2 && [...svg.querySelectorAll('[data-flow]')].every(visible),
      exchanges:exchanges.length===3 && exchanges.every(visible),
      directions:direction(exchanges[0])===1 && direction(exchanges[1])===-1 && direction(exchanges[2])===1,
      styles:new Set(styles).size===3 && styles[0]==='none',
      arrowheads:exchanges.every(e=>getComputedStyle(e).markerEnd!=='none'),
      labels:['Renal artery','Glomerular','capillaries',"Bowman's",'Proximal','Loop of','Distal tubule','Collecting duct','Renal vein','Renal pelvis','Ureters','Bladder','Urethra'].every(t=>[...svg.querySelectorAll('text')].some(e=>e.textContent===t)),
      labelBounds:[...svg.querySelectorAll('text')].every(e=>{const b=e.getBoundingClientRect();return b.left>=bounds.left && b.right<=bounds.right+1 && b.top>=bounds.top && b.bottom<=bounds.bottom;}),
      readableLabels:[...svg.querySelectorAll('text')].every(e=>parseFloat(getComputedStyle(e).fontSize)*svg.getScreenCTM().a>=14),
      flowArrows:svg.querySelectorAll('g[marker-end] path').length>=10,
      locator:JSON.stringify([...r.querySelectorAll('.scale-locator strong')].map(e=>e.textContent))===JSON.stringify(['Body','Kidney','Nephron']) && r.querySelectorAll('.scale-locator li span')[1].textContent.includes('Magnified') && r.querySelectorAll('.scale-locator li span')[2].textContent.includes('Magnified'),
      legend:r.querySelectorAll('.jm-key li').length===5 && ['Filtration: blood → capsule','Reabsorption: tubule → blood','Secretion: blood → tubule'].every(t=>r.querySelector('.jm-key').textContent.includes(t)),
      scaleReturn:svg.textContent.includes('Back to body scale') && svg.textContent.includes('via calyces'),
      markers:[...r.querySelectorAll('.jm-marker')].every(e=>{const b=e.getBoundingClientRect();return b.width>=44 && b.height>=44 && b.left>=bounds.left && b.right<=bounds.right+1;})
    };
  })()`);
  for (const [name, valid] of Object.entries(checks)) check(`${label}: ${name}`, valid);
};
const screenshot = async (name, selector=root) => {
  // Keep the fixed nav outside the offscreen element capture after a touch scroll.
  await evaluate(`scrollTo({top:0,behavior:'instant'})`);
  const clip = await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left,y:r.top+scrollY,width:r.width,height:r.height,scale:1};})()`);
  const { data } = await send('Page.captureScreenshot', { format:'png', captureBeyondViewport:true, clip });
  writeFileSync(new URL(name, out), Buffer.from(data,'base64')); result.screenshots.push(name);
};

let browserError;
try {
  await send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await installInitialState(browser);
  for (const width of [1440,390]) {
    await prepareCapture(browser, '/urinary/', width);
    await selected(ids[0]);
    await staticView(`Initial ${width}px`);
    result.visibleWords[width] = await evaluate(counter);
    check(`${width}px: figure/panel layout`, await evaluate(`(() => {
      const a=document.querySelector('${root} .jm-anatomy').getBoundingClientRect(),p=document.querySelector('${root} .jm-panels').getBoundingClientRect();
      return ${width}===390 ? a.bottom<=p.top : a.right<=p.left && Math.abs(a.top-p.top)<2;
    })()`));
    check(`${width}px: no hidden overflow`, await evaluate(`(() => {document.documentElement.style.setProperty('overflow-x','visible','important');document.body.style.setProperty('overflow-x','visible','important');return document.documentElement.scrollWidth===${width};})()`));
    await screenshot(`journey-${width}.png`);
  }
  const inventory = await evaluate(`(() => {
    const source=${JSON.stringify(content)},r=document.querySelector('${root}'),c=JSON.parse(r.dataset.journeyConfig);
    const normal=s=>s.replace(/\\s+/g,' ').trim();
    const strip=s=>{const d=document.createElement('div');d.innerHTML=s;return normal(d.textContent);};
    return {
      mapping:c.stages.length===6 && c.stages.every((s,i)=>s.id!==source.journeys[0].steps[i].id && s.stepIds[0]===source.journeys[0].steps[i].id),
      paragraphs:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return normal(p.querySelector('details p').textContent)===strip(step.body) && p.querySelector('h4').textContent===step.title;}),
      stats:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return JSON.stringify([...p.querySelectorAll('.jm-stats > div')].map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})))===JSON.stringify(step.info);}),
      tags:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return JSON.stringify([...p.querySelectorAll('.jm-tags li')].map(e=>e.textContent))===JSON.stringify(step.tags);}),
      facts:document.querySelectorAll('.df-tile').length===source.facts.length && source.facts.every(f=>[...document.querySelectorAll('.df-tile')].some(e=>e.querySelector('h3').textContent===f.label && e.querySelector('strong').textContent===f.value && e.querySelector('p').textContent===f.description && (!f.source || (e.querySelector('a')?.textContent===f.source && e.querySelector('a')?.href===f.sourceUrl)))),
      onlyOne:document.querySelectorAll('[data-journey-config]').length===1 && !document.querySelector('[data-synced-config]'),
      playback:c.playback.mode==='play-once' && JSON.stringify(c.playback.order)===JSON.stringify(${JSON.stringify(ids)}),
      source:!!r.querySelector('.sl-source[href="https://www.ncbi.nlm.nih.gov/books/NBK554411/"]')
    };
  })()`);
  for (const [name, valid] of Object.entries(inventory)) check(`Content: ${name}`, valid);

  await send('Emulation.setDeviceMetricsOverride', { width:1440,height:900,deviceScaleFactor:1,mobile:false });
  await send('Emulation.setTouchEmulationEnabled', { enabled:false });
  for (const id of ids) { await click(marker(id)); await selected(id); check(`Mouse: ${id}`, true); }
  await click(marker(ids[0]));
  for (const id of ids.slice(1)) { await key('ArrowRight','ArrowRight',39); await selected(id); check(`Keyboard: ${id}`, true); }
  await key('ArrowDown','ArrowDown',40); await selected(ids[0]);
  await key('ArrowLeft','ArrowLeft',37); await selected(ids.at(-1));
  await key('Home','Home',36); await selected(ids[0]);
  await key('End','End',35); await selected(ids.at(-1));
  await key('Enter','Enter',13); await key(' ','Space',32); await selected(ids.at(-1));
  check('Keyboard wrap, Home, End, Enter and Space', true);
  check('Visible keyboard focus', await evaluate('parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3'));
  await click(`${root} [data-action="play"]`);
  await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='true'`);
  check('Illustrative timing is explicit while playing', await evaluate(`!document.querySelector('${root} [data-playback-note]').hidden && document.querySelector('${root} [data-playback-note]').textContent.includes('not real duration')`));
  for (const id of ids) {
    await waitFor(`document.querySelector('${root} [aria-selected="true"]').dataset.segment===${JSON.stringify(id)}`, 5000);
    await selected(id); check(`Play: ${id}`, true);
  }
  await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`, 5000);
  await delay(3200); await selected(ids.at(-1));
  check('Play stops at last station without wrapping or moving focus', await evaluate(`document.activeElement.dataset.action==='play'`));
  await click(`${root} [data-action="reset"]`); await selected(ids[0]);
  check('Reset retains focus', await evaluate(`document.activeElement.dataset.action==='reset'`));
  await click(`${root} [data-action="play"]`); await click(`${root} [data-action="play"]`);
  check('Stop ends playback', await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
  await click(`${root} [data-action="play"]`);
  await send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`);
  await click(marker('tune')); await selected('tune');
  await click(`${root} [data-action="play"]`); await delay(3200); await selected(ids[0]);
  check('Reduced motion stops playback and preserves manual selection', true);
  check('Reduced motion disables route transitions', await evaluate(`[...document.querySelectorAll('${root} [data-region]')].every(e=>getComputedStyle(e).transitionDuration==='0s')`));

  await send('Emulation.setDeviceMetricsOverride', {width:390,height:844,deviceScaleFactor:1,mobile:true});
  await send('Emulation.setTouchEmulationEnabled', {enabled:true});
  for (const id of ids) {
    await tap(marker(id)); await selected(id);
    await tap(`${root} [data-station-panel="${id}"] summary`);
    check(`Touch: ${id} selects and Read more opens`, await evaluate(`document.querySelector('[data-station-panel="${id}"] details').open`));
    await screenshot(`station-${id}-390.png`, `${root} [data-station-panel="${id}"]`);
  }
  await tap(`${root} [data-action="reset"]`);
  for (const hash of [...content.navAnchors.map(a=>a.href.slice(1)), 'test']) {
    await evaluate(`location.hash=${JSON.stringify(hash)}`); await delay(300);
    check(`Anchor #${hash}`, await evaluate(`Math.abs(document.getElementById(${JSON.stringify(hash)}).getBoundingClientRect().top)<150`));
  }
  check('Hero and nav locator remain', await evaluate(`!!document.querySelector('.hero .body-map[data-mode="highlight"]') && !!document.querySelector('.nav-locator .body-map')`));
  await tap('.flashcard');
  check('Flashcard flips and exposes ratings', await evaluate(`document.querySelector('.flashcard').classList.contains('flipped') && !document.querySelector('.fc-rate').hidden`));
  await tap('.qz-mode[data-mode="mcq"]'); await tap('.mcq-opt');
  check('Quiz answers and scores', await evaluate(`!!document.querySelector('.mcq-opt.is-correct') && !document.querySelector('.mcq-next').hidden`));

  await send('Emulation.setScriptExecutionDisabled', {value:true});
  await navigate('/urinary/');
  check('No JS: all six panels readable and controls hidden', await evaluate(`document.querySelectorAll('${root} .jm-panel:not([hidden])').length===6 && !document.querySelector('${root}').dataset.stageReady && document.querySelector('${root} .jm-controls').hidden`));
  await staticView('No JS 390px');
  check('No JS: heading visible', await evaluate(`getComputedStyle(document.querySelector('#journey .sec-title')).opacity==='1'`));
  for (const id of ids) {
    await click(marker(id));
    check(`No JS: ${id} links to its panel`, await evaluate(`location.hash==='#urinary-journey-panel-${id}'`));
    await click(`${root} [data-station-panel="${id}"] summary`);
    check(`No JS: ${id} full paragraph opens`, await evaluate(`document.querySelector('[data-station-panel="${id}"] details').open`));
  }
  check('No JS: no sideways scroll', await evaluate('document.documentElement.scrollWidth===390'));
  assert.deepEqual(browser.errors, [], 'No browser exceptions');
  writeFileSync(new URL('report.json', out), JSON.stringify(result,null,2));
  console.log(JSON.stringify({ passed:result.checks.length, visibleWords:result.visibleWords }));
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
