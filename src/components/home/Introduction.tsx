import { motion, useReducedMotion } from 'motion/react';
import { Picture } from '../Picture';
import { Cta } from '../ui';
import { SITE } from '../../content/site';

const ease = [0.22, 1, 0.36, 1] as const;

export function Introduction() {
  const reduce = useReducedMotion();

  return (
    <section id="introduction" className="scroll-mt-28 overflow-hidden bg-linen-50 py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy column */}
          <div className="lg:col-span-5 lg:pt-6">
            <div className="reveal flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow">The hotel</span>
            </div>

            <h2 className="reveal display-2 mt-5 text-ink-950" data-reveal-delay="60">
              A boutique hotel{' '}
              <span className="block italic text-ink-500">in the clouds.</span>
            </h2>

            <p className="reveal mt-7 max-w-md text-[1.04rem] leading-relaxed text-ink-600" data-reveal-delay="120">
              SKYLOFTS occupies the top two floors of MGM Grand. There are no corridors of identical rooms — each
              residence spans two storeys, with vaulted ceilings, a private staircase and a wall of glass above the
              Strip.
            </p>
            <p className="reveal mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-400" data-reveal-delay="180">
              It is a five-star hotel with the scale of a house: private check-in, a dedicated lounge, and a butler who
              learns your name before you land.
            </p>

            <div className="reveal mt-10" data-reveal-delay="240">
              <Cta to="/stay" variant="ghost-dark">
                The SKYLOFTS stay
              </Cta>
            </div>

            <dl className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-linen-200 pt-7" data-reveal-delay="300">
              <div>
                <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Location</dt>
                <dd className="mt-2 text-[0.86rem] leading-relaxed text-ink-600">
                  South end of the Strip, across from New York-New York.
                </dd>
              </div>
              <div>
                <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Arrival</dt>
                <dd className="mt-2 text-[0.86rem] leading-relaxed text-ink-600">
                  Check-in {SITE.checkIn}, check-out {SITE.checkOut}.
                </dd>
              </div>
            </dl>
          </div>

          {/* Imagery column: one large portrait frame, offset, with a detail cut. */}
          <div className="relative lg:col-span-7">
            <motion.div
              initial={reduce ? {} : { opacity: 0, y: 44 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.2, ease }}
              className="media-zoom relative overflow-hidden rounded-sm"
            >
              {/* Genuinely different crops per breakpoint. `display:none` on the
                  <picture> wrapper prevents the hidden one from being fetched. */}
              <Picture
                image="loft-stair-tall"
                sizes="100vw"
                className="block aspect-[4/5] w-full lg:hidden"
                imgClassName="h-full w-full object-cover"
              />
              <Picture
                image="loft-living"
                sizes="58vw"
                className="hidden aspect-[3/2] w-full lg:block"
                imgClassName="h-full w-full object-cover"
              />
              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
                aria-hidden="true"
                style={{ background: 'linear-gradient(to top, rgba(11,10,16,0.55), transparent)' }}
              />
              <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-linen-50/85">
                  The living level
                </span>
                <span className="font-display text-[0.7rem] italic text-linen-50/55">two storeys, one view</span>
              </span>
            </motion.div>

            {/* Overlapping detail frame — breaks the grid without decoration */}
            <motion.div
              initial={reduce ? {} : { opacity: 0, y: 30 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, delay: 0.15, ease }}
              className="mt-4 grid grid-cols-2 gap-4 lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:w-[38%] lg:grid-cols-1"
            >
              <div className="overflow-hidden rounded-sm border-4 border-linen-50 shadow-[0_24px_48px_-24px_rgba(11,10,16,0.45)]">
                <Picture
                  image="bath-spa-portrait"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  className="block aspect-[3/4] w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-end lg:hidden">
                <p className="text-[0.72rem] leading-relaxed text-ink-400">
                  A private staircase connects the living level to the bedroom floor in every SKYLOFTS residence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
