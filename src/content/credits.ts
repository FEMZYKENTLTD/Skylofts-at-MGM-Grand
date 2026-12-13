/**
 * CREDITS — the sources behind every fact on this site.
 * Kept in the product so the claim trail is auditable in the handover.
 */

export const SOURCES = [
  {
    label: 'Google Maps business listing',
    href: 'https://maps.app.goo.gl/LDkL4mmQMNNcN5BK9',
    used: [
      'Business name, five-star hotel category and 4.6 / 559 score',
      'Address at 3799 S Las Vegas Blvd, Las Vegas, NV 89109',
      'Published telephone number (877) 646-5638',
      'Check-in 3:00 PM and check-out 11:00 AM',
      'Plus code 4R2H+RV Las Vegas, Nevada',
      'Listed facilities, including pool, spa, fitness centre and business centre',
      '“Located in: MGM Grand”, on the top two floors, across from New York-New York',
    ],
  },
  {
    label: 'Official SKYLOFTS hotel page, MGM Resorts',
    href: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-mgm-grand.html',
    used: [
      'The three loft categories with size, bedding and maximum occupancy',
      'Butler, concierge, private check-in and lounge access',
      'Concierge telephone numbers, fax and email addresses',
      'Full amenity list, resort fee inclusions and the outside food and beverage policy',
      'Forbes Five-Star and Sharecare VERIFIED™ accolades (2022)',
      'MGM Grand dining, nightlife, entertainment and amenities summaries',
    ],
  },
  {
    label: 'Official loft detail pages',
    href: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-one-bedroom-loft.html',
    used: [
      'Residence descriptions for the One, Two and Three Bedroom Lofts',
      'Airport luxury transportation listed on the Two and Three Bedroom Lofts',
      'Luxury Reservations Specialist routing for the Three Bedroom Loft',
    ],
  },
] as const;

export const OMISSIONS = [
  'No rates or prices are quoted. The listing showed third-party nightly rates that change daily; the site links to the property’s own booking pages instead.',
  'No founding date, architect, designer, staff names or branch locations are stated — none were verified.',
  'No ratings are presented as our own; the Google and Tripadvisor scores are attributed and dated to the listing.',
  'No availability calendar is offered. A frontend-only site cannot check real inventory, so every booking action hands off to the official booking engine.',
  'No customer reviews are reproduced verbatim. Only aggregate scores are quoted.',
] as const;

export const PHOTO_NOTE =
  'Photography is of the SKYLOFTS at MGM Grand property and the MGM Grand resort, sourced from the property’s public pages, Forbes Travel Guide, and press and editorial coverage of the hotel. Images are used here as design references for a proposed concept and remain the property of their respective owners.';
