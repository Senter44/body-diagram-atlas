// Dependency-free browser regression: run after build, one suite at a time.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openBrowser, delay } from './browser-session.mjs';
import { cardiacPhases, cardiacState, phaseAt, ecgBaseline, traceX } from '../../src/data/cardiac-cycle.ts';

const base = process.argv[2] || 'http://127.0.0.1:4323';
const browser = await openBrowser(base);
let browserError;
const { evaluate, send, navigate, click, key, waitFor } = browser;
const root = '#cardiac-monitor';
const ids = ['p', 'pr', 'qrs', 'st', 't', 'tp'];
const out = new URL('./out/cardiac-monitor/', import.meta.url);
mkdirSync(out, { recursive: true });
const checks = [];
const fontLoads = [];
let screenshots = 0;
const check = (name, valid) => { assert.ok(valid, name); checks.push(name); };
const assertFonts = async (mode, evaluateFaces = evaluate) => {
  const faces = await evaluateFaces(`Array.from(document.fonts, f=>({family:f.family.replaceAll('"','').replaceAll("'",''),weight:f.weight,status:f.status})).filter(f=>['DM Sans','DM Mono'].includes(f.family))`);
  for (const family of ['DM Sans','DM Mono']) {
    check(`${mode}: ${family} has a loaded font face`, faces.some(f=>f.family===family && f.status==='loaded'));
  }
  fontLoads.push({mode,faces:faces.filter(f=>f.status==='loaded')});
};
const checkGeometry = async (target, width, context) => {
  const geometry = await target.evaluate(`(() => {
    const r=document.querySelector('${root}'), texts=[...r.querySelectorAll('svg text')];
    const small=texts.filter(t=>{const m=t.getScreenCTM();return parseFloat(getComputedStyle(t).fontSize)*Math.min(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d))<14;}).map(t=>t.textContent);
    const overlaps=[];
    for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++) {
      const a=texts[i].getBoundingClientRect(),b=texts[j].getBoundingClientRect();
      if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1) overlaps.push([texts[i].textContent,texts[j].textContent]);
    }
    const clipped=texts.filter(t=>{const b=t.getBoundingClientRect(),s=t.ownerSVGElement.getBoundingClientRect();return b.left<s.left-1 || b.right>s.right+1 || b.top<s.top-1 || b.bottom>s.bottom+1;}).map(t=>t.textContent);
    document.documentElement.style.overflowX='visible';document.body.style.overflowX='visible';
    const outside=[...r.querySelectorAll('*')].filter(e=>{const b=e.getBoundingClientRect();return b.width && (b.left<0 || b.right>document.documentElement.clientWidth+1);}).map(e=>e.tagName);
    return {small,overlaps,clipped,outside,width:document.documentElement.scrollWidth};
  })()`);
  assert.deepEqual(geometry, {small:[],overlaps:[],clipped:[],outside:[],width}, `${context}: label sizes, intersections and unclipped bounds`);
  check(`${context}: labels >=14px, no overlaps or horizontal overflow`, true);
  check(`${context}: ECG labels stay close to their brackets or leaders`,await target.evaluate(`[...document.querySelectorAll('[data-label-row]')].every(g=>{
    const text=g.querySelector('text').getBoundingClientRect(),leader=g.querySelector('[data-label-leader]').getBoundingClientRect();
    const gap=g.dataset.labelRow==='lower'?text.top-leader.bottom:leader.top-text.bottom;
    return gap>=0 && gap<=14;
  })`));
};
const state = () => evaluate(`(() => {
  const r=document.querySelector('${root}');
  return {phase:r.dataset.phase,playing:r.dataset.playing,running:r.dataset.running,
    time:Number(r.dataset.cycleTime),av:r.dataset.av,sl:r.dataset.semilunar,
    text:r.querySelector('[data-phase-description]').textContent,
    heart:r.querySelector('[data-heart]').dataset.phase,
    active:[...r.querySelectorAll('[data-phase-select][aria-pressed="true"]')].map(e=>e.dataset.phaseSelect)};
})()`);
const selected = async id => {
  const s = await state();
  assert.equal(s.phase, id); assert.equal(s.heart, id);
  assert.deepEqual(s.active, [id]); assert.equal(s.playing, 'false');
  const av = ['p','pr','tp'].includes(id) ? 'open' : 'closed';
  assert.equal(s.av, av, `${id}: AV valve state`);
  assert.equal(s.sl, id === 'st' ? 'open' : 'closed', `${id}: semilunar state`);
  assert.ok(s.text.length > 30);
  assert.ok(await evaluate(`(() => {
    const r=document.querySelector('${root}');
    return [...r.querySelectorAll('[data-valve]')].every(v=>v.dataset.state===(v.dataset.kind==='av'?r.dataset.av:r.dataset.semilunar)
      && [...v.querySelectorAll('[data-leaf]')].every(leaf=>{const m=new DOMMatrix(getComputedStyle(leaf).transform);return v.dataset.state==='open'?Math.abs(m.b)>.8:Math.abs(m.b)<.01}))
      && [...r.querySelectorAll('[data-flow-particle]')].every(p=>!Number(p.style.opacity) || !p.dataset.gate || r.dataset[p.dataset.gate]==='open');
  })()`), `${id}: rendered valve leaves and flowing particles agree`);
  const rendered=await evaluate(`({atria:new DOMMatrix(getComputedStyle(document.querySelector('.cm-atrial-cavity')).transform).a,ventricles:new DOMMatrix(getComputedStyle(document.querySelector('.cm-ventricular-cavity')).transform).a,wall:Number(document.querySelector('[data-wall="ventricles"]').style.opacity)})`);
  const expected=cardiacState(s.time);
  assert.ok(Math.abs(rendered.atria-Math.cbrt(expected.atrialVolume))<.00001,`${id}: atrial cavity follows its volume`);
  assert.ok(Math.abs(rendered.ventricles-Math.cbrt(expected.ventricularVolume))<.00001,`${id}: ventricular cavity follows its volume`);
  assert.ok(Math.abs(rendered.wall-expected.ventricularSqueeze*.7)<.00001,`${id}: wall intensity is independent of cavity size`);
  if(id==='qrs') assert.equal(rendered.ventricles,1,'QRS: isovolumetric contraction retains full cavity');
  if(id==='tp') assert.ok(rendered.ventricles<1 && rendered.wall===0,'TP: relaxed ventricles are still filling');
  assert.equal(await evaluate(`document.querySelector('[data-announcement]').textContent`),`${expected.phase.label}. ${expected.phase.description}`);
};
const screenshot = async name => {
  await evaluate(`window.scrollTo({top:0,behavior:'instant'})`);
  const clip = await evaluate(`(() => {const r=document.querySelector('${root}').getBoundingClientRect();return {x:r.x,y:r.y+scrollY,width:r.width,height:r.height,scale:1};})()`);
  const { data } = await send('Page.captureScreenshot', { format:'png',captureBeyondViewport:true,clip });
  writeFileSync(new URL(name, out), Buffer.from(data, 'base64'));
  screenshots++;
  if(!name.includes('no-js')) {
    const detail=await evaluate(`(() => {const r=document.querySelector('${root}').getBoundingClientRect(),screen=document.querySelector('.cm-screen').getBoundingClientRect(),heart=document.querySelector('[data-heart]').getBoundingClientRect();return {x:r.x,y:screen.y+scrollY,width:r.width,height:heart.bottom-screen.top,scale:1};})()`);
    const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:detail});
    writeFileSync(new URL('detail-'+name,out),Buffer.from(shot.data,'base64'));
    screenshots++;
  }
};

