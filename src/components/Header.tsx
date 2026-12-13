import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../content/site';

const NAV = [
  { to: '/lofts', label: 'The Lofts' },
  { to: '/stay', label: 'The Stay' },
  { to: '/beyond', label: 'Beyond' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/arrival', label: 'Arrival' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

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
          <Logo compact={scrolled} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'text-ink-950' : 'text-ink-500 hover:text-ink-950'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-champagne-500 transition-transform duration-500 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:${SITE.phones.reservations.tel}`}
              className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink-500 transition-colors hover:text-ink-950"
            >
              {SITE.phones.reservations.display}
            </a>
            <Link to="/enquire" className="btn btn-primary !px-5 !py-3 !text-[0.66rem]">
              Enquire
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${SITE.phones.reservations.tel}`}
              aria-label={`Call ${SITE.phones.reservations.display}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-linen-300 text-ink-700"
            >
              <Phone className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid h-10 w-10 place-items-center rounded-full border border-linen-300 text-ink-700"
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
            className="fixed inset-0 z-40 bg-linen-50 lg:hidden"
          >
            <div className="shell flex h-full flex-col justify-between pt-[90px] pb-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {[...NAV, { to: '/enquire', label: 'Enquire' }, { to: '/credits', label: 'Sources & Credits' }].map(
                  (item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to={item.to}
                        className="flex items-baseline justify-between border-b border-linen-200 py-5"
                      >
                        <span className="font-display text-[1.85rem] leading-none text-ink-950">{item.label}</span>
                        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-300">
                          0{i + 1}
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
