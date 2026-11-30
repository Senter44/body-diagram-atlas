/** Presentation coordinates calibrated against the bundled reference images.
 * Content descriptions and citations remain in the audited collection.
 * null means the structure is outside this illustration; keep its explanation below.
 */
export const anatomyHotspots: Record<string, Record<string, [number, number] | null>> = {
  '/anatomy/digestive.svg': {
    'Mouth':[33.5,17.2], 'Salivary Glands':[44.5,18.1], 'Esophagus':[50,39.5],
    'Liver':[27.4,54.5], 'Stomach':[71.9,58.9], 'Gallbladder':[33.3,59.6],
    'Pancreas':[60.9,64.5], 'Large Intestine':[21.6,77], 'Small Intestine':[50.3,78.5], 'Rectum':[50.3,92.5],
  },
  '/anatomy/circulatory.svg': {
    'Heart':[60.7,29], 'Carotid Arteries':[61.4,15.3], 'Arteries':[66.9,57.8], 'Veins':[51,57.8],
  },
  '/anatomy/nervous.jpg': {
    'Brain':[45.8,8.7], 'Cerebellum':[53.5,10.9], 'Spinal Cord':[56,42.8], 'Peripheral Nerves':null,
  },
  '/anatomy/muscular.png': {
    'Pectorals':[39.8,25.7], 'Biceps':[27.1,29.3], 'Rectus Abdominis':[46.7,39.6], 'Quadriceps':[38.8,56.7],
  },
  '/anatomy/endocrine.png': {
    'Pituitary':[46,13.4], 'Thyroid':[50,27.9], 'Adrenals':[40.5,60.8], 'Pancreas':[49,65.1], 'Gonads':[61.2,78],
  },
  '/anatomy/skeletal.svg': {
    'Skull':[46.5,6.7], 'Ribcage':[41.8,25.8], 'Spine':[47,35.5], 'Pelvis':[52.7,40.6], 'Femur':[39.3,54.5],
  },
  '/anatomy/urinary.png': {
    'Kidneys':[27.1,39.4], 'Ureters':[42,57.7], 'Bladder':[35.6,82.8],
  },
};
