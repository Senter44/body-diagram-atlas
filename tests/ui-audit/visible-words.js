// Evaluate in the browser after fonts/reveal animations settle. Include SVG labels,
// but exclude closed disclosures, hidden panels, screen-reader-only text and card backs.
(() => {
  const words = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || !node.textContent.trim() || parent.closest('script,style,noscript,template')) continue;
    if (parent.closest('.flashcard:not(.flipped) .fc-back, .flashcard.flipped .fc-front')) continue;
    let visible = true;
    for (let element = parent; element; element = element.parentElement) {
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < .5 || style.clipPath === 'inset(50%)') { visible = false; break; }
      if (element.matches('details:not([open])') && !element.querySelector(':scope > summary')?.contains(parent)) { visible = false; break; }
    }
    if (!visible) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (![...range.getClientRects()].some(rect => rect.width > 0 && rect.height > 0)) continue;
    words.push(...node.textContent.trim().split(/\s+/));
  }
  return words.length;
})()
