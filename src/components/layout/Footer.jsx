import { ArrowUp, ArrowUpRight, Instagram, MessageCircle, Star } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS, SERVICES_DATA } from '../../data/clinicData';
import KevaLogo from '../ui/KevaLogo';

export default function Footer({ onNavigate, onOpenBooking }) {
  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint focus-visible:ring-offset-2 focus-visible:ring-offset-keva-deep';

  return (
    <footer className="bg-keva-canvas px-4 pb-20 pt-6 sm:px-6 sm:pb-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-keva-deep text-white shadow-xl shadow-keva-deep/10 sm:rounded-[2.5rem]">
        {/* Top Editorial CTA Band */}
        <div className="relative z-10 flex flex-col justify-between gap-8 px-6 pb-10 pt-10 sm:px-10 sm:pt-14 lg:flex-row lg:items-end lg:px-14">
          <div className="max-w-xl">
            <KevaLogo variant="light" />
            <h2 className="mt-6 text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
              Siap merawat senyum keluarga Anda hari ini?
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking('Konsultasi Umum')}
                className={`inline-flex items-center justify-center rounded-full bg-keva-mint px-6 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-white hover:text-keva-deep ${focusRing}`}
              >
                Buat Janji Temu
              </button>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram KEVA Dental Care"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white/90 transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white ${focusRing}`}
              >
                <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp KEVA Dental Care"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white/90 transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white ${focusRing}`}
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>

            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded font-heading text-base font-medium tabular-nums text-white/85 transition-colors duration-200 hover:text-keva-mint ${focusRing}`}
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Middle Asymmetric Info & Service Chips Band */}
        <div className="relative z-10 grid grid-cols-1 gap-8 border-t border-white/10 px-6 py-9 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-white/55">Alamat Klinik</p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {CLINIC_INFO.addressFull}
              </p>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2.5 inline-flex items-center gap-1 rounded text-xs font-semibold text-keva-mint transition-colors duration-200 hover:text-white ${focusRing}`}
              >
                <span>Buka Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div>
              <p className="text-xs font-medium text-white/55">Jam Praktik</p>
              <p className="mt-2 text-sm font-medium text-white/90">{CLINIC_INFO.hours}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                {CLINIC_INFO.hoursNote}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:pl-6">
            <div>
              <p className="text-xs font-medium text-white/55">Navigasi</p>
              <ul className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className={`rounded text-sm font-medium text-white/85 transition-colors duration-200 hover:text-keva-mint ${focusRing}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-white/55">Layanan</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICES_DATA.items.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className={`rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white ${focusRing}`}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 px-6 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <p>
            © 2027 <span translate="no">{CLINIC_INFO.name}</span>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/75">
              <span>Cibaduyut, Bandung ·</span>
              <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-white">
                {CLINIC_INFO.rating.toFixed(1)}
                <Star className="h-3 w-3 fill-keva-yellow text-keva-yellow" aria-hidden="true" />
              </span>
              <span>Google</span>
            </span>

            <button
              type="button"
              onClick={() => onNavigate('#beranda')}
              className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors duration-200 hover:border-keva-mint hover:text-white ${focusRing}`}
            >
              <span>Kembali ke atas</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
