/** Primary navigation — single source for the header, mobile menu and footer. */

export type NavItem = { to: string; label: string; blurb: string };

export const PRIMARY_NAV: NavItem[] = [
  { to: '/lofts', label: 'The Lofts', blurb: 'Three two-storey residences, 1,400–6,000 sq ft' },
  { to: '/stay', label: 'The Stay', blurb: 'Butler, concierge, private check-in and amenities' },
  { to: '/beyond', label: 'Beyond', blurb: 'Dining, nightlife, entertainment and the Strip' },
  { to: '/gallery', label: 'Gallery', blurb: 'The residences in their own light' },
  { to: '/arrival', label: 'Arrival', blurb: 'Address, directions and direct contacts' },
];

export const SECONDARY_NAV: NavItem[] = [
  { to: '/enquire', label: 'Enquire', blurb: 'Compose an email to the property' },
  { to: '/credits', label: 'Sources & Credits', blurb: 'Every claim and photograph traced' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'The Hotel',
    links: [
      { to: '/lofts', label: 'The Lofts' },
      { to: '/stay', label: 'The Stay' },
      { to: '/beyond', label: 'Beyond the Loft' },
      { to: '/gallery', label: 'Gallery' },
    ],
  },
  {
    title: 'Visiting',
    links: [
      { to: '/arrival', label: 'Arrival & Contact' },
      { to: '/enquire', label: 'Enquire' },
      { to: '/credits', label: 'Sources & Credits' },
    ],
  },
] as const;
