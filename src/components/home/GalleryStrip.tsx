import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Picture } from '../Picture';
import type { ImageKey } from '../../lib/images';

const ease = [0.22, 1, 0.36, 1] as const;

const FRAMES: { image: ImageKey; caption: string; className: string; sizes: string }[] = [
  {
    image: 'loft-atrium-wide',
    caption: 'The double-height volume',
    className: 'col-span-2 aspect-[16/10] lg:col-span-7',
    sizes: '(min-width: 1024px) 56vw, 100vw',
  },
  {
    image: 'loft-media',
    caption: 'The media room',
    className: 'col-span-1 aspect-[3/4] lg:col-span-5',
    sizes: '(min-width: 1024px) 34vw, 46vw',
  },
  {
    image: 'bath-spa',
    caption: 'The bath',
    className: 'col-span-1 aspect-[3/4] lg:col-span-4',
    sizes: '(min-width: 1024px) 30vw, 46vw',
  },
  {
    image: 'bedroom-king',
    caption: 'The bedroom floor',
    className: 'col-span-1 aspect-square lg:col-span-4',
    sizes: '(min-width: 1024px) 30vw, 46vw',
  },
  {
    image: 'dining',
    caption: 'The dining level',
    className: 'col-span-1 aspect-[4/5] lg:col-span-4',
    sizes: '(min-width: 1024px) 30vw, 46vw',
  },
];

/**
 * A visual interlude between the service copy and the location section. It
 * exists to let the architecture carry a stretch of the page on its own, and
 * to lead into the gallery rather than duplicating it.
 */
export function GalleryStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-ink-950 py-20 lg:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="reveal max-w-xl">
            <div className="flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-champagne-300">
                Inside a residence
              </span>
            </div>
            <h2 className="display-2 mt-5 text-linen-50">
              Two floors,{' '}
              <span className="block italic text-champagne-200">one continuous view.</span>
            </h2>
          </div>

          <Link
            to="/gallery"
            className="reveal group inline-flex items-center gap-2 border-b border-linen-50/25 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-linen-50/70 transition-colors hover:border-champagne-300/60 hover:text-linen-50"
            data-reveal-delay="80"
          >
            All photographs
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {FRAMES.map((frame, index) => (
            <motion.figure
              key={frame.image}
              initial={reduce ? {} : { opacity: 0, y: 26 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: index * 0.06, ease }}
              className={`group relative overflow-hidden rounded-sm bg-ink-900 ${frame.className}`}
            >
              <Picture
                image={frame.image}
                sizes={frame.sizes}
                className="media-zoom h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
                style={{ background: 'linear-gradient(to top, rgba(11,10,16,0.65), transparent 55%)' }}
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-1.5 p-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-linen-50/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-linen-50/85">
                {frame.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
