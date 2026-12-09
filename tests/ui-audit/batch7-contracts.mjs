// Independently reviewed conditions from the original JSON; do not derive these from habit-rows.ts.
// Numbers are also extracted directly from each source body by the browser suite.
export const conditions = {
  digestive: [
    ['daily for healthy adults without a prescribed fluid limit','more if active or in heat'], ['per week','soluble + insoluble'], ['per bite','one of several voluntary'],
    ['exercise','athletes'], ['circadian rhythm'], ['eating window','overnight'],
  ],
  nervous: [
    ['deep sleep','chronic sleep loss','amyloid-β'], ['at any age','novelty'], ['aerobic','even 20 min/day'],
    ['aging','observational studies','smoking comparison was about mortality'], ['regular meditation','after 8 weeks'], ['by dry weight','DHA is one important fatty acid','antioxidants'],
  ],
  circulatory: [
    ['moderate cardio','mortality risk'], ['mg/day'], ['lowers cardiovascular risk','within 5 years','quitting'],
    ['annual','LDL','HDL','triglycerides','HbA1c','resting heart rate'],
    ['baseline','more in heat or exercise','plasma','whole blood','red cells','by volume','mild dehydration'],
    ['a week','or plant sources'],
  ],
  respiratory: [
    ['aerobic','lung capacity'], ['within weeks','COPD'], ['PM2.5','HEPA','masks','ventilation'],
    ['box','diaphragmatic','pursed-lip','in-hold-out-hold'], ['~14% shallower breaths in one small study','slouching'],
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
    ['most repair during sleep','same muscle group','overtraining'], ['endurance','maximal strength','mainly neuromuscular','fluid/electrolyte losses can contribute'],
    ['daily','joint stress'], ['linked','older adults','daily','if deficient'],
  ],
  endocrine: [
    ['most','nightly','consistent timing'], ['within 1 hour of waking','outdoor is best'], ['chronic stress','cortisol'],
    ['over refined carbs','reproductive hormones'], ['after sunset','1 hour before bed','night mode'], ['cardio + resistance'],
  ],
  'lymphatic-immune': [
    ['consistent','<7h','~3× cold odds vs ≥8h'], ['build immune memory','far less risk','schedules depend','age, risk','vaccine and location'],
    ['seconds with soap','respiratory + GI'], ['per week','fermented foods'],
    ['daily','avoid overtraining','extreme endurance','temporarily'], ['linked','if levels are low'],
  ],
  urinary: [
    ['baseline','fluids/day','pale-yellow'], ['mg/day','long-term'], ['screening depends on risk','catch and treat risks early'],
    ['possible','long-term','especially when dehydrated','sparingly','alternatives'],
    ['for females','front to back','after sex','don’t hold urine','cranberry may help some recurrent UTIs','neither treats an infection'],
    ['avoid extreme dehydration','long endurance events'],
  ],
  reproductive: [
    ['correct, consistent use; incomplete protection','combine','discuss','long-acting'],
    ['Pap every 3 years','ages 21–29; ages 30–65','STI tests depend on age/exposure risk','PSA discussion 50–69 (ACS)'],
    ['very low','very high','cycles/fertility'], ['Growth hormone, testosterone','respond differently','chronic sleep loss','not all hormones are suppressed'],
    ['linked','earlier menopause','erectile dysfunction','pregnancy complications'], ['chronic stress','Kegels can improve continence','sexual-function benefits vary'],
  ],
  integumentary: [
    ['daily broad-spectrum','even on cloudy days','every 2 hours in direct sun'], ['topical moisturisers','adequate water'],
    ['daily skin rhythms','poor sleep is linked to slower barrier recovery'], ['lukewarm','pH-balanced','pat dry'],
    ['timing varies','clothing + shade complement sunscreen','avoid tanning beds'],
    ['regular full-skin self-exams; frequency depends on risk','ABCDE','asymmetry','border irregularity','color variation','diameter often >6mm (can be smaller)','evolution','if anything changes'],
  ],
};

export const hubFacts = [
  {label:'Cells',value:'37 T',description:'An adult body contains roughly 37 trillion cells — and harbours a similar number of bacteria.'},
  {label:'Heartbeats / day',value:'~100k',description:'Your heart contracts about 100,000 times a day — roughly 3 billion times across an average lifetime.',href:'/circulatory#journey'},
  {label:'Breaths / day',value:'~20k',description:'You take around 20,000 breaths daily, moving roughly 10,000 litres of air in and out of your lungs; not all of it reaches the alveoli.',href:'/respiratory#journey'},
  {label:'DNA length',value:'2 m',description:'Unspooled, the nuclear DNA in one typical cell is about 2 metres long (mature red blood cells have none). Total body DNA would reach the Sun and back many times.'},
  // Vessel length and its source are supplied directly from circulatory.json in the suite.
  {label:'Epidermal turnover',value:'~28 d',description:'Epidermal turnover varies with age and site. Textbook shedding estimate: ~1.5 g/day, ~0.5 kg/year; measurements vary.',href:'/integumentary#journey'},
  {label:'Brain neurons',value:'86 B',description:'86 billion neurons, each connecting to thousands of others — roughly 100 trillion synapses in total.',href:'/nervous#journey'},
  {label:'Body water',value:'~50–60%',description:'Adult body water is typically ~50–60% by mass, varying with age, sex and body fat. Blood plasma is ~92% water; whole blood is ~80% water overall.',href:'/urinary#journey'},
];
