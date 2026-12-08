// ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/batch7-tips-hub.mjs http://127.0.0.1:4323
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {openBrowser} from './browser-session.mjs';
import {routes,installInitialState,prepareCapture} from './capture-state.mjs';
import {conditions,hubFacts} from './batch7-contracts.mjs';

const base=process.argv[2]||'http://127.0.0.1:4323';
const out=new URL('./out/batch7-tips-hub/',import.meta.url);
mkdirSync(out,{recursive:true});
const source=Object.fromEntries(routes.slice(1).map(route=>{
  const system=route.replaceAll('/','');
  return [system,JSON.parse(readFileSync(new URL(`../../src/content/systems/${system}.json`,import.meta.url),'utf8'))];
}));
const vessel=source.circulatory.facts.find(f=>f.label==='Vessel length');
hubFacts.splice(4,0,{...vessel,href:'/circulatory#vessels'});
const report={checks:[],screenshots:[],words:{}};
const check=(label,valid)=>{assert.ok(valid,label);report.checks.push(label);};
const normal=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
const counter=readFileSync(new URL('./visible-words.js',import.meta.url),'utf8');
const browser=await openBrowser(base);
const {evaluate,send,key,click,tap}=browser;
const visibleText=`e=>{
 const r=e.getBoundingClientRect(),s=getComputedStyle(e);
 return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility==='visible'&&Number(s.opacity)>.99;
}`;
const overflow=`(() => {
 document.documentElement.style.overflowX='visible';document.body.style.overflowX='visible';
 return document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.habit-row,.sys-card,.hub-fact')].every(e=>{
 const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+.5&&e.scrollWidth<=e.clientWidth+1;
 });
})()`;
async function screenshot(selector,name) {
  await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'start',behavior:'instant'})`);
  const clip=await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top+scrollY),width:Math.round(r.width),height:Math.round(r.height),scale:1};})()`);
  const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
  writeFileSync(new URL(name,out),Buffer.from(data,'base64'));report.screenshots.push(name);
}
let browserError;
try {
  await installInitialState(browser);
  for(const width of [1440,390]) {
    for(const [system,content] of Object.entries(source)) {
      await prepareCapture(browser,new URL(`/${system}/`,base).href,width);
      check(`${system}/${width}: independent condition inventory covers every tip`,conditions[system].length===content.tips.length);
      const rows=await evaluate(`([...document.querySelectorAll('#tips .habit-row')].map(e=>({
        title:e.querySelector('h3')?.textContent,body:e.querySelector('details > p')?.textContent,
        visible:[...e.querySelectorAll('.habit-action,.habit-effect,.habit-context')].map(n=>n.innerText).join(' '),
        semantic:e.tagName==='LI'&&e.parentElement.tagName==='UL'&&e.parentElement.getAttribute('role')==='list',
        closed:!e.querySelector('details').open,
        named:e.querySelector('summary').textContent.trim()==='Why? '+e.querySelector('h3').textContent,
        decorative:[...e.querySelectorAll('svg')].every(s=>s.getAttribute('aria-hidden')==='true'&&s.getAttribute('focusable')==='false'),
        readable:[...e.querySelectorAll('h3,.habit-part,.habit-benefit,.habit-also,.habit-context,summary')].every(n=>(${visibleText})(n)&&parseFloat(getComputedStyle(n).fontSize)>=14),
      })))`);
      check(`${system}/${width}: exact row count`,rows.length===content.tips.length);
      for(const [i,tip] of content.tips.entries()) {
        const row=rows[i],label=`${system}/${width}/${tip.title}`;
        check(`${label}: title and verbatim full body`,row.title===tip.title&&row.body===tip.body);
        check(`${label}: semantic list item, decorative icons, closed named disclosure, >=14px text`,row.semantic&&row.decorative&&row.closed&&row.named&&row.readable);
        const numbers=[...new Set(tip.body.match(/[~<>]?\d[\d,.]*(?:[–-]\d[\d,.]*)*[+%×]?/g)||[])];
        for(const number of numbers)check(`${label}: visible source number ${number}`,row.visible.includes(number));
        for(const phrase of conditions[system][i])check(`${label}: visible qualifier ${phrase}`,normal(row.visible).includes(normal(phrase)));
        const summary=`#tips .habit-row:nth-child(${i+1}) summary`;
        await evaluate(`document.querySelector(${JSON.stringify(summary)}).focus()`);
        // Native summary activation uses Enter's character event, unlike scripted keydown controls.
        await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r'});
        await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
        check(`${label}: keyboard opens Why with visible focus`,await evaluate(`document.activeElement.closest('details').open&&parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3`));
        await key(' ','Space',32);
        check(`${label}: Space closes Why`,await evaluate(`!document.activeElement.closest('details').open`));
      }
      if(width===390) {
        check(`${system}: single column`,await evaluate(`getComputedStyle(document.querySelector('.habit-list')).gridTemplateColumns.trim().split(' ').length===1`));
        await tap('#tips summary');
        check(`${system}: native touch disclosure`,await evaluate(`document.querySelector('#tips details').open`));
        await tap('#tips summary');
      }
      check(`${system}/${width}: no sideways scroll with clipping disabled`,await evaluate(overflow));
      report.words[`${system}-${width}`]=await evaluate(counter);
      if(['digestive','skeletal','lymphatic-immune','reproductive'].includes(system)) {
        await prepareCapture(browser,new URL(`/${system}/`,base).href,width);
        await screenshot('#tips',`${system}-${width}-tips.png`);
      }
      console.log(`${system}-${width}: habit rows passed`);
    }
    await prepareCapture(browser,base,width);
    const cards=await evaluate(`([...document.querySelectorAll('#systems .sys-card')].map(e=>({
      href:e.getAttribute('href'),visible:(${visibleText})(e),tabIndex:e.tabIndex,
      nested:e.querySelectorAll('a,button,input,select,textarea,summary,[tabindex]').length,
      words:e.querySelector('.sys-function').textContent.trim().split(' ').length,
      thumbnail:e.querySelectorAll('[data-system-thumbnail][aria-hidden="true"]').length===1&&!e.querySelector('[data-system-thumbnail] text'),
    })))`);
    assert.deepEqual(cards.map(c=>c.href),routes.slice(1).map(r=>r.slice(0,-1)));
    check(`hub/${width}: exactly eleven visible, whole-card keyboard links and text-free thumbnails`,cards.length===11&&cards.every(c=>c.visible&&c.tabIndex===0&&c.nested===0&&c.thumbnail&&c.words>=2&&c.words<=5));
    await evaluate(`document.querySelector('#systems .sys-card').focus()`);
    for(let i=0;i<cards.length;i++) {
      check(`hub/${width}: Tab order ${i+1}`,await evaluate(`document.activeElement.getAttribute('href')===${JSON.stringify(cards[i].href)}&&parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3`));
      await key('Tab','Tab',9);
    }
    for(let i=cards.length-1;i>=0;i--) {
      await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9,modifiers:8});
      await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9,modifiers:8});
      check(`hub/${width}: reverse Tab order ${i+1}`,await evaluate(`document.activeElement.getAttribute('href')===${JSON.stringify(cards[i].href)}`));
    }
    const facts=await evaluate(`([...document.querySelectorAll('.hub-fact')].map(e=>({
      label:e.querySelector('h3').textContent,value:e.querySelector('strong').textContent,
      description:e.querySelector('.hub-fact-description').textContent,href:e.querySelector('a.fact-home')?.getAttribute('href'),
      source:e.querySelector('.hub-fact-source a')?.textContent,sourceUrl:e.querySelector('.hub-fact-source a')?.href,
      visible:[...e.querySelectorAll('h3,strong,.hub-fact-description')].every(${visibleText}),
    })))`);
    check(`hub/${width}: eight facts`,facts.length===hubFacts.length);
    check(`hub/${width}: fact values do not overlap their explanations`,await evaluate(`([...document.querySelectorAll('.hub-fact')].every(e=>{
      const range=document.createRange();range.selectNodeContents(e.querySelector('strong'));
      return range.getBoundingClientRect().right<=e.querySelector('.hub-fact-copy').getBoundingClientRect().left-4;
    }))`));
    for(const expected of hubFacts) {
      const actual=facts.find(f=>f.label===expected.label);
      check(`hub/${width}/${expected.label}: exact value, label and qualification visible`,actual?.visible&&actual.value===expected.value&&actual.description===expected.description);
      check(`hub/${width}/${expected.label}: correct system home`,actual.href===expected.href);
      if(expected.source)check(`hub/${width}: vessel source retained`,actual.source===expected.source&&actual.sourceUrl===expected.sourceUrl);
    }
    check(`hub/${width}: educational disclaimer verbatim`,await evaluate(`document.querySelector('#about').textContent.includes('For educational purposes only. Not a substitute for medical advice — please consult a qualified clinician for any health concern.')`));
    check(`hub/${width}: no sideways scroll with clipping disabled`,await evaluate(overflow));
    report.words[`hub-${width}`]=await evaluate(counter);
    await evaluate(`document.activeElement.blur();getSelection()?.removeAllRanges()`);
    await screenshot('body',`hub-${width}-full.png`);
    for(const selector of ['.hero','#systems','#facts','#about'])await screenshot(selector,`hub-${width}-${selector.replace(/[.#]/g,'')}.png`);

    // Reuse the pilot's hub interactions, with real keyboard range movement and focus return.
    await prepareCapture(browser,base,width);
    const activate=width<600?tap:click;
    check(`hub/${width}: default depth`,await evaluate(`document.querySelector('#body-depth').value==='2'`));
    await activate('.hub-layer-btn[data-system="digestive"]');
    check(`hub/${width}: system pill`,await evaluate(`document.querySelector('.body-explorer').dataset.systemFilter==='digestive'`));
    await evaluate(`document.querySelector('[data-organ-id="liver"]').focus()`);
    await key('Enter','Enter',13);
    check(`hub/${width}: organ keyboard selection`,await evaluate(`document.querySelector('#selected-organ-name').textContent==='Liver'&&!document.querySelector('.organ-card').hidden`));
    await key('Escape','Escape',27);
    check(`hub/${width}: Escape restores organ focus`,await evaluate(`document.querySelector('.organ-card').hidden&&document.activeElement.dataset.organId==='liver'`));
    await evaluate(`document.querySelector('#body-organ-choice').value='stomach'`);
    await activate('.organ-picker button');
    check(`hub/${width}: organ picker`,await evaluate(`document.querySelector('#selected-organ-name').textContent==='Stomach'&&!document.querySelector('.organ-card').hidden`));
    if(width===390)check('hub phone: organ card remains a bottom sheet',await evaluate(`Math.abs(document.querySelector('.organ-card').getBoundingClientRect().bottom-innerHeight)<2`));
    await key('Escape','Escape',27);
    await evaluate(`document.querySelector('#body-depth').focus()`);
    await key('ArrowRight','ArrowRight',39);
    check(`hub/${width}: slider changes depth and accessible value`,await evaluate(`document.querySelector('#body-depth').value==='3'&&document.querySelector('#body-depth').getAttribute('aria-valuetext')===document.querySelector('.depth-value').textContent`));
    await key('ArrowRight','ArrowRight',39);
    check(`hub/${width}: empty layer explanation`,await evaluate(`/No structures/.test(document.querySelector('.filter-status').textContent)`));
    await key('ArrowLeft','ArrowLeft',37);await key('ArrowLeft','ArrowLeft',37);
    check(`hub/${width}: depth restores`,await evaluate(`document.querySelector('#body-depth').value==='2'`));
    await activate('.systems-switcher summary');
    check(`hub/${width}: system navigation still opens`,await evaluate(`document.querySelector('.systems-switcher').open`));
  }
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await prepareCapture(browser,base,390);
  check('hub: reduced-motion cards have no animation',await evaluate(`['.sys-card','.sys-arrow'].every(s=>getComputedStyle(document.querySelector(s)).transitionDuration.split(',').every(v=>parseFloat(v)===0))`));
  await send('Emulation.setScriptExecutionDisabled',{value:true});
  for(const [system,content] of Object.entries(source)) {
    await browser.navigate(`/${system}/`);
    check(`${system}: no-JS list and full text`,await evaluate(`document.querySelectorAll('#tips .habit-row').length===${content.tips.length}&&[...document.querySelectorAll('#tips .habit-row')].every(${visibleText})`));
    await click('#tips summary');
    check(`${system}: no-JS native disclosure opens`,await evaluate(`document.querySelector('#tips details').open`));
    check(`${system}: no-JS no sideways scroll`,await evaluate(overflow));
  }
  await browser.navigate('/');
  check('hub: no-JS all eleven cards visible',await evaluate(`document.querySelectorAll('#systems a.sys-card').length===11&&[...document.querySelectorAll('#systems a.sys-card')].every(${visibleText})`));
  assert.deepEqual(browser.errors,[],'No browser exceptions');
  writeFileSync(new URL('report.json',out),JSON.stringify(report,null,2));
  console.log(JSON.stringify({passed:report.checks.length,words:report.words,screenshots:report.screenshots.length}));
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
