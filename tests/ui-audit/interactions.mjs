// No npm dependencies. Use the built preview, then: node tests/ui-audit/interactions.mjs --base http://127.0.0.1:4323
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser, sleep } from './browser.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const index = process.argv.indexOf('--base');
const base = index < 0 ? 'http://127.0.0.1:4322' : process.argv[index + 1];
const out = join(here,'out','interactions'); mkdirSync(out,{recursive:true});
const audit = readFileSync(join(here,'audit-in-page.js'),'utf8');
const systems = ['digestive','nervous','circulatory','respiratory','skeletal','muscular','endocrine','lymphatic-immune','urinary','reproductive','integumentary'];
const browser = await openBrowser(base);
const results = [];
let browserError;
try {
  await browser.motion('reduce');
  for (const width of [1440,390]) {
    await browser.resize(width);
    for (const system of systems) {
      await browser.goto('/' + system + '/');
      const data = await browser.evaluate(`(() => {
        const root=document.querySelector('.synced-diagram');
        return {mode:root.dataset.mode,segments:[...root.querySelectorAll('.sd-seg')].map(e=>e.dataset.segment)};
      })()`);
      assert(data.segments.length > 1);
      const stateIssues = [];
      for (const [i,id] of data.segments.entries()) {
        const selector = `.sd-legend li:nth-child(${i+1}) .sd-seg`;
        await browser.evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
        await browser.key('Enter','Enter',13);
        const state = await browser.evaluate(`(() => {
          const root=document.querySelector('.synced-diagram');
          const visible=[...root.querySelectorAll('.sd-anatomy [data-segment]')].filter(e=>getComputedStyle(e).display!=='none');
          return {
            selected:root.querySelector('.sd-seg[aria-pressed="true"]')?.dataset.segment,
            badge:root.querySelector('.sd-readout-badge').textContent,
            visible:visible.map(e=>e.dataset.segment),
            hiddenFocusable:[...root.querySelectorAll('[data-segment][aria-hidden="true"]')].some(e=>e.tabIndex!==-1)
          };
        })()`);
        assert.equal(state.selected,id,system+' keyboard selection');
        assert.equal(state.badge,String(i+1));
        assert(!state.hiddenFocusable);
        if(data.mode==='states') assert(state.visible.length && state.visible.every(value=>value===id),system+' shows one state');
        const issues = (await browser.evaluate(audit)).filter(issue => /synced-/.test(issue[1]) && ['text-overlap','clipped-svg-text','tiny-svg-text'].includes(issue[0]));
        stateIssues.push(...issues.map(issue=>[issue[0],id,issue[2]]));
        if(data.mode==='states') writeFileSync(join(out,`${system}-${width}-stage-${i+1}.png`),await browser.screenshot('.sd-canvas'));
      }
      // Actual pointer/touch selects a legend card and persists when pointer leaves.
      await browser.click('.sd-legend li:last-child .sd-seg', width < 600);
      await browser.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
      assert.equal(await browser.evaluate("document.querySelector('.sd-seg[aria-pressed=true]').dataset.segment"),data.segments.at(-1));
      await browser.click('[data-action="reset"]',width<600);
      const reset = await browser.evaluate("[...document.querySelectorAll('.sd-seg.is-active')].map(e=>e.dataset.segment)");
      assert.deepEqual(reset,data.mode==='states'?[data.segments[0]]:[]);
      await browser.click('[data-action="play"]',width<600);
      assert.equal(await browser.evaluate("document.querySelector('[data-action=play]').getAttribute('aria-pressed')"),'false');
      assert.equal(await browser.evaluate("document.querySelector('.sd-seg[aria-pressed=true]').dataset.segment"),data.segments[0]);
      // A visible SVG region itself remains a keyboard target.
      await browser.evaluate("document.querySelector('.sd-svg-host [data-segment]:not([aria-hidden=true])').focus()");
      await browser.key(' ','Space',32);
      assert.equal(await browser.evaluate("document.activeElement.getAttribute('aria-pressed')"),'true');
      // Numbered hotspot card and dot stay selected together.
      if(await browser.evaluate("!!document.querySelector('.hi-dot')")) {
        await browser.click('.hi-dot',width<600);
        assert.equal(await browser.evaluate("document.querySelectorAll('.hotspot-image [aria-pressed=true]').length"),2);
        await browser.evaluate("document.querySelector('.hi-list li:last-child button').focus()");
        await browser.key('Enter','Enter',13);
        assert.equal(await browser.evaluate("document.querySelector('.hi-item[aria-pressed=true]').dataset.hotspot === document.querySelector('.hi-dot[aria-pressed=true]').dataset.hotspot"),true);
      }
      // Every drawn callout is finite and refers to a coordinate inside its own SVG.
      assert.equal(await browser.evaluate(`[...document.querySelectorAll('.cross-section')].every(root=>{
        const vb=root.querySelector('.xs-visual svg').viewBox.baseVal;
        return [...root.querySelectorAll('.xs-callout')].every(e=>Number.isFinite(+e.dataset.x)&&Number.isFinite(+e.dataset.y)&&+e.dataset.x>=vb.x&&+e.dataset.x<=vb.x+vb.width&&+e.dataset.y>=vb.y&&+e.dataset.y<=vb.y+vb.height);
      })`),true,system+' callouts');
      // Wide figures are genuinely scrollable, labelled and reachable by keyboard.
      const scrolls = await browser.evaluate(`[...document.querySelectorAll('.diagram-scroll')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>{
        e.scrollLeft=e.scrollWidth;
        const result={moved:e.scrollLeft>0,tab:e.tabIndex,hint:!e.parentElement.querySelector('.diagram-scroll-hint').hidden};
        e.scrollLeft=0; return result;
      })`);
      scrolls.forEach(scroller=>assert(scroller.moved&&scroller.tab===0&&scroller.hint));
      // Flashcards and multiple-choice remain operational.
      await browser.evaluate("document.querySelector('.flashcard').focus()");
      await browser.key(' ','Space',32);
      assert.equal(await browser.evaluate("document.querySelector('.flashcard').classList.contains('flipped')"),true);
      const quizButton = await browser.evaluate("document.querySelector('.qz-mode[data-mode=mcq]')?.dataset.mode");
      assert(quizButton,'Quiz button found');
      if(quizButton) {
        await browser.click(`.qz-mode[data-mode="${quizButton}"]`,width<600);
        await browser.click('.mcq-opt',width<600);
        assert.equal(await browser.evaluate("document.querySelector('.mcq-opt').disabled"),true);
      }
      results.push({system,width,segments:data.segments.length,stateIssues});
      writeFileSync(join(out,'report.json'),JSON.stringify(results,null,2));
      console.log(`${system}-${width}: interactions passed; ${stateIssues.length} state layout issues`);
    }
    // Explorer: default depth, filters, keyboard selection, picker, focus return, sheet.
    await browser.goto('/');
    assert.equal(await browser.evaluate("document.querySelector('#body-depth').value"),'2');
    await browser.click('.hub-layer-btn[data-layer="digestive"]',width<600);
    await browser.evaluate("document.querySelector('[data-organ-id=liver]').focus()");
    await browser.key('Enter','Enter',13);
    assert.equal(await browser.evaluate("document.querySelector('#selected-organ-name').textContent"),'Liver');
    await browser.key('Escape','Escape',27);
    assert.equal(await browser.evaluate("document.activeElement.dataset.organId"),'liver');
    await browser.evaluate("var slider=document.querySelector('#body-depth'); slider.value='4'; slider.dispatchEvent(new Event('input',{bubbles:true}));");
    assert.match(await browser.evaluate("document.querySelector('.filter-status').textContent"),/No structures/);
    await browser.evaluate("var slider=document.querySelector('#body-depth'); slider.value='2'; slider.dispatchEvent(new Event('input',{bubbles:true}));");
    await browser.evaluate("document.querySelector('#body-organ-choice').value='stomach'; document.querySelector('.organ-picker').requestSubmit()");
    assert.equal(await browser.evaluate("document.querySelector('#selected-organ-name').textContent"),'Stomach');
    if(width<600) assert.equal(await browser.evaluate("Math.abs(document.querySelector('.body-explorer .organ-card,body > .organ-card').getBoundingClientRect().bottom-innerHeight)<2"),true);
    await browser.key('Escape','Escape',27);
    await browser.click('.systems-switcher summary',width<600);
    assert.equal(await browser.evaluate("document.querySelector('.systems-switcher').open"),true);
    console.log('hub-'+width+': explorer, picker, focus return, navigation passed');
  }
  await browser.resize(1440);
  await browser.motion('no-preference');
  await browser.goto('/circulatory/');
  await browser.click('[data-action=play]');
  const initial = await browser.evaluate("document.querySelector('.sd-readout-label').textContent");
  await sleep(1100);
  assert.notEqual(await browser.evaluate("document.querySelector('.sd-readout-label').textContent"),initial);
  await browser.motion('reduce');
  await sleep(100);
  assert.equal(await browser.evaluate("document.querySelector('[data-action=play]').getAttribute('aria-pressed')"),'false');
  assert.match(await browser.evaluate("document.querySelector('.sd-status').textContent"),/reduced motion/);
  assert.deepEqual(browser.errors,[],'No browser script exceptions');
  writeFileSync(join(out,'report.json'),JSON.stringify(results,null,2));
  assert.equal(results.reduce((n,r)=>n+r.stateIssues.length,0),0,'Every state must pass SVG layout checks');
  console.log('Playback and live reduced-motion change passed. All interaction checks passed.');
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
