import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Picture } from './Picture';
import type { ImageKey } from '../lib/images';

/**
 * The directional rail at the foot of each page. Gives the journey an explicit
 * next step instead of leaving the visitor at the footer.
 */
export function NextPage({
  to,
  eyebrow,
  title,
  body,
  image,
}: {
  to: string;
  eyebrow: string;
  title: string;
  body: string;
  image: ImageKey;
}) {
  return (
    <section className="border-t border-linen-200 bg-linen-100">
      <Link to={to} className="group block">
        <div className="shell grid items-stretch gap-0 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-center py-10 md:order-1 md:col-span-7 md:py-14 md:pr-12">
            <span className="flex items-center gap-3 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ink-400">
              <span className="brass-dot" aria-hidden="true" />
              Next — {eyebrow}
            </span>
            <h2 className="display-3 mt-4 text-ink-950 transition-colors duration-300 group-hover:text-champagne-600">
              {title}
            </h2>
            <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-ink-500">{body}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-900">
              Continue
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.9}
              />
            </span>
          </div>
          <div className="order-1 md:order-2 md:col-span-5">
            <div className="media-zoom h-full overflow-hidden">
              <Picture
                image={image}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="block h-full min-h-[220px] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
