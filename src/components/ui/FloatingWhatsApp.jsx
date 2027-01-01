import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicData';

export default function FloatingWhatsApp() {
  const defaultMessage = encodeURIComponent(
    'Halo KEVA Dental Care, saya ingin bertanya tentang jadwal dan layanan dokter gigi.'
  );

  return (
    <a
      href={`${CLINIC_INFO.whatsappUrl}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin KEVA Dental Care melalui WhatsApp"
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none mr-3 hidden rounded-full bg-keva-deep px-3.5 py-2 font-heading text-xs font-semibold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        Chat Admin KEVA
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-keva-mint text-white shadow-xl shadow-keva-mint/35 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:bg-keva-mint-hover active:scale-95">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-keva-mint animate-pulse-ring"
        />
        <MessageCircle className="relative z-10 h-6 w-6" aria-hidden="true" />
      </span>
    </a>
  );
}
