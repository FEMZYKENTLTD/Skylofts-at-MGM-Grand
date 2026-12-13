import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { useRef } from 'react';
import { Picture } from '../Picture';
import { SITE } from '../../content/site';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  /* A restrained parallax: 8% drift over the first viewport. It reads as depth
     rather than movement, and is disabled entirely under reduced motion. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.15, delay, ease },
        };

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-ink-950">
      <motion.div style={reduce ? undefined : { y: imageY }} className="absolute inset-[-4%]">
        <Picture
          image="hero-loft"
          priority
          sizes="100vw"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
          position="center 46%"
        />
      </motion.div>

      {/* Directional scrim: heavy at the left and base so the type never
          competes with the glass, light where the Strip shows through. */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(100deg, rgba(11,10,16,0.92) 0%, rgba(11,10,16,0.72) 34%, rgba(11,10,16,0.28) 62%, rgba(11,10,16,0.12) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[46%]"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to top, rgba(11,10,16,0.92), rgba(11,10,16,0.35) 55%, transparent)' }}
      />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="shell relative flex min-h-[100svh] flex-col justify-end pb-8 pt-28 lg:pb-10"
      >
        <div className="max-w-[54rem]">
          <motion.div {...rise(0.1)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-1.5 rounded-full border border-champagne-400/30 bg-champagne-400/10 px-3 py-1">
              <Star className="h-3 w-3 text-champagne-300" strokeWidth={2} fill="currentColor" aria-hidden="true" />
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-champagne-200">
                Five-star loft hotel
              </span>
            </span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-linen-50/55">
              Top two floors, MGM Grand
            </span>
          </motion.div>

          <motion.h1 {...rise(0.22)} className="display-1 mt-7 text-linen-50">
            Life is better{' '}
            <span className="block italic text-champagne-200">up here.</span>
          </motion.h1>

          <motion.p
            {...rise(0.36)}
            className="mt-8 max-w-[34rem] text-[1.02rem] leading-relaxed text-linen-100/75 sm:text-[1.12rem]"
          >
            Two-storey loft residences above the Las Vegas Strip — private check-in, a dedicated lounge, and a butler
            and concierge on call around the clock.
          </motion.p>

          <motion.div {...rise(0.5)} className="mt-10 flex flex-wrap items-center gap-3">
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

        {/* Stat rail — reads as a specification panel, not decoration. */}
        <motion.dl
          {...rise(0.64)}
          className="mt-12 grid grid-cols-2 gap-y-7 border-t border-linen-50/12 pt-7 sm:grid-cols-4 sm:gap-x-6 lg:mt-16"
        >
          {[
            { value: '1,400–6,000', unit: 'sq ft', label: 'Per residence' },
            { value: '3', unit: '', label: 'Loft categories' },
            { value: '24', unit: 'hr', label: 'Butler & concierge' },
            { value: '4.6', unit: '/5', label: '559 Google reviews' },
          ].map((item) => (
            <div key={item.label}>
              <dd className="font-display text-[1.5rem] leading-none text-linen-50 sm:text-[1.75rem]">
                {item.value}
                {item.unit && <span className="ml-1 text-[0.62em] tracking-wide text-linen-100/45">{item.unit}</span>}
              </dd>
              <dt className="mt-2.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-linen-100/40">
                {item.label}
              </dt>
            </div>
          ))}
        </motion.dl>

        <motion.div {...rise(0.78)} className="mt-9 flex items-center justify-between gap-4">
          <a
            href="#introduction"
            className="group inline-flex items-center gap-3 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-linen-50/45 transition-colors hover:text-linen-50/85"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-linen-50/20 transition-colors group-hover:border-linen-50/45">
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.6} />
            </span>
            <span className="hidden sm:inline">Scroll to explore</span>
          </a>
          <span className="hidden text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-linen-50/25 md:block">
            3799 S Las Vegas Blvd · NV 89109
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
