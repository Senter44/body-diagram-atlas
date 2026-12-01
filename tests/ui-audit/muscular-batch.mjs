// ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/muscular-batch.mjs [loopback URL]
import { runBatch } from './batch3-journey-checks.mjs';
await runBatch({system:'muscular',ids:['signal','junction','calcium','bridges','pull'],extraAnchors:['disruptions'],figures:['.sarcomere-comparison'],staticChecks:()=>{
  const root=document.querySelector('#muscular-journey'),svg=root.querySelector('.muscular-route'),config=JSON.parse(root.dataset.journeyConfig);
  const states=[...document.querySelectorAll('[data-sarcomere-state]')];
  const lengths=s=>[...s.querySelectorAll('[data-filament]')].map(e=>({kind:e.dataset.filament,length:e.tagName==='line'?Math.hypot(e.x2.baseVal.value-e.x1.baseVal.value,e.y2.baseVal.value-e.y1.baseVal.value):e.width.baseVal.value}));
  const gap=s=>{const d=[...s.querySelectorAll('[data-structure="z-disc"]')];return d[1].x1.baseVal.value-d[0].x1.baseVal.value;};
  const labels=[...root.querySelectorAll('.scale-locator strong')].map(e=>e.textContent);
  const end=e=>e.getPointAtLength(e.getTotalLength());
  const near=(point,path)=>Array.from({length:101},(_,i)=>path.getPointAtLength(path.getTotalLength()*i/100)).some(p=>Math.hypot(p.x-point.x,p.y-point.y)<9);
  return {
    checkedFourScales:JSON.stringify(labels)===JSON.stringify(['Body','Muscle','Fibre','Sarcomere']),
    connectedScaleArrows:JSON.stringify([...root.querySelectorAll('.scale-locator li')].slice(1).map(e=>getComputedStyle(e,'::before').content.replaceAll('"','')))===JSON.stringify(innerWidth<=480 ? ['→','↓','←'] : ['→','→','→']),
    magnifiedWithoutRatio:[...root.querySelectorAll('.scale-locator li span')].filter(e=>!e.classList.contains('sl-stations')).slice(1).every(e=>e.textContent.includes('Magnified')) && !/\d+\s*[×x]/.test(root.querySelector('.scale-locator').textContent),
    scaleMapping:JSON.stringify(config.stages.map(s=>s.scaleId))===JSON.stringify(['body','fibre','fibre','sarcomere','body']),
    panelScaleLinks:config.stages.every(s=>{const link=root.querySelector('[data-station-panel="'+s.id+'"] .jm-scale');return link?.hash==='#muscular-journey-scale-'+s.scaleId && !!document.querySelector(link.hash);}),
    markerScaleDescriptions:config.stages.every(s=>root.querySelector('[data-segment="'+s.id+'"]').getAttribute('aria-describedby')==='muscular-journey-scale-'+s.scaleId),
    independentProcessOrder:config.playback.order.join(' ')==='signal junction calcium bridges pull' && config.stages.at(-1).scaleId===config.stages[0].scaleId,
    equalFilamentLengths:states.length===2 && lengths(states[0]).length===5 && JSON.stringify(lengths(states[0]))===JSON.stringify(lengths(states[1])),
    shorteningAtZDiscs:Math.abs(gap(states[1])/gap(states[0])-.6)<.0001,
    filamentsNeverScaled:states.every(s=>/^translate\(0 \d+\)$/.test(s.getAttribute('transform'))) && [...document.querySelectorAll('[data-filament]')].every(e=>!e.hasAttribute('transform')),
    sarcomereNumbersKept:document.querySelector('.sarcomere-comparison').textContent.includes('~2.5 µm') && document.querySelector('.sarcomere-comparison').textContent.includes('~1.5 µm'),
    atpDetachment:root.querySelector('[data-station-panel="bridges"]').textContent.includes('ATP binding detaches myosin'),
    atpRelaxation:root.querySelector('[data-station-panel="pull"]').textContent.includes('ATP pumps Ca²⁺ back into storage'),
    concentricQualification:root.textContent.includes('Other contractions hold still or resist lengthening') && svg.textContent.includes('Concentric shortening example'),
    bodyEndpoint:!!svg.querySelector('[data-scale-frame="body-output"] [data-region="whole-muscle"]') && !!svg.querySelector('[data-tendon="attachment"]') && !!svg.querySelector('[data-bone-motion="flexion"]'),
    fibreLabelsMatchStructures:['t-tubule','calcium-store'].every(part=>near(end(svg.querySelector('[data-label-for="'+part+'"]')),svg.querySelector('[data-region="'+part+'"]'))),
    tendonLabelMeetsTendon:near(end(svg.querySelector('[data-label-for="tendon"]')),svg.querySelector('[data-tendon="attachment"]')),
    srSeparateFromTubule:svg.querySelector('[data-region="calcium-store"]').getBBox().x>svg.querySelector('[data-region="t-tubule"]').getBBox().x,
    noResurrectedTimeline:!svg.textContent.match(/\d[\d–.~ ]*ms\b/),
    retainedTeaching:!!document.querySelector('#types .compare-grid') && !!document.querySelector('#sarcomere .sarcomere-comparison') && document.querySelectorAll('#disruptions .disruption-card').length===3,
    factsInPlace:document.querySelector('#sarcomere .df-tile h3').textContent==='Sarcomere length' && document.querySelectorAll('#map .df-tile').length===2,
  };
}});
