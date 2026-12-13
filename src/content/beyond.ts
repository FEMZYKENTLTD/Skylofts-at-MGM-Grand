/**
 * BEYOND — the MGM Grand amenities named on the SKYLOFTS pages and listing.
 * Only categories and counts explicitly published by the property are used.
 * No individual venue opening hours, chefs or line-ups are asserted here.
 */

export const BEYOND = [
  {
    id: 'dining',
    eyebrow: 'Dining',
    title: 'More than 20 restaurants',
    body:
      'MGM Grand publishes over 20 restaurants serving cuisine from around the world. Room service is also available in every loft, and outside food and beverage is not permitted in the residences.',
    href: 'https://mgmgrand.mgmresorts.com/en/restaurants.html',
    linkLabel: 'Dining at MGM Grand',
    image: '/images/dining-1600.webp',
    imageAlt: 'A dining table for six inside a SKYLOFTS residence, looking out to the Strip',
  },
  {
    id: 'nightlife',
    eyebrow: 'Nightlife',
    title: 'Clubs & lounges',
    body:
      'MGM Grand describes world-famous clubs, sophisticated lounges and unforgettable shows as part of the resort’s nightlife offering.',
    href: 'https://mgmgrand.mgmresorts.com/en/nightlife.html',
    linkLabel: 'Nightlife at MGM Grand',
    image: '/images/loft-lounge-1600.webp',
    imageAlt: 'A softly lit lounge area inside a SKYLOFTS residence',
  },
  {
    id: 'entertainment',
    eyebrow: 'Entertainment',
    title: 'Shows & residencies',
    body:
      'Entertainment takes centre stage at MGM Grand, which describes itself as the place to see the biggest names in the business.',
    href: 'https://mgmgrand.mgmresorts.com/en/entertainment.html',
    linkLabel: 'Entertainment at MGM Grand',
    image: '/images/tower-exterior-2000.webp',
    imageAlt: 'MGM Grand at dusk, with the resort’s illuminated tower and marquee',
  },
  {
    id: 'amenities',
    eyebrow: 'Amenities',
    title: 'Pools, spa & golf',
    body:
      'From pool parties and shopping to spa treatments and golf, MGM Grand sets out a full slate of ways to liven things up — or unwind in style.',
    href: 'https://mgmgrand.mgmresorts.com/en/amenities.html',
    linkLabel: 'Amenities at MGM Grand',
    image: '/images/bath-tub-1200.webp',
    imageAlt: 'An infinity edge spa tub with a mosaic feature wall inside a SKYLOFTS bathroom',
  },
] as const;

export const NEIGHBOURHOOD = {
  title: 'South end of the Strip',
  body:
    'SKYLOFTS sits on the top two floors of MGM Grand, at 3799 South Las Vegas Boulevard. The resort is on the south end of the Strip, across the street from New York-New York.',
  facts: [
    { label: 'Inside', value: 'MGM Grand' },
    { label: 'Floors', value: 'Top two floors' },
    { label: 'Across the street', value: 'New York-New York' },
    { label: 'Plus code', value: '4R2H+RV Las Vegas, Nevada' },
  ],
} as const;
