// PR includes P; the selectable PR phase is its flat segment.
// One schematic 1,000 ms beat using the durations already taught on this page.
export const cardiacPhases = [
  { id:'p', short:'P', label:'P wave', description:'Atrial depolarisation — both atria contract to push blood into ventricles.', duration:'~80 ms', start:0, end:80, sample:65, action:'SA node fires; the atria depolarise and begin contracting during P.' },
  { id:'pr', short:'PR', label:'PR interval', description:'Electrical signal pauses at the AV node so atria empty before ventricles fire; the PR interval spans P onset to QRS onset.', duration:'120–200 ms', start:80, end:180, sample:130, action:'AV-node delay while the atria finish emptying through the open tricuspid and mitral valves. The flat part is the PR segment.' },
  { id:'qrs', short:'QRS', label:'QRS complex', description:'Ventricular depolarisation — bundle of His → Purkinje fibres → ventricles contract powerfully.', duration:'70–110 ms', start:180, end:280, sample:250, action:'The signal runs down His, the bundle branches and Purkinje fibres. AV valves close; pressure builds with all valves shut.' },
  { id:'st', short:'ST', label:'ST segment', description:'Plateau — ventricles fully contracted, ejection in progress, electrically isoelectric.', duration:'80–120 ms', start:280, end:400, sample:340, action:'Pressure opens the pulmonary and aortic valves: blue blood to the lungs, red to the body.' },
  { id:'t', short:'T', label:'T wave', description:'Ventricular repolarisation — ventricles relax and reset for next beat.', duration:'~160 ms', start:400, end:560, sample:540, action:'Ventricles repolarise as ejection slows. Semilunar valves close when ejection ends; all valves are briefly shut.' },
  { id:'tp', short:'TP', label:'TP interval', description:'Diastole — whole heart at rest, chambers refilling with blood.', duration:'~400 ms', start:560, end:1000, sample:760, action:'Relaxed ventricles fill through open AV valves from the venae cavae and pulmonary veins.' },
] as const;
export const cycleMs = 1000;
export const ecgBaseline = 175;
export const traceX = (time: number) => time * .4;
export const phaseAt = (time: number) => cardiacPhases.find(p => time < p.end) ?? cardiacPhases[5];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
export function cardiacState(time: number) {
  const phase = phaseAt(time);
  const avOpen = time < 230 || time >= 560;
  const semilunarOpen = time >= 280 && time < 520;
  const atrialSqueeze = smooth((time - 40) / 100) * (1 - smooth((time - 175) / 45));
  const ventricularSqueeze = smooth((time - 230) / 110) * (1 - smooth((time - 450) / 110));
  // Relative schematic volumes, separate from wall tension. Neither closed-valve
  // interval changes volume; venous return refills the atria during systole.
  const atrialVolume = time < 180
    ? 1 - .28 * smooth((time - 40) / 140)
    : .72 + .28 * smooth((time - 180) / 380);
  const ventricularVolume = time < 180 ? .92 + .08 * smooth((time - 40) / 140)
    : time < 280 ? 1
    : time < 520 ? 1 - .36 * smooth((time - 280) / 240)
    : time < 560 ? .64
    : .64 + .28 * smooth((time - 560) / 440);
  return { phase, avOpen, semilunarOpen, atrialSqueeze, ventricularSqueeze, atrialVolume, ventricularVolume,
    signal: time < 80 ? 'atria' : time < 180 ? 'av' : time < 280 ? 'ventricles' : time < 400 ? 'plateau' : time < 560 ? 'repolarising' : 'rest',
    mechanics: time < 40 ? 'Filling' : time < 180 ? 'Atrial squeeze' : time < 230 ? 'Ventricles activating' : time < 280 ? 'Isovolumetric contraction' : time < 520 ? 'Ventricular ejection' : time < 560 ? 'Isovolumetric relaxation' : 'Passive filling',
    sound: time >= 230 && time < 280 ? 'valves close — 1st sound' : time >= 520 && time < 560 ? 'valves close — 2nd sound' : '',
  };
}
// Continuous lead-II geometry retained from the owner's trace: small P/Q,
// tall R, small S back to baseline, flat ST and an asymmetric T.
export const ecgBeat = (offset: number) => {
  const x = (ms: number) => offset + traceX(ms);
  const [p,pr,qrs,st,t,tp] = cardiacPhases;
  const q = (fraction:number) => qrs.start + fraction * (qrs.end-qrs.start);
  return `M${x(p.start)},175 C${x(14)},158 ${x(66)},158 ${x(p.end)},175 L${x(pr.end)},175 L${x(q(.19))},182 L${x(q(.51))},105 L${x(q(.81))},192 L${x(qrs.end)},175 L${x(st.end)},175 C${x(442)},172 ${x(474)},145 ${x(509)},146 C${x(534)},147 ${x(547)},165 ${x(t.end)},175 L${x(tp.end)},175`;
};
