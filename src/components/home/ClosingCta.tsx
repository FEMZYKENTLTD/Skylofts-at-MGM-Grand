import { ArrowUpRight } from 'lucide-react';
import { Picture } from '../Picture';
import { SITE } from '../../content/site';
import { Cta } from '../ui';

export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <Picture
        src="/images/strip-aerial-1800"
        alt=""
        width={1800}
        height={1200}
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" aria-hidden="true" />

      <div className="shell relative py-24 text-center lg:py-32">
        <div className="reveal mx-auto max-w-2xl">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-champagne-300">
            Reserve the view
          </span>
          <h2 className="display-2 mt-6 text-linen-50">
            The top two floors
            <span className="block italic text-champagne-200">are waiting.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[0.98rem] leading-relaxed text-linen-100/65">
            Reservations are handled by the property. Availability, rates and the resort fee are confirmed at the time
            of booking.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SITE.official.bookOneBedroom}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-brass w-full sm:w-auto"
            >
              Check availability
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span className="sr-only">(official booking site, opens in a new tab)</span>
            </a>
            <Cta to="/enquire" variant="ghost-light" className="w-full sm:w-auto">
              Send an enquiry
            </Cta>
          </div>

          <p className="mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-linen-100/35">
            Or call <a href={`tel:${SITE.phones.reservations.tel}`} className="text-linen-100/70 hover:text-linen-50">{SITE.phones.reservations.display}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
