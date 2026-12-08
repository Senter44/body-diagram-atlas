import { runBatch } from './batch4-journey-checks.mjs';
await runBatch({system:'circulatory',ids:['receive-right','pump-lungs','exchange-lungs','receive-left','pump-body','exchange-body'],closedCircuit:true,teachingFigure:'#cardiac-monitor',
  extraAnchors:['heart-cross-section','vessels'],figures:['#ecg','#heart-cross-section','#composition','#vessels'],staticChecks:()=>{
    const root=document.querySelector('#circulatory-journey'),svg=root.querySelector('.circulatory-route');
    const blood=id=>svg.querySelector('[data-blood="'+id+'"]');
    const point=(e,end=false)=>e.getPointAtLength(end?e.getTotalLength():0);
    const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<.1;
    const meets=(a,b)=>near(point(blood(a),true),point(blood(b)));
    const atChamber=(id,chamber,end)=>{
      const p=point(blood(id),end),b=svg.querySelector('[data-anatomy="'+chamber+'"]').getBBox();
      return p.x>=b.x && p.x<=b.x+b.width && p.y>=b.y && p.y<=b.y+b.height;
    };
    const gas=[...svg.querySelectorAll('[data-gas]')];
    return {
      completeCircuit:JSON.parse(root.dataset.journeyConfig).playback.closeLoop===true && root.textContent.includes('returns to 01, then stops'),
      joinedLungBed:meets('pulmonary-artery','lung-poor') && meets('lung-poor','lung-rich') && meets('lung-rich','pulmonary-veins'),
      joinedBodyBed:meets('aorta','body-rich') && meets('body-rich','body-poor') && meets('body-poor','venae-cavae'),
      bothLoopsJoinSameHeart:atChamber('venae-cavae','right-atrium',true) && atChamber('tricuspid','right-atrium',false) && atChamber('tricuspid','right-ventricle',true) && atChamber('pulmonary-artery','right-ventricle',false) && atChamber('pulmonary-veins','left-atrium',true) && atChamber('mitral','left-atrium',false) && atChamber('mitral','left-ventricle',true) && atChamber('aorta','left-ventricle',false),
      fourOneWayValves:svg.querySelectorAll('[data-valve]').length===4 && [...svg.querySelectorAll('[data-blood]')].every(e=>getComputedStyle(e).markerEnd!=='none'),
      nonColourOxygenStates:getComputedStyle(blood('pulmonary-artery')).strokeDasharray!=='none' && getComputedStyle(blood('pulmonary-veins')).strokeDasharray==='none' && root.textContent.includes('O₂-poor') && root.textContent.includes('O₂-rich'),
      pulmonaryException:root.querySelector('[data-station-panel="pump-lungs"]').textContent.includes('Pulmonary artery carries O₂-poor') && root.querySelector('[data-station-panel="receive-left"]').textContent.includes('Pulmonary veins return O₂-rich'),
      fourSeparateGasArrows:gas.length===4 && gas.every(e=>getComputedStyle(e).strokeDasharray==='2px, 5px' && getComputedStyle(e).markerEnd!==getComputedStyle(blood('aorta')).markerEnd),
      exchangeDirections:gas.every(e=>['lung-o2','body-o2'].includes(e.dataset.gas) ? point(e).y<point(e,true).y : point(e).y>point(e,true).y),
      gasArrowsMeetBeds:gas.every(e=>e.dataset.gas.startsWith('lung') ? [point(e).y,point(e,true).y].includes(165) : [point(e).y,point(e,true).y].includes(840)),
      staticPathsVisible:[...svg.querySelectorAll('[data-blood],[data-gas]')].every(e=>getComputedStyle(e).opacity==='1' && !e.closest('[data-region]')),
      noElectricalPath:!svg.querySelector('[data-signal],[data-segment]') && !svg.textContent.match(/SA node|AV node|Purkinje|His/),
      separateElectricalTeaching:document.querySelector('#ecg #cm-title').textContent==='The cardiac cycle, decoded' && document.querySelectorAll('#cardiac-monitor .cm-card').length===6 && !!document.querySelector('#ecg [data-phase-select="qrs"]') && document.querySelectorAll('#ecg [data-valve]').length===4 && !!document.querySelector('#ecg [data-signal-path="purkinje"]') && !document.querySelector('#ecg [data-synced-config]'),
      retainedFigures:document.querySelector('#heart-cross-section .xs-title').textContent==='The four-chamber heart' && !!document.querySelector('#composition .donut-chart') && document.querySelectorAll('#vessels .vessel-row').length===7,
      factsAtMechanisms:document.querySelectorAll('#journey .df-tile').length===2 && document.querySelectorAll('#ecg .df-tile').length===1 && document.querySelectorAll('#vessels .df-tile').length===3,
      approximationKept:document.querySelector('#journey').textContent.includes('A drop of blood completes the full loop in about 60 seconds at rest.'),
      labelsHaveHalos:[...svg.querySelectorAll('text')].every(e=>getComputedStyle(e).paintOrder.startsWith('stroke')),
    };
  }});
