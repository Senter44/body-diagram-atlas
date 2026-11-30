// Runs inside a page. Returns a list of UI problems: [kind, where, detail].
// Kinds: text-overlap, tiny-svg-text, svg-too-tall, panel-imbalance, small-text,
// low-contrast, clipped-svg-text, overflow.
(() => {
  const issues = [];
  const visOpacity = el => {
    let o = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
      o *= parseFloat(cs.opacity);
    }
    return o;
  };
  const where = el => {
    const sec = el.closest('.synced-diagram, figure, section');
    const h = sec && sec.querySelector('h2, h3, .sd-title');
    return (sec?.id ? '#' + sec.id + ' ' : '') + (h ? '"' + h.textContent.trim().slice(0, 40) + '"' : '');
  };

  document.querySelectorAll('svg').forEach(svg => {
    if (svg.closest('.site-nav')) return;
    const texts = [...svg.querySelectorAll('text')]
      .filter(t => t.textContent.trim() && visOpacity(t) > 0.2)
      .map(t => {
        const matrix = t.getScreenCTM();
        const scale = matrix ? Math.min(Math.hypot(matrix.a, matrix.b), Math.hypot(matrix.c, matrix.d)) : 1;
        return { t, r:t.getBoundingClientRect(), fontSize:parseFloat(getComputedStyle(t).fontSize) * scale };
      })
      .filter(x => x.r.width > 0);
    const seen = new Set();
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i].r, b = texts[j].r;
      const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const small = Math.min(a.width * a.height, b.width * b.height);
      if (small > 0 && (ix * iy) / small > 0.3) {
        const k = texts[i].t.textContent.trim() + '|' + texts[j].t.textContent.trim();
        if (!seen.has(k)) { seen.add(k); issues.push(['text-overlap', where(svg), `"${texts[i].t.textContent.trim().slice(0, 25)}" x "${texts[j].t.textContent.trim().slice(0, 25)}"`]); }
      }
    }
    const tiny = texts.filter(x => x.fontSize < 11 - .01);
    if (tiny.length) issues.push(['tiny-svg-text', where(svg), `${tiny.length} labels under 11px font size, e.g. "${tiny[0].t.textContent.trim().slice(0, 25)}" (${tiny[0].fontSize.toFixed(1)}px)`]);
    const sr = svg.getBoundingClientRect();
    const clipped = texts.filter(x => x.r.right > sr.right + 1 || x.r.left < sr.left - 1 || x.r.top < sr.top - 1 || x.r.bottom > sr.bottom + 1);
    if (clipped.length && getComputedStyle(svg).overflow !== 'visible') issues.push(['clipped-svg-text', where(svg), clipped.map(x => '"' + x.t.textContent.trim().slice(0, 20) + '"').join(', ')]);
    if (sr.height > innerHeight * 0.9) issues.push(['svg-too-tall', where(svg), `${Math.round(sr.width)}x${Math.round(sr.height)}px`]);
  });

  document.querySelectorAll('.sd-canvas').forEach(c => {
    const panels = [...c.querySelectorAll('.sd-panel')].map(x => x.getBoundingClientRect());
    const svgs = [...c.querySelectorAll('.sd-svg-host svg')].map(x => x.getBoundingClientRect().height);
    if (panels.length === 2 && Math.abs(panels[0].top - panels[1].top) < 5 && svgs.length === 2) {
      const ratio = Math.max(...svgs) / Math.max(1, Math.min(...svgs));
      if (ratio > 1.8) issues.push(['panel-imbalance', where(c), `svg heights ${svgs.map(Math.round).join(' vs ')}px`]);
    }
  });

  // Contrast: blend translucent backgrounds over the page cream.
  const parse = c => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const bgOf = el => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const p = parse(getComputedStyle(e).backgroundColor);
      if (p.length >= 3 && (p[3] ?? 1) > 0) { layers.push(p); if ((p[3] ?? 1) >= 1) break; }
    }
    let base = [250, 246, 239];
    for (const p of layers.reverse()) { const a = p[3] ?? 1; base = base.map((v, i) => p[i] * a + v * (1 - a)); }
    return base;
  };
  const small = new Map(), low = new Map();
  document.querySelectorAll('body *').forEach(el => {
    const svgText = el instanceof SVGTextElement;
    if (el.closest('svg') && !svgText) return;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own || visOpacity(el) < 0.5 || !el.getBoundingClientRect().width) return;
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize);
    const key = svgText ? 'SVG text ' + where(el) : (typeof el.className === 'string' && el.className) || el.tagName;
    if (fs < 11) { const v = small.get(key) || [0, fs, el.textContent.trim().slice(0, 30)]; v[0]++; small.set(key, v); }
    const fg = parse(svgText ? cs.fill : cs.color);
    const a = (fg[3] ?? 1) * visOpacity(el) * (svgText ? parseFloat(cs.fillOpacity) : 1);
    const bg = bgOf(el);
    const col = fg.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
    const L1 = lum(col), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const need = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700) ? 3 : 4.5;
    if (ratio < need && !low.has(key)) low.set(key, [ratio.toFixed(2), el.textContent.trim().slice(0, 30)]);
  });
  small.forEach((v, k) => issues.push(['small-text', String(k).slice(0, 40), `${v[0]}x at ${v[1]}px, e.g. "${v[2]}"`]));
  low.forEach((v, k) => issues.push(['low-contrast', String(k).slice(0, 40), `ratio ${v[0]}, e.g. "${v[1]}"`]));

  const vw = document.documentElement.clientWidth;
  let over = 0, ex = '';
  document.querySelectorAll('body *').forEach(e => {
    const r = e.getBoundingClientRect();
    const boundedScroller = (() => {
      for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
        const ps = getComputedStyle(p), pr = p.getBoundingClientRect();
        if (['auto', 'scroll'].includes(ps.overflowX) && p.scrollWidth > p.clientWidth
          && pr.left >= -1 && pr.right <= vw + 1 && p.tabIndex >= 0
          && p.parentElement.querySelector('.diagram-scroll-hint:not([hidden])')) return true;
      }
      return false;
    })();
    if (!boundedScroller && r.width && (r.right > vw + 2 || r.left < -2) && getComputedStyle(e).position !== 'fixed' && !e.closest('[hidden]')) {
      over++; ex = ex || `${e.tagName}.${(e.className?.baseVal ?? e.className) || ''}`;
    }
  });
  if (over) issues.push(['overflow', `${over} elements extend past ${vw}px`, String(ex).slice(0, 60)]);
  return issues;
})()
