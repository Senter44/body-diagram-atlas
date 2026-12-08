import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {openBrowser,delay} from './browser-session.mjs';
import {installInitialState,prepareCapture} from './capture-state.mjs';
import {labelGeometry} from './batch5-label-geometry.mjs';

export async function runBatch({system,groups,figures=[],extraAnchors=[],staticChecks}) {
  const base=process.argv[2]??'http://127.0.0.1:4323',root=`#${system}-journey`,ids=groups.flatMap(g=>g.ids);
  const content=JSON.parse(readFileSync(new URL(`../../src/content/systems/${system}.json`,import.meta.url),'utf8'));
  const counter=readFileSync(new URL('./visible-words.js',import.meta.url),'utf8'),audit=readFileSync(new URL('./audit-in-page.js',import.meta.url),'utf8');
  const out=new URL(`./out/${system}-batch/`,import.meta.url);mkdirSync(out,{recursive:true});
  const result={checks:[],visibleWords:{},screenshots:[],stationAudits:[]};
  const check=(name,value)=>{assert.ok(value,name);result.checks.push(name);};
  const browser=await openBrowser(base),{evaluate,send,navigate,click,tap,key,waitFor}=browser;
  const marker=id=>`${root} [data-segment="${id}"]`;
  const selected=async id=>{
    const state=await evaluate(`(()=>{const r=document.querySelector('${root}'),s=JSON.parse(r.dataset.journeyConfig).stages.find(s=>s.id===${JSON.stringify(id)});return {
      selected:[...r.querySelectorAll('[aria-selected="true"]')].map(e=>e.dataset.segment),panels:[...r.querySelectorAll('.jm-panel:not([hidden])')].map(e=>e.dataset.stationPanel),
      tabs:[...r.querySelectorAll('[role="tab"][tabindex="0"]')].map(e=>e.dataset.segment),regions:[...r.querySelectorAll('[data-region].is-active')].map(e=>e.dataset.region).sort(),expected:s.regions.slice().sort(),
      track:r.dataset.activeTrack,expectedTrack:s.track,bands:[...r.querySelectorAll('[data-time-band].is-active')].map(e=>e.dataset.timeBand),hasBands:!!s.timeBand};})()`);
    for(const name of ['selected','panels','tabs'])assert.deepEqual(state[name],[id],`${name}: ${id}`);
    assert.deepEqual(state.regions,state.expected,`regions: ${id}`);
    if(state.expectedTrack)assert.equal(state.track,state.expectedTrack);
    if(state.hasBands)assert.deepEqual(state.bands,[id]);
  };
  const geometry=async label=>{
    const results=await evaluate(`(()=>{return [...document.querySelectorAll('${root} svg, #how .sd-svg-host svg, .antibody-diagram svg')].map(svg=>({checks:(${labelGeometry.toString()})(svg),diagnostics:globalThis.__atlasLabelDiagnostics}));})()`);
    for(const {checks,diagnostics} of results)for(const [name,valid]of Object.entries(checks)){if(!valid)console.error(label,diagnostics);check(`${label}: ${name}`,valid);}
  };
  const staticView=async label=>{
    const state=await evaluate(`(()=>{const r=document.querySelector('${root}'),texts=[...document.querySelectorAll('${root} svg text, #how svg text, .antibody-diagram svg text, .cycle-diagram svg text')];
      const separate=(a,b)=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;
      return {
        allSvgLabelsAtLeast14px:texts.every(e=>parseFloat(getComputedStyle(e).fontSize)*Math.min(e.getScreenCTM().a,e.getScreenCTM().d)>=14),
        labelsStayInsideArtwork:texts.every(e=>{const b=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return !b.width||(b.left>=s.left-1&&b.right<=s.right+1&&b.top>=s.top-1&&b.bottom<=s.bottom+1);}),
        labelsClearOfMarkers:[...r.querySelectorAll('svg text')].every(e=>[...r.querySelectorAll('.jm-number')].every(n=>separate(e.getBoundingClientRect(),n.getBoundingClientRect()))),
        touchTargets:[...r.querySelectorAll('[data-segment]')].every(e=>{const b=e.getBoundingClientRect();return b.width>=44&&b.height>=44&&b.left>=0&&b.right<=innerWidth;}),
        noClippedOverflow:(()=>{document.documentElement.style.setProperty('overflow-x','visible','important');document.body.style.setProperty('overflow-x','visible','important');return document.documentElement.scrollWidth===innerWidth;})(),
        noSidewaysDiagramScroll:[...document.querySelectorAll('.diagram-scroll')].every(e=>e.scrollWidth<=e.clientWidth+1),
        ...(${staticChecks.toString()})()
      };})()`);
    if(Object.values(state).some(v=>!v))console.error(label,state);
    for(const [name,value]of Object.entries(state))check(`${label}: ${name}`,value);
    await geometry(label);
  };
  const screenshot=async(name,selector=root)=>{
    await evaluate('scrollTo({top:0,behavior:"instant"})');
    const clip=await evaluate(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:b.left,y:b.top+scrollY,width:b.width,height:b.height,scale:1};})()`);
    const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});writeFileSync(new URL(name,out),Buffer.from(data,'base64'));result.screenshots.push(name);
  };
  let browserError;
  try {
    await installInitialState(browser);
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    for(const width of [1440,390]) {
      await prepareCapture(browser,`/${system}/`,width);await selected(ids[0]);result.visibleWords[width]=await evaluate(counter);
      await screenshot(`journey-${width}.png`);await screenshot(`full-${width}.png`,'body');
      for(const [i,selector]of figures.entries())await screenshot(`teaching-${i}-${width}.png`,selector);
      await staticView(`Initial ${width}px`);
      check(`${width}px figure and panel layout`,await evaluate(`(()=>{const a=document.querySelector('${root} .jm-anatomy').getBoundingClientRect(),b=document.querySelector('${root} .jm-panels').getBoundingClientRect();return ${width}===390?a.bottom<=b.top:a.right<=b.left&&Math.abs(a.top-b.top)<2;})()`));
      for(const id of ids) {
        await click(marker(id));await selected(id);check(`Click ${width}px: ${id}`,true);await geometry(`${width}px ${id}`);
        const issues=await evaluate(audit);assert.deepEqual(issues,[],`audit ${width}px ${id}`);result.stationAudits.push({width,id,issues});
        await screenshot(`panel-${id}-${width}.png`,`${root} [data-station-panel="${id}"]`);
      }
      const states=await evaluate(`JSON.parse(document.querySelector('[data-synced-config]').dataset.syncedConfig).segments.map(s=>s.id)`);
      for(const id of states){await click(`.sd-legend [data-segment="${id}"]`);await geometry(`${width}px retained ${id}`);await screenshot(`state-${id}-${width}.png`,'#how .sd-canvas');}
    }
    const inventory=await evaluate(`(()=>{const source=${JSON.stringify(content)},r=document.querySelector('${root}'),c=JSON.parse(r.dataset.journeyConfig),steps=source.journeys.flatMap(g=>g.steps);
      const panel=s=>r.querySelector('[data-station-panel="'+c.stages.find(t=>t.stepIds.includes(s.id)).id+'"]');
      const html=s=>{const p=document.createElement('p');p.innerHTML=s;return p.innerHTML;};return {
        everySourceStepMappedOnce:steps.every(s=>c.stages.filter(t=>t.stepIds.includes(s.id)).length===1)&&c.stages.flatMap(s=>s.stepIds).length===steps.length,
        paragraphsVerbatim:steps.every(s=>panel(s).querySelector('details p').innerHTML===html(s.body)),
        titles:steps.every(s=>panel(s).querySelector('h4').textContent===s.title),
        stats:steps.every(s=>JSON.stringify([...panel(s).querySelectorAll('.jm-stats > div')].map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})))===JSON.stringify(s.info)),
        tags:steps.every(s=>JSON.stringify([...panel(s).querySelectorAll('.jm-tags li')].map(e=>e.textContent))===JSON.stringify(s.tags)),
        everyFactAndCitation:document.querySelectorAll('.df-tile').length===source.facts.length&&source.facts.every(f=>[...document.querySelectorAll('.df-tile')].some(e=>e.querySelector('h3').textContent===f.label&&e.querySelector('strong').textContent===f.value&&e.querySelector('p').textContent===f.description&&(!f.source||(e.querySelector('a')?.textContent===f.source&&e.querySelector('a')?.href===f.sourceUrl)))),
        oneUnifiedMapAndSeparateTeaching:document.querySelectorAll('[data-journey-config]').length===1&&document.querySelectorAll('[data-synced-config]').length===1&&!document.querySelector('.journey-list'),
        mapsRetained:!!document.querySelector('.hero .body-map')&&!!document.querySelector('.nav-locator .body-map')};})()`);
    for(const [name,value]of Object.entries(inventory))check(`Content: ${name}`,value);
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});await send('Emulation.setTouchEmulationEnabled',{enabled:false});
    for(const group of groups) {
      if(group.track){await click(`${root} [data-track-select="${group.track}"]`);await selected(group.ids[0]);check(`Switch track ${group.track}`,true);}
      await click(marker(group.ids[0]));await key('Home','Home',36);await selected(group.ids[0]);check(`Keyboard: ${group.ids[0]}`,true);
      for(const id of group.ids.slice(1)){await key('ArrowRight','ArrowRight',39);await selected(id);check(`Keyboard: ${id}`,true);}
      await key('ArrowDown','ArrowDown',40);await selected(group.ids[0]);await key('ArrowLeft','ArrowLeft',37);await selected(group.ids.at(-1));
      await key('Home','Home',36);await selected(group.ids[0]);await key('End','End',35);await selected(group.ids.at(-1));await key('Enter','Enter',13);await key(' ','Space',32);
      check(`${group.track??'bands'}: wrap, Home/End, Enter/Space and focus`,await evaluate('parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3'));
      await click(`${root} [data-action="play"]`);check('Illustrative playback note',await evaluate(`!document.querySelector('${root} [data-playback-note]').hidden`));
      for(const id of group.ids){await waitFor(`document.querySelector('${root} [aria-selected="true"]').dataset.segment===${JSON.stringify(id)}`,4000);await selected(id);check(`Play: ${id}`,true);}
      await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`,4000);await delay(2600);await selected(group.ids.at(-1));
      check('Play once stops within its sequence',await evaluate(`document.activeElement.dataset.action==='play'`));
      await click(`${root} [data-action="reset"]`);await selected(group.ids[0]);check('Reset stays within its track',await evaluate(`document.querySelector('${root} [data-playback-note]').hidden`));
      await click(`${root} [data-action="play"]`);await click(`${root} [data-action="play"]`);check('Stop ends playback',await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
    }
    if(groups.length>1){
      await click(`${root} [data-action="play"]`);await click(`${root} [data-track-select="female"]`);await selected(groups[0].ids[0]);
      check('Switching tracks stops playback',await evaluate(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`));
      await key('End','End',35);await selected(groups[1].ids[0]);await key('Home','Home',36);await selected(groups[0].ids[0]);
      await key('ArrowRight','ArrowRight',39);await selected(groups[1].ids[0]);await key('ArrowLeft','ArrowLeft',37);await selected(groups[0].ids[0]);check('Track controls support arrows and Home/End',true);
    }
    await click(`${root} [data-action="play"]`);await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await waitFor(`document.querySelector('${root} [data-action="play"]').getAttribute('aria-pressed')==='false'`);check('Live reduced motion stops playback',true);
    for(const group of groups){for(const id of group.ids){await click(marker(id));await selected(id);check(`Reduced motion: ${id}`,true);}await click(`${root} [data-action="play"]`);await delay(2600);await selected(group.ids[0]);check('Reduced motion never advances',true);}
    check('Reduced motion disables route transitions',await evaluate(`[...document.querySelectorAll('${root} [data-region],${root} [data-time-band]')].every(e=>getComputedStyle(e).transitionDuration==='0s')`));
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await send('Emulation.setTouchEmulationEnabled',{enabled:true});
    for(const id of ids){await tap(marker(id));await selected(id);await tap(`${root} [data-station-panel="${id}"] summary`);check(`Touch: ${id}`,await evaluate(`document.querySelector('${root} [data-station-panel="${id}"] details').open&&document.documentElement.scrollWidth===390`));}
    for(const group of groups)if(group.track){await tap(`${root} [data-track-select="${group.track}"]`);await selected(group.ids[0]);check(`Touch track: ${group.track}`,true);}
    for(const hash of [...content.navAnchors.map(a=>a.href.slice(1)),'test',...extraAnchors]){await evaluate(`location.hash=${JSON.stringify(hash)}`);await delay(300);check(`Anchor #${hash}`,await evaluate(`Math.abs(document.getElementById(${JSON.stringify(hash)}).getBoundingClientRect().top)<150`));}
    await tap('.flashcard');check('Flashcards work',await evaluate(`document.querySelector('.flashcard').classList.contains('flipped')&&!document.querySelector('.fc-rate').hidden`));
    await tap('.qz-mode[data-mode="mcq"]');await tap('.mcq-opt');check('Quiz works',await evaluate(`!!document.querySelector('.mcq-opt.is-correct')&&!document.querySelector('.mcq-next').hidden`));
    await send('Emulation.setScriptExecutionDisabled',{value:true});await navigate(`/${system}/`);
    check('No JS: every panel readable and controls hidden',await evaluate(`document.querySelectorAll('${root} .jm-panel:not([hidden])').length===${ids.length}&&!document.querySelector('${root}').dataset.stageReady&&document.querySelector('${root} .jm-controls').hidden`));
    await staticView('No JS 390px');
    for(const id of ids){await click(marker(id));check(`No JS link: ${id}`,await evaluate(`location.hash==='#${system}-journey-panel-${id}'`));await click(`${root} [data-station-panel="${id}"] summary`);check(`No JS paragraph: ${id}`,await evaluate(`document.querySelector('${root} [data-station-panel="${id}"] details').open`));}
    check('No JS: headings visible and no overflow',await evaluate(`[...document.querySelectorAll('.sec-title')].every(e=>getComputedStyle(e).opacity==='1')&&document.documentElement.scrollWidth===390`));
    assert.deepEqual(browser.errors,[]);writeFileSync(new URL('report.json',out),JSON.stringify(result,null,2));console.log(JSON.stringify({system,passed:result.checks.length,stationAudits:result.stationAudits.length,visibleWords:result.visibleWords}));
  } catch (error) { browserError = error; throw error; }
  finally { await browser.close(browserError); }
}
