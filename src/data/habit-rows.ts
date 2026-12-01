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
    "Stay Hydrated": {"icon":"drop","part":"Saliva · stomach · waste","benefit":"Fluids and lubrication","context":"2–2.5 L of fluids daily; more if active or in heat."},
    "Eat the Rainbow & Fibre": {"icon":"leaf","part":"Gut microbiome","benefit":"Diversity + regular transit","context":"30+ plant foods per week; soluble + insoluble fibre."},
    "Chew Thoroughly": {"icon":"plate","part":"Digestion","benefit":"Slower eating; aids absorption","context":"20–30 chews per bite; the only consciously controlled digestive step."},
    "Move Your Body": {"icon":"activity","part":"Gut transit · microbiome","benefit":"Less constipation; more diversity","context":"Exercise; athletes have more diverse gut bacteria."},
    "Prioritise Sleep": {"icon":"moon","part":"Gut barrier · microbiome","benefit":"Barrier function + diversity","context":"7–9 hours; the gut has a circadian rhythm."},
    "Try Time-Restricted Eating": {"icon":"clock","part":"Gut cleaning wave","benefit":"Overnight cleaning","context":"10–12 hour eating window; Migrating Motor Complex."},
  },
  "nervous": {
    "Protect Sleep": {"icon":"moon","part":"Brain · glymphatic system","benefit":"Clears metabolic waste","context":"Deep sleep; clears amyloid-β. Chronic sleep loss accelerates neurodegeneration."},
    "Keep Learning": {"icon":"book","part":"Synapses","benefit":"New connections at any age","context":"Novelty + mental challenge: languages, instruments, dance."},
    "Move Often": {"icon":"activity","part":"Neurons · BDNF","benefit":"Cognitive gains","context":"Aerobic exercise; even 20 min/day."},
    "Stay Social": {"icon":"heart","part":"Cognition","benefit":"Linked to healthy brain aging","context":"In aging; loneliness raises dementia risk as much as smoking."},
    "Mindfulness": {"icon":"leaf","part":"Prefrontal cortex · amygdala","benefit":"Thicker cortex; less reactivity","context":"Regular meditation; measurable in MRI within 8 weeks."},
    "Omega-3s & Antioxidants": {"icon":"plate","part":"Brain","benefit":"DHA is a brain fat","context":"60% fat by weight, much DHA; fish, walnuts, flax; berries + greens for antioxidants."},
  },
  "circulatory": {
    "Move Daily": {"icon":"activity","part":"Heart","benefit":"Lower resting rate; better stroke volume","context":"150 min/week moderate cardio; cardiovascular mortality risk drops by 30%."},
    "Mind the Salt": {"icon":"plate","part":"Blood pressure","benefit":"Limit sodium-driven pressure rises","context":"<2,300 mg/day; check bread, sauces and processed-food labels."},
    "Stay Smoke-Free": {"icon":"shield","part":"Vessel linings · BP","benefit":"Quitting reverses much cardiovascular risk","context":"Within 5 years of quitting."},
    "Know Your Numbers": {"icon":"magnify","part":"Cardiovascular risk","benefit":"Catch silent risks early","context":"Annual checks: BP, LDL, HDL, triglycerides, HbA1c, resting heart rate."},
    "Hydrate": {"icon":"drop","part":"Blood","benefit":"Avoid dehydration strain","also":"heart","context":"Baseline 2–2.5 L/day; more in heat or exercise. Water: plasma ~92%, whole blood ~80%; red cells ~45% by volume. Mild dehydration thickens blood."},
    "Omega-3s": {"icon":"plate","part":"Vessels · triglycerides","benefit":"Lower triglycerides + inflammation","context":"Oily fish 2× a week, or plant sources: flax/chia/walnuts."},
  },
  "respiratory": {
    "Cardio": {"icon":"activity","part":"Diaphragm · intercostals","benefit":"Stronger breathing; efficient O₂ extraction","context":"Aerobic exercise; lung capacity increases 5–15%."},
    "Smoke-Free Life": {"icon":"shield","part":"Cilia · alveoli","benefit":"Cessation begins repair","context":"Within weeks; smoking destroys cilia and scars alveoli (COPD)."},
    "Air Quality": {"icon":"shield","part":"Lung tissue","benefit":"Protection from PM2.5","context":"PM2.5: HEPA filters, masks + ventilation."},
    "Breathing Exercises": {"icon":"activity","part":"Breathing","benefit":"Less stress; better O₂ efficiency","context":"Box, diaphragmatic, pursed-lip; 4-4-4-4 (in-hold-out-hold) for calm."},
    "Sit Tall": {"icon":"activity","part":"Diaphragm · tidal volume","benefit":"Avoid slouching compression","context":"Slouching reduces tidal volume by up to 30%."},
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
    "Hydrate": {"icon":"drop","part":"Muscle","benefit":"Maintain endurance + strength","context":"~75% water; dehydration loss: endurance ~10% vs maximal strength ~2%. Cramps mainly neuromuscular; dehydration causation considered a myth."},
    "Stretch & Mobilise": {"icon":"activity","part":"Range of motion","benefit":"Preserve mobility","also":"joints","context":"Daily; tight muscles → poor posture → joint stress."},
    "Vitamin D": {"icon":"sun","part":"Muscle strength","benefit":"Low D linked to weakness + falls","context":"In older adults; 15 min of sun daily, or supplement if deficient."},
  },
  "endocrine": {
    "Protect Sleep": {"icon":"moon","part":"Most hormonal rhythms","benefit":"Sleep-linked daily timing","context":"7–9 hours nightly, consistent timing."},
    "Morning Light": {"icon":"sun","part":"Circadian clock","benefit":"Anchors hormonal rhythms","context":"Bright light within 1 hour of waking; outdoor is best."},
    "Manage Stress": {"icon":"leaf","part":"Cortisol","benefit":"Manage chronic stress effects","also":"immunity · blood sugar","context":"Meditation, breathwork, time outdoors."},
    "Stable Blood Sugar": {"icon":"plate","part":"Insulin","benefit":"Fewer spikes","also":"thyroid · adrenals · reproductive hormones","context":"Fibre, protein, healthy fats over refined carbs."},
    "Limit Evening Screens": {"icon":"moon","part":"Melatonin","benefit":"Limit blue-light suppression","context":"After sunset: dim screens, night mode; avoid screens 1 hour before bed."},
    "Exercise": {"icon":"activity","part":"Insulin · cortisol","benefit":"Sensitivity + normalised rhythm","context":"Cardio + resistance; raises growth hormone + testosterone."},
  },
  "lymphatic-immune": {
    "Sleep": {"icon":"moon","part":"Immune cells","benefit":"Production + re-equipping","context":"Consistent 7–9h; <7h doubles cold susceptibility."},
    "Vaccinate": {"icon":"shield","part":"Memory cells","benefit":"Train without the disease","context":"Annual flu, scheduled boosters, travel-specific, COVID; discuss with your doctor."},
    "Hygiene": {"icon":"shield","part":"Infection defence","benefit":"Prevent respiratory + GI infections","also":"lungs · gut","context":"Handwashing: 20 seconds with soap."},
    "Fibre + Diversity": {"icon":"leaf","part":"Gut microbiome","benefit":"Trains + modulates immunity","also":"gut","context":"30+ plant foods per week; fermented foods help."},
    "Moderate Exercise": {"icon":"activity","part":"Immune surveillance","benefit":"Daily movement boosts surveillance","context":"Avoid overtraining; extreme endurance temporarily suppresses immunity."},
    "Vitamin D": {"icon":"sun","part":"Immunity","benefit":"Low D linked to higher infection rates","context":"Sun, oily fish, fortified foods; supplement if levels are low."},
  },
  "urinary": {
    "Hydrate": {"icon":"drop","part":"Kidneys · urine","benefit":"Reduce concentration + stone risk","context":"Baseline 2–2.5 L fluids/day; pale-yellow urine = well hydrated."},
    "Low Salt": {"icon":"plate","part":"Kidneys","benefit":"Less long-term BP strain","context":"<2,300 mg/day; check processed foods."},
    "BP & Blood Sugar": {"icon":"magnify","part":"Kidneys","benefit":"Catch and treat risks early","context":"Annual screening; treat early. BP + diabetes: two leading kidney-failure causes."},
    "NSAID Caution": {"icon":"warning","part":"Kidneys","benefit":"Limit possible NSAID damage","context":"Long-term ibuprofen/naproxen, especially when dehydrated; use sparingly, ask about alternatives."},
    "UTI Prevention": {"icon":"shield","part":"Urinary tract","benefit":"Infection prevention","context":"For females: wipe front to back, urinate after sex, hydrate, don’t hold urine. Cranberry evidence weak; hydration strongest."},
    "Move": {"icon":"activity","part":"Kidneys","benefit":"Kidney protection","also":"blood pressure · blood sugar · weight","context":"Avoid extreme dehydration during long endurance events."},
  },
  "reproductive": {
    "Safe Sex": {"icon":"shield","part":"STIs · contraception","benefit":"Condoms protect against STIs","context":"Only method covering both; combine for efficacy; discuss long-acting IUD/implant reliability."},
    "Screenings": {"icon":"magnify","part":"Cervix · prostate · STIs","benefit":"Early detection","context":"Pap: every 3–5 years, ages 21–65; STI testing if sexually active; prostate exam discussion 50+."},
    "Diet & Weight": {"icon":"plate","part":"Sex hormones","benefit":"Hormonal balance","context":"Very low and very high body fat disrupt cycles/fertility."},
    "Sleep": {"icon":"moon","part":"Most reproductive hormones","benefit":"Secretion during sleep","also":"endocrine","context":"Chronic deprivation suppresses all."},
    "No Smoking": {"icon":"shield","part":"Reproductive health","benefit":"Avoid smoking-linked risks","context":"Lower fertility, earlier menopause, erectile dysfunction, pregnancy complications."},
    "Stress & Pelvic Health": {"icon":"activity","part":"Pelvic floor","benefit":"Continence + sexual function","also":"urinary","context":"Kegels for all genders; chronic stress suppresses sex hormones via cortisol."},
  },
  "integumentary": {
    "SPF Daily": {"icon":"sun","part":"Skin","benefit":"Less cancer, photoaging + pigmentation","context":"Daily broad-spectrum SPF 30+ even on cloudy days; reapply every 2 hours in direct sun."},
    "Hydrate": {"icon":"drop","part":"Skin barrier","benefit":"Support barrier function","context":"Topical moisturisers + adequate water."},
    "Sleep": {"icon":"moon","part":"Skin barrier","benefit":"Night-time repair","context":"Chronic deprivation increases water loss + visible aging."},
    "Gentle Cleansing": {"icon":"drop","part":"Skin barrier","benefit":"Avoid cleansing damage","context":"Lukewarm water, pH-balanced cleanser, pat dry."},
    "Avoid Peak Sun": {"icon":"sun","part":"Skin · UV exposure","benefit":"More reliable protection","context":"10am–4pm strongest UV; hats, shade, sleeves over sunscreen alone. Avoid tanning beds entirely."},
    "Mole Checks": {"icon":"magnify","part":"Skin · moles","benefit":"Spot changes for review","context":"Annual full-skin self-exams. ABCDE: Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolution. See a derm if anything changes."},
  },
};

export function habitMapping(system: string, title: string): HabitMapping {
  const mapping = habitRows[system]?.[title];
  if (!mapping) throw new Error(`Missing reviewed habit mapping: ${system} / ${title}`);
  return mapping;
}
