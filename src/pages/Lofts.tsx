import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Building2, Ruler, Users } from 'lucide-react';
import { LOFTS } from '../content/lofts';
import { Picture } from '../components/Picture';
import { Notice, SectionHeading } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';

const compareRows = [
  { key: 'sqft', label: 'Interior size', icon: Ruler },
  { key: 'beds', label: 'Bedding', icon: BedDouble },
  { key: 'sleeps', label: 'Sleeps', icon: Users },
  { key: 'levels', label: 'Levels', icon: Building2 },
] as const;

export default function Lofts() {
  return (
    <>
      <PageHero
        eyebrow="The residences"
        image="loft-atrium-wide"
        title={
          <>
            Every loft is a house{' '}
            <span className="block italic text-champagne-200">in the sky.</span>
          </>
        }
        lede="Three two-storey residences, from 1,400 to 6,000 square feet. Same architecture, same service, a different number of people around the table."
        meta={[
          { label: 'Smallest', value: '1,400 sq ft' },
          { label: 'Largest', value: '6,000 sq ft' },
          { label: 'Levels', value: 'Two' },
          { label: 'Service', value: '24-hour butler' },
        ]}
      />

      <section className="bg-linen-50 pb-4">
        <div className="shell">
          <div className="grid gap-10 lg:gap-16">
            {LOFTS.map((loft, index) => (
              <article key={loft.slug} className="reveal grid gap-8 border-t border-linen-200 pt-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Link to={`/lofts/${loft.slug}`} className="media-zoom group block overflow-hidden rounded-sm">
                    <Picture
                      image={loft.cover}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="block aspect-[4/3] w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </Link>
                </div>

                <div className="flex flex-col justify-center lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-400">
                      0{index + 1} — {loft.shortName}
                    </span>
                  </div>
                  <h2 className="display-3 mt-3 text-ink-950">{loft.name}</h2>
                  <p className="mt-3 max-w-lg font-display text-[1.15rem] italic leading-snug text-ink-500">
                    {loft.headline}
                  </p>
                  <p className="mt-4 max-w-lg text-[0.92rem] leading-relaxed text-ink-500">{loft.summary}</p>

                  <dl className="mt-6 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink-400">Size</dt>
                      <dd className="mt-1 text-[0.82rem] font-medium text-ink-900">{loft.sqft.toLocaleString('en-US')} sq ft</dd>
                    </div>
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink-400">Beds</dt>
                      <dd className="mt-1 text-[0.82rem] font-medium leading-snug text-ink-900">{loft.beds}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink-400">Sleeps</dt>
                      <dd className="mt-1 text-[0.82rem] font-medium text-ink-900">Up to {loft.sleeps}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink-400">Levels</dt>
                      <dd className="mt-1 text-[0.82rem] font-medium text-ink-900">Two</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {loft.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-linen-300 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-ink-500"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link to={`/lofts/${loft.slug}`} className="btn btn-primary">
                      View the loft
                    </Link>
                    <a
                      href={loft.bookUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-ink-500 hover:text-ink-950"
                    >
                      {loft.slug === 'three-bedroom' ? 'Reservation details' : 'Check rates'}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linen-100 py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Side by side"
            title="The comparison, without the theatre."
            body="Sizes, bedding and occupancy as published by the property. Rates are set by the property at the time of booking."
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <caption className="sr-only">Comparison of the three SKYLOFTS residences</caption>
              <thead>
                <tr className="border-b border-linen-300">
                  <th scope="col" className="py-4 pr-6 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">
                    Residence
                  </th>
                  {compareRows.map((row) => (
                    <th
                      key={row.key}
                      scope="col"
                      className="px-4 py-4 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400"
                    >
                      <span className="flex items-center gap-1.5">
                        <row.icon className="h-3 w-3" strokeWidth={1.7} />
                        {row.label}
                      </span>
                    </th>
                  ))}
                  <th scope="col" className="py-4 pl-4 text-right text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">
                    Detail
                  </th>
                </tr>
              </thead>
              <tbody>
                {LOFTS.map((loft) => (
                  <tr key={loft.slug} className="border-b border-linen-200 transition-colors hover:bg-linen-50/70">
                    <th scope="row" className="py-5 pr-6 align-middle">
                      <span className="font-display text-[1.05rem] text-ink-950">{loft.name}</span>
                    </th>
                    <td className="px-4 py-5 align-middle text-[0.85rem] text-ink-700">{loft.sqft.toLocaleString('en-US')} sq ft</td>
                    <td className="px-4 py-5 align-middle text-[0.85rem] text-ink-700">{loft.beds}</td>
                    <td className="px-4 py-5 align-middle text-[0.85rem] text-ink-700">Up to {loft.sleeps}</td>
                    <td className="px-4 py-5 align-middle text-[0.85rem] text-ink-700">Two</td>
                    <td className="py-5 pl-4 text-right align-middle">
                      <Link
                        to={`/lofts/${loft.slug}`}
                        className="inline-flex items-center gap-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-900 hover:text-champagne-600"
                      >
                        Open <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 max-w-2xl">
            <Notice>
              The Three Bedroom Loft is arranged personally by a Luxury Reservations Specialist. The Two and Three
              Bedroom Lofts include luxury transportation to and from the airport; all three include 24-hour butler and
              concierge service.
            </Notice>
          </div>
        </div>
      </section>
      <NextPage
        to="/stay"
        eyebrow="The Stay"
        title="Private check-in, a butler on call, a concierge who works before you land."
        body="What is included in a SKYLOFTS stay, and the full amenity list for every residence."
        image="loft-lounge"
      />
    </>
  );
}
