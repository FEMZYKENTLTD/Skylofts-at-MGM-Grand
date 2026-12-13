/**
 * SITE — single source of truth for verified business facts.
 *
 * Every value below was taken from the business's own Google Maps listing or
 * the official MGM Resorts pages for SKYLOFTS during source verification in
 * December 2026. Do not add prices, dates, staff, awards or claims that are not
 * evidenced in `src/content/credits.ts`.
 */

export const SITE = {
  name: 'SKYLOFTS at MGM Grand',
  shortName: 'SKYLOFTS',
  legalName: 'SKYLOFTS at MGM Grand',
  category: 'Five-star loft hotel',
  tagline: 'The top two floors of MGM Grand.',
  summary:
    'A boutique hotel of two-story loft residences set on the top two floors of MGM Grand, on the south end of the Las Vegas Strip, across the street from New York-New York.',
  address: {
    line1: '3799 South Las Vegas Boulevard',
    line2: 'MGM Grand',
    city: 'Las Vegas',
    region: 'NV',
    postalCode: '89109',
    country: 'United States',
    plusCode: '4R2H+RV Las Vegas, Nevada',
  },
  geo: {
    latitude: 36.1021033,
    longitude: -115.1703273,
  },
  checkIn: '3:00 PM',
  checkOut: '11:00 AM',
  phones: {
    reservations: { label: 'Luxury Reservations', display: '(877) 646-5638', tel: '+18776465638' },
    concierge: { label: 'Concierge', display: '(702) 891-3832', tel: '+17028913832' },
    conciergeTollFree: { label: 'Concierge toll free (US & Canada)', display: '(877) 711-7117', tel: '+18777117117' },
    fax: { label: 'Concierge fax', display: '(702) 891-3822', tel: null },
  },
  emails: {
    enquiries: 'skyloftsinquiries@lv.mgmgrand.com',
    concierge: 'Skyloftsconcierge@lv.mgmgrand.com',
  },
  /** Official destinations. Every outbound link on the site is disclosed as external. */
  official: {
    hotelPage: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-mgm-grand.html',
    bookOneBedroom:
      'https://mgmgrand.mgmresorts.com/book-room?property=mgmgrand&room=ddeca6cb-894d-4325-9c26-782b4f11e39c&resort=66964e2b-2550-4476-84c3-1a4c0c5c067f',
    bookTwoBedroom:
      'https://mgmgrand.mgmresorts.com/book-room?property=mgmgrand&room=dcda0016-8e2e-4836-a700-80ba6f246de2&resort=66964e2b-2550-4476-84c3-1a4c0c5c067f',
    roomOneBedroom: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-one-bedroom-loft.html',
    roomTwoBedroom: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-two-bedroom-loft.html',
    roomThreeBedroom: 'https://mgmgrand.mgmresorts.com/en/hotel/skylofts-three-bedroom-loft.html',
    mgmDining: 'https://mgmgrand.mgmresorts.com/en/restaurants.html',
    mgmNightlife: 'https://mgmgrand.mgmresorts.com/en/nightlife.html',
    mgmEntertainment: 'https://mgmgrand.mgmresorts.com/en/entertainment.html',
    mgmAmenities: 'https://mgmgrand.mgmresorts.com/en/amenities.html',
    googleMaps:
      'https://www.google.com/maps/search/?api=1&query=Skylofts%20at%20MGM%20Grand%2C%203799%20S%20Las%20Vegas%20Blvd%2C%20Las%20Vegas%2C%20NV%2089109',
    googleListing: 'https://maps.app.goo.gl/LDkL4mmQMNNcN5BK9',
    googleDirections:
      'https://www.google.com/maps/dir/?api=1&destination=Skylofts%20at%20MGM%20Grand%2C%203799%20S%20Las%20Vegas%20Blvd%2C%20Las%20Vegas%2C%20NV%2089109',
    tripadvisor:
      'https://www.tripadvisor.com/Hotel_Review-g45963-d619205-Reviews-The_SKYLOFTS_at_MGM_Grand-Las_Vegas_Nevada.html',
  },
  ratings: {
    google: { score: '4.6', count: '559', label: 'Google reviews' },
    tripadvisor: { score: '4.7', count: '728', label: 'Tripadvisor reviews, as shown on Google' },
  },
  recognition: [
    {
      year: '2022',
      title: 'Forbes Five-Star Award',
      detail: 'Listed on the official SKYLOFTS loft pages under Accolades.',
    },
    {
      year: '2022',
      title: 'Sharecare Health Security VERIFIED™',
      detail: 'Verification with Forbes Travel Guide, as stated on the official SKYLOFTS page.',
    },
  ],
  /** Disclosed frontend-only enquiry workflow (see /enquire). */
  enquiry: {
    destination: 'skyloftsinquiries@lv.mgmgrand.com',
    conciergeDestination: 'Skyloftsconcierge@lv.mgmgrand.com',
  },
} as const;

export const NAP = `${SITE.address.line1}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`;

export const project = {
  studio: 'KERIFEM DIGITAL VENTURES',
  studioShort: 'KERIFEM',
  nature: 'Independent website concept',
  note:
    'This is an independent design and engineering concept prepared by KERIFEM Digital Ventures for presentation purposes. It is not operated by, endorsed by or affiliated with MGM Resorts International. Bookings and enquiries are routed to the property’s published channels.',
} as const;
