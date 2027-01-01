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
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isScrolled
          ? 'border-b border-keva-deep/[0.06] bg-white/90 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-transparent shadow-none'
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, '#beranda')}
          aria-label="KEVA Dental Care Beranda"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
        >
          <KevaLogo variant="dark" />
        </a>

        {/* Right group: minimal links + dark pill CTA */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-keva-deep/85 transition-colors duration-200 hover:bg-keva-deep/5 hover:text-keva-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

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
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-keva-deep shadow-sm ring-1 ring-keva-deep/10 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile slide-down panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-b border-gray-100 bg-white px-5 pb-6 pt-3 shadow-xl lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-keva-deep/85 transition-colors duration-150 hover:bg-keva-canvas hover:text-keva-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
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
              className="mt-4 w-full rounded-full bg-keva-deep px-5 py-3 font-heading text-sm font-semibold text-white transition-colors duration-200 hover:bg-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
            >
              Buat Janji
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
