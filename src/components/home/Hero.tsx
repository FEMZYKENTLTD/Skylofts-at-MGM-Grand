import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Picture } from '../Picture';
import { SITE } from '../../content/site';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, delay, ease },
        };

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink-950">
      <motion.div
        initial={reduce ? {} : { scale: 1.06 }}
        animate={reduce ? {} : { scale: 1 }}
        transition={{ duration: 2.4, ease }}
        className="absolute inset-0"
      >
        <Picture
          src="/images/hero-loft-2400"
          alt="A double-height SKYLOFTS living room with floor-to-ceiling windows looking over the Las Vegas Strip"
          width={2400}
          height={1350}
          priority
          sizes="100vw"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
          position="center 58%"
        />
      </motion.div>

      {/* Scrims: directional for legibility, never a full-frame wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/45 to-ink-950/10" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/85 to-transparent" aria-hidden="true" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 lg:pb-14">
        <div className="max-w-[52rem]">
          <motion.div {...rise(0.15)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="brass-dot" aria-hidden="true" />
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-champagne-300">
              Five-star loft hotel
            </span>
            <span className="h-3 w-px bg-linen-50/25" aria-hidden="true" />
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-linen-50/55">
              Top two floors, MGM Grand
            </span>
          </motion.div>

          <motion.h1 {...rise(0.28)} className="display-1 mt-6 text-linen-50">
            Life is better
            <span className="block italic text-champagne-200">up here.</span>
          </motion.h1>

          <motion.p {...rise(0.42)} className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-linen-100/72 sm:text-[1.1rem]">
            Two-storey loft residences above the Las Vegas Strip — private check-in, a dedicated lounge, and a butler
            and concierge on call around the clock.
          </motion.p>

          <motion.div {...rise(0.55)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/lofts" className="btn btn-brass">
              Explore the lofts
            </Link>
            <a
              href={SITE.official.bookOneBedroom}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost-light"
            >
              Check availability
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span className="sr-only">(on the official MGM Resorts site, opens in a new tab)</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          {...rise(0.7)}
          className="mt-14 grid grid-cols-2 gap-y-8 border-t border-linen-50/12 pt-7 sm:grid-cols-4 sm:gap-x-6"
        >
          {[
            { value: '1,400–6,000', label: 'Square feet per loft' },
            { value: '3', label: 'Residence categories' },
            { value: '24 hr', label: 'Butler & concierge' },
            { value: '4.6 ★', label: 'From 559 Google reviews' },
          ].map((item) => (
            <div key={item.label}>
              <div className="font-display text-xl leading-none text-linen-50 sm:text-2xl">{item.value}</div>
              <div className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.17em] text-linen-100/40">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        <a
          href="#introduction"
          className="mt-10 hidden items-center gap-3 self-start text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-linen-50/45 transition-colors hover:text-linen-50/80 lg:flex"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-linen-50/20">
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
          </span>
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
