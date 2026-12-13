/**
 * LOFTS — verified residence data.
 * Sizes, bed configurations and maximum occupancy are taken verbatim from the
 * official SKYLOFTS loft pages at mgmgrand.mgmresorts.com.
 */

export type AmenityGroup = { label: string; items: string[] };

export type Loft = {
  slug: string;
  name: string;
  shortName: string;
  sqft: number;
  beds: string;
  sleeps: number;
  summary: string;
  description: string[];
  headline: string;
  images: { src: string; alt: string }[];
  cover: { src: string; alt: string };
  amenities: AmenityGroup[];
  highlights: string[];
  bookUrl: string;
  officialUrl: string;
};

const ROOM_AMENITIES: AmenityGroup = {
  label: 'In the residence',
  items: [
    'Bvlgari bath amenities',
    'De’Longhi TrueBrew™ drip coffee maker',
    'Tea selection',
    'iHome® wireless charging station',
    'Immersion steam shower',
    'Infinity edge spa tub',
    'Heated towel rack',
    'Laundry and pressing service',
  ],
};

const SERVICE_AMENITIES: AmenityGroup = {
  label: 'Service',
  items: ['24-hour butler service', '24-hour concierge service', 'Room service', 'Shoe shine service', 'Turndown service'],
};

export const LOFTS: Loft[] = [
  {
    slug: 'one-bedroom',
    name: 'One Bedroom Loft',
    shortName: 'One Bedroom',
    sqft: 1400,
    beds: '1 king bed',
    sleeps: 3,
    headline: 'A two-story residence for one or two, with the Strip at eye level.',
    summary:
      'A 1,400 sq ft residence across two floors, with a king bedroom above an open living and dining level.',
    description: [
      'The One Bedroom Loft is the most intimate of the three SKYLOFTS residences, and it follows the same architecture: two storeys, soaring vaulted ceilings and floor-to-ceiling windows that look out over the south end of the Strip and the desert beyond it.',
      'The lower level holds the living, dining and entertainment space. The bedroom sits above it, reached by the loft’s private staircase, and is served by a bathroom with an infinity edge spa tub, an immersion steam shower and a heated towel rack.',
      'A 24-hour personal butler and concierge are part of the stay, alongside private check-in and access to the SKYLOFTS lounge.',
    ],
    images: [
      { src: '/images/loft-living-1600.webp', alt: 'Sunlit SKYLOFTS living room with cream sofas, a glass coffee table and a staircase to the bedroom level' },
      { src: '/images/bedroom-king-1600.webp', alt: 'King bedroom with a window wall looking over the Las Vegas Strip skyline' },
      { src: '/images/bath-spa-1600.webp', alt: 'Spa bathroom with a large infinity edge tub, mosaic wall and limestone tiling' },
      { src: '/images/loft-stair-1600.webp', alt: 'Chrome and glass staircase leading from the living level to the upper bedroom level' },
      { src: '/images/dining-1600.webp', alt: 'Dining table for six set beside a window overlooking the Las Vegas Strip' },
    ],
    cover: {
      src: '/images/loft-living-900.webp',
      alt: 'SKYLOFTS One Bedroom Loft living room with Strip-facing windows and a private staircase',
    },
    amenities: [ROOM_AMENITIES, SERVICE_AMENITIES],
    highlights: ['Two storeys', 'Floor-to-ceiling windows', 'Infinity edge spa tub', '24-hour butler'],
    bookUrl:
      'https://mgmgrand.mgmresorts.com/book-room?property=mgmgrand&room=ddeca6cb-894d-4325-9c26-782b4f11e39c&resort=66964e2b-2550-4476-84c3-1a4c0c5c067f',
    officialUrl: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-one-bedroom-loft.html',
  },
  {
    slug: 'two-bedroom',
    name: 'Two Bedroom Loft',
    shortName: 'Two Bedroom',
    sqft: 3000,
    beds: '1 king bed and 2 queen beds',
    sleeps: 7,
    headline: 'Three thousand square feet, arranged around a den and a media room.',
    summary:
      'A 3,000 sq ft two-storey loft with two and a half bathrooms, a den, living room, social area and media room.',
    description: [
      'The Two Bedroom Loft more than doubles the footprint of the One Bedroom, and adds the rooms that make a longer stay feel unhurried: a den, a separate living room, a social area and a media room, across two and a half bathrooms.',
      'It sleeps up to seven, with a king bed and two queen beds, and keeps the defining SKYLOFTS architecture: a double-height living volume, vaulted ceilings and a wall of glass facing the Strip.',
      'The residence includes luxury transportation to and from the airport, a 24-hour butler, and the full in-loft amenity list shared by all three lofts.',
    ],
    images: [
      { src: '/images/loft-atrium-1800.webp', alt: 'Double-height SKYLOFTS loft photographed from the upper level, looking down over the dining table and checkered floor' },
      { src: '/images/loft-lounge-1600.webp', alt: 'SKYLOFTS lounge area with a large window wall, cream armchairs and a marble-topped table' },
      { src: '/images/bedroom-double-800.webp', alt: 'Two queen beds in a SKYLOFTS bedroom with city views at dusk' },
      { src: '/images/dining-1600.webp', alt: 'Dining table for six with a view of the Las Vegas Strip through floor-to-ceiling windows' },
      { src: '/images/loft-media-1000.webp', alt: 'Media area with a television, checkered floor and dark lounge seating' },
    ],
    cover: {
      src: '/images/loft-atrium-1200.webp',
      alt: 'The double-height living level of the SKYLOFTS Two Bedroom Loft',
    },
    amenities: [
      ROOM_AMENITIES,
      { ...SERVICE_AMENITIES, items: [...SERVICE_AMENITIES.items, 'Luxury transportation to and from the airport'] },
    ],
    highlights: ['Den & media room', 'Two and a half bathrooms', 'Sleeps up to 7', 'Airport transportation'],
    bookUrl:
      'https://mgmgrand.mgmresorts.com/book-room?property=mgmgrand&room=dcda0016-8e2e-4836-a700-80ba6f246de2&resort=66964e2b-2550-4476-84c3-1a4c0c5c067f',
    officialUrl: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-two-bedroom-loft.html',
  },
  {
    slug: 'three-bedroom',
    name: 'Three Bedroom Loft',
    shortName: 'Three Bedroom',
    sqft: 6000,
    beds: '2 king beds and 2 queen beds',
    sleeps: 9,
    headline: 'Six thousand square feet, and the whole party under one roof.',
    summary:
      'The largest SKYLOFTS residence: 6,000 sq ft, three bedrooms, three and a half bathrooms, a media room and a butler pantry.',
    description: [
      'The Three Bedroom Loft is the fullest expression of the SKYLOFTS idea: 6,000 sq ft across two floors, with three bedrooms, three and a half bathrooms, a media room, a butler pantry and a social area built for a group.',
      'Two king beds and two queen beds sleep up to nine, and the double-height living level gives a party somewhere to gather without ever feeling like a hotel corridor.',
      'Reservations for the Three Bedroom Loft are handled personally by a Luxury Reservations Specialist, and the stay includes luxury transportation to and from the airport.',
    ],
    images: [
      { src: '/images/loft-stair-1600.webp', alt: 'Chrome and glass staircase in a two-storey SKYLOFTS residence' },
      { src: '/images/loft-atrium-1200.webp', alt: 'Double-height loft atrium with a dining table and staircase' },
      { src: '/images/loft-living-1800.webp', alt: 'Living area with floor-to-ceiling windows in a SKYLOFTS loft' },
      { src: '/images/dining-1600.webp', alt: 'Long dining table set for a group with views to the Strip' },
      { src: '/images/bedroom-double-800.webp', alt: 'Queen beds in a SKYLOFTS bedroom' },
    ],
    cover: {
      src: '/images/loft-stair-900.webp',
      alt: 'The two-storey staircase of the SKYLOFTS Three Bedroom Loft',
    },
    amenities: [
      ROOM_AMENITIES,
      { ...SERVICE_AMENITIES, items: [...SERVICE_AMENITIES.items, 'Luxury transportation to and from the airport'] },
    ],
    highlights: ['Three bedrooms', 'Butler pantry', 'Sleeps up to 9', 'Specialist reservations'],
    bookUrl:
      'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-three-bedroom-loft.html',
    officialUrl: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-three-bedroom-loft.html',
  },
];

export const getLoft = (slug: string) => LOFTS.find((loft) => loft.slug === slug);
