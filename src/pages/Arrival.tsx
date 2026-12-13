import { ArrowUpRight, Car, Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { Picture } from '../components/Picture';
import { Cta, Notice } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';
import { NAP, SITE } from '../content/site';

export default function Arrival() {
  return (
    <>
      <PageHero
        eyebrow="Arrival & contact"
        image="tower-exterior"
        title={
          <>
            Finding us is{' '}
            <span className="block italic text-champagne-200">the easy part.</span>
          </>
        }
        lede="SKYLOFTS is inside MGM Grand, on the south end of the Las Vegas Strip. Contacts below are the property’s published channels, reproduced exactly."
        meta={[
          { label: 'Check-in', value: SITE.checkIn },
          { label: 'Check-out', value: SITE.checkOut },
          { label: 'Reservations', value: SITE.phones.reservations.display },
          { label: 'Concierge', value: SITE.phones.concierge.display },
        ]}
      />

      <section className="bg-linen-50 pb-20">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-linen-200 bg-[#fffdf9]">
              {/* OpenStreetMap's export embed needs no key or account, so the
                  map is a real map rather than a decorative image. */}
              <iframe
                title="Map showing MGM Grand at 3799 South Las Vegas Boulevard"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-115.1813%2C36.0955%2C-115.1593%2C36.1090&amp;layer=mapnik&amp;marker=36.1021033%2C-115.1703273"
                className="block h-[340px] w-full border-0 sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-col gap-4 border-t border-linen-200 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-500" strokeWidth={1.7} />
                  <div>
                    <p className="text-[0.86rem] font-medium text-ink-900">{NAP}</p>
                    <p className="mt-1 text-[0.72rem] text-ink-400">Plus code {SITE.address.plusCode}</p>
                  </div>
                </div>
                <a
                  href={SITE.official.googleDirections}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary shrink-0 !px-5 !py-3 !text-[0.64rem]"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span className="sr-only">(opens Google Maps in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="card p-6">
                <Clock className="h-4 w-4 text-ink-400" strokeWidth={1.7} />
                <h2 className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Check-in / out</h2>
                <p className="mt-2 font-display text-[1.4rem] leading-tight text-ink-950">
                  {SITE.checkIn} <span className="text-ink-300">/</span> {SITE.checkOut}
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-ink-500">
                  Private check-in, with access to the SKYLOFTS lounge.
                </p>
              </div>

              <div className="card p-6">
                <Car className="h-4 w-4 text-ink-400" strokeWidth={1.7} />
                <h2 className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Airport transfer</h2>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-500">
                  Luxury transportation to and from the airport is listed for the Two and Three Bedroom Lofts. Ask the
                  concierge to arrange it.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card divide-y divide-linen-200">
              <div className="p-6">
                <div className="flex items-center gap-2 text-ink-400">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.18em]">Luxury reservations</h2>
                </div>
                <a
                  href={`tel:${SITE.phones.reservations.tel}`}
                  className="mt-3 block font-display text-[1.7rem] leading-none text-ink-950 hover:text-champagne-600"
                >
                  {SITE.phones.reservations.display}
                </a>
                <p className="mt-2 text-[0.76rem] text-ink-400">New reservations and availability.</p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-ink-400">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.18em]">Concierge</h2>
                </div>
                <a
                  href={`tel:${SITE.phones.concierge.tel}`}
                  className="mt-3 block font-display text-[1.7rem] leading-none text-ink-950 hover:text-champagne-600"
                >
                  {SITE.phones.concierge.display}
                </a>
                <div className="mt-3 space-y-1.5 text-[0.78rem] text-ink-500">
                  <p>
                    Toll free (US &amp; Canada){' '}
                    <a href={`tel:${SITE.phones.conciergeTollFree.tel}`} className="text-ink-800 hover:text-champagne-600">
                      {SITE.phones.conciergeTollFree.display}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Printer className="h-3 w-3" strokeWidth={1.7} /> Fax {SITE.phones.fax.display}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-ink-400">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.18em]">Email</h2>
                </div>
                <ul className="mt-3 space-y-3 text-[0.82rem]">
                  <li>
                    <a href={`mailto:${SITE.emails.enquiries}`} className="break-all text-ink-800 hover:text-champagne-600">
                      {SITE.emails.enquiries}
                    </a>
                    <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.12em] text-ink-400">Enquiries</span>
                  </li>
                  <li>
                    <a href={`mailto:${SITE.emails.concierge}`} className="break-all text-ink-800 hover:text-champagne-600">
                      {SITE.emails.concierge}
                    </a>
                    <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.12em] text-ink-400">Concierge</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <Cta to="/enquire" variant="brass" className="w-full">
                Compose an enquiry
              </Cta>
              <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-ink-400">
                The enquiry form opens your own mail app. Nothing is submitted or stored by this site.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-linen-100 py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="media-zoom overflow-hidden rounded-sm">
              <Picture
                image="tower-portrait"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="block aspect-[4/5] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow">Getting there</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-950">On the south end of the Strip.</h2>
            <p className="mt-4 max-w-lg text-[0.94rem] leading-relaxed text-ink-500">
              MGM Grand sits at 3799 South Las Vegas Boulevard, across the street from New York-New York. SKYLOFTS
              occupies the resort’s top two floors; on arrival, ask for SKYLOFTS reception rather than the main lobby.
            </p>
            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-linen-300 pt-6">
              {[
                { label: 'Resort', value: 'MGM Grand' },
                { label: 'Floors', value: 'Top two floors' },
                { label: 'Across the street', value: 'New York-New York' },
                { label: 'Plus code', value: SITE.address.plusCode },
              ].map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.17em] text-ink-400">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.84rem] font-medium text-ink-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 max-w-lg">
              <Notice>
                This concept site is frontend-only and cannot confirm reservations. Availability, rates, fees and
                transfers are confirmed by the property through the links and numbers above.
              </Notice>
            </div>
          </div>
        </div>
      </section>
      <NextPage
        to="/enquire"
        eyebrow="Enquire"
        title="Compose an email to the property."
        body="A frontend-only form that opens your own mail app — nothing is sent or stored by this site."
        image="loft-lounge"
      />
    </>
  );
}
