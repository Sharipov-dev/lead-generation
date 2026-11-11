/** Illustrative sample data for the landing page mockups. Not real businesses. */

export interface FeedItem {
  time: string;
  name: string;
  area: string;
  signal: string;
  score: number;
}

const FEED_BASE: Omit<FeedItem, 'time'>[] = [
  { name: 'Northline Renovations', area: 'Leslieville', signal: 'bathroom remodels in reviews', score: 92 },
  { name: 'Queensway Property Group', area: 'Etobicoke', signal: '14 buildings managed', score: 88 },
  { name: 'Ossington Interiors', area: 'Ossington', signal: 'residential only', score: 54 },
  { name: 'Annex Kitchen & Bath', area: 'The Annex', signal: 'no installers listed', score: 84 },
  { name: 'Liberty Studio Design', area: 'Liberty Village', signal: 'small projects', score: 41 },
  { name: 'Riverside Builders', area: 'Riverdale', signal: 'new location', score: 81 },
  { name: 'Pine & Pour Coffee', area: 'Leslieville', signal: 'opening soon — fit-out', score: 67 },
  { name: 'Junction Condo Mgmt', area: 'The Junction', signal: '6 buildings', score: 63 },
];

/** Doubled so the CSS feed animation (translateY -50%) loops seamlessly. */
export const SCAN_FEED: FeedItem[] = [...FEED_BASE, ...FEED_BASE].map((item, i) => ({
  ...item,
  time: `00:${String(12 + (i % FEED_BASE.length) * 7).padStart(2, '0')}`,
}));

export type TagTone = 'web' | 'rev' | 'own' | 'tech';

export const TAG_TONES: Record<TagTone, string> = {
  web: 'bg-[#FBE4D6] text-[#8A3610]',
  rev: 'bg-[#E9E3D6] text-[#5A4D3D]',
  own: 'bg-ls-lilac text-ls-plum',
  tech: 'bg-[#E1E6E9] text-[#36444D]',
};

export interface LeadRow {
  name: string;
  area: string;
  score: number;
  tags: { label: string; tone: TagTone }[];
}

export const LEAD_ROWS: LeadRow[] = [
  { name: 'Northline Renovations', area: 'Leslieville', score: 92, tags: [{ label: 'Remodels in reviews', tone: 'own' }, { label: 'Growing', tone: 'rev' }] },
  { name: 'Queensway Property Group', area: 'Etobicoke', score: 88, tags: [{ label: '14 buildings', tone: 'tech' }, { label: '“Worn floors”', tone: 'web' }] },
  { name: 'Annex Kitchen & Bath', area: 'The Annex', score: 84, tags: [{ label: 'No installers listed', tone: 'own' }] },
  { name: 'Riverside Builders', area: 'Riverdale', score: 81, tags: [{ label: 'New location', tone: 'rev' }] },
  { name: 'Junction Condo Mgmt', area: 'The Junction', score: 63, tags: [{ label: '6 buildings', tone: 'tech' }] },
];

export function scoreBarColor(score: number): string {
  if (score >= 80) return '#4A2C4F';
  if (score >= 60) return '#857B86';
  return '#B9B2A8';
}

/** 14×9 heatmap: a few gaussian hot spots plus deterministic noise, as opacity of the plum colour. */
function buildHeatmap(): number[] {
  const hot: [number, number, number, number][] = [
    [3.5, 2.5, 2.4, 1],
    [10, 5.5, 2.1, 0.9],
    [6.5, 7.5, 1.5, 0.55],
    [11.5, 1.2, 1.3, 0.5],
  ];
  const cells: number[] = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 14; x++) {
      let v = 0;
      for (const [hx, hy, spread, weight] of hot) {
        v += weight * Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / (2 * spread * spread));
      }
      const noise = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      v = Math.min(1, v + (noise - Math.floor(noise)) * 0.12);
      cells.push(Number((0.07 + v * 0.93).toFixed(2)));
    }
  }
  return cells;
}

export const HEATMAP = buildHeatmap();

export const AUDIENCES = [
  { sell: 'Tile & stone installation', to: 'Renovation contractors, property managers', signal: 'Bathroom remodels mentioned in their reviews' },
  { sell: 'Commercial cleaning', to: 'Offices, clinics, gyms', signal: '“Dirty” or “messy” in recent reviews' },
  { sell: 'Electrical, plumbing & HVAC', to: 'Property managers, restaurants', signal: 'Several buildings or a new location' },
  { sell: 'Websites & local SEO', to: 'Dentists, salons, law firms', signal: 'No website or an unclaimed Google profile' },
  { sell: 'Supplies & equipment', to: 'New cafés, restaurants, salons', signal: 'Opened in the last few months' },
  { sell: 'Bookkeeping & IT services', to: 'Growing small businesses', signal: 'Lots of new reviews this year' },
] as const;
