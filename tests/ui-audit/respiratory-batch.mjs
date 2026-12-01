import { runBatch } from './batch4-journey-checks.mjs';
await runBatch({system:'respiratory',ids:['condition','protect','conduct','branch','exchange'],
  extraAnchors:['disruptions','capacities','gas-transport'],figures:['#alveolus','#cycle','#capacities','#gas-transport'],staticChecks:()=>{
    const root=document.querySelector('#respiratory-journey'),svg=root.querySelector('.respiratory-route');
    const config=JSON.parse(root.dataset.journeyConfig),air=[...svg.querySelectorAll('[data-bulk-flow] path')],gas=[...svg.querySelectorAll('[data-diffusion] path')];
    const point=(e,end=false)=>e.getPointAtLength(end?e.getTotalLength():0);
    const labels=['Trachea (G0)','Main bronchi (G1)','Lobar bronchi (G2)','Segmental branches','G3–4','Conducting airways','G5–16','Terminal at G16','Resp. bronchioles','G17–19','Alveolar ducts','G20–22','Sacs (G23)'];
    const views=[...document.querySelectorAll('#alveolus .scale-locator li')];
    return {
      allFineBranchLabels:labels.every(label=>svg.textContent.includes(label)) && document.querySelectorAll('.branch-guide dt').length===7,
      treeNotSequentialSingleTube:svg.querySelector('[data-airway="mainbronchi"]').getAttribute('d').split('M').length===3 && svg.querySelector('[data-airway="lobar"]').getAttribute('d').split('M').length===6,
      correctLobeMapping:svg.querySelector('[data-airway="lobar"]').getAttribute('d').includes('M265 450L240 525M265 450V535M265 450L290 525M385 450L355 525M385 450L410 525'),
      sourceStationMapsMultipleLevels:config.stages.find(s=>s.id==='branch').regions.length===6 && !config.playback.branches,
      airInAndOut:air.length===7 && air.every(e=>getComputedStyle(e).strokeDasharray==='none' && getComputedStyle(e).markerStart!=='none' && getComputedStyle(e).markerEnd!=='none'),
      distinctDiffusion:gas.length===2 && gas.every(e=>getComputedStyle(e).strokeDasharray==='2px, 5px' && getComputedStyle(e).markerStart==='none' && getComputedStyle(e).markerEnd!==getComputedStyle(air[0]).markerEnd),
      noAirflowIntoBlood:air.every(e=>e.getBBox().y+e.getBBox().height<1048) && svg.querySelector('[data-anatomy="capillary"]').getBBox().y===1160,
      gasCrossesBarrier:gas.every(e=>Math.min(point(e).y,point(e,true).y)<1092 && Math.max(point(e).y,point(e,true).y)>1160),
      gasDirections:point(gas[0]).y<point(gas[0],true).y && point(gas[1]).y>point(gas[1],true).y,
      alveoliBeginOnRespiratoryBronchioles:svg.querySelector('[data-anatomy="respiratory-alveoli"]').getBBox().y<svg.querySelector('[data-anatomy="sacs"]').getBBox().y,
      mappedLabelLeaders:['nasal-cavity','throat','windpipe','mainbronchi','lobar','segmental','conducting','respiratory','ducts-sacs','alveoli','barrier'].every(id=>svg.querySelector('[data-label-for="'+id+'"]')),
      labelsHaveHalos:[...svg.querySelectorAll('text')].every(e=>getComputedStyle(e).paintOrder.startsWith('stroke')),
      connectedScaleChain:views.map(e=>e.querySelector('strong').textContent).join(' ')==='Body Lungs Alveolus' && views.slice(1).every(e=>e.textContent.includes('Magnified')) && views[2].getAttribute('aria-current')==='location',
      deeperLink:!!document.querySelector('#journey a[href="#alveolus"]') && document.querySelector('#alveolus .xs-title').textContent==='The blood–air barrier',
      correctedBarrierAndGenerations:document.querySelector('#alveolus').textContent.includes('less than 1 µm') && document.querySelector('.branch-guide').textContent.includes('terminal bronchioles (G16)') && root.textContent.includes('real paths vary'),
      separateBreathing:document.querySelectorAll('#cycle [data-synced-config]').length===1 && document.querySelector('#cycle .sd-title').textContent==='One breath cycle (~3.2 seconds at rest)',
      otherTeachingRetained:!!document.querySelector('#capacities .bar-chart') && document.querySelectorAll('#gas-transport .transport-card').length===2 && document.querySelectorAll('#disruptions .disruption-card').length===3,
      factsAtMechanisms:document.querySelectorAll('#alveolus .df-tile').length===3 && document.querySelectorAll('#cycle .df-tile').length===2 && document.querySelectorAll('#capacities .df-tile').length===1,
    };
  }});
