import { Star } from 'lucide-react';
import { SITE } from '../../content/site';
import { SectionHeading } from '../ui';

export function Recognition() {
  return (
    <section className="bg-linen-100 py-20 lg:py-24">
      <div className="shell">
        <div className="reveal">
          <SectionHeading
            eyebrow="Recognition"
            title="Noted by the people who keep the lists."
            body="Scores and accolades are quoted as published, with their sources. They are not our own assessment."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="reveal card p-7">
            <div className="flex items-center gap-1.5 text-champagne-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5" strokeWidth={1.4} fill="currentColor" />
              ))}
            </div>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-4xl leading-none text-ink-950">{SITE.ratings.google.score}</span>
              <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink-400">/ 5</span>
            </div>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-500">
              {SITE.ratings.google.count} {SITE.ratings.google.label}, as published on the Google Maps listing.
            </p>
          </div>

          <div className="reveal card p-7" data-reveal-delay="80">
            <div className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Tripadvisor</div>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-4xl leading-none text-ink-950">{SITE.ratings.tripadvisor.score}</span>
              <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink-400">/ 5</span>
            </div>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-500">
              {SITE.ratings.tripadvisor.count} reviews, as shown on the Google listing.
            </p>
          </div>

          <div className="reveal card p-7" data-reveal-delay="160">
            <div className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Forbes Travel Guide</div>
            <h3 className="mt-5 font-display text-[1.3rem] leading-tight text-ink-950">{SITE.recognition[0].title}</h3>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-500">
              Awarded {SITE.recognition[0].year} and listed on the property’s official loft pages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
