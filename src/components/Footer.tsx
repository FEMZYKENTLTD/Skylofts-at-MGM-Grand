import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { NAP, SITE, project } from '../content/site';

const COLUMNS = [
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
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-linen-100">
      <div className="shell pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 border-b border-linen-50/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-linen-100/60">
              Two-storey loft residences on the top two floors of MGM Grand, at the south end of the Las Vegas Strip.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.7rem] uppercase tracking-[0.16em] text-linen-100/45">
              <span>{SITE.category}</span>
              <span aria-hidden="true">·</span>
              <span>Las Vegas, Nevada</span>
            </div>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="md:col-span-2">
              <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-champagne-300">
                {column.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-linen-100/70 transition-colors hover:text-linen-50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-3">
            <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-champagne-300">
              Speak to the property
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={`tel:${SITE.phones.reservations.tel}`} className="text-linen-100/80 hover:text-linen-50">
                  {SITE.phones.reservations.display}
                  <span className="ml-2 text-[0.65rem] uppercase tracking-[0.14em] text-linen-100/40">Reservations</span>
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phones.concierge.tel}`} className="text-linen-100/80 hover:text-linen-50">
                  {SITE.phones.concierge.display}
                  <span className="ml-2 text-[0.65rem] uppercase tracking-[0.14em] text-linen-100/40">Concierge</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.emails.enquiries}`}
                  className="break-all text-linen-100/80 hover:text-linen-50"
                >
                  {SITE.emails.enquiries}
                </a>
              </li>
              <li className="pt-1 text-linen-100/55">{NAP}</li>
              <li>
                <a
                  href={SITE.official.googleDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[0.7rem] uppercase tracking-[0.16em] text-champagne-300"
                >
                  Get directions <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-[0.68rem] leading-relaxed text-linen-100/40">{project.note}</p>
            <p className="text-[0.68rem] leading-relaxed text-linen-100/40">
              Concept, design and front-end engineering by{' '}
              <span className="text-linen-100/70">{project.studio}</span>. Facts and photography are credited on the{' '}
              <Link to="/credits" className="underline decoration-linen-100/30 underline-offset-4 hover:text-linen-50">
                sources page
              </Link>
              .
            </p>
          </div>
          <p className="shrink-0 text-[0.68rem] uppercase tracking-[0.14em] text-linen-100/30">
            © {year} KERIFEM Digital Ventures
          </p>
        </div>
      </div>
    </footer>
  );
}
