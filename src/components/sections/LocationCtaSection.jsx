import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicData';
import Button from '../ui/Button';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function LocationCtaSection({ onOpenBooking }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="lokasi" className="bg-keva-surface py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
          className="overflow-hidden rounded-3xl border border-keva-mint/15 bg-white shadow-xl shadow-keva-deep/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Clinic info & CTAs */}
            <div className="p-5 sm:p-10 lg:col-span-6 lg:p-12">
              <p className="font-heading text-xs font-semibold uppercase tracking-wider text-keva-blue">
                Lokasi & Jadwal
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-keva-deep sm:text-4xl">
                Kunjungi Klinik Kami di Bandung
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-keva-muted sm:text-base">
                Terletak di Jl. Cibaduyut No. 188 dengan akses jalan utama dan area parkir di sekitar klinik.
              </p>

              <ul className="mt-7 space-y-4">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-keva-surface text-keva-mint">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-keva-deep">Alamat Lengkap</p>
                    <p className="mt-0.5 text-sm text-keva-muted">{CLINIC_INFO.addressFull}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-keva-surface text-keva-blue">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-keva-deep">Jam Operasional</p>
                    <p className="mt-0.5 text-sm font-medium text-keva-charcoal">
                      {CLINIC_INFO.hours}
                    </p>
                    <p className="text-xs text-keva-muted">{CLINIC_INFO.hoursNote}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-keva-surface text-keva-mint">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-keva-deep">
                      Telepon & WhatsApp
                    </p>
                    <a
                      href={CLINIC_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block rounded tabular-nums text-sm font-medium text-keva-mint hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-keva-surface text-keva-blue">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-keva-deep">Instagram</p>
                    <a
                      href={CLINIC_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block rounded text-sm font-medium text-keva-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
                    >
                      {CLINIC_INFO.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onOpenBooking('Konsultasi Umum')}
                >
                  Buat Janji Temu
                </Button>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-keva-deep/15 bg-white px-5 py-3 font-heading text-sm font-semibold text-keva-deep transition-colors duration-200 hover:border-keva-blue hover:text-keva-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Buka Google Maps
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-keva-deep/15 bg-white px-5 py-3 font-heading text-sm font-semibold text-keva-deep transition-colors duration-200 hover:border-keva-mint hover:text-keva-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat WhatsApp
                </a>
              </div>
            </div>

            {/* Right: Google Maps embed */}
            <div className="min-h-[280px] bg-keva-surface sm:min-h-[340px] lg:col-span-6 lg:min-h-full">
              <iframe
                title="Peta Lokasi KEVA Dental Care Jl. Cibaduyut No. 188, Bandung"
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0 sm:min-h-[340px] lg:min-h-[500px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
