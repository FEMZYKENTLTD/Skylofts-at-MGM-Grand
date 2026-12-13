import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Picture } from './Picture';
import type { ImageKey } from '../lib/images';

/**
 * The shared opening for every inner page: a photographic band with the
 * eyebrow, headline and lede on a directional scrim, then a rule.
 *
 * Keeps the site's pages from reading as a stack of identical white slabs while
 * preserving one consistent entry rhythm.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  image: ImageKey;
  /** Optional small set of facts rendered under the lede. */
  meta?: { label: string; value: string }[];
}) {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <Picture
          image={image}
          priority
          sizes="100vw"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
          position="center 52%"
        />
      </div>
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(96deg, rgba(11,10,16,0.94) 0%, rgba(11,10,16,0.80) 38%, rgba(11,10,16,0.42) 72%, rgba(11,10,16,0.30) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-2/5"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to top, rgba(11,10,16,0.85), transparent)' }}
      />

      <div className="shell relative pb-14 pt-32 lg:pb-20 lg:pt-44">
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 22 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3">
            <span className="brass-dot" aria-hidden="true" />
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-champagne-300">{eyebrow}</span>
          </div>
          <h1 className="display-2 mt-5 text-linen-50">{title}</h1>
          {lede && <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-linen-100/70 sm:text-[1.06rem]">{lede}</p>}

          {meta && meta.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-linen-50/15 pt-6 sm:grid-cols-4">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[0.54rem] font-semibold uppercase tracking-[0.17em] text-linen-100/40">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.84rem] font-medium text-linen-50">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>
      </div>
    </section>
  );
}
