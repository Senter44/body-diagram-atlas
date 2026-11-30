// A shared illustrated map, with presentation layers ordered outside to inside.
export const depths = ['skin', 'muscle', 'organs', 'networks', 'skeleton'] as const;
export type Depth = typeof depths[number];
export type BodyMapMode = 'explore' | 'highlight' | 'locator';

export const bodySystems = {
  'digestive': { label: 'Digestive', accent: 'var(--teal)', layer: 'digestive' },
  'nervous': { label: 'Nervous', accent: 'var(--plum)', layer: 'nervous' },
  'circulatory': { label: 'Circulatory', accent: 'var(--rose)', layer: 'circulatory' },
  'respiratory': { label: 'Respiratory', accent: 'var(--indigo)', layer: 'respiratory' },
  'skeletal': { label: 'Skeletal', accent: 'var(--muted)', layer: 'skeletal' },
  'muscular': { label: 'Muscular', accent: 'var(--terracotta)', layer: 'muscular' },
  'endocrine': { label: 'Endocrine', accent: 'var(--gold)', layer: 'endocrine' },
  'lymphatic-immune': { label: 'Lymphatic / Immune', accent: 'var(--teal2)', layer: 'lymphatic' },
  'urinary': { label: 'Urinary', accent: 'var(--amber)', layer: 'urinary' },
  'reproductive': { label: 'Reproductive', accent: 'var(--rose2)', layer: 'reproductive' },
  'integumentary': { label: 'Integumentary', accent: 'var(--moss)', layer: 'integumentary' },
} as const;
export type SystemId = keyof typeof bodySystems;

export interface BodyOrgan {
  id: string;
  system: SystemId;
  depth: Depth;
  label: string;
  desc: string;
}