try {
  check('Phase timing fills one beat, with PR including P',cardiacPhases[0].start===0 && cardiacPhases.at(-1).end===1000 && cardiacPhases.every((p,i)=>i===0 || p.start===cardiacPhases[i-1].end) && cardiacPhases[1].end>=120 && cardiacPhases[1].end<=200);
  check('Electrical activation precedes both atrial and ventricular squeezing',cardiacState(15).signal==='atria' && cardiacState(15).atrialSqueeze===0 && cardiacState(65).atrialSqueeze>0 && cardiacState(195).signal==='ventricles' && cardiacState(195).ventricularSqueeze===0 && cardiacState(250).ventricularSqueeze>0);
  check('Both isovolumetric moments close all four valves', [250,540].every(t=>!cardiacState(t).avOpen && !cardiacState(t).semilunarOpen));
  check('Ejection continues into early T, then S2 precedes passive filling',cardiacState(440).semilunarOpen && cardiacState(540).sound.includes('2nd') && cardiacState(760).avOpen && !cardiacState(760).semilunarOpen);
  check('AV and semilunar valves are never open together',Array.from({length:1000},(_,t)=>cardiacState(t)).every(s=>!(s.avOpen && s.semilunarOpen)));
  const volumes=(start,end,key)=>Array.from({length:end-start+1},(_,i)=>cardiacState(start+i)[key]);
  const monotone=(values,direction)=>values.every((v,i)=>i===0 || direction*(v-values[i-1])>=-1e-12) && direction*(values.at(-1)-values[0])>0;
  check('Both isovolumetric intervals hold ventricular volume while wall intensity changes',[ [230,279],[520,559] ].every(([a,b])=>new Set(volumes(a,b,'ventricularVolume')).size===1 && cardiacState(a).ventricularSqueeze!==cardiacState(b).ventricularSqueeze));
  check('Ejection decreases volume through ST and early T',monotone(volumes(280,520,'ventricularVolume'),-1));
  check('Passive TP filling increases volume and late P/PR adds a smaller atrial boost',monotone(volumes(560,999,'ventricularVolume'),1) && monotone(volumes(40,180,'ventricularVolume'),1) && cardiacState(180).ventricularVolume-cardiacState(40).ventricularVolume<cardiacState(999).ventricularVolume-cardiacState(560).ventricularVolume);
  check('Atria empty in late P/PR and refill during ventricular systole',monotone(volumes(40,180,'atrialVolume'),-1) && monotone(volumes(180,560,'atrialVolume'),1));
  check('Volumes remain continuous at every valve transition and beat wrap',[40,180,230,280,520,560,1000].every(t=>['atrialVolume','ventricularVolume'].every(k=>Math.abs(cardiacState(t-.001)[k]-cardiacState(t%1000)[k])<.00001)));
  await send('Emulation.setDeviceMetricsOverride', { width:1440,height:900,deviceScaleFactor:1,mobile:false });
  await navigate('/circulatory/');
  await assertFonts('Interactive');
  check('Exactly one replacement cardiac monitor', await evaluate(`document.querySelectorAll('${root}').length===1 && !document.querySelector('#ecg [data-synced-config]')`));
  await waitFor(`document.querySelector('${root}').dataset.ready==='true'`);
  await evaluate(`document.querySelector('${root}').scrollIntoView({block:'start',behavior:'instant'})`);
  await waitFor(`document.querySelector('${root}').dataset.running==='true'`);
  check('Auto-play uses the default half speed', await evaluate(`document.querySelector('${root} [data-speed]').value==='0.5'`));
  const moving=await evaluate(`({head:document.querySelector('[data-write-head]').style.transform,clip:document.querySelector('[data-trace-current]').style.clipPath,blood:document.querySelector('[data-flow-particle]').style.transform})`);
  await delay(120);
  check('The write head, erase mask and blood particles move together',await evaluate(`document.querySelector('[data-write-head]').style.transform!==${JSON.stringify(moving.head)} && document.querySelector('[data-trace-current]').style.clipPath!==${JSON.stringify(moving.clip)} && document.querySelector('[data-flow-particle]').style.transform!==${JSON.stringify(moving.blood)}`));
  await click(`${root} [data-action="play"]`);
  const paused = await state(); await delay(180);
  check('Pause freezes the shared timeline', (await state()).time === paused.time);
  await click(`${root} [data-action="reset"]`); await selected('p');
  check('Reset returns to the start and keeps focus', (await state()).time === 0 && await evaluate(`document.activeElement.dataset.action==='reset'`));
  check('Forward-only routes enter/leave their matching chamber; blue and red stay separate',await evaluate(`(() => {
    const r=document.querySelector('${root}'),route=id=>r.querySelector('[data-flow-route="'+id+'"]');
    const end=(id,last=false)=>{const p=route(id);return p.getPointAtLength(last?p.getTotalLength():0)};
    const inside=(id,chamber,last)=>{const p=end(id,last),b=r.querySelector('[data-chamber="'+chamber+'"]').getBBox();return p.x>=b.x && p.x<=b.x+b.width && p.y>=b.y && p.y<=b.y+b.height};
    return inside('svc','ra',true) && inside('ivc','ra',true) && inside('veins-upper','la',true) && inside('veins-lower','la',true)
      && inside('tricuspid','ra',false) && inside('tricuspid','rv',true) && inside('mitral','la',false) && inside('mitral','lv',true)
      && inside('pulmonary','rv',false) && inside('aorta','lv',false)
      && end('svc').y<end('svc',true).y && end('ivc').y>end('ivc',true).y && end('veins-upper').x>end('veins-upper',true).x
      && ['pulmonary','aorta'].every(id=>end(id).y>end(id,true).y)
      && [...r.querySelectorAll('[data-flow-particle]')].every(p=>p.dataset.blood===(['svc','ivc','tricuspid','pulmonary','pulmonary-right','pulmonary-left'].includes(p.dataset.flowParticle)?'poor':'rich'));
  })()`));
  check('Pulmonary trunk, valve and both branches connect anteriorly on the patient left, beneath the arch',await evaluate(`(() => {
    const r=document.querySelector('${root}'),route=id=>r.querySelector('[data-flow-route="'+id+'"]'),vessel=id=>r.querySelector('[data-vessel="'+id+'"]');
    const end=(p,last=false)=>p.getPointAtLength(last?p.getTotalLength():0),near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<.1;
    const front=(a,b)=>Boolean(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);
    const trunk=route('pulmonary'),fork=end(trunk,true),aorta=vessel('ascending-aorta'),arch=vessel('aortic-arch');
    const valve=r.querySelector('[data-valve="pulmonary"]').transform.baseVal.consolidate().matrix;
    const trunkPoints=Array.from({length:600},(_,i)=>trunk.getPointAtLength(trunk.getTotalLength()*i/599));
    const arc=Array.from({length:200},(_,i)=>route('aorta').getPointAtLength(route('aorta').getTotalLength()*i/199)).filter(p=>p.y<fork.y);
    return near(fork,end(route('pulmonary-right'))) && near(fork,end(route('pulmonary-left')))
      && end(route('pulmonary-right'),true).x<fork.x && end(route('pulmonary-left'),true).x>fork.x
      && fork.x>end(aorta).x && arc.some(p=>Math.abs(p.x-fork.x)<5 && p.y<fork.y)
      && trunkPoints.some(p=>Math.hypot(p.x-valve.e,p.y-valve.f)<4)
      && front(vessel('right-pa'),aorta) && front(aorta,vessel('pulmonary-trunk'))
      && front(vessel('aortic-root'),vessel('pulmonary-trunk')) && front(vessel('pulmonary-trunk'),arch) && front(vessel('left-pa'),arch)
      && ['aorta','pulmonary-right','pulmonary-left'].every(id=>{const mask=route(id).parentElement.getAttribute('mask'),node=document.getElementById(mask?.slice(5,-1));return node?.id.endsWith('cm-flow-mask-'+id) && node.querySelector('path[stroke="black"]');});
  })()`));
  check('Ventricular outflows pass their own semilunar valves and bypass closed AV valves geometrically',await evaluate(`(() => {
    const r=document.querySelector('${root}');
    return ['pulmonary','aorta'].every(id=>{
      const p=r.querySelector('[data-flow-route="'+id+'"]'),points=Array.from({length:400},(_,i)=>p.getPointAtLength(p.getTotalLength()*i/399));
      const semilunar=r.querySelector('[data-valve="'+(id==='aorta'?'aortic':id)+'"]').transform.baseVal.consolidate().matrix;
      return points.some(q=>Math.hypot(q.x-semilunar.e,q.y-semilunar.f)<4) && [...r.querySelectorAll('[data-valve][data-kind="av"]')].every(v=>{const m=v.transform.baseVal.consolidate().matrix;return points.every(q=>Math.abs(q.y-m.f)>4 || Math.abs(q.x-m.e)>18)});
    });
  })()`));
  const landmarks=await evaluate(`(() => {
    const path=document.querySelector('[data-ecg-path]');
    const y=x=>{let a=0,b=path.getTotalLength();for(let i=0;i<40;i++){const m=(a+b)/2;if(path.getPointAtLength(m).x<x)a=m;else b=m;}return path.getPointAtLength((a+b)/2).y;};
    return [0,400].map(offset=>({
      boundaries:[0,80,180,280,400,560,1000].map(t=>y(offset+t*.4)),
      flat:[90,130,170,285,340,395,570,760,990].map(t=>y(offset+t*.4)),
      waves:[40,199,231,261,270,480].map(t=>y(offset+t*.4))
    }));
  })()`);
  check('Every ECG boundary meets baseline in both beats; PR, ST and TP stay flat',landmarks.every(b=>[...b.boundaries,...b.flat].every(y=>Math.abs(y-ecgBaseline)<.02)));
  check('P, Q/R/S and T occupy their own phases; QRS returns at 280 ms, not 248 ms',landmarks.every(({waves:[p,q,r,s,lateS,t]})=>p<ecgBaseline && q>ecgBaseline && r<110 && s>190 && lateS>ecgBaseline+1 && t<ecgBaseline) && [40,199,231,261,270,480].map(t=>phaseAt(t).id).join(',')==='p,qrs,qrs,qrs,qrs,t');
  check('Wave labels share an upper row and PR/ST share a baseline bracket row',await evaluate(`(() => {
    const row=name=>[...document.querySelectorAll('[data-label-row="'+name+'"]')];
    return row('upper').length===4 && row('lower').length===2 && ['upper','lower'].every(name=>new Set(row(name).map(g=>g.querySelector('text').getAttribute('y'))).size===1)
      && row('lower').every(g=>{const b=g.querySelector('[data-label-leader]').getBBox();return b.y>=175 && b.y-175<=20 && b.height<=25;})
      && row('upper').every(g=>g.querySelector('[data-label-leader]') && g.querySelector('text').getAttribute('y')==='78');
  })()`));
  const prBracket=await evaluate(`(() => {
    const g=document.querySelector('[data-phase-label="pr"]'),b=g.querySelector('[data-label-leader]').getBBox();
    return {start:b.x,end:b.x+b.width,center:Number(g.querySelector('text').getAttribute('x'))};
  })()`);
  const pOnset=400+traceX(cardiacPhases[0].start),qrsOnset=400+traceX(cardiacPhases[2].start);
  check('Second-beat PR bracket spans P onset to QRS onset within 2 SVG units, with a centered label',
    Math.abs(prBracket.start-pOnset)<=2 && Math.abs(prBracket.end-qrsOnset)<=2 && Math.abs(prBracket.center-(pOnset+qrsOnset)/2)<=2);
  await evaluate(`document.querySelector('${root} [data-phase-select="pr"]').click()`); await delay(400);
  check('PR readout agrees with the card: no duplicated description, segment named, nothing contradicting P onset to QRS onset',await evaluate(`(()=>{const r=document.querySelector('${root}');const d=r.querySelector('[data-phase-description]');const a=r.querySelector('[data-phase-action]').textContent;return r.dataset.phase==='pr' && d.hidden && a.includes('PR segment') && !/includes P|starts at the end of P/.test(a) && r.querySelector('[data-phase-card="pr"]').textContent.includes('P onset to QRS onset');})()`));
  check('PR card defines the interval endpoints while retaining its duration and AV-delay phase',await evaluate(`document.querySelector('[data-phase-card="pr"]').textContent.includes('P onset to QRS onset') && document.querySelector('[data-phase-card="pr"]').textContent.includes('120–200 ms')`) && cardiacPhases[1].start===80 && cardiacPhases[1].end===180);
  await evaluate(`(() => {const s=document.querySelector('[data-speed]');s.value='1';s.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await click(`${root} [data-action="reset"]`);
  await evaluate(`(() => {
    window.__cmSamples=[];window.__cmAnnouncements=0;
    const r=document.querySelector('${root}');
    window.__cmLiveObserver=new MutationObserver(records=>window.__cmAnnouncements+=records.length);
    window.__cmLiveObserver.observe(r.querySelector('[data-announcement]'),{childList:true,subtree:true,characterData:true});
    window.__cmTimelineObserver=new MutationObserver(()=>{
      if(r.dataset.running!=='true')return;
      const matrix=new DOMMatrix(getComputedStyle(r.querySelector('[data-write-head]')).transform);
      window.__cmSamples.push({time:Number(r.dataset.cycleTime),phase:r.dataset.phase,heart:r.querySelector('[data-heart]').dataset.phase,
        card:r.querySelector('[data-phase-card][data-active="true"]').dataset.phaseCard,
        marker:r.querySelector('[data-phase-select][data-active="true"]').dataset.phaseSelect,
        title:r.querySelector('[data-phase-title]').textContent,x:matrix.e,y:matrix.f,
        volume:Number(r.dataset.ventricularVolume),scale:new DOMMatrix(getComputedStyle(r.querySelector('.cm-ventricular-cavity')).transform).a,
        wall:Number(r.querySelector('[data-wall="ventricles"]').style.opacity),av:r.dataset.av,sl:r.dataset.semilunar});
    });
    window.__cmTimelineObserver.observe(r,{attributes:true,attributeFilter:['data-cycle-time']});
  })()`);
  await click(`${root} [data-action="play"]`);await delay(2250);await click(`${root} [data-action="play"]`);
  const playback=await evaluate(`(() => {window.__cmLiveObserver.disconnect();window.__cmTimelineObserver.disconnect();return {samples:window.__cmSamples,announcements:window.__cmAnnouncements};})()`);
  check('Autoplay updates visible narration through every phase without any live announcement',playback.announcements===0 && new Set(playback.samples.map(s=>s.title)).size===6);
  check('Write head, phase marker, highlighted card and heart share the phase at every sampled frame',playback.samples.length>40 && playback.samples.every(s=>{const p=phaseAt(s.time);return [s.phase,s.heart,s.card,s.marker].every(id=>id===p.id) && s.title===p.label && Math.abs(s.x%400-traceX(s.time))<.01;}));
  check('Rendered cavities hold at both isovolumetric moments despite changing wall intensity',[[230,279],[520,559]].every(([a,b])=>{const samples=playback.samples.filter(s=>s.time>=a && s.time<=b);return samples.length>=2 && new Set(samples.map(s=>s.scale)).size===1 && new Set(samples.map(s=>s.wall)).size>1 && samples.every(s=>s.av==='closed' && s.sl==='closed');}));
  check('Rendered cavities empty during ejection and expand during filling',[[280,520,-1],[560,999,1]].every(([a,b,direction])=>{const samples=playback.samples.filter(s=>s.time>=a && s.time<=b).sort((x,y)=>x.time-y.time);return samples.length>3 && monotone(samples.map(s=>s.scale),direction) && samples.every(s=>Math.abs(s.scale-Math.cbrt(s.volume))<.00001);}));
  await click(`${root} [data-phase-select="p"]`);
  const beforePreview=await evaluate(`document.querySelector('[data-announcement]').textContent`);
  const previewPoint=await browser.point(`${root} [data-phase-select="tp"]`);
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',...previewPoint});
  check('Hover previews heart, trace marker, card and narration without selecting or announcing',await evaluate(`document.querySelector('${root}').dataset.phase==='tp' && document.querySelector('[data-heart]').dataset.phase==='tp' && document.querySelector('[data-phase-card="tp"]').dataset.active==='true' && document.querySelector('[data-phase-select="tp"]').dataset.active==='true' && document.querySelector('[data-phase-select="p"]').getAttribute('aria-pressed')==='true' && document.querySelector('[data-phase-title]').textContent==='TP interval' && document.querySelector('[data-announcement]').textContent===${JSON.stringify(beforePreview)}`));
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});await selected('p');
  check('Leaving hover restores selected phase, volume and narration',true);
  const texts = new Set();
  for (const width of [320,375,376,390,701,768,1024,1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width,height:900,deviceScaleFactor:1,mobile:width<600 });
    for (const id of ids) {
      await click(`${root} [data-phase-select="${id}"]`); await selected(id);
      texts.add((await state()).text);
      check(`${width}px: phase strip ${id} selects synchronized trace, card, heart and valves`, await evaluate(`document.querySelector('[data-phase-card="${id}"]').dataset.active==='true' && document.querySelector('[data-phase-label="${id}"]').dataset.active==='true'`));
      await screenshot(`${width}-${id}.png`);
      check(`${width}px: ${id} trace label and complete card remain noninteractive`,await evaluate(`['[data-phase-label="${id}"]','[data-phase-card="${id}"]'].every(s=>{const e=document.querySelector(s);return !e.matches('a,button,[role="button"],[tabindex]') && e.textContent.length>0})`));
      await checkGeometry(browser,width,`${width}px ${id}`);
    }
  }
  check('Each manual phase has distinct polite narration, separate from the visible readout', texts.size===6 && await evaluate(`document.querySelectorAll('${root} [aria-live="polite"]').length===1 && !document.querySelector('[data-announcement]').contains(document.querySelector('[data-phase-description]')) && !document.querySelector('.cm-readout').hasAttribute('aria-live')`));
  check('Exactly six phase selectors; cards and trace labels remain explanatory',await evaluate(`document.querySelectorAll('${root} [data-phase-select][role="button"][tabindex="0"]').length===6 && document.querySelectorAll('${root} .cm-card').length===6 && !document.querySelector('${root} :is(.cm-card,.cm-trace) :is(a,button,[role="button"],[tabindex])') && !document.querySelector('${root} .cm-card:is(a,button,[role="button"],[tabindex])')`));
  await evaluate(`document.querySelector('${root}').focus()`);
  await key('Home','Home',36); await selected('p');
  for (const id of ids.slice(1)) { await key('ArrowRight','ArrowRight',39); await selected(id); check(`Keyboard reaches ${id}`,true); }
  await key('ArrowRight','ArrowRight',39); await selected('p');
  await key('ArrowLeft','ArrowLeft',37); await selected('tp');
  check('Figure keyboard steps wrap, with visible focus', await evaluate(`document.activeElement.id==='cardiac-monitor' && parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3`));
  await click(`${root} [data-action="next"]`); await selected('p');
  await click(`${root} [data-action="previous"]`); await selected('tp');
  check('Previous and Next step and pause',true);
  await evaluate(`document.querySelector('${root}').focus()`);
  await key('Tab','Tab',9);
  for (const activation of [['Enter','Enter',13],[' ','Space',32]]) {
    for (const id of ids) {
      check(`${activation[1]}: keyboard focuses unselected ${id}`,await evaluate(`document.activeElement.dataset.phaseSelect==='${id}' && document.activeElement.getAttribute('aria-pressed')==='false'`));
      await key(...activation); await selected(id);
      await key('ArrowRight','ArrowRight',39);
      check(`${activation[1]}: arrows move focus without changing ${id}`, (await state()).phase===id);
    }
  }
  check('Every phase activates with Enter and Space after keyboard-only focus',true);
  await evaluate(`document.querySelector('${root}').focus()`);
  const controlCount=await evaluate(`document.querySelectorAll('${root} [data-phase-select],${root} button,${root} select').length`);
  const tabOrder=[];
  for(let i=0;i<controlCount;i++) {
    await key('Tab','Tab',9);
    tabOrder.push(await evaluate(`[...document.querySelectorAll('${root} [data-phase-select],${root} button,${root} select')].indexOf(document.activeElement)`));
  }
  assert.deepEqual(tabOrder,Array.from({length:controlCount},(_,i)=>i));
  check('Every phase selector, playback button and speed control is reachable by Tab',true);
  await evaluate(`document.querySelector('${root} [data-speed]').focus()`);
  const beforeSpeedKey=(await state()).phase;
  await key('ArrowLeft','ArrowLeft',37);
  check('Speed selector keeps native arrow-key behavior without stepping phases',(await state()).phase===beforeSpeedKey);
  for (const speed of [1,0.5,0.25]) {
    await evaluate(`(() => {const s=document.querySelector('${root} [data-speed]');s.value='${speed}';s.dispatchEvent(new Event('change',{bubbles:true}));})()`);
    await click(`${root} [data-action="reset"]`);
    await click(`${root} [data-action="play"]`);
    await delay(240);
    await click(`${root} [data-action="play"]`);
    const t = (await state()).time;
    check(`${speed}x advances at selected speed`, t>150*speed && t<450*speed);
  }
  await send('Emulation.setDeviceMetricsOverride', { width:1440,height:900,deviceScaleFactor:1,mobile:false });
  await click(`${root} [data-action="play"]`);
  await evaluate(`window.scrollTo({top:0,behavior:'instant'})`);
  await waitFor(`document.querySelector('${root}').dataset.running==='false'`);
  const away = await state(); await delay(250);
  check('Offscreen suspends animation without losing play intent', (await state()).time===away.time && away.playing==='true');
  await evaluate(`document.querySelector('${root}').scrollIntoView({block:'start',behavior:'instant'})`);
  await waitFor(`document.querySelector('${root}').dataset.running==='true'`);
  check('Returning onscreen resumes',true);
  const { targetInfo }=await send('Target.getTargetInfo');
  const background=await send('Target.createTarget',{url:'about:blank'});
  try {
    await send('Target.activateTarget',{targetId:background.targetId});
    await waitFor(`document.hidden && document.querySelector('${root}').dataset.running==='false'`);
    const hidden=await state();await delay(180);
    check('A genuinely hidden tab suspends the timeline',hidden.time===(await state()).time && hidden.playing==='true');
    await send('Target.activateTarget',{targetId:targetInfo.targetId});
    await waitFor(`!document.hidden && document.querySelector('${root}').dataset.running==='true'`);
    check('Returning to the tab resumes playback',true);
  } finally {await send('Target.closeTarget',{targetId:background.targetId});}
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor(`document.querySelector('${root}').dataset.playing==='false'`);
  await navigate('/circulatory/');
  await assertFonts('Reduced motion');
  await waitFor(`document.querySelector('${root}').dataset.ready==='true'`);
  check('Reduced motion never auto-plays; full static trace',await evaluate(`document.querySelector('${root}').dataset.playing==='false' && getComputedStyle(document.querySelector('[data-trace-current]')).clipPath==='none' && getComputedStyle(document.querySelector('[data-write-head]')).display==='none'`));
  for(const id of ids) {await click(`${root} [data-phase-select="${id}"]`);await selected(id);}
  check('Reduced motion supports all six static steps',true);
  await send('Emulation.setScriptExecutionDisabled',{value:true});
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await navigate('/circulatory/');
  await assertFonts('No JS');
  check('No JS: static trace, labeled heart, six complete cards, no dead controls',await evaluate(`(() => {
    const r=document.querySelector('${root}');return !r.dataset.ready && r.querySelectorAll('.cm-card').length===6 && r.querySelectorAll('[data-chamber]').length===4 && r.querySelectorAll('[data-valve]').length===4 && r.querySelectorAll('[data-heart] text').length>=16 && getComputedStyle(r.querySelector('[data-trace-current]')).clipPath==='none' && r.querySelector('.cm-controls').hidden && [...r.querySelectorAll('.cm-card')].every(e=>e.textContent.length>70);
  })()`));
  check('No JS: no sideways scroll',await evaluate('document.documentElement.scrollWidth===390'));
  check('No JS: phases are plain list content, no button semantics or keyboard instructions',await evaluate(`(() => {
    const r=document.querySelector('${root}');return r.querySelectorAll('.cm-phase-rail > li').length===6 && !r.querySelector('[data-phase-select]:is(a,button,[role="button"],[tabindex])') && !r.querySelector('.cm-card:is(a,button,[role="button"],[tabindex])') && !r.hasAttribute('tabindex') && r.querySelector('#cm-help').hidden && !r.getAttribute('aria-describedby').includes('cm-help') && ![...r.querySelectorAll('button,[role="button"]')].some(e=>e.getClientRects().length) && !r.querySelector('[data-announcement]').textContent;
  })()`));
  await screenshot('390-no-js.png');
  assert.deepEqual(browser.errors,[],'No uncaught browser exceptions');
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }

// The normal capture browser hides scrollbars. A real desktop gutter also has
// to fit: use a separate browser only after the first one has closed.
const desktopBrowser=await openBrowser(base,{hideScrollbars:false});
let desktopBrowserError;
try {
  await desktopBrowser.send('Emulation.setDeviceMetricsOverride',{width:320,height:900,deviceScaleFactor:1,mobile:false});
  await desktopBrowser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await desktopBrowser.navigate('/circulatory/');
  await desktopBrowser.waitFor(`document.querySelector('${root}').dataset.ready==='true'`);
  await assertFonts('Visible desktop scrollbar',desktopBrowser.evaluate);
  const viewport=await desktopBrowser.evaluate('({width:innerWidth,clientWidth:document.documentElement.clientWidth})');
  check('320px desktop reserves an actual visible scrollbar gutter',viewport.width===320 && viewport.clientWidth<320);
  for(const id of ids) {
    await desktopBrowser.click(`${root} [data-phase-select="${id}"]`);
    check(`320px desktop: ${id} is selected`,await desktopBrowser.evaluate(`document.querySelector('${root}').dataset.phase==='${id}' && document.querySelector('[data-heart]').dataset.phase==='${id}'`));
    await checkGeometry(desktopBrowser,viewport.clientWidth,`320px desktop ${id}`);
  }
  assert.deepEqual(desktopBrowser.errors,[],'No uncaught browser exceptions with a visible scrollbar');
} catch (error) { desktopBrowserError = error; throw error; }
finally { await desktopBrowser.close(desktopBrowserError); }
writeFileSync(new URL('report.json',out),JSON.stringify({checks,fontLoads,screenshots},null,2));
console.log(JSON.stringify({passed:checks.length,screenshots,fonts:fontLoads}));
