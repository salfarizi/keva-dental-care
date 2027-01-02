import { motion, useReducedMotion } from 'framer-motion';
import {
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { CLINIC_INFO, HERO_DATA } from '../../data/clinicData';
import AnimatedCounter from '../ui/AnimatedCounter';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

const QUICK_ICON_MAP = {
  sparkles: Sparkles,
  shieldCheck: ShieldCheck,
  sun: Sun,
};

function StampButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Buat janji temu dengan KEVA Dental Care"
      className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-white/95 shadow-lg shadow-keva-blue/15 ring-1 ring-white transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2 sm:h-28 sm:w-28"
    >
      <svg
        viewBox="0 0 120 120"
        className="animate-spin-slow h-full w-full p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="keva-stamp-path"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#133A2E"
          fontSize="11"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-heading uppercase"
        >
          <textPath href="#keva-stamp-path" startOffset="0%">
            BUAT JANJI · BUAT JANJI ·
          </textPath>
        </text>
      </svg>
      <span className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-keva-sky-soft text-keva-blue transition-colors duration-200 group-hover:bg-keva-blue group-hover:text-white">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M16 5c-4.2 0-7.2 2.4-7.8 6.4-.5 3.1.6 6 1.7 9.2.7 2.2 1.2 4.4 2.7 4.4 1.3 0 1.7-2.6 3.4-2.6s2.1 2.6 3.4 2.6c1.5 0 2-2.2 2.7-4.4 1.1-3.2 2.2-6.1 1.7-9.2C23.2 7.4 20.2 5 16 5Z" />
        </svg>
      </span>
    </button>
  );
}

