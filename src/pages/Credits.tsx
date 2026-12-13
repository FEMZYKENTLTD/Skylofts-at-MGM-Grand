import { ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';
import { OMISSIONS, PHOTO_NOTE, SOURCES } from '../content/credits';
import { project } from '../content/site';

export default function Credits() {
  return (
    <>
      <PageHero
        eyebrow="Sources, credits & concept notice"
        image="tower-portrait"
        title={
          <>
            Every claim has{' '}
            <span className="block italic text-champagne-200">a paper trail.</span>
          </>
        }
        lede="This site was built from a single verified source: the property’s Google Maps listing, followed by its own official pages. Here is exactly what came from where — and what was deliberately left out."
      />

      <section className="bg-linen-50 pb-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-10">
            {SOURCES.map((source, index) => (
              <div key={source.label} className="border-t border-linen-200 pt-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-display text-[0.86rem] text-champagne-600">0{index + 1}</span>
                    <h2 className="mt-2 font-display text-[1.5rem] leading-tight text-ink-950">{source.label}</h2>
                  </div>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-linen-300 text-ink-500 transition-colors hover:border-ink-900 hover:text-ink-900"
                    aria-label={`Open ${source.label} in a new tab`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </a>
                </div>
                <ul className="mt-5 space-y-2">
                  {source.used.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-ink-600">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-sm bg-ink-950 p-7 text-linen-50">
                <div className="flex items-center gap-2.5">
                  <Info className="h-4 w-4 text-champagne-300" strokeWidth={1.6} />
                  <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-champagne-300">
                    Concept notice
                  </h2>
                </div>
                <p className="mt-4 text-[0.84rem] leading-relaxed text-linen-100/65">{project.note}</p>
                <p className="mt-4 text-[0.84rem] leading-relaxed text-linen-100/65">
                  Prepared by <span className="text-linen-50">{project.studio}</span> as a proposed commercial website
                  solution for private demonstration. No backend, database, account or payment system is part of this
                  build.
                </p>
              </div>

              <div className="card p-7">
                <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-400">
                  Deliberately omitted
                </h2>
                <ul className="mt-4 space-y-3">
                  {OMISSIONS.map((item) => (
                    <li key={item.slice(0, 24)} className="flex gap-2.5 text-[0.8rem] leading-relaxed text-ink-500">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-300" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-7">
                <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-400">Photography</h2>
                <p className="mt-4 text-[0.8rem] leading-relaxed text-ink-500">{PHOTO_NOTE}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-linen-100 py-16">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.8rem] text-ink-500">
              Ready for handover: the full source, build instructions and this claim trail ship with the repository.
            </p>
            <a
              href="https://github.com/FEMZYKENTLTD/Skylofts-at-MGM-Grand"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost-dark shrink-0"
            >
              View the repository
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>
      <NextPage
        to="/"
        eyebrow="Home"
        title="Back to the top two floors."
        body="Return to the introduction, the three residences and the closing enquiry."
        image="hero-loft"
      />
    </>
  );
}
