// Shared deterministic state for historical comparisons and future rollout batches.
import { delay } from './browser-session.mjs';

export const routes = ['/', '/digestive/', '/nervous/', '/circulatory/', '/respiratory/', '/skeletal/',
  '/muscular/', '/endocrine/', '/lymphatic-immune/', '/urinary/', '/reproductive/', '/integumentary/'];

export async function installInitialState(browser) {
  await browser.send('Page.addScriptToEvaluateOnNewDocument', { source: `
    // Fisher-Yates leaves the source order intact, including the first flashcard.
    Math.random = () => 0.999999999;
    localStorage.clear(); sessionStorage.clear();
  ` });
}

export async function prepareCapture(browser, route, width) {
  const mobile = width < 600;
  await browser.send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile });
  await browser.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 0, y: 0 });
  await browser.navigate(route);
  await delay(600);
  // Same scroll/reveal sequence and settling delays as run.mjs.
  await browser.evaluate(`(async () => {
    document.querySelectorAll('details').forEach(e => e.open = false);
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); }
    document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
    scrollTo(0, 0); await new Promise(r => setTimeout(r, 900));
    await document.fonts.ready;
    await Promise.all([...document.images].map(e => e.decode().catch(() => {})));
    // Pin autonomous decorative loops to the same frame; reveal transitions have settled.
    document.getAnimations().forEach(a => {
      if (a.effect.getTiming().iterations === Infinity) { a.pause(); a.currentTime = 0; }
    });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`);
}

export const diagramBoxes = `(() => {
  const elements = [...document.querySelectorAll('.synced-diagram, figure, section')]
    .filter(e => e.querySelector('svg:not(.line-icon)') && !e.parentElement.closest('.synced-diagram, figure')
      && (e.matches('.synced-diagram, figure') || [...e.querySelectorAll('svg:not(.line-icon)')].some(s => !s.closest('figure, .synced-diagram'))));
  return elements.map((e, index) => {
    const label = e.querySelector('h2,h3')?.textContent.trim() || e.getAttribute('aria-label') || e.className;
    const r = e.getBoundingClientRect();
    return { key: 'diagram-' + index, label, clip: { x: Math.round(r.left), y: Math.round(r.top + scrollY),
      width: Math.round(r.width), height: Math.round(Math.min(r.height, 2400)), scale: 1 } };
  });
})()`;
