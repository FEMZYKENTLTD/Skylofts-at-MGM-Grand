import { ArrowUpRight, MapPin } from 'lucide-react';
import { Picture } from '../Picture';
import { NEIGHBOURHOOD } from '../../content/beyond';
import { NAP, SITE } from '../../content/site';
import { Cta } from '../ui';

export function LocationSplit() {
  return (
    <section className="bg-linen-50 py-20 lg:py-28">
      <div className="shell grid items-stretch gap-0 overflow-hidden rounded-sm border border-linen-200 lg:grid-cols-2">
        <div className="media-zoom order-2 min-h-[340px] lg:order-1">
          <Picture
            src="/images/tower-exterior-2000"
            alt="MGM Grand at dusk, its illuminated green tower glowing above the Las Vegas Strip"
            width={2000}
            height={1125}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>

        <div className="order-1 flex flex-col justify-center bg-[#fffdf9] p-8 sm:p-12 lg:order-2 lg:p-16">
          <div className="reveal flex items-center gap-3">
            <span className="brass-dot" aria-hidden="true" />
            <span className="eyebrow">Where you are</span>
          </div>
          <h2 className="reveal display-3 mt-4 text-ink-950" data-reveal-delay="60">
            {NEIGHBOURHOOD.title}
          </h2>
          <p className="reveal mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-500" data-reveal-delay="120">
            {NEIGHBOURHOOD.body}
          </p>

          <dl className="reveal mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-linen-200 pt-6" data-reveal-delay="180">
            {NEIGHBOURHOOD.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.56rem] font-semibold uppercase tracking-[0.17em] text-ink-400">{fact.label}</dt>
                <dd className="mt-1.5 text-[0.85rem] font-medium text-ink-800">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta to="/arrival" variant="ghost-dark">
              Arrival & directions
            </Cta>
            <a
              href={SITE.official.googleDirections}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-ink-500 hover:text-ink-950"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              Open in Maps
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
            </a>
          </div>
          <p className="mt-5 text-[0.72rem] text-ink-400">{NAP}</p>
        </div>
      </div>
    </section>
  );
}
