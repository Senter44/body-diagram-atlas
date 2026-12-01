// Independently reviewed conditions from the original JSON; do not derive these from habit-rows.ts.
// Numbers are also extracted directly from each source body by the browser suite.
export const conditions = {
  digestive: [
    ['daily','more if active or in heat'], ['per week','soluble + insoluble'], ['per bite','only consciously controlled'],
    ['exercise','athletes'], ['circadian rhythm'], ['eating window','overnight'],
  ],
  nervous: [
    ['deep sleep','chronic sleep loss','amyloid-β'], ['at any age','novelty'], ['aerobic','even 20 min/day'],
    ['aging','as much as smoking'], ['regular meditation','within 8 weeks'], ['by weight','much DHA','antioxidants'],
  ],
  circulatory: [
    ['moderate cardio','mortality risk'], ['mg/day'], ['much cardiovascular risk','within 5 years','quitting'],
    ['annual','LDL','HDL','triglycerides','HbA1c','resting heart rate'],
    ['baseline','more in heat or exercise','plasma','whole blood','red cells','by volume','mild dehydration'],
    ['a week','or plant sources'],
  ],
  respiratory: [
    ['aerobic','lung capacity'], ['within weeks','COPD'], ['PM2.5','HEPA','masks','ventilation'],
    ['box','diaphragmatic','pursed-lip','in-hold-out-hold'], ['up to 30%','slouching'],
    ['some','flu','pneumococcal','COVID-19','especially important if you have asthma or COPD'],
  ],
  skeletal: [
    ['age- and sex-dependent','adults 19–50','women 51+','everyone 71+','young-adult peak','maintenance','sun + diet'],
    ['under load','swimming','joints','less for bone'], ['sustained poor posture','regular breaks','muscles'],
    ['older adults','balance training'], ['consistent, sufficient','severe','animal studies','human evidence is still mixed'],
    ['heavy alcohol'],
  ],
  muscular: [
    ['body weight daily','active adults','across meals'], ['mid-life','per decade','after 60','old age'],
    ['most repair during sleep','same muscle group','overtraining'], ['endurance','maximal strength','mainly neuromuscular','myth'],
    ['daily','joint stress'], ['linked','older adults','daily','if deficient'],
  ],
  endocrine: [
    ['most','nightly','consistent timing'], ['within 1 hour of waking','outdoor is best'], ['chronic stress','cortisol'],
    ['over refined carbs','reproductive hormones'], ['after sunset','1 hour before bed','night mode'], ['cardio + resistance'],
  ],
  'lymphatic-immune': [
    ['consistent','<7h','doubles'], ['annual flu','scheduled boosters','travel-specific','COVID','discuss with your doctor'],
    ['seconds with soap','respiratory + GI'], ['per week','fermented foods'],
    ['daily','avoid overtraining','extreme endurance','temporarily'], ['linked','if levels are low'],
  ],
  urinary: [
    ['baseline','fluids/day','pale-yellow'], ['mg/day','long-term'], ['annual screening','treat early'],
    ['possible','long-term','especially when dehydrated','sparingly','alternatives'],
    ['for females','front to back','after sex','don’t hold urine','cranberry evidence weak','hydration strongest'],
    ['avoid extreme dehydration','long endurance events'],
  ],
  reproductive: [
    ['only method covering both','combine','discuss','long-acting'],
    ['every 3–5 years','ages 21–65','if sexually active','prostate exam discussion 50+'],
    ['very low','very high','cycles/fertility'], ['most','during sleep','chronic deprivation','all'],
    ['linked','earlier menopause','erectile dysfunction','pregnancy complications'], ['chronic stress','for all genders','Kegels'],
  ],
  integumentary: [
    ['daily broad-spectrum','even on cloudy days','every 2 hours in direct sun'], ['topical moisturisers','adequate water'],
    ['night-time','chronic deprivation'], ['lukewarm','pH-balanced','pat dry'],
    ['strongest UV','sunscreen alone','tanning beds entirely'],
    ['annual full-skin self-exams','ABCDE','asymmetry','border irregularity','color variation','diameter >6mm','evolution','if anything changes'],
  ],
};

export const hubFacts = [
  {label:'Cells',value:'37 T',description:'An adult body contains roughly 37 trillion cells — and harbours a similar number of bacteria.'},
  {label:'Heartbeats / day',value:'~100k',description:'Your heart contracts about 100,000 times a day — roughly 3 billion times across an average lifetime.',href:'/circulatory#journey'},
  {label:'Breaths / day',value:'~20k',description:'You take around 20,000 breaths daily, moving 10,000 litres of air across your alveoli.',href:'/respiratory#journey'},
  {label:'DNA length',value:'2 m',description:'Unspooled, the DNA in a single cell stretches 2 metres. Total body DNA would reach the Sun and back many times.'},
  // Vessel length and its source are supplied directly from circulatory.json in the suite.
  {label:'Skin replaced',value:'~28 d',description:'Your outermost skin layer replaces itself every 4 weeks — about 1.5 kg of skin a year.',href:'/integumentary#journey'},
  {label:'Brain neurons',value:'86 B',description:'86 billion neurons, each connecting to thousands of others — roughly 100 trillion synapses in total.',href:'/nervous#journey'},
  {label:'Body water',value:'60 %',description:'About 60% of an adult human is water — more in infants, less with age. Blood plasma is ~92% water; whole blood is ~80% water overall.',href:'/urinary#journey'},
];
