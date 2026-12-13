import { motion, useReducedMotion } from 'motion/react';
import { Picture } from '../Picture';
import { Cta } from '../ui';

const ease = [0.22, 1, 0.36, 1] as const;

export function Introduction() {
  const reduce = useReducedMotion();

  return (
    <section id="introduction" className="scroll-mt-28 bg-linen-50 py-20 lg:py-28">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="reveal flex items-center gap-3">
            <span className="brass-dot" aria-hidden="true" />
            <span className="eyebrow">The hotel</span>
          </div>
          <h2 className="reveal display-2 mt-5 text-ink-950" data-reveal-delay="60">
            A boutique hotel
            <br />
            in the clouds.
          </h2>
          <p className="reveal mt-7 max-w-md text-[1.02rem] leading-relaxed text-ink-500" data-reveal-delay="120">
            SKYLOFTS occupies the top two floors of MGM Grand. There are no corridors of identical rooms: each
            residence spans two storeys, with vaulted ceilings, a private staircase and a wall of glass above the
            Strip.
          </p>
          <p className="reveal mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-400" data-reveal-delay="180">
            It is a five-star hotel with the scale of a house — private check-in, a dedicated lounge, and staff who
            learn your name before you land.
          </p>
          <div className="reveal mt-9" data-reveal-delay="240">
            <Cta to="/stay" variant="ghost-dark">
              The SKYLOFTS stay
            </Cta>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <motion.div
            initial={reduce ? {} : { opacity: 0, y: 40 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease }}
            className="media-zoom relative overflow-hidden rounded-sm"
          >
            <Picture
              src="/images/loft-stair-1600"
              alt="A chrome and glass staircase rises through a two-storey SKYLOFTS living room in front of floor-to-ceiling windows"
              width={1600}
              height={1000}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="block aspect-[4/3] w-full lg:aspect-[16/11]"
              imgClassName="h-full w-full object-cover"
            />
          </motion.div>

          <div className="mt-6 grid gap-6 border-t border-linen-200 pt-6 sm:grid-cols-2">
            <div className="reveal">
              <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Location</div>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                3799 South Las Vegas Boulevard — the south end of the Strip, across from New York-New York.
              </p>
            </div>
            <div className="reveal" data-reveal-delay="80">
              <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-400">Arrival</div>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                Check-in from 3:00 PM, check-out at 11:00 AM. Every loft includes 24-hour butler service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
