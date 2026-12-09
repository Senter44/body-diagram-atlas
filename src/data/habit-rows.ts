/** Editorial summaries, keyed by the immutable tip title. Evidence is in batch7-tips-mapping.md. */
export interface HabitMapping {
  icon: string;
  part: string;
  benefit: string;
  context: string;
  also?: string;
}

export const habitRows: Record<string, Record<string, HabitMapping>> = {
  "digestive": {
    "Stay Hydrated": {"icon":"drop","part":"Saliva · stomach · waste","benefit":"Fluids and lubrication","context":"~2–2.5 L of fluids daily for healthy adults without a prescribed fluid limit; more if active or in heat."},
    "Eat the Rainbow & Fibre": {"icon":"leaf","part":"Gut microbiome","benefit":"Variety linked with diversity","context":"30+ plant foods per week: observational association, not a universal target; soluble + insoluble fibre."},
    "Chew Thoroughly": {"icon":"plate","part":"Digestion","benefit":"Slower eating; breaks food up","context":"20–30 chews per bite as a rough cue; one of several voluntary digestive actions."},
    "Move Your Body": {"icon":"activity","part":"Gut transit · microbiome","benefit":"Less constipation; more diversity","context":"Exercise; athletes have more diverse gut bacteria."},
    "Prioritise Sleep": {"icon":"moon","part":"Gut barrier · microbiome","benefit":"Barrier function + diversity","context":"7–9 hours; the gut has a circadian rhythm."},
    "Try Time-Restricted Eating": {"icon":"clock","part":"Gut cleaning wave","benefit":"Leaves an overnight fast","context":"10–12 hour eating window leaves an overnight fast; not proven to boost the gut's between-meal cleaning wave."},
  },
  "nervous": {
    "Protect Sleep": {"icon":"moon","part":"Brain · glymphatic system","benefit":"Sleep-linked brain-fluid movement","context":"Deep sleep; amyloid-β clearance still under study. Chronic sleep loss is linked with, not proven to cause, neurodegeneration."},
    "Keep Learning": {"icon":"book","part":"Synapses","benefit":"New connections at any age","context":"Novelty + mental challenge: languages, instruments, dance."},
    "Move Often": {"icon":"activity","part":"Neurons · BDNF","benefit":"Cognitive gains","context":"Aerobic exercise; even 20 min/day."},
    "Stay Social": {"icon":"heart","part":"Cognition","benefit":"Linked to healthy brain aging","context":"In aging; loneliness is linked with dementia in observational studies (the smoking comparison was about mortality)."},
    "Mindfulness": {"icon":"leaf","part":"Prefrontal cortex · amygdala","benefit":"Possible functional MRI changes","context":"Regular meditation; some studies show changes after 8 weeks. Cortical thickening isn't consistently shown."},
    "Omega-3s & Antioxidants": {"icon":"plate","part":"Brain","benefit":"DHA is a brain fat","context":"~60% fat by dry weight; DHA is one important fatty acid. Fish, walnuts, flax; berries + greens for antioxidants."},
  },
  "circulatory": {
    "Move Daily": {"icon":"activity","part":"Heart","benefit":"Lower resting rate; better stroke volume","context":"150 min/week moderate cardio: ~30% lower cardiovascular mortality risk vs inactivity (cohort studies)."},
    "Mind the Salt": {"icon":"plate","part":"Blood pressure","benefit":"Limit sodium-driven pressure rises","context":"<2,300 mg/day; check bread, sauces and processed-food labels."},
    "Stay Smoke-Free": {"icon":"shield","part":"Vessel linings · BP","benefit":"Quitting lowers cardiovascular risk","context":"Within 5 years versus continuing smokers; excess risk versus never-smokers can persist longer."},
    "Know Your Numbers": {"icon":"magnify","part":"Cardiovascular risk","benefit":"Catch silent risks early","context":"Annual checks: BP, LDL, HDL, triglycerides, HbA1c, resting heart rate."},
    "Hydrate": {"icon":"drop","part":"Blood","benefit":"Avoid dehydration strain","also":"heart","context":"Baseline ~2–2.5 L/day for healthy adults without a prescribed fluid limit; more in heat or exercise. Water: plasma ~92%, whole blood ~80%; red cells ~45% by volume. Mild dehydration thickens blood."},
    "Omega-3s": {"icon":"plate","part":"Vessels · triglycerides","benefit":"Lower triglycerides + inflammation","context":"Oily fish 2× a week, or plant sources: flax/chia/walnuts."},
  },
  "respiratory": {
    "Cardio": {"icon":"activity","part":"Diaphragm · intercostals","benefit":"Fitness + efficient O₂ use","context":"Aerobic exercise; healthy adult lung capacity usually changes little with short-term training."},
    "Smoke-Free Life": {"icon":"shield","part":"Cilia · alveoli","benefit":"Cessation begins repair","context":"Within weeks; smoking destroys cilia and scars alveoli (COPD)."},
    "Air Quality": {"icon":"shield","part":"Lung tissue","benefit":"Protection from PM2.5","context":"PM2.5: HEPA filters, masks + ventilation."},
    "Breathing Exercises": {"icon":"activity","part":"Breathing","benefit":"Less stress; better O₂ efficiency","context":"Box, diaphragmatic, pursed-lip; 4-4-4-4 (in-hold-out-hold) for calm."},
    "Sit Tall": {"icon":"activity","part":"Diaphragm · tidal volume","benefit":"Posture can affect breathing","context":"Slouching: ~14% shallower breaths in one small study."},
    "Vaccinate": {"icon":"shield","part":"Respiratory infections","benefit":"Prevent some leading infections","context":"Flu, pneumococcal, COVID-19; especially important if you have asthma or COPD."},
  },
  "skeletal": {
    "Calcium + Vit D": {"icon":"plate","part":"Calcium absorption · bones","benefit":"Vitamin D aids absorption","context":"Calcium: ~1,000–1,200 mg/day, age- and sex-dependent. 1,000 mg: adults 19–50; 1,200 mg: women 51+, everyone 71+. Young-adult peak; then maintenance. Vitamin D: sun + diet."},
    "Weight-Bearing Exercise": {"icon":"activity","part":"Bone remodelling","benefit":"Stronger under load","also":"joints","context":"Walk, jog, dance, weights; swimming helps joints but does less for bone."},
    "Posture": {"icon":"activity","part":"Spinal discs","benefit":"Avoid uneven compression","also":"muscles","context":"Avoid sustained poor posture; stand tall, ergonomic workstation, regular breaks."},
    "Fall Prevention": {"icon":"shield","part":"Hips","benefit":"Reduce falls and fracture risk","context":"In older adults: remove trip hazards, good lighting, balance training, strong quads."},
    "Sleep": {"icon":"moon","part":"Bone remodelling","benefit":"General bone-health support","context":"Consistent, sufficient sleep; daily rhythm. Severe deprivation lowers density in animal studies; human evidence is still mixed."},
    "No Smoking": {"icon":"shield","part":"Bone density","benefit":"Avoid smoking-related bone loss","context":"Also: heavy alcohol reduces bone density."},
  },
  "muscular": {
    "Adequate Protein": {"icon":"plate","part":"Muscle","benefit":"Repair + growth","context":"~1.2–2 g/kg body weight daily for active adults; distribute across meals."},
    "Strength Train": {"icon":"activity","part":"Muscle mass","benefit":"Preserve into old age","context":"Resistance 2–3×/week; from mid-life, mass falls ~3–8% per decade, accelerating after 60 (sarcopenia)."},
    "Recover": {"icon":"moon","part":"Muscle repair","benefit":"Most repair during sleep","context":"48 hours between training the same muscle group; overtraining stalls progress."},
    "Hydrate": {"icon":"drop","part":"Muscle","benefit":"Maintain endurance + strength","context":"~75% water; review estimates: high-intensity endurance ~10% vs maximal strength ~2%, varying by fluid loss and protocol. Cramps: mainly neuromuscular fatigue; fluid/electrolyte losses can contribute."},
    "Stretch & Mobilise": {"icon":"activity","part":"Range of motion","benefit":"Preserve mobility","also":"joints","context":"Daily; tight muscles → poor posture → joint stress."},
    "Vitamin D": {"icon":"sun","part":"Muscle strength","benefit":"Low D linked to weakness + falls","context":"Linked to weakness/falls in older adults. ~15 min daily sun is a UK-summer example; skin, season and UV vary. Supplement if deficient."},
  },
  "endocrine": {
    "Protect Sleep": {"icon":"moon","part":"Most hormonal rhythms","benefit":"Sleep-linked daily timing","context":"7–9 hours nightly, consistent timing."},
    "Morning Light": {"icon":"sun","part":"Circadian clock","benefit":"Anchors hormonal rhythms","context":"Bright light within 1 hour of waking; outdoor is best."},
    "Manage Stress": {"icon":"leaf","part":"Cortisol","benefit":"Manage chronic stress effects","also":"immunity · blood sugar","context":"Chronic stress can alter cortisol rhythms, not always raise them. Meditation, breathwork, time outdoors."},
    "Stable Blood Sugar": {"icon":"plate","part":"Insulin","benefit":"Fewer spikes","also":"thyroid · adrenals · reproductive hormones","context":"Fibre, protein, healthy fats over refined carbs."},
    "Limit Evening Screens": {"icon":"moon","part":"Melatonin","benefit":"Limit blue-light suppression","context":"After sunset: dim screens, night mode; avoid screens 1 hour before bed."},
    "Exercise": {"icon":"activity","part":"Insulin · cortisol","benefit":"Sensitivity + normalised rhythm","context":"Cardio + resistance; raises growth hormone + testosterone."},
  },
  "lymphatic-immune": {
    "Sleep": {"icon":"moon","part":"Immune cells","benefit":"Supports immune-cell activity","context":"Consistent 7–9h; <7h linked with ~3× cold odds vs ≥8h (one virus-challenge study)."},
    "Vaccinate": {"icon":"shield","part":"Memory cells","benefit":"Build immune memory","context":"Far less risk than infection; schedules depend on age, risk, vaccine and location."},
    "Hygiene": {"icon":"shield","part":"Infection defence","benefit":"Help prevent respiratory + GI infections","also":"lungs · gut","context":"Handwashing: 20 seconds with soap."},
    "Fibre + Diversity": {"icon":"leaf","part":"Gut microbiome","benefit":"Trains + modulates immunity","also":"gut","context":"30+ plant foods per week: observational diversity link, not proven immune benefit; fermented foods can help."},
    "Moderate Exercise": {"icon":"activity","part":"Immune surveillance","benefit":"Daily movement supports surveillance","context":"Avoid overtraining; extreme endurance temporarily changes circulating cell counts, not proof of suppressed immunity."},
    "Vitamin D": {"icon":"sun","part":"Immunity","benefit":"Low D linked to higher infection rates","context":"Sun, oily fish, fortified foods; supplement if levels are low."},
  },
  "urinary": {
    "Hydrate": {"icon":"drop","part":"Kidneys · urine","benefit":"Reduce concentration + stone risk","context":"Baseline ~2–2.5 L fluids/day for healthy adults without a prescribed fluid limit; pale-yellow urine often reflects dilution."},
    "Low Salt": {"icon":"plate","part":"Kidneys","benefit":"Less long-term BP strain","context":"US guidance: <2,300 mg/day; check processed foods."},
    "BP & Blood Sugar": {"icon":"magnify","part":"Kidneys","benefit":"Catch and treat risks early","context":"Screening depends on risk. BP + diabetes: two leading kidney-failure causes."},
    "NSAID Caution": {"icon":"warning","part":"Kidneys","benefit":"Limit possible NSAID damage","context":"Long-term ibuprofen/naproxen, especially when dehydrated; use sparingly, ask about alternatives."},
    "UTI Prevention": {"icon":"shield","part":"Urinary tract","benefit":"Infection prevention","context":"For females: wipe front to back, urinate after sex, hydrate, don’t hold urine. Cranberry may help some recurrent UTIs; neither treats an infection."},
    "Move": {"icon":"activity","part":"Kidneys","benefit":"Kidney protection","also":"blood pressure · blood sugar · weight","context":"Avoid extreme dehydration during long endurance events."},
  },
  "reproductive": {
    "Safe Sex": {"icon":"shield","part":"STIs · contraception","benefit":"Condoms reduce STI risk","context":"Latex/synthetic condoms: correct, consistent use; incomplete protection. Combine methods for efficacy; discuss long-acting IUD/implant reliability."},
    "Screenings": {"icon":"magnify","part":"Cervix · prostate · STIs","benefit":"Early detection","context":"Average risk (US): Pap every 3 years, ages 21–29; ages 30–65, HPV every 5 years or Pap every 3. STI tests depend on age/exposure risk. PSA discussion 50–69 (ACS)."},
    "Diet & Weight": {"icon":"plate","part":"Sex hormones","benefit":"Hormonal balance","context":"Very low or very high body fat can disrupt cycles/fertility."},
    "Sleep": {"icon":"moon","part":"Reproductive hormone rhythms","benefit":"Hormone-specific sleep effects","also":"endocrine","context":"Growth hormone, testosterone and others respond differently to chronic sleep loss; not all hormones are suppressed."},
    "No Smoking": {"icon":"shield","part":"Reproductive health","benefit":"Avoid smoking-linked risks","context":"Lower fertility, earlier menopause, erectile dysfunction, pregnancy complications."},
    "Stress & Pelvic Health": {"icon":"activity","part":"Pelvic floor","benefit":"Kegels can improve continence","also":"urinary","context":"Sexual-function benefits vary; chronic stress can alter cortisol rhythms and reproductive hormone signalling."},
  },
  "integumentary": {
    "SPF Daily": {"icon":"sun","part":"Skin","benefit":"Less cancer, photoaging + pigmentation","context":"Daily broad-spectrum SPF 30+ even on cloudy days; reapply every 2 hours in direct sun."},
    "Hydrate": {"icon":"drop","part":"Skin barrier","benefit":"Support barrier function","context":"Topical moisturisers + adequate water."},
    "Sleep": {"icon":"moon","part":"Skin barrier","benefit":"Daily skin rhythms","context":"Poor sleep is linked to slower barrier recovery + visible aging."},
    "Gentle Cleansing": {"icon":"drop","part":"Skin barrier","benefit":"Avoid cleansing damage","context":"Lukewarm water, pH-balanced cleanser, pat dry."},
    "Avoid Peak Sun": {"icon":"sun","part":"Skin · UV exposure","benefit":"Combined sun protection","context":"UV often peaks 10am–4pm; timing varies. Clothing + shade complement sunscreen; avoid tanning beds."},
    "Mole Checks": {"icon":"magnify","part":"Skin · moles","benefit":"Spot changes for review","context":"Regular full-skin self-exams; frequency depends on risk. ABCDE: Asymmetry, Border irregularity, Color variation, Diameter often >6mm (can be smaller), Evolution. See a derm if anything changes."},
  },
};

export function habitMapping(system: string, title: string): HabitMapping {
  const mapping = habitRows[system]?.[title];
  if (!mapping) throw new Error(`Missing reviewed habit mapping: ${system} / ${title}`);
  return mapping;
}