export const bodyOrgans: readonly BodyOrgan[] = [
  { id: 'skull', system: 'skeletal', depth: 'skeleton', label: 'Skull', desc: 'The bones of the head surround and protect the brain.' },
  { id: 'spine', system: 'skeletal', depth: 'skeleton', label: 'Spine', desc: 'The spine runs down the back and surrounds the spinal cord.' },
  { id: 'sternum', system: 'skeletal', depth: 'skeleton', label: 'Sternum', desc: 'The breastbone sits at the front of the chest.' },
  { id: 'ribs', system: 'skeletal', depth: 'skeleton', label: 'Ribs', desc: 'The ribs curve around the chest, protecting the heart and lungs.' },
  { id: 'pelvis', system: 'skeletal', depth: 'skeleton', label: 'Pelvis', desc: 'The pelvis forms a bony ring at the base of the trunk.' },
  { id: 'arm-bones', system: 'skeletal', depth: 'skeleton', label: 'Arm bones', desc: 'Long bones support the upper arms and forearms.' },
  { id: 'leg-bones', system: 'skeletal', depth: 'skeleton', label: 'Leg bones', desc: 'Long bones support the thighs and lower legs.' },
  { id: 'pectorals', system: 'muscular', depth: 'muscle', label: 'Pectoral muscles', desc: 'These muscles lie across the front of the chest.' },
  { id: 'deltoids', system: 'muscular', depth: 'muscle', label: 'Deltoid muscles', desc: 'These muscles cover the shoulders.' },
  { id: 'biceps', system: 'muscular', depth: 'muscle', label: 'Biceps', desc: 'These muscles lie at the front of the upper arms.' },
  { id: 'abdominals', system: 'muscular', depth: 'muscle', label: 'Abdominal muscles', desc: 'These muscles form part of the front abdominal wall.' },
  { id: 'quadriceps', system: 'muscular', depth: 'muscle', label: 'Quadriceps', desc: 'These muscles run along the front of the thighs.' },
  { id: 'calves', system: 'muscular', depth: 'muscle', label: 'Calf muscles', desc: 'These muscles lie at the back of the lower legs.' },
  { id: 'trachea', system: 'respiratory', depth: 'organs', label: 'Trachea and main bronchi', desc: 'The windpipe descends through the neck and divides toward the lungs.' },
  { id: 'right-lung', system: 'respiratory', depth: 'organs', label: 'Right lung', desc: 'The right lung occupies the right side of the chest.' },
  { id: 'left-lung', system: 'respiratory', depth: 'organs', label: 'Left lung', desc: 'The left lung occupies the left side of the chest.' },
  { id: 'bronchial-branches', system: 'respiratory', depth: 'organs', label: 'Bronchial branches', desc: 'Smaller airways carry air deeper into each lung.' },
  { id: 'esophagus', system: 'digestive', depth: 'organs', label: 'Esophagus', desc: 'This tube carries swallowed food down to the stomach.' },
  { id: 'liver', system: 'digestive', depth: 'organs', label: 'Liver', desc: 'The liver sits mainly in the upper right abdomen beneath the diaphragm.' },
  { id: 'stomach', system: 'digestive', depth: 'organs', label: 'Stomach', desc: 'The stomach sits in the upper left abdomen.' },
  { id: 'small-intestine', system: 'digestive', depth: 'organs', label: 'Small intestine', desc: 'The small intestine coils through the central abdomen.' },
  { id: 'large-intestine', system: 'digestive', depth: 'organs', label: 'Large intestine', desc: 'The large intestine frames much of the small intestine.' },
  { id: 'right-kidney', system: 'urinary', depth: 'organs', label: 'Right kidney', desc: 'The right kidney lies toward the back of the upper abdomen.' },
  { id: 'left-kidney', system: 'urinary', depth: 'organs', label: 'Left kidney', desc: 'The left kidney lies toward the back of the upper abdomen.' },
  { id: 'ureters', system: 'urinary', depth: 'organs', label: 'Ureters', desc: 'These tubes carry urine from the kidneys to the bladder.' },
  { id: 'bladder', system: 'urinary', depth: 'organs', label: 'Bladder', desc: 'The bladder stores urine low in the pelvis.' },
  { id: 'pelvic-reproductive-organs', system: 'reproductive', depth: 'organs', label: 'Pelvic reproductive organs', desc: 'This simplified region marks reproductive structures within the pelvis.' },
  { id: 'ovaries', system: 'reproductive', depth: 'organs', label: 'Ovaries', desc: 'The ovaries lie on either side of the uterus in the pelvis.' },
  { id: 'uterine-tubes', system: 'reproductive', depth: 'organs', label: 'Uterine tubes', desc: 'The uterine tubes extend toward the ovaries from the uterus.' },
  { id: 'heart', system: 'circulatory', depth: 'organs', label: 'Heart', desc: 'The heart sits between the lungs, slightly left of the chest midline.' },
  { id: 'aorta-carotids', system: 'circulatory', depth: 'networks', label: 'Aorta and neck arteries', desc: 'Major arteries carry blood from the heart toward the head.' },
  { id: 'arm-arteries', system: 'circulatory', depth: 'networks', label: 'Arm arteries', desc: 'These branching vessels carry blood toward the arms.' },
  { id: 'lower-body-arteries', system: 'circulatory', depth: 'networks', label: 'Lower-body arteries', desc: 'Major arteries descend through the trunk toward the legs.' },
  { id: 'veins', system: 'circulatory', depth: 'networks', label: 'Veins', desc: 'Veins return blood from the body toward the heart.' },
  { id: 'pituitary', system: 'endocrine', depth: 'organs', label: 'Pituitary gland', desc: 'The pituitary gland sits at the base of the brain.' },
  { id: 'pineal', system: 'endocrine', depth: 'organs', label: 'Pineal gland', desc: 'The pineal gland lies deep within the brain.' },
  { id: 'thyroid', system: 'endocrine', depth: 'organs', label: 'Thyroid gland', desc: 'The thyroid gland sits at the front of the neck.' },
  { id: 'endocrine-thymus', system: 'endocrine', depth: 'organs', label: 'Thymus', desc: 'The thymus lies behind the breastbone in the upper chest.' },
  { id: 'adrenal-glands', system: 'endocrine', depth: 'organs', label: 'Adrenal glands', desc: 'The adrenal glands sit above the kidneys.' },
  { id: 'pancreas', system: 'endocrine', depth: 'organs', label: 'Pancreas', desc: 'The pancreas lies across the upper abdomen behind the stomach.' },
  { id: 'gonads', system: 'endocrine', depth: 'organs', label: 'Gonads', desc: 'The ovaries shown in the pelvis also release reproductive hormones.' },
  { id: 'lymph-vessels', system: 'lymphatic-immune', depth: 'networks', label: 'Lymphatic vessels', desc: 'Lymphatic vessels collect fluid from tissues and return it toward the blood.' },
  { id: 'spleen', system: 'lymphatic-immune', depth: 'organs', label: 'Spleen', desc: 'The spleen sits in the upper left abdomen.' },
  { id: 'lymphatic-thymus', system: 'lymphatic-immune', depth: 'organs', label: 'Thymus', desc: 'The thymus lies behind the breastbone in the upper chest.' },
  { id: 'lymph-nodes', system: 'lymphatic-immune', depth: 'networks', label: 'Lymph nodes', desc: 'Clusters of lymph nodes occur in the neck, armpits and groin.' },
  { id: 'brain', system: 'nervous', depth: 'networks', label: 'Brain', desc: 'The brain sits inside the skull.' },
  { id: 'spinal-cord', system: 'nervous', depth: 'networks', label: 'Spinal cord', desc: 'The spinal cord runs through the spinal canal down the back.' },
  { id: 'peripheral-nerves', system: 'nervous', depth: 'networks', label: 'Peripheral nerves', desc: 'Nerves branch from the central nervous system toward the body and limbs.' },
  { id: 'skin', system: 'integumentary', depth: 'skin', label: 'Skin', desc: 'The skin forms the outer covering of the body.' },
];

export const bodyOrgansById: Readonly<Record<string, BodyOrgan>> = Object.fromEntries(
  bodyOrgans.map(organ => [organ.id, organ]),
);
