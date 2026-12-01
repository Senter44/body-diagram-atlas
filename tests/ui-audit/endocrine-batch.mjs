// ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/endocrine-batch.mjs [loopback URL]
import { runBatch } from './batch3-journey-checks.mjs';
await runBatch({system:'endocrine',ids:['release','relay','thyroid','tissues','inhibit'],figures:['.diurnal-chart','.cycle-diagram'],staticChecks:()=>{
  const root=document.querySelector('#endocrine-journey'),svg=root.querySelector('.endocrine-route'),config=JSON.parse(root.dataset.journeyConfig);
  const edges=[...svg.querySelectorAll('[data-hormone]')],feedback=[...svg.querySelectorAll('[data-feedback]')];
  const glands=id=>svg.querySelector('[data-anatomy="'+id+'"]');
  const midpoint=e=>{const b=e.getBBox();return {x:b.x+b.width/2,y:b.y+b.height/2};};
  const inHead=e=>{const p=midpoint(e),b=glands('head').getBBox();return p.x>=b.x && p.x<=b.x+b.width && p.y>=b.y && p.y<=b.y+b.height;};
  const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
  return {
    exampleLabel:root.querySelector('h3').textContent==='One example: thyroid axis (HPT)' && root.textContent.includes('not every gland’s wiring'),
    headGlands:[glands('hypothalamus'),glands('pituitary')].every(inHead),
    thyroidInNeck:midpoint(glands('thyroid')).y>glands('head').getBBox().y+glands('head').getBBox().height && midpoint(glands('thyroid')).y<302,
    forwardHormones:edges.map(e=>e.dataset.hormone).join(' ')==='TRH TSH T3/T4' && edges.every(e=>getComputedStyle(e).markerEnd!=='none' && getComputedStyle(e).strokeDasharray==='none'),
    forwardGeometry:edges.every(e=>distance(e.getPointAtLength(0),midpoint(glands(e.dataset.from)))<40 && distance(e.getPointAtLength(e.getTotalLength()),midpoint(glands(e.dataset.to)))<40),
    bloodTransport:root.textContent.includes('through portal blood') && svg.textContent.includes('in blood'),
    twoFeedbackTargets:feedback.map(e=>e.dataset.feedback).join(' ')==='hypothalamus pituitary',
    feedbackFromCirculatingHormone:feedback.every(e=>e.dataset.from==='circulating-T3/T4' && e.getPointAtLength(0).x===250 && e.getPointAtLength(0).y===430),
    feedbackReachesGlands:feedback.every(e=>distance(e.getPointAtLength(e.getTotalLength()),midpoint(glands(e.dataset.feedback)))<20),
    dashedInhibition:feedback.every(e=>getComputedStyle(e).strokeDasharray!=='none' && getComputedStyle(e).markerEnd!==getComputedStyle(edges[0]).markerEnd),
    flatEndsNotArrows:svg.querySelector('[data-symbol="inhibition"] path').getAttribute('d')==='M7 1V17' && svg.querySelector('[data-symbol="inhibition"] path').getAttribute('fill')==='none',
    monochromeSemantics:root.querySelector('.jm-key [data-end="inhibition"]')!==null && svg.textContent.includes('Dashed + flat ends = inhibition'),
    visibleBeforeSelection:[...edges,...feedback].every(e=>getComputedStyle(e).opacity==='1'),
    playOnceVisible:config.playback.mode==='play-once' && root.textContent.includes('one illustrative cycle, then stops'),
    inhibitionNotShutdown:root.querySelector('[data-station-panel="inhibit"]').textContent.includes('reduces hormone synthesis and release'),
    retainedTeaching:document.querySelector('.compare-grid')?.textContent.includes('Glucagon') && !!document.querySelector('#rhythm .diurnal-chart') && document.querySelector('.cycle-diagram h3')?.textContent==='Blood glucose homeostasis',
    factsInPlace:document.querySelectorAll('#rhythm .df-tile').length===2 && document.querySelector('.cycle-diagram').parentElement.querySelector('.df-tile h3').textContent==='Insulin half-life',
  };
}});
