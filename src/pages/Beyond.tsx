import { ArrowUpRight } from 'lucide-react';
import { Picture } from '../components/Picture';
import { Cta, ExternalCta, Notice } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';
import { BEYOND, NEIGHBOURHOOD } from '../content/beyond';
import { NAP, SITE } from '../content/site';

export default function Beyond() {
  return (
    <>
      <PageHero
        eyebrow="Beyond the loft"
        image="tower-exterior"
        title={
          <>
            A residence above{' '}
            <span className="block italic text-champagne-200">a city of its own.</span>
          </>
        }
        lede="SKYLOFTS sits inside MGM Grand. Beyond the loft door, the resort runs to more than twenty restaurants, nightlife, entertainment, pools, spa and golf — and the Strip begins at the porte-cochère."
        meta={[
          { label: 'Restaurants', value: '20+' },
          { label: 'Resort', value: 'MGM Grand' },
          { label: 'Position', value: 'South Strip' },
          { label: 'Across from', value: 'New York-New York' },
        ]}
      />

      <section className="bg-linen-50 pb-20 lg:pb-24">
        <div className="shell space-y-6 lg:space-y-8">
          {BEYOND.map((item, index) => (
            <article
              key={item.id}
              className="reveal group grid overflow-hidden rounded-sm border border-linen-200 bg-[#fffdf9] md:grid-cols-2"
              data-reveal-delay={index * 60}
            >
              <div className={`media-zoom min-h-[240px] md:min-h-[300px] ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <Picture
                  image={item.image}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                  {item.eyebrow}
                </span>
                <h2 className="display-3 mt-3 text-ink-950">{item.title}</h2>
                <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-ink-500">{item.body}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex w-fit items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-ink-900 transition-colors hover:text-champagne-600"
                >
                  {item.linkLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span className="sr-only">(official MGM Grand website, opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink-950 py-20 text-linen-50 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <div className="reveal flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow !text-linen-100/50">On foot</span>
            </div>
            <h2 className="reveal display-2 mt-5 text-linen-50">{NEIGHBOURHOOD.title}</h2>
            <p className="reveal mt-5 max-w-md text-[0.98rem] leading-relaxed text-linen-100/60" data-reveal-delay="80">
              {NEIGHBOURHOOD.body}
            </p>
            <dl className="reveal mt-9 grid max-w-md grid-cols-2 gap-x-6 gap-y-5 border-t border-linen-50/12 pt-6" data-reveal-delay="140">
              {NEIGHBOURHOOD.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.17em] text-linen-100/35">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.86rem] font-medium text-linen-50">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Cta to="/arrival" variant="brass">
                Arrival & contact
              </Cta>
              <ExternalCta href={SITE.official.mgmAmenities} variant="ghost-light">
                MGM Grand amenities
              </ExternalCta>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm">
              <Picture
                image="strip-aerial"
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="block aspect-[3/2] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-linen-100/30">
              {NAP}. Distances and venue details are published by MGM Grand; this concept does not quote opening hours
              or line-ups.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-linen-50 py-16">
        <div className="shell max-w-3xl">
          <Notice>
            Dining, nightlife, entertainment and amenity information is summarised from the official MGM Grand pages
            linked above and may change. Restaurants, venues and their opening hours are operated and published by MGM
            Grand, not by this site.
          </Notice>
        </div>
      </section>
      <NextPage
        to="/gallery"
        eyebrow="Gallery"
        title="The residences, in their own light."
        body="Interiors, baths, the tower and the Strip it rises above — select any frame to view it full-size."
        image="lounge-dark"
      />
    </>
  );
}
