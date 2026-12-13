/**
 * GALLERY — photography of the SKYLOFTS residences and the MGM Grand tower.
 * Alt text describes what is visible in each frame; captions avoid unverified
 * claims about the specific loft, floor or photographer.
 */

export type Photo = {
  id: string;
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  collection: 'residences' | 'bathing' | 'building' | 'location';
  span?: 'wide' | 'tall' | 'normal';
};

export const PHOTOS: Photo[] = [
  {
    id: 'living-sun',
    src: '/images/loft-living-1800.webp',
    thumb: '/images/loft-living-900.webp',
    width: 1800,
    height: 1200,
    alt: 'A sunlit living room with cream sofas, a glass-topped coffee table and a staircase leading to the upper floor of a two-storey loft',
    caption: 'The living level, with the Strip beyond the glass',
    collection: 'residences',
    span: 'wide',
  },
  {
    id: 'atrium',
    src: '/images/loft-atrium-1800.webp',
    thumb: '/images/loft-atrium-1200.webp',
    width: 1800,
    height: 1200,
    alt: 'A double-height loft photographed from the mezzanine, looking down over a dining table, checkered marble floor and lounge seating',
    caption: 'Looking down from the mezzanine',
    collection: 'residences',
    span: 'tall',
  },
  {
    id: 'bedroom-king',
    src: '/images/bedroom-king-1600.webp',
    thumb: '/images/bedroom-king-900.webp',
    width: 1600,
    height: 1200,
    alt: 'A king bedroom with white linen, dark timber headboard and a full-width window showing the Las Vegas skyline',
    caption: 'The king bedroom, facing the skyline',
    collection: 'residences',
  },
  {
    id: 'stair',
    src: '/images/loft-stair-1600.webp',
    thumb: '/images/loft-stair-900.webp',
    width: 1600,
    height: 1000,
    alt: 'A chrome and glass staircase rising past floor-to-ceiling windows in a two-storey loft',
    caption: 'The private staircase between floors',
    collection: 'residences',
  },
  {
    id: 'lounge',
    src: '/images/loft-lounge-1600.webp',
    thumb: '/images/loft-lounge-1600.webp',
    width: 1600,
    height: 1067,
    alt: 'A lounge with cream armchairs, a marble-topped side table and full-height glazing',
    caption: 'Lounge seating on the main level',
    collection: 'residences',
  },
  {
    id: 'dining',
    src: '/images/dining-1600.webp',
    thumb: '/images/dining-1600.webp',
    width: 1600,
    height: 900,
    alt: 'A long dining table set for six beside a window with views over the Las Vegas Strip',
    caption: 'Dining, with the Strip in view',
    collection: 'residences',
    span: 'wide',
  },
  {
    id: 'media',
    src: '/images/loft-media-1000.webp',
    thumb: '/images/loft-media-1000.webp',
    width: 1000,
    height: 733,
    alt: 'A media corner with a television on a stand, dark lounge chairs and a black and white tiled floor',
    caption: 'The media corner',
    collection: 'residences',
  },
  {
    id: 'bedroom-double',
    src: '/images/bedroom-double-800.webp',
    thumb: '/images/bedroom-double-800.webp',
    width: 800,
    height: 534,
    alt: 'Two queen beds dressed in white linen in a loft bedroom, with the city at dusk outside the window',
    caption: 'A queen bedroom at dusk',
    collection: 'residences',
  },
  {
    id: 'bath-spa',
    src: '/images/bath-spa-1600.webp',
    thumb: '/images/bath-spa-900.webp',
    width: 1600,
    height: 1200,
    alt: 'A spa bathroom with a deep soaking tub, limestone tiling and a glass mosaic feature wall',
    caption: 'The spa bathroom',
    collection: 'bathing',
    span: 'wide',
  },
  {
    id: 'bath-tub',
    src: '/images/bath-tub-1200.webp',
    thumb: '/images/bath-tub-1200.webp',
    width: 1200,
    height: 600,
    alt: 'An infinity edge spa tub with illuminated water and a mosaic wall, with a screen mounted above',
    caption: 'The infinity edge spa tub',
    collection: 'bathing',
  },
  {
    id: 'tower',
    src: '/images/tower-exterior-2000.webp',
    thumb: '/images/tower-exterior-1200.webp',
    width: 2000,
    height: 1125,
    alt: 'MGM Grand at dusk, its green-glass towers glowing behind the resort entrance and marquee',
    caption: 'MGM Grand, home of SKYLOFTS',
    collection: 'building',
    span: 'wide',
  },
  {
    id: 'tower-portrait',
    src: '/images/tower-exterior-1200.webp',
    thumb: '/images/tower-exterior-2000.webp',
    width: 1200,
    height: 1500,
    alt: 'The MGM Grand tower rising above South Las Vegas Boulevard',
    caption: 'The top two floors hold the lofts',
    collection: 'building',
    span: 'tall',
  },
  {
    id: 'strip',
    src: '/images/strip-aerial-1800.webp',
    thumb: '/images/strip-aerial-900.webp',
    width: 1800,
    height: 1200,
    alt: 'An aerial view of the Las Vegas Strip at sunset, with illuminated resorts and the desert mountains beyond',
    caption: 'The Strip at sunset',
    collection: 'location',
    span: 'wide',
  },
];

export const COLLECTIONS = [
  { id: 'all', label: 'All photographs' },
  { id: 'residences', label: 'Residences' },
  { id: 'bathing', label: 'Baths & spa' },
  { id: 'building', label: 'The building' },
  { id: 'location', label: 'Location' },
] as const;

export type CollectionId = (typeof COLLECTIONS)[number]['id'];
