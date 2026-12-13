import { BellRing, ConciergeBell, KeyRound, UtensilsCrossed } from 'lucide-react';
import { STAY_PILLARS } from '../../content/stay';
import { Cta } from '../ui';

const ICONS = {
  key: KeyRound,
  bell: BellRing,
  concierge: ConciergeBell,
  service: UtensilsCrossed,
} as const;

export function ServiceBand() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-linen-50 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fbf8f3 1px, transparent 1px), linear-gradient(to bottom, #fbf8f3 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="reveal lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow !text-linen-100/50">The stay</span>
            </div>
            <h2 className="display-2 mt-5 text-linen-50">
              Service that anticipates,
              <br className="hidden md:block" /> never announces.
            </h2>
          </div>
          <div className="reveal lg:col-span-5 lg:pb-2" data-reveal-delay="100">
            <p className="text-[0.98rem] leading-relaxed text-linen-100/60">
              A stay at SKYLOFTS is built around four things: a private arrival, a butler who is always reachable, a
              concierge who works before you land, and dining brought to the loft.
            </p>
            <div className="mt-7">
              <Cta to="/stay" variant="brass">
                Inside the stay
              </Cta>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-linen-50/10 sm:grid-cols-2 lg:grid-cols-4">
          {STAY_PILLARS.map((pillar, index) => {
            const Icon = ICONS[pillar.icon as keyof typeof ICONS];
            return (
              <div
                key={pillar.number}
                className="reveal group relative bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900 lg:p-8"
                data-reveal-delay={index * 80}
              >
                <div className="flex items-start justify-between">
                  <Icon className="h-5 w-5 text-champagne-400" strokeWidth={1.4} />
                  <span className="font-display text-[0.8rem] text-linen-50/25">{pillar.number}</span>
                </div>
                <h3 className="mt-8 font-display text-[1.3rem] leading-tight text-linen-50">{pillar.title}</h3>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-linen-100/50">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
