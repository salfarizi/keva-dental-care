import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/clinicData';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function ServicesSection({ onOpenBooking }) {
  const [startIndex, setStartIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const items = SERVICES_DATA.items;
  const total = items.length;

  const visiblePair = [
    items[startIndex % total],
    items[(startIndex + 1) % total],
  ];

  const handlePrev = () => setStartIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setStartIndex((prev) => (prev + 1) % total);

  return (
    <section id="layanan" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top header row */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <h2 className="max-w-md text-3xl font-semibold leading-[1.12] tracking-tight text-keva-deep sm:text-4xl lg:text-[2.75rem]">
            {SERVICES_DATA.headline}
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-keva-muted sm:text-base">
            {SERVICES_DATA.subheadline}
          </p>
        </motion.div>

        {/* Main 01/06 Showcase Row */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Giant counter + Prev/Next buttons */}
          <div className="flex flex-row items-center justify-between lg:col-span-3 lg:flex-col lg:items-start lg:justify-between lg:py-2">
            <div className="flex items-baseline gap-1 font-heading tabular-nums" aria-live="polite">
              <span className="text-5xl font-normal tracking-tight text-keva-deep sm:text-6xl">
                {String(startIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-2xl font-normal text-keva-muted">
                /{String(total).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Layanan sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-keva-deep/20 bg-white text-keva-deep transition-colors duration-200 hover:border-keva-deep hover:bg-keva-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Layanan berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-keva-blue text-white shadow-sm transition-colors duration-200 hover:bg-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: 2 Photo-Overlay Service Cards */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={startIndex}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 18 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.3, ease: STRONG_EASE_OUT }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {visiblePair.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    aria-label={`Jadwalkan ${service.title}`}
                    className="group relative overflow-hidden rounded-3xl bg-keva-canvas text-left shadow-md transition-shadow duration-200 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2"
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] sm:aspect-[4/3.4]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-keva-deep-dark/85 via-keva-deep-dark/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <h3 className="font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85">
                        {service.description}
                      </p>
                    </div>
                  </button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
