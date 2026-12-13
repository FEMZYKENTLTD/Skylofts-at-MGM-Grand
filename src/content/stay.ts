/**
 * STAY — verified services and amenities.
 * Sourced from the official SKYLOFTS hotel page (overview, concierge panel,
 * amenity list and resort-fee paragraph).
 */

export const STAY_PILLARS = [
  {
    number: '01',
    title: 'Private check-in',
    body:
      'Arrival happens away from the lobby. The stay begins with a seamless private check-in and exclusive access to the SKYLOFTS lounge.',
    icon: 'key',
  },
  {
    number: '02',
    title: '24-hour butler',
    body:
      'A personal butler is available around the clock for every loft, alongside turndown, shoe shine, laundry and pressing service.',
    icon: 'bell',
  },
  {
    number: '03',
    title: '24-hour concierge',
    body:
      'A personal concierge confirms show, restaurant and spa reservations before you arrive — and remains reachable for the length of the stay.',
    icon: 'concierge',
  },
  {
    number: '04',
    title: 'In-loft dining',
    body:
      'Room service is available in every loft. Outside food and beverage not provided by SKYLOFTS is not permitted, and this is strictly enforced.',
    icon: 'service',
  },
] as const;

export const CONCIERGE_STEPS = [
  {
    step: 'Before you arrive',
    detail:
      'A personal concierge gets in touch to note any show, restaurant or spa reservations you would like made. Concierge service is available for confirmed guests only.',
  },
  {
    step: 'On the day',
    detail:
      'Private check-in from 3:00 PM, with access to the SKYLOFTS lounge and a butler assigned to the loft.',
  },
  {
    step: 'During the stay',
    detail:
      'Butler and concierge service run 24 hours a day. Additional language services can be arranged on request.',
  },
  {
    step: 'On departure',
    detail:
      'Check-out is at 11:00 AM. Laundry, pressing and shoe shine are available while you are in residence.',
  },
] as const;

/** Full verified amenity list from the official SKYLOFTS page. */
export const LOFT_AMENITIES = [
  'Bvlgari bath amenities',
  'De’Longhi TrueBrew™ drip coffee maker',
  'Tea selection',
  'Room service',
  'Heated towel rack',
  'iHome® wireless charging station',
  'Immersion steam shower',
  'Infinity edge spa tub',
  'Laundry and pressing service',
  'Shoe shine service',
  'Turndown service',
  '24-hour butler service',
] as const;

/** The published inclusions of the daily resort fee. */
export const RESORT_FEE_INCLUSIONS = [
  'Property-wide high-speed internet, in public spaces and in-room',
  'In-room COX On-Demand movies',
  'Bottled water, replenished daily',
  'Unlimited local and toll-free calls',
  'Airline boarding pass printing',
  'Fitness centre access for guests 18 and over',
] as const;

export const RESORT_FEE_NOTE =
  'A daily resort fee, plus applicable tax on the resort fee, applies to all reservations. Rates and fees are confirmed by the property at the time of booking.';

/** What the Google listing records as available at the property. */
export const LISTING_AMENITIES = [
  'Outdoor pool',
  'Fitness centre',
  'Full-service spa',
  'Hot tub',
  'Restaurant',
  'Bar',
  'Room service',
  'Business centre',
  'Airport shuttle',
  'Free parking',
  'Paid Wi-Fi',
  'Accessible facilities',
  'Pet-friendly',
  'Kid-friendly',
  'Air-conditioned',
  'Smoke-free',
  'Golf course',
  'LGBTQ+ friendly',
] as const;

export const HOUSE_NOTES = [
  {
    label: 'Outside food & beverage',
    detail:
      'Outside food and beverage not provided by SKYLOFTS is not permitted in the lofts, and this is strictly enforced. For in-loft events or dining experiences, contact the concierge.',
  },
  {
    label: 'Guest-only concierge',
    detail:
      'Personal concierge service is confirmed-guest only. Pre-arrival notes are taken by your concierge once a reservation is in place.',
  },
  {
    label: 'Event enquiries',
    detail:
      'To ask about hosting an in-loft event or a private dining experience, speak with SKYLOFTS Concierge on (702) 891-3832.',
  },
] as const;
