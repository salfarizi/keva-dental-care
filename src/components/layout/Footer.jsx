import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, FOOTER_DATA, NAV_LINKS, SERVICES_DATA } from '../../data/clinicData';
import KevaLogo from '../ui/KevaLogo';

export default function Footer({ onNavigate, onOpenBooking }) {
  const linkFocus =
    'rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint focus-visible:ring-offset-2 focus-visible:ring-offset-keva-deep-dark';

  return (
    <footer className="bg-keva-deep-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <KevaLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {FOOTER_DATA.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram KEVA Dental Care"
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white ${linkFocus}`}
              >
                <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp KEVA Dental Care"
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors duration-200 hover:border-keva-mint hover:bg-keva-mint hover:text-white ${linkFocus}`}
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className={`text-sm text-white/70 transition-colors duration-200 hover:text-keva-mint ${linkFocus}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold text-white">Layanan Utama</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_DATA.items.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className={`text-left text-sm text-white/70 transition-colors duration-200 hover:text-keva-mint ${linkFocus}`}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold text-white">Kontak & Alamat</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-keva-mint" aria-hidden="true" />
                <span>{CLINIC_INFO.addressFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-keva-mint" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`tabular-nums transition-colors duration-200 hover:text-keva-mint ${linkFocus}`}
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-keva-mint" aria-hidden="true" />
                <span>{CLINIC_INFO.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-keva-blue" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-200 hover:text-keva-blue ${linkFocus}`}
                >
                  {CLINIC_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © 2027 <span translate="no">{CLINIC_INFO.name}</span>. All rights reserved.
          </p>
          <p>Bandung · Dokter Gigi Keluarga</p>
        </div>
      </div>
    </footer>
  );
}
