import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LOFTS } from '../../content/lofts';
import { Picture } from '../Picture';
import { SectionHeading } from '../ui';

export function LoftPreview() {
  return (
    <section className="bg-linen-100 py-20 lg:py-28">
      <div className="shell">
        <div className="reveal">
          <SectionHeading
            eyebrow="The residences"
            title={
              <>
                Three lofts.
                <br className="hidden sm:block" /> One idea of space.
              </>
            }
            body="Every SKYLOFTS residence is two storeys, defined by its glass, its staircase and its own front door to the city."
            action={
              <Link to="/lofts" className="btn btn-ghost-dark">
                Compare all lofts
              </Link>
            }
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {LOFTS.map((loft, index) => (
            <Link
              key={loft.slug}
              to={`/lofts/${loft.slug}`}
              className="reveal group card card-hover flex flex-col overflow-hidden bg-linen-50/70"
              data-reveal-delay={index * 100}
            >
              <div className="media-zoom relative overflow-hidden">
                <Picture
                  src={loft.cover.src.replace('.webp', '')}
                  alt={loft.cover.alt}
                  width={900}
                  height={1125}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="block aspect-[4/5] w-full"
                  imgClassName="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 rounded-sm bg-ink-950/80 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-linen-50 backdrop-blur-sm">
                  {loft.shortName}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.45rem] leading-tight text-ink-950">{loft.name}</h3>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-950"
                    strokeWidth={1.6}
                  />
                </div>
                <p className="mt-3 flex-1 text-[0.86rem] leading-relaxed text-ink-500">{loft.summary}</p>
                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-linen-200 pt-4">
                  {[
                    { k: 'Size', v: `${loft.sqft.toLocaleString('en-US')} sq ft` },
                    { k: 'Sleeps', v: String(loft.sleeps) },
                    { k: 'Levels', v: '2' },
                  ].map((row) => (
                    <div key={row.k}>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink-400">{row.k}</dt>
                      <dd className="mt-1 text-[0.78rem] font-medium text-ink-800">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
