import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[86svh] items-center bg-linen-50 pt-24">
      <div className="shell">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-champagne-600">Error 404</span>
          <h1 className="display-1 mt-6 text-ink-950">Off the floor plan.</h1>
          <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-500">
            That page does not exist — or it moved during the concept build. The lofts, the stay and the arrival details
            are all one click from here.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
              Back to the hotel
            </Link>
            <Link to="/lofts" className="btn btn-ghost-dark">
              Browse the lofts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
