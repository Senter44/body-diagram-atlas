// Batch 4 retains exactly one independent teaching figure and exercises circuit closure.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { openBrowser, delay } from './browser-session.mjs';
import { installInitialState, prepareCapture } from './capture-state.mjs';

export async function runBatch({system,ids,extraAnchors=[],figures=[],closedCircuit=false,teachingFigure='[data-synced-config]',staticChecks}) {
  const playbackIds=closedCircuit ? [...ids,ids[0]] : ids;
  const finalStation=playbackIds.at(-1);
  const base=process.argv[2] || 'http://127.0.0.1:4323', root=`#${system}-journey`;
  const content=JSON.parse(readFileSync(new URL(`../../src/content/systems/${system}.json`,import.meta.url),'utf8'));
  const counter=readFileSync(new URL('./visible-words.js',import.meta.url),'utf8');
  const audit=readFileSync(new URL('./audit-in-page.js',import.meta.url),'utf8');
  const out=new URL(`./out/${system}-batch/`,import.meta.url); mkdirSync(out,{recursive:true});
  const result={checks:[],visibleWords:{},screenshots:[],stationAudits:[]};
  const check=(name,valid)=>{assert.ok(valid,name);result.checks.push(name);};
  const browser=await openBrowser(base);
  const {evaluate,send,navigate,click,tap,key,waitFor}=browser;
  const marker=id=>`${root} [data-segment="${id}"]`;
  const selected=async id=>{
    const state=await evaluate(`(() => {
      const r=document.querySelector('${root}'),s=JSON.parse(r.dataset.journeyConfig).stages.find(s=>s.id===${JSON.stringify(id)});
      return {
        selected:[...r.querySelectorAll('[aria-selected="true"]')].map(e=>e.dataset.segment),
        panels:[...r.querySelectorAll('.jm-panel:not([hidden])')].map(e=>e.dataset.stationPanel),
        tabs:[...r.querySelectorAll('[role="tab"][tabindex="0"]')].map(e=>e.dataset.segment),
        regions:[...r.querySelectorAll('[data-region].is-active')].map(e=>e.dataset.region).sort(),expected:s.regions.slice().sort(),
        scales:[...r.querySelectorAll('[data-scale-view][aria-current="location"]')].map(e=>e.dataset.scaleView),scale:s.scaleId
      };
    })()`);
    for(const field of ['selected','panels','tabs']) assert.deepEqual(state[field],[id],`${field}: ${id}`);
    assert.deepEqual(state.regions,state.expected,`all regions: ${id}`);
    if(state.scale) assert.deepEqual(state.scales,[state.scale],`current scale: ${id}`);
  };
  const staticView=async label=>{
    const values=await evaluate(`(() => {
      const r=document.querySelector('${root}'),svg=r.querySelector('.${system}-route'),b=svg.getBoundingClientRect();
      const texts=[...svg.querySelectorAll('text')],numbers=[...r.querySelectorAll('.jm-number')];
      const separate=(a,z)=>a.right<=z.left || a.left>=z.right || a.bottom<=z.top || a.top>=z.bottom;
      const allLabels=[...document.querySelectorAll(${JSON.stringify([`${root} .jm-map svg text`,...figures.map(s=>`${s} svg text`)].join(','))})];
      return {
        allLabelsAtLeast14px:allLabels.length>0 && allLabels.every(e=>parseFloat(getComputedStyle(e).fontSize)*Math.min(e.getScreenCTM().a,e.getScreenCTM().d)>=14),
        labelsWithinArtwork:texts.every(e=>{const x=e.getBoundingClientRect();return x.left>=b.left && x.right<=b.right+1 && x.top>=b.top && x.bottom<=b.bottom;}),
        labelsClearOfMarkers:texts.every(e=>numbers.every(m=>separate(e.getBoundingClientRect(),m.getBoundingClientRect()))),
        labelsDoNotOverlap:texts.every((e,i)=>texts.slice(i+1).every(t=>separate(e.getBoundingClientRect(),t.getBoundingClientRect()))),
        touchTargets:[...r.querySelectorAll('.jm-marker')].every(e=>{const x=e.getBoundingClientRect();return x.width>=44 && x.height>=44 && x.left>=b.left && x.right<=b.right+1;}),
        noClippedOverflow:(()=>{document.documentElement.style.setProperty('overflow-x','visible','important');document.body.style.setProperty('overflow-x','visible','important');return document.documentElement.scrollWidth===innerWidth;})(),
        noSidewaysDiagramScroll:[...document.querySelectorAll(${JSON.stringify([`${root} .diagram-scroll`,...figures.map(s=>`${s} .diagram-scroll`)].join(','))})].every(e=>e.scrollWidth<=e.clientWidth+1),
        ...(${staticChecks.toString()})()
      };
    })()`);
    if(Object.values(values).some(v=>!v)) console.error(label,Object.entries(values).filter(([,v])=>!v));
    for(const [name,valid] of Object.entries(values)) check(`${label}: ${name}`,valid);
  };
  const screenshot=async(name,selector=root)=>{
    await evaluate(`scrollTo({top:0,behavior:'instant'})`);
    const clip=await evaluate(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:b.left,y:b.top+scrollY,width:b.width,height:b.height,scale:1};})()`);
    const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
    writeFileSync(new URL(name,out),Buffer.from(data,'base64'));result.screenshots.push(name);
  };
  let browserError;
  try {
    await installInitialState(browser);
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    for(const width of [1440,390]) {
      await prepareCapture(browser,`/${system}/`,width); await selected(ids[0]);
      result.visibleWords[width]=await evaluate(counter);
      await staticView(`Initial ${width}px`);
      check(`${width}px figure/panel layout`,await evaluate(`(()=>{const a=document.querySelector('${root} .jm-anatomy').getBoundingClientRect(),p=document.querySelector('${root} .jm-panels').getBoundingClientRect();return ${width}===390 ? a.bottom<=p.top : a.right<=p.left && Math.abs(a.top-p.top)<2;})()`));
      await screenshot(`journey-${width}.png`);
      await screenshot(`full-${width}.png`,'body');
      for(const [i,selector] of figures.entries()) await screenshot(`teaching-${i}-${width}.png`,selector);
      for(const id of ids) {
        await click(marker(id)); await selected(id); check(`Click ${width}px: ${id}`,true);
        const issues=await evaluate(audit); assert.deepEqual(issues,[],`audit at ${width}px/${id}`);
        result.stationAudits.push({width,id,issues});
        await screenshot(`panel-${id}-${width}.png`,`${root} [data-station-panel="${id}"]`);
      }
    }
    const inventory=await evaluate(`(()=>{
      const source=${JSON.stringify(content)},r=document.querySelector('${root}'),c=JSON.parse(r.dataset.journeyConfig),steps=source.journeys.flatMap(g=>g.steps);
      const panel=step=>r.querySelector('[data-station-panel="'+c.stages.find(s=>s.stepIds.includes(step.id)).id+'"]');
      const html=s=>{const d=document.createElement('p');d.innerHTML=s;return d.innerHTML;};
      return {
        oneCompleteMapping:c.stages.length===${ids.length} && steps.every(s=>c.stages.filter(t=>t.stepIds.includes(s.id)).length===1) && c.stages.flatMap(s=>s.stepIds).length===steps.length,
        paragraphsVerbatim:steps.every(s=>panel(s).querySelector('details p').innerHTML===html(s.body)),
        titles:steps.every(s=>panel(s).querySelector('h4').textContent===s.title),
        stats:steps.every(s=>JSON.stringify([...panel(s).querySelectorAll('.jm-stats > div')].map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})))===JSON.stringify(s.info)),
        tags:steps.every(s=>JSON.stringify([...panel(s).querySelectorAll('.jm-tags li')].map(e=>e.textContent))===JSON.stringify(s.tags)),
        facts:document.querySelectorAll('.df-tile').length===source.facts.length && source.facts.every(f=>[...document.querySelectorAll('.df-tile')].some(e=>e.querySelector('h3').textContent===f.label && e.querySelector('strong').textContent===f.value && e.querySelector('p').textContent===f.description && (!f.source || (e.querySelector('a')?.textContent===f.source && e.querySelector('a')?.href===f.sourceUrl)))),
        oneUnifiedFigure:document.querySelectorAll('[data-journey-config]').length===1 && document.querySelectorAll(${JSON.stringify(teachingFigure)}).length===1 && document.querySelectorAll('[data-synced-config]').length===${teachingFigure==='[data-synced-config]'?1:0} && !document.querySelector('.journey-list'),
        playOnce:c.playback.mode==='play-once' && JSON.stringify(c.playback.order)===JSON.stringify(${JSON.stringify(ids)}),
        retainedMaps:document.querySelectorAll('.cross-section').length===1 && !!document.querySelector('.hero .body-map') && !!document.querySelector('.nav-locator .body-map')
      };
    })()`);
    for(const [name,valid] of Object.entries(inventory)) check(`Content: ${name}`,valid);
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setTouchEmulationEnabled',{enabled:false});
    await click(marker(ids[0])); await key('Home','Home',36); await selected(ids[0]); check(`Keyboard: ${ids[0]}`,true);
    for(const id of ids.slice(1)) {await key('ArrowRight','ArrowRight',39);await selected(id);check(`Keyboard: ${id}`,true);}
    await key('ArrowDown','ArrowDown',40);await selected(ids[0]);
    await key('ArrowLeft','ArrowLeft',37);await selected(ids.at(-1));
    await key('Home','Home',36);await selected(ids[0]);await key('End','End',35);await selected(ids.at(-1));
    await key('Enter','Enter',13);await key(' ','Space',32);await selected(ids.at(-1));
    check('Keyboard wrap, Home/End, Enter/Space and focus',await evaluate('parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3'));
    await click(`${root} [data-action="play"]`);
    check('Illustrative timing note during playback',await evaluate(`!document.querySelector('${root} [data-playback-note]').hidden && document.querySelector('${root} [data-playback-note]').textContent.includes('not real duration')`));
    for(const id of playbackIds) {await waitFor(`document.querySelector('${root} [aria-selected="true"]').dataset.segment===${JSON.stringify(id)}`,4000);await selected(id);check(`Play: ${id}`,true);}
    await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`,4000);
    await delay(2800);await selected(finalStation);
    check('One cycle stops without wrapping or moving focus',await evaluate(`document.activeElement.dataset.action==='play'`));
    await click(`${root} [data-action="reset"]`);await selected(ids[0]);
    check('Reset keeps focus and hides timing note',await evaluate(`document.activeElement.dataset.action==='reset' && document.querySelector('${root} [data-playback-note]').hidden`));
    await click(`${root} [data-action="play"]`);await click(`${root} [data-action="play"]`);
    check('Stop ends playback',await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
    await click(`${root} [data-action="play"]`);
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`);
    await click(marker(ids.at(-1)));await selected(ids.at(-1));await click(`${root} [data-action="play"]`);
    await delay(2800);await selected(ids[0]);
    check('Reduced motion stops playback and retains manual selection',true);
    check('Reduced motion disables route transitions',await evaluate(`[...document.querySelectorAll('${root} [data-region]')].every(e=>getComputedStyle(e).transitionDuration==='0s')`));
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await send('Emulation.setTouchEmulationEnabled',{enabled:true});
    for(const id of ids) {
      await tap(marker(id));await selected(id);await tap(`${root} [data-station-panel="${id}"] summary`);
      check(`Touch selects and opens Read more: ${id}`,await evaluate(`document.querySelector('${root} [data-station-panel="${id}"] details').open`));
      check(`Expanded paragraph fits: ${id}`,await evaluate('document.documentElement.scrollWidth===390'));
    }
    for(const hash of [...content.navAnchors.map(a=>a.href.slice(1)),'test',...extraAnchors]) {
      await evaluate(`location.hash=${JSON.stringify(hash)}`);await delay(300);
      check(`Anchor #${hash}`,await evaluate(`Math.abs(document.getElementById(${JSON.stringify(hash)}).getBoundingClientRect().top)<150`));
    }
    await tap('.flashcard');check('Flashcards work',await evaluate(`document.querySelector('.flashcard').classList.contains('flipped') && !document.querySelector('.fc-rate').hidden`));
    await tap('.qz-mode[data-mode="mcq"]');await tap('.mcq-opt');check('Quiz works',await evaluate(`!!document.querySelector('.mcq-opt.is-correct') && !document.querySelector('.mcq-next').hidden`));
    await send('Emulation.setScriptExecutionDisabled',{value:true});await navigate(`/${system}/`);
    check('No JS: all panels readable, controls hidden',await evaluate(`document.querySelectorAll('${root} .jm-panel:not([hidden])').length===${ids.length} && !document.querySelector('${root}').dataset.stageReady && document.querySelector('${root} .jm-controls').hidden`));
    await staticView('No JS 390px');
    for(const id of ids) {
      await click(marker(id));check(`No JS link: ${id}`,await evaluate(`location.hash==='#${system}-journey-panel-${id}'`));
      await click(`${root} [data-station-panel="${id}"] summary`);check(`No JS full paragraph: ${id}`,await evaluate(`document.querySelector('${root} [data-station-panel="${id}"] details').open`));
    }
    check('No JS: headings visible',await evaluate(`[...document.querySelectorAll('.sec-title')].every(e=>getComputedStyle(e).opacity==='1')`));
    check('No JS: no horizontal scroll',await evaluate('document.documentElement.scrollWidth===390'));
    assert.deepEqual(browser.errors,[],'No browser exceptions');
    writeFileSync(new URL('report.json',out),JSON.stringify(result,null,2));
    console.log(JSON.stringify({system,passed:result.checks.length,stationAudits:result.stationAudits.length,visibleWords:result.visibleWords}));
  } catch (error) { browserError = error; throw error; }
  finally { await browser.close(browserError); }
}
