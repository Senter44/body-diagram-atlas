// ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/nervous-batch.mjs [loopback URL]
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { openBrowser, delay } from './browser-session.mjs';
import { installInitialState, prepareCapture } from './capture-state.mjs';

const base = process.argv[2] || 'http://127.0.0.1:4323';
const content = JSON.parse(readFileSync(new URL('../../src/content/systems/nervous.json', import.meta.url), 'utf8'));
const counter = readFileSync(new URL('./visible-words.js', import.meta.url), 'utf8');
const out = new URL('./out/nervous-batch/', import.meta.url);
mkdirSync(out, {recursive:true});
const browser = await openBrowser(base);
const {evaluate,send,navigate,click,tap,key,waitFor} = browser;
const root = '#nervous-journey';
const paths = {
  reflex:['stimulus','sensory','spinal','interneuron','motor','muscle'],
  conscious:['stimulus','sensory','spinal','brain','command','motor','muscle'],
};
const ids = [...new Set(Object.values(paths).flat())];
const marker = id => `${root} [data-segment="${id}"]`;
const branchButton = id => `${root} [data-branch-select="${id}"]`;
const result = {checks:[],visibleWords:{},screenshots:[]};
const check = (label,condition) => {assert.ok(condition,label);result.checks.push(label);};
const selected = async (id,branch) => {
  const state = await evaluate(`(() => {
    const r=document.querySelector('${root}'), s=JSON.parse(r.dataset.journeyConfig).stages.find(s=>s.id===${JSON.stringify(id)});
    return {
      selected:[...r.querySelectorAll('[aria-selected="true"]')].map(e=>e.dataset.segment),
      panels:[...r.querySelectorAll('[data-station-panel]:not([hidden])')].map(e=>e.dataset.stationPanel),
      tabs:[...r.querySelectorAll('[role="tab"][tabindex="0"]')].map(e=>e.dataset.segment),
      regions:[...r.querySelectorAll('[data-region].is-active')].map(e=>e.dataset.region).sort(),
      expected:s.regions.slice().sort(),branch:r.dataset.activeBranch,
      branches:[...r.querySelectorAll('[data-branch-select][aria-pressed="true"]')].map(e=>e.dataset.branchSelect)
    };
  })()`);
  for(const field of ['selected','panels','tabs']) assert.deepEqual(state[field],[id],`${field} matches ${id}`);
  assert.deepEqual(state.regions,state.expected,`regions match ${id}`);
  assert.equal(state.branch,branch);assert.deepEqual(state.branches,[branch]);
};
const staticView = async label => {
  const checks = await evaluate(`(() => {
    const r=document.querySelector('${root}'),svg=r.querySelector('.nervous-route'), config=JSON.parse(r.dataset.journeyConfig);
    const routes=[...svg.querySelectorAll('[data-route-edge]')], b=svg.getBoundingClientRect();
    const points=path=>Array.from({length:101},(_,i)=>path.getPointAtLength(path.getTotalLength()*i/100));
    const brain=svg.querySelector('[data-anatomy="brain"]').getBBox();
    const withinBrain=p=>p.x>=brain.x && p.x<=brain.x+brain.width && p.y>=brain.y && p.y<=brain.y+brain.height;
    const reflex=routes.filter(p=>p.dataset.pathway==='reflex'),conscious=routes.filter(p=>p.dataset.pathway==='conscious');
    const nodePoint={stimulus:[64,781],sensory:[95,660],spinal:[235,410],interneuron:[245,485],brain:[242,99],command:[280,260],motor:[265,570],muscle:[126,527]};
    const distance=(p,q)=>Math.hypot(p.x-q[0],p.y-q[1]);
    return {
      eightEdges:routes.length===8,
      opaqueArrows:routes.every(e=>getComputedStyle(e).opacity==='1' && getComputedStyle(e).markerEnd!=='none'),
      allDirections:routes.every(p=>{const [a,z]=p.dataset.routeEdge.split(' ');return distance(p.getPointAtLength(0),nodePoint[a])<25 && distance(p.getPointAtLength(p.getTotalLength()),nodePoint[z])<25;}),
      reflexBypassesBrain:reflex.length===2 && reflex.every(p=>points(p).every(point=>!withinBrain(point))),
      consciousVisitsBrain:conscious.some(p=>points(p).some(withinBrain)),
      branchesFollowDrawnEdges:config.playback.branches.every(branch=>branch.order.slice(1).every((id,i)=>routes.some(p=>p.dataset.routeEdge===branch.order[i]+' '+id))),
      forkAndRejoin:['split','rejoin'].every(id=>!!svg.querySelector('[data-junction="'+id+'"]')),
      parallelSignal:!!svg.querySelector('[data-route-edge="spinal brain"]') && svg.textContent.includes('In parallel') && r.querySelector('.jm-takeaway').textContent.includes('without a conscious decision'),
      distinctStyles:getComputedStyle(reflex[0]).strokeDasharray==='none' && getComputedStyle(conscious[0]).strokeDasharray!=='none',
      readableLabels:[...svg.querySelectorAll('text')].every(e=>parseFloat(getComputedStyle(e).fontSize)*svg.getScreenCTM().a>=14),
      labelBounds:[...svg.querySelectorAll('text')].every(e=>{const x=e.getBoundingClientRect();return x.left>=b.left && x.right<=b.right+1 && x.top>=b.top && x.bottom<=b.bottom;}),
      labelsClearOfMarkers:[...svg.querySelectorAll('text')].every(e=>{const a=e.getBoundingClientRect();return [...r.querySelectorAll('.jm-number')].every(m=>{const z=m.getBoundingClientRect();return a.right<=z.left || a.left>=z.right || a.bottom<=z.top || a.top>=z.bottom;});}),
      targets:[...r.querySelectorAll('.jm-marker')].every(e=>{const x=e.getBoundingClientRect();return x.width>=44 && x.height>=44 && x.left>=b.left && x.right<=b.right+1;}),
      noInventedReflexTime:!svg.textContent.match(/\\d[\\d–.~ ]*ms\\b/) && svg.textContent.includes('timing varies'),
      locator:JSON.stringify([...document.querySelectorAll('#neuron .scale-locator strong')].map(e=>e.textContent))===JSON.stringify(['Body','Nerve','Neuron']) && [...document.querySelectorAll('#neuron .scale-locator li span')].slice(1).every(e=>e.textContent.includes('Magnified')),
      separateTeachingFigures:!!document.querySelector('#neuron .cross-section') && !!document.querySelector('#action-potential .ap-chart'),
      actionPotentialLabels:[...document.querySelectorAll('.ap-chart svg text')].every(e=>parseFloat(getComputedStyle(e).fontSize)*e.ownerSVGElement.getScreenCTM().a>=14),
      proportionalVoltageAxis:(() => {const ticks=[...document.querySelectorAll('.ap-chart [data-voltage]')].map(e=>({v:Number(e.dataset.voltage),y:Number(e.getAttribute('y'))}));return ticks.length===4 && ticks.slice(1).every((t,i)=>Math.abs((t.y-ticks[i].y)/(ticks[i].v-t.v)-1.5)<.001);})(),
    };
  })()`);
  for(const [name,valid] of Object.entries(checks)) check(`${label}: ${name}`,valid);
};
const screenshot = async (name,selector=root) => {
  await evaluate(`scrollTo({top:0,behavior:'instant'})`);
  const clip=await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left,y:r.top+scrollY,width:r.width,height:r.height,scale:1};})()`);
  const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
  writeFileSync(new URL(name,out),Buffer.from(data,'base64'));result.screenshots.push(name);
};
let browserError;
try {
  await installInitialState(browser);
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  for(const width of [1440,390]) {
    await prepareCapture(browser,'/nervous/',width);
    await selected('stimulus','reflex');await staticView(`Initial ${width}px`);
    result.visibleWords[width]=await evaluate(counter);
    check(`${width}px layout`,await evaluate(`(() => {const a=document.querySelector('${root} .jm-anatomy').getBoundingClientRect(),p=document.querySelector('${root} .jm-panels').getBoundingClientRect();return ${width}===390 ? a.bottom<=p.top : a.right<=p.left && Math.abs(a.top-p.top)<2;})()`));
    check(`${width}px no clipped overflow`,await evaluate(`(() => {document.documentElement.style.setProperty('overflow-x','visible','important');document.body.style.setProperty('overflow-x','visible','important');return document.documentElement.scrollWidth===${width};})()`));
    await screenshot(`journey-${width}.png`);
    await screenshot(`neuron-${width}.png`,'#neuron');await screenshot(`action-potential-${width}.png`,'#action-potential');
  }
  const inventory=await evaluate(`(() => {
    const source=${JSON.stringify(content)},r=document.querySelector('${root}'),c=JSON.parse(r.dataset.journeyConfig);
    const normal=s=>s.replace(/\\s+/g,' ').trim(),strip=s=>{const d=document.createElement('div');d.innerHTML=s;return normal(d.textContent);};
    return {
      mapping:c.stages.length===8 && c.stages.flatMap(s=>s.stepIds).length===5 && c.stages.filter(s=>s.mechanismId).length===3,
      paragraphs:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return normal(p.querySelector('details p').textContent)===strip(step.body) && p.querySelector('h4').textContent===step.title;}),
      stats:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return JSON.stringify([...p.querySelectorAll('.jm-stats > div')].map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})))===JSON.stringify(step.info);}),
      tags:source.journeys[0].steps.every(step=>{const s=c.stages.find(s=>s.stepIds.includes(step.id)),p=r.querySelector('[data-station-panel="'+s.id+'"]');return JSON.stringify([...p.querySelectorAll('.jm-tags li')].map(e=>e.textContent))===JSON.stringify(step.tags);}),
      facts:document.querySelectorAll('.df-tile').length===source.facts.length && source.facts.every(f=>[...document.querySelectorAll('.df-tile')].some(e=>e.querySelector('h3').textContent===f.label && e.querySelector('strong').textContent===f.value && e.querySelector('p').textContent===f.description && (!f.source || (e.querySelector('a')?.textContent===f.source && e.querySelector('a')?.href===f.sourceUrl)))),
      onlyOne:document.querySelectorAll('[data-journey-config]').length===1 && !document.querySelector('[data-synced-config]'),
      originalCorrections:source.journeys[0].steps[0].body.includes('other senses take different paths') && r.textContent.includes('without this initial thalamic relay') && r.textContent.includes('Timing depends on the stimulus and pathway'),
      explicitBranchOrder:c.playback.mode==='play-once' && c.playback.branches.every(b=>JSON.stringify(b.order)===JSON.stringify(${JSON.stringify(paths)}[b.id])),
      timingProvenance:[...r.querySelectorAll('.jm-stats > div')].filter(e=>/\\bms\\b/.test(e.textContent)).every(e=>!!e.closest('.jm-panel').querySelector('.jm-reference')),
      unresolvedTimingExplicit:r.querySelector('[data-station-panel="stimulus"] .jm-reference').textContent.includes('Sensory transduction · OpenStax'),
      reactionQualification:document.querySelector('#journey .df-tile:last-child').textContent.includes('Reflex timing varies with the stimulus and pathway.'),
    };
  })()`);
  for(const [name,valid] of Object.entries(inventory)) check(`Content: ${name}`,valid);
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setTouchEmulationEnabled',{enabled:false});
  for(const [branch,order] of Object.entries(paths)) {
    await click(branchButton(branch));await selected('stimulus',branch);
    for(const id of order) {await click(marker(id));await selected(id,branch);check(`Click ${branch}/${id}`,true);}
    await key('Home','Home',36);await selected('stimulus',branch);check(`Keyboard ${branch}/stimulus`,true);
    for(const id of order.slice(1)) {await key('ArrowRight','ArrowRight',39);await selected(id,branch);check(`Keyboard ${branch}/${id}`,true);}
    await key('ArrowDown','ArrowDown',40);await selected('stimulus',branch);
    await key('ArrowLeft','ArrowLeft',37);await selected('muscle',branch);
    await key('Home','Home',36);await key('End','End',35);await selected('muscle',branch);
    await key('Enter','Enter',13);await key(' ','Space',32);await selected('muscle',branch);
    check(`Keyboard ${branch} wrap, Home, End, Enter, Space and focus`,await evaluate('parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3'));
    await click(`${root} [data-action="play"]`);
    check(`${branch} illustrative timing note`,await evaluate(`!document.querySelector('${root} [data-playback-note]').hidden`));
    for(const id of order) {await waitFor(`document.querySelector('${root} [aria-selected="true"]').dataset.segment===${JSON.stringify(id)}`,4000);await selected(id,branch);check(`Play ${branch}/${id}`,true);}
    await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`,4000);
    await delay(2100);await selected('muscle',branch);
    check(`${branch} stops without looping or moving focus`,await evaluate(`document.activeElement.dataset.action==='play'`));
    await click(`${root} [data-action="reset"]`);await selected('stimulus',branch);
    check(`${branch} Reset retains focus and branch`,await evaluate(`document.activeElement.dataset.action==='reset'`));
  }
  await click(branchButton('reflex'));await key('ArrowRight','ArrowRight',39);await selected('stimulus','conscious');
  await key('Home','Home',36);await selected('stimulus','reflex');
  await key('End','End',35);await selected('stimulus','conscious');
  await key('ArrowRight','ArrowRight',39);await selected('stimulus','reflex');
  check('Branch selectors work with keyboard and wrap',await evaluate(`document.activeElement.dataset.branchSelect==='reflex'`));
  await click(marker('brain'));await selected('brain','conscious');
  await click(marker('spinal'));await selected('spinal','conscious');
  await click(marker('interneuron'));await selected('interneuron','reflex');
  check('Exclusive stations choose their branch; shared stations retain it',true);
  await click(`${root} [data-action="play"]`);await click(branchButton('conscious'));
  check('Switching branches stops playback',await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
  await click(`${root} [data-action="play"]`);await click(`${root} [data-action="play"]`);
  check('Stop ends playback',await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
  await click(`${root} [data-action="play"]`);
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`);
  for(const branch of Object.keys(paths)) {
    await click(branchButton(branch));await click(marker('muscle'));await selected('muscle',branch);
    await click(`${root} [data-action="play"]`);await delay(2200);await selected('stimulus',branch);
    check(`${branch} reduced motion preserves manual selection without autoplay`,true);
  }
  check('Reduced motion removes transitions',await evaluate(`[...document.querySelectorAll('${root} [data-region],${root} [data-branch-path]')].every(e=>getComputedStyle(e).transitionDuration==='0s')`));
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true});
  for(const [branch,order] of Object.entries(paths)) {
    await tap(branchButton(branch));
    for(const id of order) {await tap(marker(id));await selected(id,branch);check(`Touch ${branch}/${id}`,true);}
  }
  for(const id of ids) {
    await tap(marker(id));await tap(`${root} [data-station-panel="${id}"] summary`);
    check(`Touch Read more ${id}`,await evaluate(`document.querySelector('[data-station-panel="${id}"] details').open`));
  }
  for(const hash of [...content.navAnchors.map(a=>a.href.slice(1)),'test','action-potential']) {
    await evaluate(`location.hash=${JSON.stringify(hash)}`);await delay(300);
    check(`Anchor #${hash}`,await evaluate(`Math.abs(document.getElementById(${JSON.stringify(hash)}).getBoundingClientRect().top)<150`));
  }
  check('Body map and nav locator',await evaluate(`!!document.querySelector('.hero .body-map[data-mode="highlight"]') && !!document.querySelector('.nav-locator .body-map')`));
  await tap('.flashcard');check('Flashcards work',await evaluate(`document.querySelector('.flashcard').classList.contains('flipped') && !document.querySelector('.fc-rate').hidden`));
  await tap('.qz-mode[data-mode="mcq"]');await tap('.mcq-opt');check('Quiz works',await evaluate(`!!document.querySelector('.mcq-opt.is-correct') && !document.querySelector('.mcq-next').hidden`));
  await send('Emulation.setScriptExecutionDisabled',{value:true});await navigate('/nervous/');
  check('No JS: all panels and native links',await evaluate(`document.querySelectorAll('${root} .jm-panel:not([hidden])').length===8 && !document.querySelector('${root}').dataset.stageReady && document.querySelector('${root} .jm-controls').hidden`));
  await staticView('No JS 390px');
  for(const id of ids) {
    await click(marker(id));check(`No JS link ${id}`,await evaluate(`location.hash==='#nervous-journey-panel-${id}'`));
    await click(`${root} [data-station-panel="${id}"] summary`);check(`No JS Read more ${id}`,await evaluate(`document.querySelector('[data-station-panel="${id}"] details').open`));
  }
  check('No JS: all headings visible',await evaluate(`[...document.querySelectorAll('.sec-title')].every(e=>getComputedStyle(e).opacity==='1')`));
  check('No JS: no horizontal scroll',await evaluate('document.documentElement.scrollWidth===390'));
  assert.deepEqual(browser.errors,[],'No browser exceptions');
  writeFileSync(new URL('report.json',out),JSON.stringify(result,null,2));
  console.log(JSON.stringify({passed:result.checks.length,visibleWords:result.visibleWords}));
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
