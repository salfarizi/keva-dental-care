import heroDentistLightImg from '../assets/hero-dentist-light.jpg';
import aboutHappyPatientImg from '../assets/about-happy-patient.jpg';
import serviceCosmeticImg from '../assets/service-cosmetic.jpg';
import aboutClinicImg from '../assets/about-clinic.jpg';
import servicesHubImg from '../assets/services-hub-dentist.jpg';
import testimonialPatientsImg from '../assets/testimonial-patients.jpg';
import stepPlanImg from '../assets/step-plan.jpg';
import stepCareImg from '../assets/step-care.jpg';

export const CLINIC_INFO = {
  name: 'KEVA Dental Care',
  tagline: 'Dokter Gigi Bandung',
  addressShort: 'Jl. Cibaduyut No. 188, Bandung',
  addressFull:
    'Jl. Cibaduyut No. 188, Cibaduyut Kidul, Kec. Bojongloa Kidul, Kota Bandung, Jawa Barat',
  phoneDisplay: '+62 859-4305-5000',
  whatsappNumber: '6285943055000',
  whatsappUrl: 'https://wa.me/6285943055000',
  instagramHandle: '@keva_dentalcare',
  instagramUrl: 'https://instagram.com/keva_dentalcare',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=KEVA+Dental+Care+Jl.+Cibaduyut+No.+188+Cibaduyut+Kidul+Bandung',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Jl.+Cibaduyut+No.+188,+Cibaduyut+Kidul,+Kota+Bandung&output=embed',
  rating: 5.0,
  reviewCount: 548,
  hours: 'Senin - Minggu, 09.00 - 20.00 WIB',
  hoursNote: 'Buka setiap hari termasuk akhir pekan. Reservasi dulu agar tidak menunggu lama.',
};

export const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Buat Janji', href: '#booking' },
  { label: 'Lokasi', href: '#lokasi' },
];

export const HERO_DATA = {
  headline: 'Senyum percaya diri dimulai dari sini',
  supportTitle: '09.00 - 20.00',
  supportSub: 'Buka Setiap Hari',
  subheadline:
    'Perawatan gigi lembut dan modern di Cibaduyut, Bandung, menyesuaikan kenyamanan, jadwal, dan kebutuhan keluarga Anda.',
  image: heroDentistLightImg,
  imageAlt: 'Dokter gigi KEVA Dental Care tersenyum ramah dengan latar belakang biru langit lembut',
  quickServices: [
    {
      label: 'Scaling Gigi',
      serviceValue: 'Scaling & Pembersihan Karang Gigi',
      icon: 'sparkles',
    },
    {
      label: 'Tambal Estetik',
      serviceValue: 'Tambal Gigi Estetik',
      icon: 'shieldCheck',
    },
    {
      label: 'Bleaching Gigi',
      serviceValue: 'Bleaching (Pemutihan Gigi)',
      icon: 'sun',
    },
  ],
  featuredQuote: {
    text: 'Dokternya ramah, sabar menjelaskan setiap langkah, dan ruangan terasa tenang.',
    name: 'Rina Nuraini',
    initials: 'RN',
    rating: '5.0/5',
  },
  avatars: [
    { initials: 'RN', bg: 'bg-keva-blue' },
    { initials: 'DS', bg: 'bg-keva-mint' },
    { initials: 'NW', bg: 'bg-sky-600' },
  ],
};

export const ABOUT_DATA = {
  headline: 'Perawatan Gigi yang Dirancang untuk Anda',
  description:
    'Di KEVA Dental Care Cibaduyut, setiap kunjungan dimulai dari obrolan santai tentang keluhan Anda. Dokter menjelaskan kondisi gigi, pilihan tindakan, dan estimasi biaya secara jelas sebelum perawatan dimulai.',
  image: aboutHappyPatientImg,
  imageAlt: 'Anak tersenyum santai saat pemeriksaan gigi di KEVA Dental Care Bandung',
  floatingCardText:
    'Dipercaya ratusan keluarga di Bandung untuk perawatan gigi yang nyaman dan jelas.',
  stats: [
    { value: 5.0, decimals: 1, suffix: '', label: 'Rating Google Maps' },
    { value: 548, decimals: 0, suffix: '+', label: 'Ulasan Pasien Puas' },
  ],
  pillars: [
    'Dokter Berpengalaman',
    'Alat Steril & Modern',
    'Ramah Anak & Keluarga',
  ],
};

