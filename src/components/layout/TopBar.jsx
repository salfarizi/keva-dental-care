import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicData';

export default function TopBar() {
  const focusRing =
    'rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint focus-visible:ring-offset-2 focus-visible:ring-offset-keva-deep-dark';

  return (
    <div className="relative z-30 border-b border-white/10 bg-keva-deep-dark/40 text-xs text-white/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        {/* Left: Social Links */}
        <div className="flex items-center gap-4">
          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram KEVA Dental Care"
            className={`inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-keva-mint ${focusRing}`}
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{CLINIC_INFO.instagramHandle}</span>
          </a>
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp KEVA Dental Care"
            className={`inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-keva-mint ${focusRing}`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>

        {/* Right: Contact & Location */}
        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-keva-mint ${focusRing}`}
          >
            <Phone className="h-3.5 w-3.5 text-keva-mint" aria-hidden="true" />
            <span className="tabular-nums font-medium">{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-1.5 transition-colors duration-200 hover:text-keva-mint md:inline-flex ${focusRing}`}
          >
            <MapPin className="h-3.5 w-3.5 text-keva-mint" aria-hidden="true" />
            <span>{CLINIC_INFO.addressShort}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
