export interface ScaleLocatorSpec {
  orientation?: 'horizontal' | 'vertical';
  currentView?: string;
  label: string;
  sourceUrl: string;
  sourceLabel: string;
  steps: {
    id: string;
    /** Independent viewBox for each scale; no fixed three-view assumption. */
    viewBox?: [number, number, number, number];
    label: string;
    note: string;
    outline: string;
    region: string;
    mark: { x: number; y: number; r: number };
  }[];
}

/** Checked mapping: villi line the small intestine; enlargement is not calibrated. */
export const digestiveVillusLocator: ScaleLocatorSpec = {
  orientation: 'horizontal',
  currentView: 'villus',
  label: 'Body → small intestine → villus',
  sourceUrl: 'https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works',
  sourceLabel: 'Body & organ reference · NIDDK',
  steps: [
    {
      id: 'body', label: 'Body', note: 'Abdomen marked',
      outline: 'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region: 'M36 73Q53 66 54 78Q38 80 36 85Q55 85 53 94H37',
      mark: { x: 45, y: 84, r: 18 },
    },
    {
      id: 'small-intestine', label: 'Small intestine', note: 'Magnified organ',
      outline: 'M35 8Q22 18 35 30Q50 38 67 43Q78 52 67 60H23Q12 69 24 77H66Q79 87 66 94H24Q12 105 28 114Q40 122 24 136',
      region: 'M66 94H24Q12 105 28 114',
      mark: { x: 25, y: 105, r: 17 },
    },
    {
      id: 'villus', label: 'Villus', note: 'Magnified lining',
      outline: 'M12 135H26V38Q26 12 45 12Q64 12 64 38V135H78M36 135V43Q36 29 45 29Q54 29 54 43V135',
      region: 'M45 135V49',
      mark: { x: 45, y: 75, r: 31 },
    },
  ],
};

/** Corpuscles are in cortex; loops enter medulla, ducts drain toward the pelvis. */
export const urinaryNephronLocator: ScaleLocatorSpec = {
  label: 'Body → kidney → nephron',
  currentView: 'nephron',
  sourceUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK554411/',
  sourceLabel: 'Anatomy reference · Histology, Nephron (NCBI Bookshelf)',
  steps: [
    {
      id:'body', label:'Body', note:'Kidneys beside spine',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M36 67Q28 64 29 75Q31 84 37 78M54 67Q62 64 61 75Q59 84 53 78',
      mark:{x:45,y:74,r:20},
    },
    {
      id:'kidney', label:'Kidney', note:'Magnified · nephron marked',
      outline:'M45 12C12 10 8 55 12 83C15 120 32 141 53 132C76 122 74 105 58 98Q44 84 59 68C83 48 72 13 45 12Z M28 38L47 70L18 65M21 88L47 82L35 115M50 72Q65 81 55 91L72 106V143',
      region:'M27 33C17 31 18 44 27 43Q39 37 35 49L35 76Q40 86 43 76V46Q46 38 51 49L51 99',
      mark:{x:35,y:55,r:26},
    },
    {
      id:'nephron', label:'Nephron', note:'Magnified · cortex to medulla',
      outline:'M8 30C5 7 32 6 32 29Q22 45 8 30M31 28Q52 13 45 37L40 102Q40 126 55 102V40Q65 20 74 43V141',
      region:'M16 23Q23 12 25 25L16 23M74 43V141',
      mark:{x:20,y:25,r:17},
    },
  ],
};

