import { runBatch } from './batch5-journey-checks.mjs';
await runBatch({system:'integumentary',ids:['barrier','support','padding','sweat','oil'],extraAnchors:['how','epidermal-layers','melanin'],figures:['#how','#epidermal-layers','#wound','#melanin'],staticChecks:()=>{
  const root=document.querySelector('#integumentary-journey'),svg=root.querySelector('.integumentary-route');
  const anatomy=id=>svg.querySelector(`[data-anatomy="${id}"]`),bounds=e=>e.getBBox();
  const dermis=bounds(svg.querySelector('[data-layer="dermis"]')),hypodermis=bounds(svg.querySelector('[data-layer="hypodermis"]'));
  const seb=bounds(anatomy('sebaceous-lobules')),coil=bounds(anatomy('sweat-coil')),duct=anatomy('sweat-duct');
  const end=duct.getPointAtLength(duct.getTotalLength()),start=duct.getPointAtLength(0),pore=bounds(anatomy('pore'));
  const oil=anatomy('sebaceous-duct'),oilEnd=oil.getPointAtLength(oil.getTotalLength()),follicle=bounds(anatomy('follicle'));
  return {
    zeroFlowArrows:!svg.querySelector('marker,[marker-end],[marker-start],[data-flow]') && [...svg.querySelectorAll('*')].every(e=>getComputedStyle(e).markerEnd==='none' && getComputedStyle(e).markerStart==='none'),
    noImpliedFlow:root.textContent.includes('tour order, not a flow') && root.textContent.includes('Glands are not extra layers'),
    threeLayersInOrder:JSON.stringify([...svg.querySelectorAll('[data-layer]')].map(e=>e.dataset.layer))===JSON.stringify(['epidermis','dermis','hypodermis']) && bounds(svg.querySelector('[data-layer="epidermis"]')).y<dermis.y && dermis.y<hypodermis.y,
    glandsNotInLayerList:document.querySelectorAll('[data-layer-list] li').length===3 && !document.querySelector('[data-layer-list]').textContent.match(/gland/i) && root.querySelectorAll('[data-station-kind="layer"]').length===3 && root.querySelectorAll('[data-station-kind="structure"]').length===2,
    sebaceousInDermis:seb.y>=dermis.y && seb.y+seb.height<dermis.y+dermis.height && !anatomy('sebaceous-lobules').closest('[data-layer]'),
    oilDuctOpensIntoFollicle:oilEnd.x>=follicle.x && oilEnd.x<=follicle.x+follicle.width && oilEnd.y>=follicle.y && oilEnd.y<=follicle.y+follicle.height,
    coilDeepAndDuctReachesPore:coil.y>dermis.y+dermis.height*.75 && coil.y<hypodermis.y && coil.y+coil.height>hypodermis.y && start.x>=coil.x && start.x<=coil.x+coil.width && Math.abs(end.x-(pore.x+pore.width/2))<1 && Math.abs(end.y-(pore.y+pore.height/2))<1,
    fourThinStrata:svg.querySelector('[data-layer="epidermis"]').querySelectorAll('rect').length===4 && root.textContent.includes('4 thin / 5 thick'),
    thickSkinQualification:document.querySelector('#epidermal-layers').textContent.includes('thick skin') && document.querySelector('#epidermal-layers').textContent.includes('stratum lucidum is absent') && document.querySelector('#epidermal-layers').textContent.includes('lacks hair follicles and sebaceous glands'),
    checkedDeeperView:!!root.querySelector('a[href="#epidermal-layers"]') && document.querySelectorAll('#epidermal-layers .scale-locator li').length===3 && document.querySelector('#epidermal-layers .scale-locator').textContent.includes('Magnified'),
    thermoMergedWithAllDetails:document.querySelector('#how').contains(document.querySelector('#thermo')) && ['0.58 kcal','30°C','5×','Brown fat','infants','shade','blue tinge','less effective'].every(t=>document.querySelector('#how').textContent.includes(t)) && !document.querySelector('.thermo-grid'),
    woundAndUVRetained:document.querySelector('#wound').textContent.includes('~80%') && document.querySelector('#melanin').textContent.includes('Melanin caps over nuclei'),
    factsInPlace:document.querySelectorAll('#journey .df-tile').length===3 && document.querySelectorAll('#how .df-tile').length===1 && document.querySelectorAll('#epidermal-layers .df-tile').length===2,
  };
}});
