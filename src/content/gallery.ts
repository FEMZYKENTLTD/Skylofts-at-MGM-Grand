import type { ImageKey } from '../lib/images';

/**
 * GALLERY — photography of the SKYLOFTS residences and the MGM Grand tower.
 * Alt text describes only what is visible in each frame.
 */

export type Collection = 'residences' | 'bathing' | 'building' | 'location';

export type Photo = {
  id: string;
  image: ImageKey;
  caption: string;
  collection: Collection;
  /** Grid weight: 'wide' spans two columns, 'tall' spans two rows. */
  span?: 'wide' | 'tall';
};

export const PHOTOS: Photo[] = [
  {
    id: 'atrium',
    image: 'loft-atrium',
    caption: 'Looking down from the mezzanine',
    collection: 'residences',
    span: 'tall',
  },
  {
    id: 'living',
    image: 'loft-living',
    caption: 'The living level, with the Strip beyond the glass',
    collection: 'residences',
    span: 'wide',
  },
  {
    id: 'bedroom-king',
    image: 'bedroom-king',
    caption: 'The king bedroom, facing the skyline',
    collection: 'residences',
  },
  {
    id: 'stair',
    image: 'loft-stair',
    caption: 'The private staircase between floors',
    collection: 'residences',
  },
  {
    id: 'dining',
    image: 'dining',
    caption: 'Dining, with the Strip in view',
    collection: 'residences',
    span: 'wide',
  },
  {
    id: 'lounge',
    image: 'loft-lounge',
    caption: 'Lounge seating on the main level',
    collection: 'residences',
  },
  {
    id: 'media',
    image: 'loft-media',
    caption: 'The media corner',
    collection: 'residences',
  },
  {
    id: 'bedroom-double',
    image: 'bedroom-double',
    caption: 'A queen bedroom at dusk',
    collection: 'residences',
  },
  {
    id: 'lounge-dark',
    image: 'lounge-dark',
    caption: 'The living level after dark',
    collection: 'residences',
    span: 'wide',
  },
  {
    id: 'bath-spa',
    image: 'bath-spa',
    caption: 'The spa bathroom',
    collection: 'bathing',
    span: 'wide',
  },
  {
    id: 'bath-tub',
    image: 'bath-tub',
    caption: 'The infinity edge spa tub',
    collection: 'bathing',
  },
  {
    id: 'tower',
    image: 'tower-exterior',
    caption: 'MGM Grand, home of SKYLOFTS',
    collection: 'building',
    span: 'wide',
  },
  {
    id: 'tower-portrait',
    image: 'tower-portrait',
    caption: 'The top two floors hold the lofts',
    collection: 'building',
    span: 'tall',
  },
  {
    id: 'strip',
    image: 'strip-aerial',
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
