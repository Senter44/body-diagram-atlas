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

export const scaleLocators = { 'digestive-villus': digestiveVillusLocator };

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
