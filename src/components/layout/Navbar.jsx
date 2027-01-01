import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/clinicData';
import KevaLogo from '../ui/KevaLogo';

export default function Navbar({ onNavigate, onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <nav
        aria-label="Navigasi utama"
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2 transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:px-6 ${
          isScrolled
            ? 'border-keva-deep/[0.08] bg-white/95 shadow-xl shadow-keva-deep/[0.08] backdrop-blur-md'
            : 'border-white/80 bg-white/75 shadow-lg shadow-keva-deep/[0.06] backdrop-blur-md'
        }`}
      >
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, '#beranda')}
          aria-label="KEVA Dental Care Beranda"
          className="rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
        >
          <KevaLogo variant="dark" className="!h-8 sm:!h-9" />
        </a>

        {/* Center pill links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-keva-deep/85 transition-colors duration-200 hover:bg-keva-canvas hover:text-keva-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right dark pill CTA */}
        <div className="hidden lg:flex">
          <motion.button
            type="button"
            onClick={() => onOpenBooking('Konsultasi Umum')}
            whileHover={prefersReduced ? undefined : { scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="inline-flex items-center justify-center rounded-full bg-keva-deep px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2"
          >
            Buat Janji
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-keva-canvas text-keva-deep transition-colors duration-200 hover:bg-keva-sky-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile floating rounded card menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-6xl rounded-3xl border border-white/80 bg-white/95 px-4 pb-5 pt-3 shadow-xl backdrop-blur-md lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-keva-deep/85 transition-colors duration-150 hover:bg-keva-canvas hover:text-keva-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('Konsultasi Umum');
              }}
              className="mt-3 w-full rounded-full bg-keva-deep px-5 py-3 font-heading text-sm font-semibold text-white transition-colors duration-200 hover:bg-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
            >
              Buat Janji
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
