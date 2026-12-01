export interface ScaleLocatorSpec {
  label: string;
  sourceUrl: string;
  sourceLabel: string;
  steps: {
    label: string;
    note: string;
    outline: string;
    region: string;
    mark: { x: number; y: number; r: number };
  }[];
}

/** Checked mapping: villi line the small intestine; enlargement is not calibrated. */
export const digestiveVillusLocator: ScaleLocatorSpec = {
  label: 'Body → small intestine → villus',
  sourceUrl: 'https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works',
  sourceLabel: 'Body & organ reference · NIDDK',
  steps: [
    {
      label: 'Body', note: 'Abdomen marked',
      outline: 'M45 5C25 5 25 30 36 33L35 40L22 46L18 85L27 88L32 62L32 100L30 141H40L45 108L50 141H60L58 100L58 62L63 88L72 85L68 46L55 40L54 33C65 30 65 5 45 5Z',
      region: 'M36 73Q53 66 54 78Q38 80 36 85Q55 85 53 94H37',
      mark: { x: 45, y: 84, r: 18 },
    },
    {
      label: 'Small intestine', note: 'Magnified organ',
      outline: 'M35 8Q22 18 35 30Q50 38 67 43Q78 52 67 60H23Q12 69 24 77H66Q79 87 66 94H24Q12 105 28 114Q40 122 24 136',
      region: 'M66 94H24Q12 105 28 114',
      mark: { x: 25, y: 105, r: 17 },
    },
    {
      label: 'Villus', note: 'Magnified lining',
      outline: 'M12 135H26V38Q26 12 45 12Q64 12 64 38V135H78M36 135V43Q36 29 45 29Q54 29 54 43V135',
      region: 'M45 135V49',
      mark: { x: 45, y: 75, r: 31 },
    },
  ],
};
