// Separate regression checks for the six polish fixes; the general audit is unchanged.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser, sleep } from './browser.mjs';

const arg = process.argv.indexOf('--base');
const base = arg < 0 ? 'http://127.0.0.1:4323' : process.argv[arg + 1];
const out = join(dirname(fileURLToPath(import.meta.url)), 'out', 'polish');
mkdirSync(out, { recursive: true });
const systems = ['digestive', 'nervous', 'circulatory', 'respiratory', 'skeletal', 'muscular', 'endocrine', 'lymphatic-immune', 'urinary', 'reproductive', 'integumentary'];
const steps = new Set(['digestive', 'nervous', 'skeletal', 'muscular', 'endocrine', 'lymphatic-immune', 'urinary']);
const browser = await openBrowser(base);
const results = [];
let browserError;
try {
  await browser.motion('reduce');
  for (const width of [1440, 390]) {
    await browser.resize(width);
    for (const system of systems) {
      await browser.goto('/' + system + '/');
      const hero = await browser.evaluate(`(() => {
        const visible = [...document.querySelectorAll('.hero .body-layer')].filter(e => getComputedStyle(e).display !== 'none');
        return {
          systems: visible.map(e => e.dataset.system),
          opaque: visible.every(e => [e, ...e.querySelectorAll('[opacity]')].every(n => getComputedStyle(n).opacity === '1'))
        };
      })()`);
      assert.deepEqual(hero.systems, [system], system + ' highlighted layer');
      assert(hero.opaque, system + ' full opacity');
      writeFileSync(join(out, `${system}-${width}-hero.png`), await browser.screenshot('.hero .body-map'));

      const callouts = await browser.evaluate(`(() => {
        return [...document.querySelectorAll('.cross-section')].map((root, i) => {
          root.dataset.polishIndex = i;
          const sides = [...root.querySelectorAll('.xs-callouts')].map(list => [...list.children].map(e => +e.dataset.y));
          const paths = [...root.querySelectorAll('.xs-leaders path')].map(e => {
            const n = e.getAttribute('d').match(/-?[0-9]+(?:\\.[0-9]+)?/g).map(Number);
            return [[n[0], n[1]], [n[2], n[3]], [n[4], n[3]]];
          });
          const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
          const hit = (a,b,c,d) => cross(a,b,c)*cross(a,b,d)<-0.001 && cross(c,d,a)*cross(c,d,b)<-0.001;
          let intersections = 0;
          if (innerWidth > 900) for (let a=0;a<paths.length;a++) for (let b=a+1;b<paths.length;b++)
            for (let p=0;p<2;p++) for (let q=0;q<2;q++) if (hit(paths[a][p],paths[a][p+1],paths[b][q],paths[b][q+1])) intersections++;
          return {
            title: root.querySelector('h3').textContent,
            sorted: sides.every(ys => ys.every((y,i) => !i || y >= ys[i-1])), intersections,
            handNumbered: [...root.querySelectorAll('.xs-callout h4')].some(e => /^\\d+\\s*[.·–—-]/.test(e.textContent))
          };
        });
      })()`);
      for (const [i, callout] of callouts.entries()) {
        assert(callout.sorted && !callout.handNumbered, system + ' callout order and numbering');
        if (width === 1440) assert.equal(callout.intersections, 0, system + ' desktop leader intersections');
        writeFileSync(join(out, `${system}-${width}-cross-${i}.png`), await browser.screenshot(`[data-polish-index="${i}"]`));
      }

      if (steps.has(system)) {
        const layout = await browser.evaluate(`(() => {
          const panel = document.querySelector('.sd-trace'), r = panel.getBoundingClientRect();
          return {
            overflow: panel.scrollWidth > panel.clientWidth + 1, left:r.left, right:r.right,
            positions: [...panel.querySelectorAll('.step-trace-button')].map(b => {
              const x=b.getBoundingClientRect(); return {top:x.top,left:x.left,right:x.right};
            })
          };
        })()`);
        assert.equal(layout.positions.length, 5);
        assert(!layout.overflow);
        assert(layout.positions.every((p,i) => p.left >= layout.left && p.right <= layout.right &&
          (!i || (width === 390 ? p.top > layout.positions[i-1].top : p.top === layout.positions[0].top))));
        for (let i=1;i<=5;i++) {
          await browser.click(`.step-trace-list li:nth-child(${i}) button`, width === 390);
          assert.equal(await browser.evaluate("document.querySelector('.sd-readout-badge').textContent"), String(i), system + ' step tap/click');
        }
        await browser.evaluate("document.querySelector('.step-trace-button').focus()");
        await browser.key(' ', 'Space', 32);
        assert.equal(await browser.evaluate("document.querySelector('.sd-readout-badge').textContent"), '1');
        if (width === 1440) {
          await browser.send('Input.dispatchMouseEvent', {type:'mouseMoved', x:0, y:0});
          const point = await browser.evaluate(`(() => {
            const e=document.querySelector('.step-trace-list li:last-child button'); e.scrollIntoView({block:'center',behavior:'instant'});
            const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2};
          })()`);
          await browser.send('Input.dispatchMouseEvent', {type:'mouseMoved', ...point});
          assert.equal(await browser.evaluate("document.querySelector('.sd-readout-badge').textContent"), '5', system + ' mouse hover');
          await browser.send('Input.dispatchMouseEvent', {type:'mouseMoved', x:0, y:0});
          assert.equal(await browser.evaluate("document.querySelector('.sd-readout-badge').textContent"), '1', system + ' hover restores selection');
        }
        await sleep(300); // Let the browser's transient touch highlight fade before visual QA.
        writeFileSync(join(out, `${system}-${width}-steps.png`), await browser.screenshot('.sd-trace'));
      }

      const readouts = await browser.evaluate(`(() => {
        const root=document.querySelector('.synced-diagram');
        return [...root.querySelectorAll('.sd-seg')].map(button => {
          button.click(); const text=root.querySelector('.sd-readout-label').textContent;
          return {label:button.querySelector('.sd-seg-label').textContent,text,
            accessible:[...root.querySelectorAll('[data-segment]')].filter(e => e.dataset.segment===button.dataset.segment)
              .every(e => e.getAttribute('aria-label').endsWith(text))};
        });
      })()`);
      assert(readouts.every(r => r.accessible), system + ' consistent accessible labels');
      if (system === 'reproductive') assert(readouts.every(r => r.label === r.text), 'cycle days are stated once');
      writeFileSync(join(out, `${system}-${width}-synced.png`), await browser.screenshot('.synced-diagram'));
      results.push({system,width,hero,callouts,readouts});
      console.log(`${system}-${width}: polish checks passed`);
    }
    await browser.goto('/');
    assert.equal(await browser.evaluate("[...document.querySelectorAll('.body-explorer .body-layer')].every(e => getComputedStyle(e).mixBlendMode === 'normal')"), true);
    writeFileSync(join(out, `hub-${width}-all.png`), await browser.screenshot('.body-explorer .body-map'));
    await browser.evaluate("(() => { const slider=document.querySelector('#body-depth'); slider.value='4'; slider.dispatchEvent(new Event('input',{bubbles:true})); })()");
    assert.equal(await browser.evaluate("[...document.querySelectorAll('.body-explorer .body-map-organ:not(.is-filtered)')].every(e => getComputedStyle(e).strokeOpacity === '1')"), true, 'the skeleton stays clear when it is the only layer');
    writeFileSync(join(out, `hub-${width}-depth-4.png`), await browser.screenshot('.body-explorer .body-map'));
  }
  assert.equal(browser.errors.length, 0);
  writeFileSync(join(out, 'checks.json'), JSON.stringify(results, null, 2));
  console.log('All targeted polish checks passed.');
} catch (error) { browserError = error; throw error; }
finally { await browser.close(browserError); }