export const SERVICES_DATA = {
  headline: 'Perawatan Lengkap untuk Setiap Senyum',
  subheadline:
    'Dari pemeriksaan rutin hingga estetika gigi, seluruh layanan ditangani dokter berpengalaman di satu tempat.',
  items: [
    {
      id: 'scaling',
      title: 'Scaling & Pembersihan Karang Gigi',
      description:
        'Membersihkan plak dan karang gigi agar gusi tetap sehat dan napas lebih segar.',
      image: stepCareImg,
      imageAlt: 'Pasien rileks saat scaling dan pemeriksaan rutin di KEVA Dental Care',
    },
    {
      id: 'tambal',
      title: 'Tambal Gigi Estetik',
      description:
        'Menutup gigi berlubang memakai resin sewarna gigi asli agar tampak rapi dan kuat.',
      image: serviceCosmeticImg,
      imageAlt: 'Perawatan tambal gigi estetik di ruang klinik cerah KEVA Dental Care',
    },
    {
      id: 'behel',
      title: 'Behel & Ortodonti',
      description:
        'Merapikan posisi gigi dan rahang secara bertahap dengan jadwal kontrol teratur.',
      image: stepPlanImg,
      imageAlt: 'Dokter menjelaskan rencana pemasangan behel pada pasien',
    },
    {
      id: 'bleaching',
      title: 'Bleaching (Pemutihan Gigi)',
      description:
        'Mencerahkan warna gigi secara aman di bawah pengawasan langsung dokter gigi.',
      image: testimonialPatientsImg,
      imageAlt: 'Pasien tersenyum cerah setelah perawatan pemutihan gigi di KEVA Dental Care',
    },
    {
      id: 'cabut',
      title: 'Cabut Gigi & Bedah Mulut',
      description:
        'Pencabutan gigi dan gigi bungsu dengan anestesi nyaman serta protokol steril.',
      image: aboutClinicImg,
      imageAlt: 'Konsultasi cabut gigi dan bedah mulut steril di KEVA Dental Care',
    },
    {
      id: 'anak',
      title: 'Perawatan Gigi Anak',
      description:
        'Pemeriksaan dan perawatan gigi anak dengan pendekatan lembut agar si kecil tetap tenang.',
      image: aboutHappyPatientImg,
      imageAlt: 'Perawatan gigi anak ramah tanpa rasa takut di KEVA Dental Care',
    },
  ],
};

export const BOOKING_SECTION_DATA = {
  headline: 'Buat Janji Kunjungan',
  subheadline:
    'Isi data singkat di bawah, lalu lanjutkan konfirmasi jadwal lewat WhatsApp admin KEVA.',
  image: servicesHubImg,
  imageAlt: 'Dokter gigi KEVA Dental Care siap menyambut kunjungan Anda di Cibaduyut, Bandung',
};

export const BOOKING_SERVICE_OPTIONS = [
  ...SERVICES_DATA.items.map((service) => service.title),
  'Konsultasi Umum',
];

export const TESTIMONIALS_DATA = {
  label: 'Kata Pasien Kami',
  reviews: [
    {
      id: 1,
      name: 'Rina Nuraini',
      initials: 'RN',
      avatarBg: 'bg-keva-mint',
      treatment: 'Scaling & Tambal Gigi Estetik',
      rating: '5.0',
      quote:
        'Dokternya menjelaskan kondisi gigi dulu sebelum mulai scaling, jadi saya tidak tegang. Pengerjaannya halus dan gusi tidak terasa perih sesudahnya.',
    },
    {
      id: 2,
      name: 'Dimas Setiawan',
      initials: 'DS',
      avatarBg: 'bg-keva-blue',
      treatment: 'Cabut Gigi Bungsu',
      rating: '5.0',
      quote:
        'Awalnya ragu cabut gigi bungsu karena takut sakit. Ternyata prosesnya rapi, alatnya bersih, dan besoknya admin menanyakan kondisi lewat WhatsApp.',
    },
    {
      id: 3,
      name: 'Nadia Wulandari',
      initials: 'NW',
      avatarBg: 'bg-emerald-600',
      treatment: 'Perawatan Gigi Anak',
      rating: '5.0',
      quote:
        'Anak saya umur 5 tahun biasanya menangis kalau masuk ruang praktik. Di sini dokternya sabar mengajak ngobrol dulu sampai anak mau membuka mulut sendiri.',
    },
    {
      id: 4,
      name: 'Fajar Pratama',
      initials: 'FP',
      avatarBg: 'bg-sky-600',
      treatment: 'Behel & Ortodonti',
      rating: '5.0',
      quote:
        'Dari konsultasi awal sudah dijelaskan tahapan pemasangan behel dan rincian biaya kontrolnya. Ruang tunggu bersih dan jadwal sesuai janji.',
    },
    {
      id: 5,
      name: 'Siti Rahmawati',
      initials: 'SR',
      avatarBg: 'bg-teal-600',
      treatment: 'Bleaching (Pemutihan Gigi)',
      rating: '5.0',
      quote:
        'Warna gigi naik cukup kelihatan tapi tetap terlihat natural. Admin WhatsApp cepat membalas waktu saya minta geser jadwal ke sore hari.',
    },
    {
      id: 6,
      name: 'Hendra Gunawan',
      initials: 'HG',
      avatarBg: 'bg-keva-mint',
      treatment: 'Konsultasi Umum & Scaling',
      rating: '5.0',
      quote:
        'Lokasinya mudah dicari di Cibaduyut dan parkir tidak sulit. Pelayanan ramah dari meja depan sampai dokter, biaya juga jelas dari awal.',
    },
  ],
};

export const FOOTER_DATA = {
  description:
    'Klinik gigi untuk anak dan dewasa di Jl. Cibaduyut No. 188, Bandung. Buka setiap hari pukul 09.00 - 20.00 WIB.',
  copyright: '© 2027 KEVA Dental Care. All rights reserved.',
};
