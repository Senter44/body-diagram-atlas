import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { openBrowser } from './browser-session.mjs';
const browser=await openBrowser(process.argv[2]??'http://127.0.0.1:4323');
const script=['stage-controller','journey-map'].map(name=>stripTypeScriptTypes(readFileSync(new URL(`../../src/scripts/${name}.ts`,import.meta.url),'utf8')).replace(/^import .*?;\s*$/gm,'').replace(/export function /g,'function ')).join('\n');
let browserError;
try {
  await browser.navigate('/digestive/');
  await browser.evaluate(`(()=>{${script}
    const old=document.querySelector('.journey-map'),r=old.cloneNode(true);old.replaceWith(r);delete r.dataset.stageReady;
    const c=JSON.parse(r.dataset.journeyConfig);c.stages.forEach((s,i)=>s.track=i<3?'female':'male');
    c.playback={mode:'play-once',order:c.stages.slice(0,3).map(s=>s.id),tracks:[{id:'female',label:'Female',order:c.stages.slice(0,3).map(s=>s.id)},{id:'male',label:'Male',order:c.stages.slice(3).map(s=>s.id)}]};
    r.querySelector('.jm-controls').insertAdjacentHTML('beforeend','<div><button data-track-select="female">Female</button><button data-track-select="male">Male</button></div>');
    r.dataset.journeyConfig=JSON.stringify(c);initJourneyMaps();document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));
  })()`);
  await browser.click('[data-track-select="male"]');
  await browser.click('.journey-map [data-action="reset"]');
  assert.equal(await browser.evaluate(`document.querySelector('.journey-map [aria-selected="true"]').dataset.segment`),'small-intestine','Reset must stay on the selected independent track');
  await browser.click('[data-track-select="female"]');await browser.key('ArrowRight','ArrowRight',39);
  assert.equal(await browser.evaluate(`document.querySelector('[data-track-select="male"]').getAttribute('aria-pressed')`),'true','Arrow keys switch independent tracks');
  assert.equal(await browser.evaluate(`document.querySelector('.journey-map [data-action="play"]').getAttribute('aria-label')`),'Play male','Play names the active track');
  console.log('3 independent-track fixture checks passed');
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
