import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, MessageCircle, X, ShieldCheck } from 'lucide-react';
import { BOOKING_SERVICE_OPTIONS, CLINIC_INFO } from '../../data/clinicData';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function BookingModal({ isOpen, onClose, defaultService = '' }) {
  const prefersReduced = useReducedMotion();
  const nameRef = useRef(null);
  const dateRef = useRef(null);

  const [name, setName] = useState('');
  const [service, setService] = useState(BOOKING_SERVICE_OPTIONS[0]);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const minDate = useMemo(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  useEffect(() => {
    if (isOpen) {
      setService(
        defaultService && BOOKING_SERVICE_OPTIONS.includes(defaultService)
          ? defaultService
          : 'Konsultasi Umum'
      );
      setFieldErrors({});
    }
  }, [isOpen, defaultService]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const nextErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'Isi nama lengkap Anda agar admin mudah menyapa.';
    }

    if (!date) {
      nextErrors.date = 'Pilih tanggal rencana kunjungan Anda.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.date) {
        dateRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});

    const formattedDate = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`));

    const keluhanText = notes.trim() || 'Tidak ada keluhan khusus';
    const message = `Halo KEVA Dental Care, saya ${trimmedName} ingin membuat janji untuk layanan ${service} pada tanggal ${formattedDate}. Keluhan: ${keluhanText}. Terima kasih!`;
    const url = `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-keva-deep-dark/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: STRONG_EASE_OUT }}
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: STRONG_EASE_OUT }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-keva-deep to-keva-deep-grad px-5 py-4 text-white sm:px-7 sm:py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-keva-yellow">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Reservasi via WhatsApp
                  </span>
                  <h2
                    id="booking-modal-title"
                    className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl"
                  >
                    Buat Janji Temu
                  </h2>
                  <p className="mt-1 text-sm text-white/80">
                    Isi data singkat di bawah. Formulir ini membuka WhatsApp ke admin KEVA untuk konfirmasi jadwal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup form buat janji"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5 sm:px-7 sm:py-6" noValidate>
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-sm font-semibold text-keva-deep"
                >
                  Nama Lengkap <span className="text-keva-mint">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="booking-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'booking-name-error' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) {
                      setFieldErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Contoh: Rina Nuraini…"
                  className={`w-full rounded-xl border bg-keva-surface px-4 py-3 text-sm text-keva-charcoal placeholder:text-gray-400 transition-[border-color,box-shadow,background-color] duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.name
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                      : 'border-gray-200 focus:border-keva-mint focus:ring-keva-mint/25'
                  }`}
                />
                {fieldErrors.name && (
                  <p
                    id="booking-name-error"
                    aria-live="polite"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-1.5 block text-sm font-semibold text-keva-deep"
                  >
                    Pilih Layanan
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-keva-surface px-4 py-3 text-sm text-keva-charcoal transition-[border-color,box-shadow,background-color] duration-200 focus:border-keva-mint focus:bg-white focus:outline-none focus:ring-2 focus:ring-keva-mint/25"
                  >
                    {BOOKING_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-white text-keva-charcoal">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 block text-sm font-semibold text-keva-deep"
                  >
                    Preferensi Tanggal <span className="text-keva-mint">*</span>
                  </label>
                  <input
                    ref={dateRef}
                    id="booking-date"
                    name="appointmentDate"
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    aria-invalid={Boolean(fieldErrors.date)}
                    aria-describedby={fieldErrors.date ? 'booking-date-error' : undefined}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (fieldErrors.date) {
                        setFieldErrors((prev) => ({ ...prev, date: undefined }));
                      }
                    }}
                    className={`w-full rounded-xl border bg-keva-surface px-4 py-3 text-sm text-keva-charcoal transition-[border-color,box-shadow,background-color] duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
                      fieldErrors.date
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 focus:border-keva-mint focus:ring-keva-mint/25'
                    }`}
                  />
                  {fieldErrors.date && (
                    <p
                      id="booking-date-error"
                      aria-live="polite"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {fieldErrors.date}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-sm font-semibold text-keva-deep"
                >
                  Keluhan Singkat <span className="font-normal text-keva-muted">(opsional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  autoComplete="off"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Gigi belakang kiri ngilu saat minum dingin…"
                  className="w-full resize-none rounded-xl border border-gray-200 bg-keva-surface px-4 py-3 text-sm text-keva-charcoal placeholder:text-gray-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-keva-mint focus:bg-white focus:outline-none focus:ring-2 focus:ring-keva-mint/25"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-keva-mint px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-lg shadow-keva-mint/25 transition-[background-color,transform] duration-200 hover:bg-keva-mint-hover active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-keva-mint focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                Lanjut ke WhatsApp
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-keva-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-keva-mint" aria-hidden="true" />
                Admin aktif pada {CLINIC_INFO.hours}
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
