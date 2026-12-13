import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { useDocumentMeta } from './lib/use-document-meta';
import { useScrollReveal } from './lib/use-scroll-reveal';

/* Home ships in the entry chunk; secondary routes are split so the first
   paint of the homepage is not blocked by pages most visitors never open. */
import Home from './pages/Home';

const Lofts = lazy(() => import('./pages/Lofts'));
const LoftDetail = lazy(() => import('./pages/LoftDetail'));
const Stay = lazy(() => import('./pages/Stay'));
const Beyond = lazy(() => import('./pages/Beyond'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Arrival = lazy(() => import('./pages/Arrival'));
const Enquire = lazy(() => import('./pages/Enquire'));
const Credits = lazy(() => import('./pages/Credits'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-linen-50" role="status" aria-live="polite">
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink-300">SKYLOFTS</span>
      <span className="sr-only">Loading page</span>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useDocumentMeta(pathname);
  useScrollReveal();

  useEffect(() => {
    // A single-page app must announce route changes to assistive tech.
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col">
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lofts" element={<Lofts />} />
          <Route path="/lofts/:slug" element={<LoftDetail />} />
          <Route path="/stay" element={<Stay />} />
          <Route path="/beyond" element={<Beyond />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/arrival" element={<Arrival />} />
          <Route path="/enquire" element={<Enquire />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
