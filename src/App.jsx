import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import BookingBannerSection from './components/sections/BookingBannerSection';
import LocationCtaSection from './components/sections/LocationCtaSection';
import BookingModal from './components/ui/BookingModal';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Konsultasi Umum');

  const { scrollTo } = useLenis(isBookingOpen);

  const openBooking = useCallback((serviceName = 'Konsultasi Umum') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-keva-canvas text-keva-deep">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-keva-deep focus:px-4 focus:py-2 focus:font-heading focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-keva-blue"
        >
          Langsung ke konten utama
        </a>
        <ScrollProgress />
        <Navbar onNavigate={scrollTo} onOpenBooking={openBooking} />

        <main id="main-content">
          <HeroSection onOpenBooking={openBooking} />
          <AboutSection />
          <ServicesSection onOpenBooking={openBooking} />
          <TestimonialsSection />
          <BookingBannerSection />
          <LocationCtaSection onOpenBooking={openBooking} />
        </main>

        <Footer onNavigate={scrollTo} onOpenBooking={openBooking} />
        <FloatingWhatsApp />
        <BookingModal
          isOpen={isBookingOpen}
          onClose={closeBooking}
          defaultService={selectedService}
        />
      </div>
    </MotionConfig>
  );
}
