import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';
import {
  BOOKING_SECTION_DATA,
  BOOKING_SERVICE_OPTIONS,
  CLINIC_INFO,
} from '../../data/clinicData';

const STRONG_EASE_OUT = [0.23, 1, 0.32, 1];

export default function BookingBannerSection() {
  const prefersReduced = useReducedMotion();
  const nameRef = useRef(null);
  const dateRef = useRef(null);

  const [name, setName] = useState('');
  const [service, setService] = useState('Konsultasi Umum');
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
    window.open(`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      className="bg-gradient-to-b from-keva-canvas via-keva-sky-soft/70 to-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: STRONG_EASE_OUT }}
          className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-keva-deep/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Dentist photo */}
            <div className="relative bg-keva-surface lg:col-span-5">
              <img
                src={BOOKING_SECTION_DATA.image}
                alt={BOOKING_SECTION_DATA.imageAlt}
                width={864}
                height={1152}
                loading="lazy"
                className="h-[240px] w-full object-cover object-top sm:h-[300px] lg:h-full lg:min-h-[520px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-keva-deep-dark/75 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 text-white">
                <MapPin className="h-4 w-4 shrink-0 text-keva-yellow" aria-hidden="true" />
                <p className="text-xs font-medium sm:text-sm">{CLINIC_INFO.addressShort}</p>
              </div>
            </div>

            {/* Right: Inline Booking Form */}
            <div className="p-5 sm:p-10 lg:col-span-7 lg:p-12">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-keva-deep sm:text-4xl">
                {BOOKING_SECTION_DATA.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-keva-muted sm:text-base">
                {BOOKING_SECTION_DATA.subheadline}
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="inline-booking-name"
                    className="mb-1.5 block text-xs font-semibold text-keva-deep"
                  >
                    Nama Lengkap <span className="text-keva-mint">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="inline-booking-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'inline-booking-name-error' : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Contoh: Rina Nuraini…"
                    className={`w-full rounded-xl border bg-keva-canvas px-4 py-3 text-sm text-keva-deep placeholder:text-gray-400 transition-[border-color,background-color,box-shadow] duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
                      fieldErrors.name
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-transparent focus:border-keva-blue focus:ring-keva-blue/20'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="inline-booking-name-error"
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
                      htmlFor="inline-booking-service"
                      className="mb-1.5 block text-xs font-semibold text-keva-deep"
                    >
                      Pilih Layanan
                    </label>
                    <select
                      id="inline-booking-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-transparent bg-keva-canvas px-4 py-3 text-sm text-keva-deep transition-[border-color,background-color,box-shadow] duration-200 focus:border-keva-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-keva-blue/20"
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
                      htmlFor="inline-booking-date"
                      className="mb-1.5 block text-xs font-semibold text-keva-deep"
                    >
                      Preferensi Tanggal <span className="text-keva-mint">*</span>
                    </label>
                    <input
                      ref={dateRef}
                      id="inline-booking-date"
                      name="appointmentDate"
                      type="date"
                      required
                      min={minDate}
                      value={date}
                      aria-invalid={Boolean(fieldErrors.date)}
                      aria-describedby={fieldErrors.date ? 'inline-booking-date-error' : undefined}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (fieldErrors.date) {
                          setFieldErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-keva-canvas px-4 py-3 text-sm text-keva-deep transition-[border-color,background-color,box-shadow] duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
                        fieldErrors.date
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-transparent focus:border-keva-blue focus:ring-keva-blue/20'
                      }`}
                    />
                    {fieldErrors.date && (
                      <p
                        id="inline-booking-date-error"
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
                    htmlFor="inline-booking-notes"
                    className="mb-1.5 block text-xs font-semibold text-keva-deep"
                  >
                    Keluhan Singkat <span className="font-normal text-keva-muted">(opsional)</span>
                  </label>
                  <textarea
                    id="inline-booking-notes"
                    name="notes"
                    autoComplete="off"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Gigi belakang kiri ngilu saat minum dingin…"
                    className="w-full resize-none rounded-xl border border-transparent bg-keva-canvas px-4 py-3 text-sm text-keva-deep placeholder:text-gray-400 transition-[border-color,background-color,box-shadow] duration-200 focus:border-keva-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-keva-blue/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-keva-deep px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-keva-mint active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keva-blue focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                  Lanjut ke WhatsApp
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
