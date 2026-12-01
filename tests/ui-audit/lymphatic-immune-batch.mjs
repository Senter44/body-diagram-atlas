import {runBatch} from './batch6-journey-checks.mjs';
await runBatch({system:'lymphatic-immune',groups:[{ids:['barriers','innate','present','activate','effectors','remember']}],extraAnchors:['how'],figures:['#how','#nodes','.antibody-diagram'],staticChecks:()=>{
  const r=document.querySelector('#lymphatic-immune-journey'),bands=[...r.querySelectorAll('[data-time-band]')],c=JSON.parse(r.dataset.journeyConfig);
  const boxes=bands.map(e=>e.getBoundingClientRect());
  return {
    bandsReallyOverlap:boxes.length===6&&boxes.every((b,i)=>i===0||boxes.slice(0,i).some(a=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>10)),
    intervalsMatchDom:bands.every(e=>{const s=c.stages.find(s=>s.id===e.dataset.timeBand),b=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();return Math.abs((b.left-p.left)/p.width*100-s.timeBand.start)<1&&Math.abs(b.width/p.width*100-(s.timeBand.end-s.timeBand.start))<1;}),
    schematicDaysNoInventedNumbers:r.textContent.includes('Days · schematic')&&!/Day\s*\d|\d+\s*[–-]\s*\d+\s*days/i.test(r.querySelector('.immune-route').textContent),
    everyLocationVisible:c.stages.every(s=>[...r.querySelectorAll('.phase-place')].some(e=>e.textContent.includes(s.location))),
    noLymphTransportInResponse:!r.querySelector('[data-flow],marker,[marker-end]')&&r.textContent.includes('Effector response'),
    lymphLoopSeparate:document.querySelectorAll('#how [data-synced-config]').length===1&&!!document.querySelector('#journey a[href="#how"]')&&!!document.querySelector('#how a[href="#timeline"]'),
    nkRemainsInnate:document.querySelector('#cells').textContent.includes('NK cells are innate')&&[...document.querySelectorAll('.compare-grid')].some(e=>e.textContent.includes('Neutrophils, macrophages, dendritic, NK cells')),
    factsInPlace:document.querySelectorAll('#journey .df-tile').length===2&&document.querySelectorAll('#cells .df-tile').length===3&&document.querySelectorAll('#nodes .df-tile').length===1,
    memoryStartsDuringResponse:Number(bands.at(-1).dataset.start)<Number(bands.at(-2).dataset.end)&&Number(bands.at(-1).dataset.end)>Number(bands.at(-2).dataset.end),
  };
}});
