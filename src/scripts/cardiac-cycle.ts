import { cardiacPhases, cardiacState, cycleMs, phaseAt } from '../data/cardiac-cycle';

type Point = { x: number; y: number; angle: number };
// Read SVG geometry once. The animation loop performs no layout/geometry reads.
function samplePath(path: SVGPathElement, count = 160): Point[] {
  const length = path.getTotalLength();
  return Array.from({length:count+1},(_,i) => {
    const p = path.getPointAtLength(length*i/count);
    const next = path.getPointAtLength(Math.min(length,length*i/count+.5));
    const prev = path.getPointAtLength(Math.max(0,length*i/count-.5));
    return { x:p.x, y:p.y, angle:Math.atan2(next.y-prev.y,next.x-prev.x)*180/Math.PI };
  });
}

export function initCardiacMonitor(root: HTMLElement) {
  if (root.dataset.ready) return;
  const one = <T extends Element>(selector:string) => root.querySelector<T>(selector)!;
  const all = <T extends Element>(selector:string) => [...root.querySelectorAll<T>(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const play = one<HTMLButtonElement>('[data-action="play"]');
  const speedControl = one<HTMLSelectElement>('[data-speed]');
  const current = one<SVGElement>('[data-trace-current]');
  const history = one<SVGElement>('[data-trace-history]');
  const head = one<SVGElement>('[data-write-head]');
  const heart = one<SVGElement>('[data-heart]');
  const phaseControls = all<HTMLElement>('[data-phase-select]');
  const phaseHighlights = all<HTMLElement|SVGElement>('[data-phase-card],[data-phase-label],[data-phase-select]');
  const announcement = one<HTMLElement>('[data-announcement]');
  const phaseTitle = one<HTMLElement>('[data-phase-title]');
  const description = one<HTMLElement>('[data-phase-description]');
  const action = one<HTMLElement>('[data-phase-action]');
  const mechanics = one<HTMLElement>('[data-mechanics]');
  const avLabel = one<HTMLElement>('[data-av-label]');
  const slLabel = one<HTMLElement>('[data-sl-label]');
  const sound = one<HTMLElement>('[data-sound]');
  const status = one<HTMLElement>('[data-status]');
  const rate = one<HTMLElement>('[data-rate]');
  const atria = all<SVGElement>('.cm-atrial-cavity');
  const ventricles = all<SVGElement>('.cm-ventricular-cavity');
  const atrialWalls = all<SVGElement>('[data-wall="atria"]');
  const ventricularWalls = all<SVGElement>('[data-wall="ventricles"]');
  const saNodes = all<SVGElement>('[data-node="sa"]');
  const avNodes = all<SVGElement>('[data-node="av"]');
  const signalGlows = all<SVGElement>('[data-signal-glow]');
  const signalMasks = new Map(all<SVGElement>('[data-signal-mask]').map(el=>[el.dataset.signalMask!,el]));
  const repolarisation = one<SVGElement>('[data-repolarisation]');
  const valves = all<SVGElement>('[data-valve]').map(el=>({el,
    left:el.querySelector<SVGElement>('[data-leaf="left"]')!,right:el.querySelector<SVGElement>('[data-leaf="right"]')!}));
  const routes = new Map(all<SVGPathElement>('[data-flow-route]').map(path=>[path.dataset.flowRoute!,samplePath(path)]));
  const particles = all<SVGElement>('[data-flow-particle]').map(el=>({el,points:routes.get(el.dataset.flowParticle!)!,offset:Number(el.dataset.offset),gate:el.dataset.gate}));
  const tracePoints = samplePath(one<SVGPathElement>('[data-ecg-path]'),2400);
  const traceY = Array.from({length:801},(_,x)=>{
    const index = tracePoints.findIndex(p=>p.x>=x);
    const b = tracePoints[Math.max(0,index)], a = tracePoints[Math.max(0,index-1)];
    return a.y+(b.y-a.y)*(x-a.x)/Math.max(.001,b.x-a.x);
  });
  let elapsed = 0, speed = .5, playing = !reduce.matches, inView = false;
  let previewIndex: number|undefined;
  let frame: number|undefined, last: number|undefined, sweeping = !reduce.matches;
  let lastPhase = '', lastSelection = '', lastMechanics = '';
  const clamp = (v:number) => Math.max(0,Math.min(1,v));
  const opacity = (els:SVGElement[],value:number) => els.forEach(e=>e.style.opacity=String(value));

  function render() {
    const time = previewIndex===undefined ? elapsed % cycleMs : cardiacPhases[previewIndex].sample;
    const state = cardiacState(time);
    const selectedPhase = phaseAt(elapsed % cycleMs).id;
    root.dataset.cycleTime = time.toFixed(2);
    root.dataset.preview = previewIndex===undefined?'':state.phase.id;
    root.dataset.atrialVolume = String(state.atrialVolume);
    root.dataset.ventricularVolume = String(state.ventricularVolume);
    root.dataset.av = state.avOpen?'open':'closed';
    root.dataset.semilunar = state.semilunarOpen?'open':'closed';
    root.dataset.signal = state.signal;
    if (lastPhase !== state.phase.id) {
      lastPhase = state.phase.id;
      root.dataset.phase = lastPhase; heart.dataset.phase = lastPhase;
      phaseHighlights.forEach(e=>e.dataset.active=String((e.dataset.phaseSelect || e.dataset.phaseCard || e.dataset.phaseLabel)===lastPhase));
      phaseTitle.textContent = state.phase.label;
      description.textContent = state.phase.description;
      action.textContent = state.phase.action;
    }
    if(lastSelection!==selectedPhase) {
      lastSelection=selectedPhase;
      phaseControls.forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.phaseSelect===selectedPhase)));
    }
    if (lastMechanics !== state.mechanics) {
      lastMechanics = state.mechanics;
      mechanics.textContent = state.mechanics;
      avLabel.textContent = state.avOpen?'Open':'Closed';
      slLabel.textContent = state.semilunarOpen?'Open':'Closed';
      sound.textContent = state.sound || '\u00a0';
    }
    // Linear cavity dimensions follow volume; wall activity has its own opacity.
    atria.forEach(e=>e.style.transform=`scale(${Math.cbrt(state.atrialVolume)})`);
    ventricles.forEach(e=>e.style.transform=`scale(${Math.cbrt(state.ventricularVolume)})`);
    opacity(atrialWalls,state.atrialSqueeze*.7);
    opacity(ventricularWalls,state.ventricularSqueeze*.7);
    for (const {el,left,right} of valves) {
      const isAV = el.dataset.kind==='av';
      const open = isAV?state.avOpen:state.semilunarOpen;
      el.dataset.state = open?'open':'closed';
      const angle = open?(isAV?65:-65):0;
      left.style.transform=`rotate(${angle}deg)`; right.style.transform=`rotate(${-angle}deg)`;
    }
    opacity(saNodes,time<80?1-time/100:0);
    opacity(avNodes,time>=80 && time<180?.85:0);
    for (const el of signalGlows) {
      const kind = el.dataset.signalGlow!;
      const start = kind==='atria'?0:kind==='his'?180:kind==='branches'?205:240;
      const end = kind==='atria'?80:280;
      const duration = kind==='atria'?65:kind==='his'?25:kind==='branches'?35:40;
      el.style.opacity=time>=start && time<end?'0.85':'0';
      // Reveal across the atria, down His/branches, then up from the apex.
      signalMasks.get(kind)!.style.transform=`${kind==='atria'?'scaleX':'scaleY'}(${clamp((time-start)/duration)})`;
    }
    repolarisation.style.opacity=time>=400 && time<560?String(.15+.4*Math.sin((time-400)/160*Math.PI)): '0';
    for (const p of particles) {
      const open = !p.gate || (p.gate==='av'?state.avOpen:state.semilunarOpen);
      const progress = ((previewIndex===undefined?elapsed:time)/650+p.offset)%1;
      const i = progress*(p.points.length-1), a=p.points[Math.floor(i)],b=p.points[Math.min(p.points.length-1,Math.floor(i)+1)];
      const f=i%1;
      p.el.style.transform=`translate(${a.x+(b.x-a.x)*f}px,${a.y+(b.y-a.y)*f}px) rotate(${a.angle}deg)`;
      p.el.style.opacity=open?String(Math.min(1,Math.sin(progress*Math.PI)*3)):'0';
    }
    if (sweeping && !reduce.matches && previewIndex===undefined) {
      // Two complete beats per sweep keep the ECG and cardiac phase aligned at wrap.
      const x=(elapsed%2000)*.4;
      current.style.clipPath=`inset(0 ${100-x/8}% 0 ${Math.max(0,x+28-800)/8}%)`;
      history.style.display='';history.style.clipPath=`inset(0 0 0 ${Math.min(100,(x+28)/8)}%)`;
      head.style.display='';head.style.transform=`translate(${x}px,${traceY[Math.round(x)]}px)`;
    } else {
      current.style.clipPath='none'; history.style.display='none'; head.style.display='none';
    }
  }
  function tick(now:number) {
    frame=undefined;
    if(last!==undefined) elapsed+=Math.min(100,now-last)*speed;
    last=now; render(); frame=requestAnimationFrame(tick);
  }
  function syncPlayback() {
    const running=playing && previewIndex===undefined && inView && !document.hidden && !reduce.matches;
    root.dataset.playing=String(playing);root.dataset.running=String(running);
    play.textContent=reduce.matches?'Step mode':playing?'Pause':'Play';
    play.disabled=reduce.matches;play.setAttribute('aria-pressed',String(playing));
    status.textContent=previewIndex!==undefined?'Preview':reduce.matches?'Step mode':playing?(running?'Playing':'Suspended'):'Paused';
    rate.textContent=reduce.matches?'~60 bpm · step mode':speed<1?'~60 bpm · slowed':'~60 bpm · real time';
    if(frame!==undefined) cancelAnimationFrame(frame);
    frame=undefined;last=undefined;
    if(running) frame=requestAnimationFrame(tick);
  }
  function jump(index:number,reset=false) {
    const phase=cardiacPhases[(index+cardiacPhases.length)%cardiacPhases.length];
    previewIndex=undefined;
    elapsed=reset?0:1000+phase.sample;
    playing=false;sweeping=false;render();syncPlayback();
    // Only explicit selection/stepping/Reset speaks; autoplay and previews stay quiet.
    announcement.replaceChildren(document.createTextNode(`${phase.label}. ${phase.description}`));
  }
  function step(delta:number) { jump(cardiacPhases.findIndex(p=>p.id===phaseAt(elapsed%cycleMs).id)+delta); }
  root.addEventListener('click',event=>{
    const el=(event.target as Element).closest<HTMLElement>('[data-action],[data-phase-select]');
    if(!el || !root.contains(el))return;
    if(el.dataset.phaseSelect) {event.preventDefault();jump(cardiacPhases.findIndex(p=>p.id===el.dataset.phaseSelect));return;}
    if(el.dataset.action==='play' && !reduce.matches) {playing=!playing;sweeping=true;render();syncPlayback();}
    if(el.dataset.action==='reset')jump(0,true);
    if(el.dataset.action==='previous')step(-1);
    if(el.dataset.action==='next')step(1);
  });
  root.addEventListener('keydown',event=>{
    if((event.target as Element).closest('select,input') || event.altKey || event.ctrlKey || event.metaKey)return;
    if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault();
      const control=(event.target as Element).closest<HTMLElement>('[data-phase-select]');
      if(control) {
        const index=event.key==='Home'?0:event.key==='End'?5:phaseControls.indexOf(control)+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1);
        phaseControls[(index+phaseControls.length)%phaseControls.length].focus();
        return;
      }
      if(event.key==='Home')jump(0);else if(event.key==='End')jump(5);
      else step(['ArrowRight','ArrowDown'].includes(event.key)?1:-1);
    } else if(event.key===' ' || event.key==='Enter') {
      const el=(event.target as Element).closest<HTMLElement>('[data-phase-select]');
      if(el) {event.preventDefault();jump(cardiacPhases.findIndex(p=>p.id===el.dataset.phaseSelect));}
    }
  });
  phaseControls.forEach((control,index)=>{
    control.setAttribute('role','button');control.tabIndex=0;
    control.setAttribute('aria-label',`Explore ${cardiacPhases[index].label}`);
    control.addEventListener('pointerenter',event=>{
      if(event.pointerType==='touch')return;
      previewIndex=index;render();syncPlayback();
    });
    control.addEventListener('pointerleave',()=>{
      if(previewIndex!==index)return;
      previewIndex=undefined;render();syncPlayback();
    });
  });
  speedControl.addEventListener('change',()=>{speed=Number(speedControl.value);syncPlayback();});
  document.addEventListener('visibilitychange',syncPlayback);
  reduce.addEventListener('change',()=>{previewIndex=undefined;playing=false;sweeping=false;render();syncPlayback();});
  new IntersectionObserver(entries=>{
    // Rapid scrolls can queue more than one transition; the newest entry wins.
    for(const entry of entries) inView=entry.isIntersecting;
    syncPlayback();
  },{threshold:0}).observe(root);
  one<HTMLElement>('.cm-controls').hidden=false;
  one<HTMLElement>('#cm-help').hidden=false;
  root.tabIndex=0;root.setAttribute('aria-describedby','cm-caption cm-help');
  root.dataset.ready='true';render();syncPlayback();
}
