import { Check, Info, Sparkles } from 'lucide-react';
import { Picture } from '../components/Picture';
import { Cta, ExternalCta, Notice, PageIntro, SectionHeading } from '../components/ui';
import {
  CONCIERGE_STEPS,
  HOUSE_NOTES,
  LISTING_AMENITIES,
  LOFT_AMENITIES,
  RESORT_FEE_INCLUSIONS,
  RESORT_FEE_NOTE,
} from '../content/stay';
import { SITE } from '../content/site';

export default function Stay() {
  return (
    <>
      <section className="bg-linen-50 pb-14 pt-32 lg:pb-20 lg:pt-40">
        <div className="shell">
          <PageIntro
            eyebrow="The stay"
            title={
              <>
                What is included
                <span className="block italic text-ink-500">is the point.</span>
              </>
            }
            lede="A SKYLOFTS stay is not a room with add-ons. Private check-in, a 24-hour butler and a concierge who works before you arrive are part of the arrangement — alongside the contents of the loft itself."
          />
        </div>
      </section>

      <section className="bg-linen-50 pb-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="media-zoom overflow-hidden rounded-sm">
              <Picture
                src="/images/loft-lounge-1600"
                alt="A quiet lounge with cream armchairs inside a SKYLOFTS residence"
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="block aspect-[4/3] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="display-3 text-ink-950">The four constant services</h2>
            <div className="mt-8 divide-y divide-linen-200 border-y border-linen-200">
              {[
                {
                  title: 'Private check-in & lounge',
                  body: 'Arrival is handled privately rather than at the main lobby, with exclusive access to the SKYLOFTS lounge.',
                },
                {
                  title: '24-hour butler',
                  body: 'A personal butler serves each loft around the clock, alongside turndown, shoe shine, laundry and pressing.',
                },
                {
                  title: '24-hour concierge',
                  body: 'Concierge service runs day and night for confirmed guests, and can arrange additional language services on request.',
                },
                {
                  title: 'In-loft room service',
                  body: 'Room service is delivered to the loft. Outside food and beverage not provided by SKYLOFTS is not permitted.',
                },
              ].map((item, i) => (
                <div key={item.title} className="reveal grid gap-2 py-6 sm:grid-cols-[3rem_1fr]" data-reveal-delay={i * 60}>
                  <span className="font-display text-[0.9rem] text-champagne-600">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[1.25rem] leading-tight text-ink-950">{item.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-500">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-950 py-20 text-linen-50 lg:py-24">
        <div className="shell">
          <div className="reveal">
            <SectionHeading
              eyebrow="The concierge"
              tone="light"
              title="Your wish is our command — before you land."
              body="Personal concierge service is confirmed-guest only. The arc of a stay, as the property describes it."
            />
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-sm bg-linen-50/10 md:grid-cols-2 lg:grid-cols-4">
            {CONCIERGE_STEPS.map((item, i) => (
              <li key={item.step} className="reveal bg-ink-950 p-7" data-reveal-delay={i * 80}>
                <span className="font-display text-[1.4rem] text-champagne-400/60">0{i + 1}</span>
                <h3 className="mt-4 font-display text-[1.2rem] text-linen-50">{item.step}</h3>
                <p className="mt-2.5 text-[0.83rem] leading-relaxed text-linen-100/50">{item.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.72rem] text-linen-100/35">
            Concierge: {SITE.phones.concierge.display} · Toll free (US & Canada) {SITE.phones.conciergeTollFree.display}
          </p>
        </div>
      </section>

      <section className="bg-linen-50 py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="reveal flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow">In the loft</span>
            </div>
            <h2 className="reveal display-3 mt-4 text-ink-950">The full amenity list.</h2>
            <p className="reveal mt-4 max-w-md text-[0.92rem] leading-relaxed text-ink-500">
              Every residence includes the following, as published by the property. Branded items are quoted as they
              appear.
            </p>
            <ul className="mt-8 grid gap-2.5">
              {LOFT_AMENITIES.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-ink-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-500" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <Picture
                src="/images/bath-spa-1600"
                alt="A spa bathroom with a deep tub and mosaic wall"
                width={1600}
                height={1200}
                sizes="(min-width: 640px) 30vw, 50vw"
                className="block aspect-[3/4] overflow-hidden rounded-sm"
                imgClassName="h-full w-full object-cover"
              />
              <div className="space-y-4">
                <Picture
                  src="/images/bedroom-king-1600"
                  alt="A king bedroom with Strip views"
                  width={1600}
                  height={1200}
                  sizes="(min-width: 640px) 30vw, 50vw"
                  className="block aspect-square overflow-hidden rounded-sm"
                  imgClassName="h-full w-full object-cover"
                />
                <Picture
                  src="/images/bath-tub-1200"
                  alt="An infinity edge spa tub in a SKYLOFTS bathroom"
                  width={1200}
                  height={600}
                  sizes="(min-width: 640px) 30vw, 50vw"
                  className="block aspect-[2/1] overflow-hidden rounded-sm"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-linen-100 py-20 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-champagne-500" strokeWidth={1.6} />
              <span className="eyebrow">The resort fee</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-950">What the daily resort fee covers.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-500">{RESORT_FEE_NOTE}</p>
            <div className="mt-6 max-w-md">
              <Notice>
                This concept site does not quote fees. The property confirms the resort fee and any applicable tax at
                the time of booking.
              </Notice>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-sm border border-linen-300 bg-linen-300 sm:grid-cols-2">
              {RESORT_FEE_INCLUSIONS.map((item) => (
                <li key={item} className="flex gap-3 bg-linen-50 p-5 text-[0.86rem] leading-relaxed text-ink-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-500" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-linen-50 py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Info className="h-4 w-4 text-ink-400" strokeWidth={1.6} />
              <span className="eyebrow">House notes</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-950">Three things worth knowing.</h2>
            <div className="mt-8 space-y-5">
              {HOUSE_NOTES.map((note) => (
                <div key={note.label} className="border-l-2 border-champagne-400 pl-4">
                  <h3 className="text-[0.82rem] font-semibold text-ink-900">{note.label}</h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-500">{note.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="brass-dot" aria-hidden="true" />
              <span className="eyebrow">At the resort</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-950">Facilities on the listing.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-500">
              The property’s Google listing records these facilities. Availability and any charges are confirmed by MGM
              Grand.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {LISTING_AMENITIES.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-linen-300 bg-linen-50 px-3.5 py-1.5 text-[0.72rem] font-medium text-ink-600"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Cta to="/beyond" variant="ghost-dark">
                Beyond the loft
              </Cta>
              <ExternalCta href={SITE.official.hotelPage}>Official hotel page</ExternalCta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
