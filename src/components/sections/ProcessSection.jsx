import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_DATA } from '../../data/clinicData';
import Button from '../ui/Button';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function ProcessSection({ onOpenBooking }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="alur" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Intro */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
            className="lg:col-span-5"
          >
            <p className="font-heading text-xs font-semibold uppercase tracking-wider text-keva-blue">
              {PROCESS_DATA.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight tracking-tight text-keva-deep sm:text-4xl">
              {PROCESS_DATA.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-keva-muted">
              {PROCESS_DATA.description}
            </p>
            <div className="mt-8">
              <Button
                variant="primary"
                size="lg"
                showArrow
                onClick={() => onOpenBooking('Konsultasi Umum')}
              >
                {PROCESS_DATA.ctaLabel}
              </Button>
            </div>
          </motion.div>

          {/* Right: Curved 3-Step Timeline */}
          <div className="relative lg:col-span-7">
            {/* Vertical dashed curved connector aligned to step badges on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute left-7 top-10 hidden h-[78%] w-16 lg:block"
              preserveAspectRatio="none"
            >
              <path
                d="M22 0C56 70 56 140 22 210C-10 280 -10 350 22 420"
                stroke="#55B386"
                strokeWidth="2"
                strokeDasharray="6 8"
                strokeOpacity="0.45"
              />
            </svg>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
              className="relative z-10 space-y-6"
            >
              {PROCESS_DATA.steps.map((step, index) => {
                const isMiddle = index === 1;
                const badgeClass =
                  step.accent === 'blue' ? 'bg-keva-blue text-white' : 'bg-keva-mint text-white';

                return (
                  <motion.div
                    key={step.number}
                    variants={{
                      hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, x: 20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.55, ease: STRONG_EASE_OUT },
                      },
                    }}
                    className={`flex flex-col gap-4 rounded-3xl border border-gray-100 bg-keva-surface p-5 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
                      isMiddle ? 'lg:ml-8' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-sm font-extrabold tabular-nums shadow-md ${badgeClass}`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-keva-deep">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-keva-muted">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 self-center sm:self-auto">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        width={1024}
                        height={1024}
                        loading="lazy"
                        className="h-20 w-20 rounded-full object-cover ring-4 ring-white shadow-md sm:h-24 sm:w-24"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
