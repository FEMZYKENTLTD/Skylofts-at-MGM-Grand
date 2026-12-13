import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BedDouble, Check, Ruler, Users } from 'lucide-react';
import { LOFTS, getLoft } from '../content/lofts';
import { Picture } from '../components/Picture';
import { Lightbox } from '../components/Lightbox';
import { Cta, ExternalCta, Notice } from '../components/ui';
import { SITE } from '../content/site';
import NotFound from './NotFound';

export default function LoftDetail() {
  const { slug } = useParams<{ slug: string }>();
  const loft = slug ? getLoft(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!loft) return <NotFound />;

  const others = LOFTS.filter((item) => item.slug !== loft.slug);
  const images = loft.images.map((image) => ({ src: image.src.replace('.webp', ''), alt: image.alt }));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-950 pt-[74px] lg:pt-[86px]">
        <Picture
          src={loft.images[0]?.src.replace('.webp', '') ?? loft.cover.src}
          alt={loft.images[0]?.alt ?? loft.cover.alt}
          width={1800}
          height={1013}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
          imgClassName="h-full w-full object-cover opacity-70"
          position="center 55%"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/35" aria-hidden="true" />

        <div className="shell relative pb-12 pt-16 lg:pb-16 lg:pt-28">
          <Link
            to="/lofts"
            className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-linen-100/60 transition-colors hover:text-linen-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} /> All residences
          </Link>

          <div className="mt-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-champagne-300">
                Two-storey residence
              </span>
            </div>
            <h1 className="display-1 mt-4 !text-[clamp(2.5rem,6vw,5rem)] text-linen-50">{loft.name}</h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-linen-100/70">{loft.headline}</p>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-linen-50/15 pt-7 sm:grid-cols-4">
            {[
              { icon: Ruler, label: 'Size', value: `${loft.sqft.toLocaleString('en-US')} sq ft` },
              { icon: BedDouble, label: 'Bedding', value: loft.beds },
              { icon: Users, label: 'Sleeps', value: `Up to ${loft.sleeps}` },
              { icon: Check, label: 'Levels', value: 'Two storeys' },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className="h-4 w-4 text-champagne-300" strokeWidth={1.5} />
                <dt className="mt-3 text-[0.55rem] font-semibold uppercase tracking-[0.17em] text-linen-100/40">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-[0.84rem] font-medium capitalize text-linen-50">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-linen-50 py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="reveal flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow">The residence</span>
            </div>
            {loft.description.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 24)}
                className={`reveal leading-relaxed ${
                  i === 0 ? 'mt-6 text-[1.08rem] text-ink-700' : 'mt-5 text-[0.95rem] text-ink-500'
                }`}
                data-reveal-delay={i * 60}
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-12 grid gap-10 border-t border-linen-200 pt-10 sm:grid-cols-2">
              {loft.amenities.map((group) => (
                <div key={group.label} className="reveal">
                  <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-400">{group.label}</h2>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-ink-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-500" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="card p-7">
                <h2 className="font-display text-[1.4rem] leading-tight text-ink-950">Reserve this loft</h2>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-500">
                  Availability, nightly rates and the resort fee are set by the property and confirmed at booking. This
                  site does not take bookings.
                </p>
                <div className="mt-6 space-y-3">
                  <ExternalCta href={loft.bookUrl} variant="primary" className="w-full">
                    {loft.slug === 'three-bedroom' ? 'Reservation details' : 'Check availability'}
                  </ExternalCta>
                  <ExternalCta href={loft.officialUrl} variant="ghost-dark" className="w-full">
                    Official loft page
                  </ExternalCta>
                </div>
                <div className="mt-6 border-t border-linen-200 pt-5">
                  <p className="text-[0.56rem] font-semibold uppercase tracking-[0.17em] text-ink-400">Luxury reservations</p>
                  <a
                    href={`tel:${SITE.phones.reservations.tel}`}
                    className="mt-1.5 block font-display text-[1.35rem] text-ink-950 hover:text-champagne-600"
                  >
                    {SITE.phones.reservations.display}
                  </a>
                  <p className="mt-3 text-[0.72rem] leading-relaxed text-ink-400">
                    Check-in {SITE.checkIn} · Check-out {SITE.checkOut}
                  </p>
                </div>
              </div>

              <Notice>
                Outside food and beverage not provided by SKYLOFTS is not permitted in the lofts. For in-loft events or
                private dining, contact the concierge on{' '}
                <a href={`tel:${SITE.phones.concierge.tel}`} className="font-medium text-ink-700 underline underline-offset-2">
                  {SITE.phones.concierge.display}
                </a>
                .
              </Notice>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-linen-100 py-16 lg:py-20">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display-3 text-ink-950">Inside this loft</h2>
            <span className="hidden text-[0.62rem] uppercase tracking-[0.18em] text-ink-400 sm:block">
              Select a photograph to enlarge
            </span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {loft.images.map((image, i) => (
              <button
                key={image.src + i}
                type="button"
                onClick={() => setLightbox(i)}
                className={`media-zoom group relative block overflow-hidden rounded-sm bg-linen-200 ${
                  i === 0 ? 'col-span-2 aspect-[16/9] lg:aspect-[16/10]' : 'aspect-square'
                }`}
              >
                <Picture
                  src={image.src.replace('.webp', '')}
                  alt={image.alt}
                  width={1600}
                  height={1067}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-ink-950/0 transition-colors duration-500 group-hover:bg-ink-950/15" aria-hidden="true" />
                <span className="sr-only">Enlarge: {image.alt}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />

      <section className="bg-linen-50 py-16 lg:py-20">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display-3 text-ink-950">Other residences</h2>
            <Cta to="/lofts" variant="ghost-dark">
              Compare all lofts
            </Cta>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/lofts/${other.slug}`}
                className="card card-hover group flex items-center gap-5 overflow-hidden p-4"
              >
                <Picture
                  src={other.cover.src.replace('.webp', '')}
                  alt={other.cover.alt}
                  width={320}
                  height={320}
                  sizes="140px"
                  className="block aspect-square w-28 shrink-0 overflow-hidden rounded-sm sm:w-32"
                  imgClassName="h-full w-full object-cover"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-[1.25rem] leading-tight text-ink-950">{other.name}</h3>
                  <p className="mt-1.5 text-[0.78rem] text-ink-500">
                    {other.sqft.toLocaleString('en-US')} sq ft · Sleeps {other.sleeps}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ink-700">
                    View <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
