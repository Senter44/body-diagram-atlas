import {runBatch} from './batch6-journey-checks.mjs';
await runBatch({system:'reproductive',groups:[{track:'female',ids:['release','carry','receive','lower']},{track:'male',ids:['produce','mature','transport','glands','exit']}],extraAnchors:['how'],figures:['#how','#cycle','.cycle-diagram','#fertilization','#pregnancy'],staticChecks:()=>{
  const r=document.querySelector('#reproductive-journey'),female=r.querySelector('[data-anatomy-track="female"]'),male=r.querySelector('[data-anatomy-track="male"]'),c=JSON.parse(r.dataset.journeyConfig);
  const f=female.getBoundingClientRect(),m=male.getBoundingClientRect();
  const egg=female.querySelector('[data-flow]'),end=egg.getPointAtLength(egg.getTotalLength()),uterus=female.querySelector('[data-anatomy="uterus"]').getBBox();
  const body=female.querySelector('[data-anatomy="cervix"]').getBBox();
  return {
    readableReferenceKey:parseFloat(getComputedStyle(document.querySelector('.reference-label-key')).fontSize)>=14&&['Ovary','Uterus','Cervix','Vagina','Urinary bladder','Urethra','Rectum','Symphysis pubis','Mons pubis','Clitoris','Labia majora','Labia minora'].every(label=>document.querySelector('.reference-label-key').textContent.includes(label)),
    independentPanels:innerWidth===390?f.bottom<m.top:f.right<m.left&&Math.abs(f.top-m.top)<2,
    noPathJoiningTracks:r.querySelectorAll('.jm-map').length===2&&[...r.querySelectorAll('path,line,polyline,polygon')].every(p=>p.closest('[data-anatomy-track]'))&&female.ownerSVGElement===null&&male.ownerSVGElement===null,
    noSharedClock:!c.timeAxis&&!r.querySelector('[data-time-band]')&&c.playback.tracks.length===2&&c.playback.tracks.every(t=>t.order.every(id=>c.stages.find(s=>s.id===id).track===t.id)),
    eggArrowEndsInsideUterus:end.x>=uterus.x&&end.x<=uterus.x+uterus.width&&end.y>=uterus.y&&end.y<uterus.y+uterus.height&&end.y<body.y,
    noOnwardEggArrow:female.querySelectorAll('[data-flow]').length===1&&egg.dataset.from==='fimbriae'&&egg.dataset.to==='uterus'&&!female.querySelector('[data-region="lower-tract"] [marker-end]'),
    implantationConditional:female.textContent.includes('If fertilised: possible')&&r.querySelector('[data-station-panel="lower"]').textContent.includes('Sperm enter and menstrual fluid leaves'),
    spermRouteAndGlands:male.querySelectorAll('[data-flow="sperm"]').length===5&&['testis','epididymis','vas-deferens','behind-bladder','seminal-vesicle','prostate','bulbourethral','urethra'].every(id=>male.querySelector('[data-anatomy="'+id+'"]')),
    testicular74Days:male.querySelector('[data-duration-at="testes"]').textContent==='Testes: ~74 days'&&male.textContent.includes('Then: epididymal maturation')&&r.querySelector('[data-station-panel="produce"]').textContent.includes('about 74 days in the testes'),
    allSeparateTeachingRetained:['The Ovary & Uterus, in Sync','The Menstrual Cycle — Hormones','The HPG Axis','Spermatogenesis','Fertilisation → Implantation','Contraception Methods','Pregnancy Trimester Timeline'].every(s=>document.body.textContent.includes(s)),
    correctionsKept:document.querySelector('#how').textContent.includes('starts on day 1')&&document.querySelector('#how').textContent.includes('sperm survival extends the fertile window')&&document.querySelector('#fertilization').textContent.includes('The first week after fertilisation'),
    timelinePhoneLayout:[...document.querySelectorAll('.tl-strip')].every(e=>innerWidth!==390||getComputedStyle(e).flexDirection==='column'),
  };
}});
