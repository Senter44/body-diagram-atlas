import { runBatch } from './batch5-journey-checks.mjs';
await runBatch({system:'skeletal',ids:['head','column','chest','hips','limb-tour'],extraAnchors:['how','remodelling'],figures:['#how','#bone','#joints','#remodelling'],staticChecks:()=>{
  const root=document.querySelector('#skeletal-journey'),svg=root.querySelector('.skeletal-route');
  const panel=id=>root.querySelector(`[data-station-panel="${id}"]`);
  const text=panel('column').textContent;
  return {
    zeroFlowArrows:!svg.querySelector('marker,[marker-end],[marker-start],[data-flow]') && [...svg.querySelectorAll('*')].every(e=>getComputedStyle(e).markerEnd==='none' && getComputedStyle(e).markerStart==='none'),
    tourExplanation:root.textContent.includes('tour order, not a flow') && root.querySelector('.jm-key').getAttribute('aria-label')==='Selection key',
    nonColourDivisions:getComputedStyle(svg.querySelector('.axial')).strokeDasharray==='none' && getComputedStyle(svg.querySelector('.appendicular')).strokeDasharray!=='none' && !!svg.querySelector('pattern'),
    sevenSubdivisions:svg.querySelectorAll('[data-region]').length===7 && ['cranium','vertebral-column','thoracic-cage','pectoral-girdle','upper-limbs','hip-bones','lower-limbs'].every(id=>svg.querySelector(`[data-region="${id}"]`)),
    limbsSelectThreeRegions:JSON.stringify(JSON.parse(root.dataset.journeyConfig).stages.at(-1).regions)===JSON.stringify(['pectoral-girdle','upper-limbs','lower-limbs']),
    sacrumRemainsAxial:svg.querySelector('[data-bone="sacrum"]').closest('[data-division]').dataset.division==='axial',
    fusedCountsDistinct:text.includes('24 separate vertebrae + sacrum + coccyx') && text.includes('cervical 7') && text.includes('thoracic 12') && text.includes('lumbar 5') && text.includes('5 fused') && text.includes('4 fused') && text.includes('not extra adult bones'),
    adultTotalSeparate:!svg.textContent.includes('206') && !root.textContent.includes('206') && document.querySelector('.division-counts').textContent.includes('80') && document.querySelector('.division-counts').textContent.includes('126'),
    pectoralAndLimbAnatomy:panel('limb-tour').textContent.includes('clavicle + scapula on each side') && panel('limb-tour').textContent.includes('humerus + radius/ulna') && panel('limb-tour').textContent.includes('femur + patella + tibia/fibula'),
    checkedScaleChain:document.querySelector('#bone .scale-locator').textContent.includes('Magnified') && document.querySelectorAll('#bone .scale-locator li').length===3 && panel('limb-tour').querySelector('a[href="#bone"]'),
    retainedFigures:!!document.querySelector('#how [data-synced-config]') && !!document.querySelector('#bone .cross-section') && !!document.querySelector('#joints .compare-grid') && !!document.querySelector('#remodelling .cycle-diagram'),
    factsInPlace:document.querySelectorAll('#journey .df-tile').length===4 && document.querySelectorAll('#bone .df-tile').length===2 && document.querySelectorAll('#joints .df-tile').length===1 && document.querySelectorAll('#remodelling .df-tile').length===1,
  };
}});