export default function HeroSection({ onOpenBooking }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pb-8 pt-28 sm:pb-10 sm:pt-32 lg:pb-12"
      style={{
        background:
          'linear-gradient(180deg, #A1CDF0 0%, #A2CEF1 20%, #ACD2EF 38%, #C0DDEE 56%, #D1E5EC 74%, #DDEDEC 86%, #F3F8FB 100%)',
      }}
    >
      {/* Subtle architectural dot-matrix texture along edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(19, 58, 46, 0.11) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 68% 72% at 50% 42%, transparent 25%, black 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 72% at 50% 42%, transparent 25%, black 100%)',
        }}
      />

      {/* Ultra-fine organic film grain */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
      >
        <filter id="keva-hero-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#keva-hero-grain)" />
      </svg>

      {/* Delicate translucent hairline arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 240C140 110 300 40 480 -20"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
        />
        <path
          d="M1480 280C1300 130 1140 50 960 -20"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Main Hero Visual Band */}
        <div className="relative grid grid-cols-1 items-end gap-8 lg:min-h-[560px] lg:grid-cols-12 lg:gap-4">
          {/* Center-back full hero portrait on desktop */}
          <div className="pointer-events-none relative order-2 mx-auto w-full max-w-xl lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[68px] lg:order-none lg:flex lg:max-w-none lg:items-end lg:justify-center">
            <img
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              width={1344}
              height={756}
              fetchPriority="high"
              className="h-[360px] w-full object-cover object-top sm:h-[440px] lg:h-[560px] lg:w-[980px] lg:max-w-full"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 90%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 90%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
              }}
            />
          </div>

          {/* Left: Headline + subtle mark + Circular Stamp Button */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
            className="relative z-10 order-1 flex flex-col items-start lg:col-span-5 lg:pb-16 lg:pt-8"
          >
            <h1 className="relative max-w-sm text-4xl font-semibold leading-[1.06] tracking-tight text-keva-deep sm:text-5xl lg:text-[3.45rem]">
              {HERO_DATA.headline}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 32"
                fill="none"
                className="ml-2 inline-block h-7 w-7 -translate-y-4 text-keva-blue/80"
              >
                <path
                  d="M4 22C9 14 14 8 20 4M12 26C19 20 26 16 32 14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </h1>

            <div className="mt-7 flex w-full flex-wrap items-center justify-between gap-5 sm:w-auto sm:justify-start sm:gap-8 lg:mt-8">
              <div className="space-y-3.5">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full text-sm font-medium text-keva-deep/85 transition-colors duration-200 hover:text-keva-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2 focus-visible:ring-offset-[#C0DDEE]"
                >
                  <MapPin className="h-4 w-4 text-keva-blue" aria-hidden="true" />
                  <span>Cibaduyut, Bandung</span>
                </a>

                <div className="flex items-center gap-3">
                  <div className="flex items-center -space-x-2">
                    {HERO_DATA.avatars.map((avatar) => (
                      <span
                        key={avatar.initials}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-heading text-[10px] font-bold text-white shadow-sm ${avatar.bg}`}
                        aria-hidden="true"
                      >
                        {avatar.initials}
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1" aria-label="Rating 5 dari 5 bintang">
                      <Star
                        className="h-3.5 w-3.5 fill-keva-yellow text-keva-yellow"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-sm font-bold leading-none tabular-nums text-keva-deep">
                        <AnimatedCounter value={CLINIC_INFO.rating} decimals={1} />
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-keva-deep/75">
                      <AnimatedCounter value={CLINIC_INFO.reviewCount} suffix="+" /> ulasan Google
                    </p>
                  </div>
                </div>
              </div>

              <StampButton onClick={() => onOpenBooking('Konsultasi Umum')} />
            </div>
          </motion.div>

          {/* Spacer on desktop for centered doctor portrait */}
          <div className="hidden lg:col-span-3 lg:block" aria-hidden="true" />

          {/* Right: Floating badge + short copy + social icons */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: STRONG_EASE_OUT }}
            className="relative z-10 order-3 flex flex-col items-start gap-6 pb-2 md:flex-row md:items-center md:justify-between md:gap-6 lg:col-span-4 lg:flex-col lg:items-end lg:justify-start lg:pb-16 lg:text-left"
          >
            <div className="w-full max-w-[230px] -rotate-2 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-lg shadow-keva-blue/10 backdrop-blur-md md:rotate-0 lg:-rotate-2">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-keva-sky-soft text-keva-blue">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold leading-tight tabular-nums text-keva-deep">
                    {HERO_DATA.supportTitle}
                  </p>
                  <p className="text-xs font-medium text-keva-deep/70">{HERO_DATA.supportSub}</p>
                </div>
              </div>
            </div>

            <p className="max-w-[260px] text-sm leading-relaxed text-keva-deep/80 lg:mr-2">
              {HERO_DATA.subheadline}
            </p>

            {/* Minimal circular social links */}
            <div className="flex items-center gap-2.5 lg:mr-2">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram KEVA Dental Care"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-keva-deep/25 bg-white/40 text-keva-deep transition-colors duration-200 hover:border-keva-deep hover:bg-keva-deep hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp KEVA Dental Care"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-keva-deep/25 bg-white/40 text-keva-deep transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps KEVA Dental Care"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-keva-deep/25 bg-white/40 text-keva-deep transition-colors duration-200 hover:border-keva-blue hover:bg-keva-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Overlapping Floating White Bar */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: STRONG_EASE_OUT }}
          className="relative z-20 mt-4 rounded-3xl border border-white bg-white/95 p-4 shadow-xl shadow-keva-deep/[0.06] backdrop-blur-md sm:p-5 lg:-mt-6"
        >
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            {/* Left half: 3 quick services */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:col-span-6">
              {HERO_DATA.quickServices.map((item) => {
                const Icon = QUICK_ICON_MAP[item.icon] || Sparkles;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onOpenBooking(item.serviceValue)}
                    className="group flex flex-col items-center gap-2 rounded-2xl px-2 py-2.5 text-center transition-colors duration-200 hover:bg-keva-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-keva-sky-soft text-keva-blue transition-[background-color,color,transform] duration-200 group-hover:scale-105 group-hover:bg-keva-blue group-hover:text-white sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-keva-deep/85 sm:text-sm">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right half: Inline featured review strip */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl bg-keva-canvas/85 p-4 sm:px-5 lg:col-span-6">
              <p className="text-sm font-medium leading-snug text-keva-deep sm:text-[15px]">
                “{HERO_DATA.featuredQuote.text}”
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-keva-mint font-heading text-[10px] font-bold text-white"
                  aria-hidden="true"
                >
                  {HERO_DATA.featuredQuote.initials}
                </span>
                <span className="font-semibold text-keva-deep">
                  {HERO_DATA.featuredQuote.name}
                </span>
                <div className="flex items-center gap-0.5" aria-label="Rating 5 bintang">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-keva-yellow text-keva-yellow"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-semibold tabular-nums text-keva-deep/75">
                  {HERO_DATA.featuredQuote.rating}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
