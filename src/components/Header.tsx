import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../content/site';
import { PRIMARY_NAV, SECONDARY_NAV } from '../content/nav';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  /* Every page except 404 opens on a dark photographic hero, so the header
     starts in its light treatment and inverts only once it leaves the hero. */
  const onLight = scrolled || open || pathname === '/404';

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink-950 focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-linen-50"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
          scrolled || open
            ? 'border-b border-linen-200/80 bg-linen-50/92 shadow-[0_1px_0_rgb(11_10_16/0.03)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-6 lg:h-[86px]">
          <Logo compact={scrolled} tone={onLight ? 'dark' : 'light'} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? onLight
                        ? 'text-ink-950'
                        : 'text-linen-50'
                      : onLight
                        ? 'text-ink-500 hover:text-ink-950'
                        : 'text-linen-50/65 hover:text-linen-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-500 ${
                        onLight ? 'bg-champagne-500' : 'bg-champagne-300'
                      } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:${SITE.phones.reservations.tel}`}
              className={`text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                onLight ? 'text-ink-500 hover:text-ink-950' : 'text-linen-50/65 hover:text-linen-50'
              }`}
            >
              {SITE.phones.reservations.display}
            </a>
            <Link
              to="/enquire"
              className={`btn !px-5 !py-3 !text-[0.66rem] ${onLight ? 'btn-primary' : 'btn-ghost-light'}`}
            >
              Enquire
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${SITE.phones.reservations.tel}`}
              aria-label={`Call ${SITE.phones.reservations.display}`}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                onLight ? 'border-linen-300 text-ink-700' : 'border-linen-50/25 text-linen-50'
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                onLight ? 'border-linen-300 text-ink-700' : 'border-linen-50/25 text-linen-50'
              }`}
            >
              {open ? <X className="h-4 w-4" strokeWidth={1.6} /> : <Menu className="h-4 w-4" strokeWidth={1.6} />}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-linen-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="shell flex min-h-full flex-col justify-between pt-[90px] pb-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {[...PRIMARY_NAV, ...SECONDARY_NAV].map(
                  (item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to={item.to}
                        className="group flex items-baseline justify-between gap-4 border-b border-linen-200 py-4"
                      >
                        <span className="min-w-0">
                          <span className="block font-display text-[1.6rem] leading-tight text-ink-950 transition-colors group-hover:text-champagne-600">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[0.72rem] text-ink-400">{item.blurb}</span>
                        </span>
                        <span className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-300">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </Link>
                    </motion.div>
                  ),
                )}
              </nav>

              <div className="space-y-4 border-t border-linen-200 pt-6">
                <a href={`tel:${SITE.phones.reservations.tel}`} className="flex items-center justify-between text-sm text-ink-700">
                  <span>{SITE.phones.reservations.label}</span>
                  <span className="font-medium">{SITE.phones.reservations.display}</span>
                </a>
                <a href={SITE.official.googleDirections} target="_blank" rel="noreferrer" className="flex items-center justify-between text-sm text-ink-700">
                  <span>{SITE.address.line1}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
