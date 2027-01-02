import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { CLINIC_INFO, TESTIMONIALS_DATA } from '../../data/clinicData';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const reviews = TESTIMONIALS_DATA.reviews;
  const total = reviews.length;
  const active = reviews[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section id="testimoni" className="bg-keva-canvas py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="text-sm font-medium text-keva-deep/75">{TESTIMONIALS_DATA.label}</p>

        <div className="relative mt-8 sm:mt-10" aria-live="polite">
          {/* Decorative outlined quote mark matching editorial reference */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 52"
            fill="none"
            className="mx-auto mb-4 h-9 w-11 text-keva-blue sm:absolute sm:-right-4 sm:-top-5 sm:mb-0 sm:h-11 sm:w-14"
          >
            <path
              d="M14 28H6V8H24V28C24 38 18 44 8 46M46 28H38V8H56V28C56 38 50 44 40 46"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: STRONG_EASE_OUT }}
            >
              <blockquote className="mx-auto max-w-4xl font-heading text-xl font-medium leading-[1.3] tracking-tight text-keva-deep sm:text-3xl lg:text-[2.6rem]">
                “{active.quote}”
              </blockquote>

              <div className="mt-8 inline-flex items-center gap-3 text-left sm:mt-10">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold text-white shadow-sm ${active.avatarBg}`}
                  aria-hidden="true"
                >
                  {active.initials}
                </span>
                <div>
                  <p className="font-heading text-sm font-semibold text-keva-deep">{active.name}</p>
                  <p className="text-xs text-keva-muted">
                    {active.treatment} · {active.rating}/5 di Google
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal pagination controls */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Testimoni sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-keva-deep/20 bg-white text-keva-deep transition-colors duration-200 hover:border-keva-deep hover:bg-keva-sky-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-1.5 px-1">
              {reviews.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Tampilkan testimoni ${idx + 1} dari ${total}`}
                  aria-current={idx === index ? 'true' : undefined}
                  className={`h-2 rounded-full transition-[width,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue ${
                    idx === index ? 'w-6 bg-keva-blue' : 'w-2 bg-keva-deep/20 hover:bg-keva-deep/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Testimoni berikutnya"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-keva-blue text-white transition-colors duration-200 hover:bg-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-keva-deep/80 transition-colors duration-200 hover:text-keva-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
          >
            <span>Lihat {CLINIC_INFO.reviewCount}+ ulasan Google</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