/** A peripheral nerve bundles axons; a motor neuron's soma remains in the spinal cord. */
export const nervousNeuronLocator: ScaleLocatorSpec = {
  label:'Body → nerve → neuron', currentView:'neuron',
  sourceUrl:'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system',
  sourceLabel:'Nerve / axon mapping · OpenStax Anatomy & Physiology',
  steps:[
    {
      id:'body', label:'Body', note:'Arm nerve marked',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M45 44L27 52L23 83', mark:{x:25,y:66,r:17},
    },
    {
      id:'nerve', label:'Nerve', note:'Magnified · axon bundle',
      outline:'M20 15Q45 2 70 15V135Q45 148 20 135ZM20 15Q45 28 70 15M30 26V132M42 27V136M54 27V136M64 25V132',
      region:'M42 28V134', mark:{x:42,y:78,r:24},
    },
    {
      id:'neuron', label:'Neuron', note:'Magnified · whole cell',
      outline:'M45 43L22 15M45 43L68 15M45 43V8M32 40Q45 28 58 40L55 58L45 65L35 58ZM45 65V123L22 142M45 123L68 142M45 123V146',
      region:'M45 68V120', mark:{x:45,y:92,r:23},
    },
  ],
};

/** Nested anatomy, not process order: fibres contain myofibrils made of sarcomeres. */
export const muscularSarcomereLocator: ScaleLocatorSpec = {
  label:'Body → muscle → fibre → sarcomere', currentView:'body',
  sourceUrl:'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle',
  sourceLabel:'Scale mapping · OpenStax Skeletal Muscle',
  steps:[
    {id:'body',label:'Body',note:'Arm muscle marked',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M25 52L22 73',mark:{x:24,y:63,r:17}},
    {id:'muscle',label:'Muscle',note:'Magnified · fibre marked',
      outline:'M45 5L40 25Q9 70 39 121L45 145L51 121Q81 70 50 25ZM39 29Q22 70 40 119M48 29Q64 70 49 119',
      region:'M43 32Q35 72 44 116',mark:{x:41,y:73,r:22}},
    {id:'fibre',label:'Fibre',note:'Magnified · myofibrils inside',
      outline:'M20 18Q45 2 70 18V133Q45 148 20 133ZM20 18Q45 33 70 18M29 28V132M40 31V137M51 31V137M62 28V132',
      region:'M40 63V85M36 63H44M36 85H44',mark:{x:40,y:74,r:17}},
    {id:'sarcomere',label:'Sarcomere',note:'Magnified · Z-disc to Z-disc',
      outline:'M12 35V115M78 35V115M12 55H42M48 55H78M12 95H42M48 95H78M24 75H66',
      region:'M12 35V115M78 35V115',mark:{x:45,y:75,r:38}},
  ],
};

/** Alveoli open from respiratory airways and meet a separate pulmonary capillary. */
export const respiratoryAlveolusLocator: ScaleLocatorSpec = {
  label:'Body → lungs → alveolus', currentView:'alveolus',
  sourceUrl:'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system',
  sourceLabel:'Scale mapping · OpenStax Respiratory System',
  steps:[
    {id:'body',label:'Body',note:'Lungs in the chest',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M41 47Q27 49 32 73H41ZM49 47Q63 49 58 73H49Z',mark:{x:45,y:60,r:19}},
    {id:'lungs',label:'Lungs',note:'Magnified · airway ends marked',
      outline:'M45 7V45L25 65M45 45L65 65M38 40Q7 47 10 120Q25 132 39 115ZM52 40Q83 47 80 120Q65 132 51 115ZM25 65L17 90M25 65L30 93M65 65L60 95M65 65L73 88',
      region:'M30 93L23 110M30 93L35 112M23 110L19 119M23 110L27 120',mark:{x:27,y:111,r:16}},
    {id:'alveolus',label:'Alveolus',note:'Magnified · blood–air barrier',
      outline:'M35 5V30Q10 38 13 72Q17 103 45 106Q73 103 77 72Q80 38 55 30V5M9 115Q45 137 81 115M10 124Q45 146 80 124',
      region:'M25 99Q45 112 65 99M25 113Q45 125 65 113',mark:{x:45,y:109,r:24}},
  ],
};

/** Femur is in the thigh; compact and spongy tissue are parts of the long bone. */
export const skeletalBoneLocator: ScaleLocatorSpec = {
  label:'Body → femur → bone tissue', currentView:'bone-tissue',
  sourceUrl:'https://openstax.org/books/anatomy-and-physiology-2e/pages/6-3-bone-structure',
  sourceLabel:'Scale mapping · OpenStax Bone Structure',
  steps:[
    {id:'body',label:'Body',note:'Thigh bone marked',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M36 96L35 119',mark:{x:35,y:107,r:15}},
    {id:'femur',label:'Femur',note:'Magnified · tissue marked',
      outline:'M32 14Q45 5 50 18L63 28L54 42L53 121Q69 138 53 142L45 136Q27 146 24 135L35 120L35 42L24 30ZM35 42L46 48V117',
      region:'M35 64V102',mark:{x:40,y:82,r:19}},
    {id:'bone-tissue',label:'Bone tissue',note:'Magnified · cortex + lattice',
      outline:'M12 15H78V135H12ZM12 38H78M12 105H78M22 41L40 65L65 43M20 66L45 90L70 66M20 100L40 65L67 101',
      region:'M13 17H77M13 133H77',mark:{x:45,y:75,r:31}},
  ],
};

/** The epidermis is the surface of a skin patch; thick and thin are alternate sites. */
export const integumentaryEpidermisLocator: ScaleLocatorSpec = {
  label:'Body → skin patch → epidermis', currentView:'epidermis',
  sourceUrl:'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin',
  sourceLabel:'Scale mapping · OpenStax Layers of the Skin',
  steps:[
    {id:'body',label:'Body',note:'Skin at the surface',
      outline:'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region:'M19 70L18 85L27 88',mark:{x:23,y:79,r:12}},
    {id:'skin-patch',label:'Skin patch',note:'Magnified · surface marked',
      outline:'M8 30H82V135H8ZM8 48H82M8 104H82M20 117L28 126L36 117L44 126L52 117L60 126L68 117',
      region:'M9 31H81M9 40H81',mark:{x:45,y:39,r:22}},
    {id:'epidermis',label:'Epidermis',note:'Magnified · thick / thin compared',
      outline:'M8 25H82V125H8ZM8 45H82M8 57H82M8 75H82M8 104H82',
      region:'M9 46H81M9 56H81',mark:{x:45,y:51,r:20}},
  ],
};

export const scaleLocators = { 'digestive-villus': digestiveVillusLocator, 'urinary-nephron': urinaryNephronLocator, 'nervous-neuron': nervousNeuronLocator, 'muscular-sarcomere': muscularSarcomereLocator, 'respiratory-alveolus':respiratoryAlveolusLocator, 'skeletal-bone':skeletalBoneLocator, 'integumentary-epidermis':integumentaryEpidermisLocator };

export function validateScaleLocator(locator: ScaleLocatorSpec) {
  const error = (message: string) => { throw new Error(`[ScaleLocator ${locator.label}] ${message}`); };
  if (!locator.steps.length) error('requires at least one view');
  if (locator.orientation && !['horizontal', 'vertical'].includes(locator.orientation)) error('unknown orientation');
  const ids = locator.steps.map(step => step.id);
  if (ids.some(id => !id) || new Set(ids).size !== ids.length) error('view IDs must be unique and nonempty');
  if (locator.currentView && !ids.includes(locator.currentView)) error(`missing current view ${locator.currentView}`);
  if (!/^https:\/\//.test(locator.sourceUrl) || !locator.sourceLabel) error('requires a labelled HTTPS reference');
  for (const step of locator.steps) {
    const box = step.viewBox ?? [0, 0, 90, 150];
    if (box.length !== 4 || box.some(value => !Number.isFinite(value)) || box[2] <= 0 || box[3] <= 0) error(`invalid viewBox in ${step.id}`);
    if (!step.label || !step.note || !step.outline || !step.region) error(`incomplete view ${step.id}`);
    if (![step.mark.x, step.mark.y, step.mark.r].every(Number.isFinite) || step.mark.r <= 0
      || step.mark.x < box[0] || step.mark.x > box[0] + box[2] || step.mark.y < box[1] || step.mark.y > box[1] + box[3]) error(`invalid locator mark in ${step.id}`);
  }
}
Object.values(scaleLocators).forEach(validateScaleLocator);
