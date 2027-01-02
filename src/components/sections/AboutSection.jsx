import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ABOUT_DATA, CLINIC_INFO, HERO_DATA } from '../../data/clinicData';
import AnimatedCounter from '../ui/AnimatedCounter';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="tentang" className="bg-keva-canvas py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Photo + floating social proof card */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-keva-deep/5">
              <img
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Floating white rating card at bottom-right */}
            <div className="relative z-10 mx-3 -mt-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl shadow-keva-deep/10 sm:mx-0 sm:-mt-10 sm:ml-auto sm:mr-6 sm:max-w-[270px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center -space-x-2">
                  {HERO_DATA.avatars.map((avatar) => (
                    <span
                      key={avatar.initials}
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white font-heading text-[10px] font-bold text-white ${avatar.bg}`}
                      aria-hidden="true"
                    >
                      {avatar.initials}
                    </span>
                  ))}
                  <span className="flex h-7 items-center justify-center rounded-full border-2 border-white bg-keva-blue px-2 font-heading text-[10px] font-bold text-white">
                    {CLINIC_INFO.reviewCount}+
                  </span>
                </div>
                <span className="font-heading text-sm font-bold tabular-nums text-keva-deep">
                  {CLINIC_INFO.rating.toFixed(1)}/5
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-keva-muted">
                {ABOUT_DATA.floatingCardText}
              </p>
            </div>
          </motion.div>

          {/* Right: Heading + Description + Asymmetric Big Stats */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: STRONG_EASE_OUT }}
            className="lg:col-span-6"
          >
            <h2 className="max-w-md text-3xl font-semibold leading-[1.12] tracking-tight text-keva-deep sm:text-4xl lg:text-[2.75rem]">
              {ABOUT_DATA.headline}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-keva-muted sm:text-base">
              {ABOUT_DATA.description}
            </p>

            {/* Asymmetric stepped large stats */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <p className="font-heading text-5xl font-medium tracking-tight text-keva-deep sm:text-6xl">
                  <AnimatedCounter
                    value={ABOUT_DATA.stats[0].value}
                    decimals={ABOUT_DATA.stats[0].decimals}
                    suffix={ABOUT_DATA.stats[0].suffix}
                  />
                </p>
                <p className="mt-1.5 text-sm text-keva-muted">{ABOUT_DATA.stats[0].label}</p>
              </div>
              <div className="sm:mt-12">
                <p className="font-heading text-5xl font-medium tracking-tight text-keva-deep sm:text-6xl">
                  <AnimatedCounter
                    value={ABOUT_DATA.stats[1].value}
                    decimals={ABOUT_DATA.stats[1].decimals}
                    suffix={ABOUT_DATA.stats[1].suffix}
                  />
                </p>
                <p className="mt-1.5 text-sm text-keva-muted">{ABOUT_DATA.stats[1].label}</p>
              </div>
            </div>

            {/* Quiet 3-pillar summary row */}
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-keva-deep/10 pt-6">
              {ABOUT_DATA.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="inline-flex items-center gap-2 text-sm font-medium text-keva-deep/85"
                >
                  <Check className="h-4 w-4 text-keva-mint" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
