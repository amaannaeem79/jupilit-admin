// ----------------------------------------------------------------------
// Single source of truth for ALL landing-page content.
//
// • Bilingual (Bahasa Indonesia + English) — driven by the existing
//   i18next language state, so the header toggle reuses i18n and persists
//   to localStorage. Read the current language with `resolveLang(i18n.language)`.
// • Product facts (pricing, packages, company details) come from the
//   official Jupilit documents (Website Payment + Terms & Conditions).
//   The premium plan is a single annual price: Rp 300.000 / year (incl. PPN).
// ----------------------------------------------------------------------

export type Lang = 'id' | 'en';

export const resolveLang = (lng?: string): Lang => (lng?.toLowerCase().startsWith('id') ? 'id' : 'en');

// Official company details (from Terms & Conditions document).
export const COMPANY = {
  legalName: 'PT. Jupiter Digital Gemilang',
  brand: 'Jupilit',
  domain: 'jupilit.com',
  email: 'halo@jupilit.com',
  address:
    'Gold Coast Office, Eiffel Tower, Lantai 12 - E, Jalan Pantai Indah Kapuk RT 006 RW 002, Kamal Muara, Penjaringan, Jakarta Utara, DKI Jakarta',
  termsUpdated: '1 Juli 2026',
} as const;

// Checkout now uses the Midtrans Snap popup (see checkout-dialog.tsx / midtrans.ts),
// driven by VITE_MIDTRANS_CLIENT_KEY. CHECKOUT_URL is retained only as a fallback
// hosted-checkout link and is unused while Snap is configured.
export const CHECKOUT_URL = '';
export const APP_STORE_URL = '#';
export const PLAY_STORE_URL = '#';

export type PlanTier = {
  name: string;
  priceLabel: string; // e.g. "Rp 300.000" or "Gratis"
  period?: string; // e.g. "/tahun"
  sub?: string; // e.g. "Sudah termasuk PPN"
  features: string[];
  cta: string;
};

export type Feature = { emoji: string; title: string; desc: string };
export type Testimonial = { quote: string; name: string };

type Content = {
  nav: { home: string; features: string; pricing: string; classroom: string; login: string };
  ctaTryFree: string;
  hero: {
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    phone: { greeting: string; sub: string; agePrefix: string }; // copy inside the device mockups
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    free: PlanTier;
    premium: PlanTier;
    bestValue: string;
    consentPrefix: string; // text before the linked Terms / Privacy
    consentMiddle: string; // text between the two links
    consentSuffix: string; // text after Privacy link
    termsLabel: string;
    privacyLabel: string;
    note: string;
    checkout: {
      title: string;
      subtitle: string;
      emailLabel: string;
      nameLabel: string;
      submit: string;
      processing: string;
      invalidEmail: string;
      successTitle: string;
      successBody: string;
      pendingTitle: string;
      pendingBody: string;
      errorTitle: string;
      errorBody: string;
      close: string;
    };
  };
  didYouKnow: { title: string; body: string };
  potential: { title: string; subtitle: string; stats: { value: string; label: string }[] };
  features: { eyebrow: string; title: string; subtitle: string; items: Feature[] };
  fun: { title: string; subtitle: string; bullets: string[] };
  social: { headline: string; rating: string; reviews: string; testimonials: Testimonial[] };
  classroom: { eyebrow: string; title: string; body: string; cta: string };
  footer: {
    tagline: string;
    columns: { heading: string; links: { label: string; href: string }[] }[];
    contactHeading: string;
    download: string;
    rights: string;
  };
  login: {
    title: string;
    emailLabel: string;
    emailError: string;
    passwordLabel: string;
    forgot: string;
    cta: string;
    notMember: string;
    learnMore: string;
  };
};

const ID: Content = {
  nav: { home: 'Beranda', features: 'Fitur', pricing: 'Harga', classroom: 'Sekolah', login: 'Masuk' },
  ctaTryFree: 'Berlangganan',
  hero: {
    badge: '✨ Untuk anak usia 7–15 tahun',
    title: 'Di mana bacaan klasik',
    highlight: 'berpadu dengan gim asyik',
    subtitle: 'Ubah waktu layar pasif menjadi petualangan membaca anak — kapan saja, di mana saja.',
    ctaPrimary: 'Berlangganan Premium',
    ctaSecondary: 'Lihat Paket',
    phone: { greeting: 'Halo, Kawan! 👋', sub: 'Ayo lanjut membaca', agePrefix: 'Usia' },
  },
  pricing: {
    eyebrow: 'Pilih paket',
    title: 'Mulai petualangan membaca anak Anda',
    subtitle: 'Pilih paket yang paling sesuai untuk keluarga Anda.',
    free: {
      name: 'GRATIS',
      priceLabel: 'Rp 0',
      sub: 'Selamanya',
      cta: 'Mulai Gratis',
      features: [
        '1 HP atau tablet',
        'Baca 1 cerita per hari',
        'Poin main gim 5 menit per cerita',
        'Raih aneka penghargaan atas pencapaian membaca anak',
      ],
    },
    premium: {
      name: 'PREMIUM',
      priceLabel: 'Rp 300.000',
      period: '/tahun',
      sub: 'Sudah termasuk PPN',
      cta: 'BELI SEKARANG',
      features: [
        '1 HP atau tablet',
        'Baca 10 cerita per hari',
        'Poin main gim 10 menit per cerita',
        'Raih penghargaan pencapaian membaca lebih cepat',
        'Akses kuis',
        'Bebas iklan',
      ],
    },
    bestValue: 'REKOMENDASI',
    consentPrefix:
      'Dengan melanjutkan, saya menyatakan bahwa saya adalah Orang Tua/Wali yang sah dan menyetujui ',
    consentMiddle: ' serta ',
    consentSuffix: ' aplikasi ini.',
    termsLabel: 'Syarat & Ketentuan',
    privacyLabel: 'Kebijakan Privasi',
    note: 'Pembayaran dapat dilakukan dengan aman melalui bank transfer dan dompet digital.',
    checkout: {
      title: 'Berlangganan Premium',
      subtitle: 'Masukkan email Anda untuk melanjutkan pembayaran yang aman.',
      emailLabel: 'Alamat email',
      nameLabel: 'Nama (opsional)',
      submit: 'Lanjut ke Pembayaran',
      processing: 'Memproses…',
      invalidEmail: 'Silakan masukkan alamat email yang valid.',
      successTitle: 'Pembayaran Berhasil! 🎉',
      successBody:
        'Terima kasih! Pembayaran Anda telah kami terima. Akun Jupilit dengan email tersebut akan aktif sebagai Premium.',
      pendingTitle: 'Menunggu Pembayaran',
      pendingBody:
        'Pembayaran Anda sedang diproses. Status akan diperbarui setelah pembayaran selesai.',
      errorTitle: 'Pembayaran Gagal',
      errorBody: 'Terjadi kendala saat memproses pembayaran. Silakan coba lagi.',
      close: 'Tutup',
    },
  },
  didYouKnow: {
    title: 'Tahukah kamu?',
    body: 'Jupilit memadukan cerita klasik berkualitas dengan gim edukatif, sehingga waktu layar anak menjadi waktu belajar yang menyenangkan.',
  },
  potential: {
    title: 'Kembangkan imajinasi dan kreativitas anak',
    subtitle:
      'Akses kapan saja, di mana saja lebih dari 10.000 cerita anak, gim interaktif, dan kuis pembelajaran.',
    stats: [
      { value: '7–15', label: 'Rentang usia anak' },
      { value: '10', label: 'Cerita per hari (Premium)' },
      { value: '3+', label: 'Gim edukatif' },
      { value: '100%', label: 'Bebas iklan (Premium)' },
    ],
  },
  features: {
    eyebrow: 'Aplikasi membaca favorit anak',
    title: 'Ribuan cerita klasik dunia, dengan satu klik',
    subtitle: 'Dari aneka ragam cerita yang seru sampai gim yang asyik – semua ada di Jupilit.',
    items: [
      { emoji: '📚', title: 'Cerita Klasik Pilihan', desc: 'Bacaan berkualitas untuk 3 kelompok usia: 7-9, 10-12 dan 13-15 tahun.' },
      { emoji: '🎮', title: 'Gim Interaktif', desc: 'Gim yang membina keterampilan kognitif dan motorik anak.' },
      { emoji: '🧠', title: 'Kuis Pembelajaran', desc: 'Uji pemahaman membaca dan kumpulkan poin sebagai hadiah (Premium).' },
      { emoji: '📈', title: 'Pantauan Membaca', desc: 'Orang tua dapat memantau progres membaca anak dengan mudah.' },
      { emoji: '🏆', title: 'Pencapaian', desc: 'Raih aneka penghargaan atas pencapaian membaca – lebih cepat untuk Premium.' },
      { emoji: '🔒', title: 'Aman untuk Anak', desc: 'Konten cerita yang disesuaikan dengan kelompok usia anak.' },
    ],
  },
  fun: {
    title: 'Cara seru untuk belajar',
    subtitle: 'Tingkatkan keterampilan membaca anak dengan cerita favorit, kuis, poin dan penghargaan.',
    bullets: ['Cerita sesuai umur', 'Kuis pembelajaran', 'Gim interaktif', 'Aman bagi anak'],
  },
  social: {
    headline: 'Orang tua menyukai Jupilit!',
    rating: '4.7 ★',
    reviews: 'dari ratusan ulasan',
    testimonials: [
      { quote: 'Anak saya jadi rajin membaca setiap hari. Gimnya bikin dia semangat!', name: 'Sari, Jakarta' },
      { quote: 'Cerita klasik berkualitas dan aman untuk anak. Sangat direkomendasikan.', name: 'Budi, Surabaya' },
      { quote: 'Kuis dan penghargaan membuat anak saya termotivasi belajar.', name: 'Rina, Bandung' },
    ],
  },
  classroom: {
    eyebrow: 'Jupilit di kelas',
    title: 'Jupilit untuk Sekolah',
    body: 'Digunakan oleh guru dan siswa untuk menumbuhkan minat baca di kelas. Jupilit membantu memperluas akses bacaan berkualitas untuk anak di mana saja.',
    cta: 'Pelajari untuk pendidik',
  },
  footer: {
    tagline: 'Di mana bacaan klasik berpadu dengan gim asyik — mengubah waktu layar pasif menjadi petualangan membaca anak.',
    columns: [
      {
        heading: 'Jupilit',
        links: [
          { label: 'Beranda', href: '/' },
          { label: 'Fitur', href: '/#features' },
          { label: 'Harga', href: '/#pricing' },
        ],
      },
      {
        heading: 'Perusahaan',
        links: [
          { label: 'Tentang Kami', href: '/#features' },
          { label: 'Masuk', href: '/login' },
        ],
      },
      {
        heading: 'Legal',
        links: [
          { label: 'Syarat & Ketentuan', href: '/terms' },
          { label: 'Kebijakan Privasi', href: '/terms#data' },
        ],
      },
    ],
    contactHeading: 'Hubungi Kami',
    download: 'Unduh Jupilit',
    rights: `© ${new Date().getFullYear()} ${COMPANY.legalName}. All rights reserved.`,
  },
  login: {
    title: 'Anggota terdaftar, silakan masuk di sini.',
    emailLabel: 'Email Anggota',
    emailError: 'Silakan masukkan alamat email.',
    passwordLabel: 'Kata Sandi',
    forgot: 'Lupa kata sandi?',
    cta: 'Masuk',
    notMember: 'Belum Jadi Anggota?',
    learnMore: 'Pelajari Lebih Lanjut',
  },
};

const EN: Content = {
  nav: { home: 'Home', features: 'Features', pricing: 'Pricing', classroom: 'Schools', login: 'Login' },
  ctaTryFree: 'Subscribe',
  hero: {
    badge: '✨ For kids ages 7–15',
    title: 'Where classic stories',
    highlight: 'meet fun games',
    subtitle: "Turn passive screen time into your child's reading adventure — anytime, anywhere.",
    ctaPrimary: 'Get Premium',
    ctaSecondary: 'See Plans',
    phone: { greeting: 'Hi, Friend! 👋', sub: 'Let’s keep reading', agePrefix: 'Age' },
  },
  pricing: {
    eyebrow: 'Choose a plan',
    title: "Start your child's reading adventure",
    subtitle: 'Pick the plan that fits your family best.',
    free: {
      name: 'FREE',
      priceLabel: 'Rp 0',
      sub: 'Forever',
      cta: 'Start Free',
      features: [
        '1 phone or tablet',
        'Read 1 story per day',
        '5 minutes of game time per story',
        'Earn achievements for your child’s reading milestones',
      ],
    },
    premium: {
      name: 'PREMIUM',
      priceLabel: 'Rp 300,000',
      period: '/year',
      sub: 'VAT included',
      cta: 'BUY NOW',
      features: [
        '1 phone or tablet',
        'Read 10 stories per day',
        '10 minutes of game time per story',
        'Earn reading achievements even faster',
        'Quiz access',
        'Ad-free',
      ],
    },
    bestValue: 'RECOMMENDED',
    consentPrefix:
      'By continuing, I confirm that I am a legal Parent/Guardian and I agree to the ',
    consentMiddle: ' and ',
    consentSuffix: ' of this app.',
    termsLabel: 'Terms & Conditions',
    privacyLabel: 'Privacy Policy',
    note: 'Payments can be made securely via bank transfer and e-wallets.',
    checkout: {
      title: 'Get Premium',
      subtitle: 'Enter your email to continue to secure payment.',
      emailLabel: 'Email address',
      nameLabel: 'Name (optional)',
      submit: 'Continue to Payment',
      processing: 'Processing…',
      invalidEmail: 'Please enter a valid email address.',
      successTitle: 'Payment Successful! 🎉',
      successBody:
        'Thank you! Your payment was received. The Jupilit account with that email will be activated as Premium.',
      pendingTitle: 'Payment Pending',
      pendingBody:
        'Your payment is being processed. The status will update once it completes.',
      errorTitle: 'Payment Failed',
      errorBody: 'Something went wrong while processing your payment. Please try again.',
      close: 'Close',
    },
  },
  didYouKnow: {
    title: 'Did you know?',
    body: 'Jupilit blends high-quality classic stories with educational games, turning screen time into joyful learning time.',
  },
  potential: {
    title: 'Build their imagination and creativity',
    subtitle:
      'Anytime, anywhere access to more than 10,000 curated stories for children, interactive games and quizzes.',
    stats: [
      { value: '7–15', label: 'Age range' },
      { value: '10', label: 'Stories/day (Premium)' },
      { value: '3+', label: 'Educational games' },
      { value: '100%', label: 'Ad-free (Premium)' },
    ],
  },
  features: {
    eyebrow: 'Children’s Favorite Reading App',
    title: 'Thousands of world-classic stories, in one click',
    subtitle: 'From thousands of exciting stories to games – it’s all in Jupilit.',
    items: [
      { emoji: '📚', title: 'Curated Classic Stories', desc: 'Quality reading for 3 age groups: 7–9, 10–12, and 13–15.' },
      { emoji: '🎮', title: 'Interactive Games', desc: 'Games that challenge children’s decision making, problem solving and motor skills.' },
      { emoji: '🧠', title: 'Learning Quizzes', desc: 'Test reading comprehension and earn reward points (Premium).' },
      { emoji: '📈', title: 'Reading Milestones', desc: 'Parents can easily track their children’s reading progress anytime.' },
      { emoji: '🏆', title: 'Achievements', desc: 'Earn reading awards – even faster on Premium.' },
      { emoji: '🔒', title: 'Safe for Kids', desc: 'Story content carefully curated for children according to their age groups.' },
    ],
  },
  fun: {
    title: 'Fun ways to learn',
    subtitle: 'Boost reading skills with favorite stories, quizzes, points, and achievements.',
    bullets: ['Stories according to age', 'Learning quizzes', 'Educational games', 'Safe & kid-friendly'],
  },
  social: {
    headline: 'Parents love Jupilit!',
    rating: '4.7 ★',
    reviews: 'from hundreds of reviews',
    testimonials: [
      { quote: 'My child now reads every day. The games keep her excited!', name: 'Sari, Jakarta' },
      { quote: 'High-quality, safe classic stories for kids. Highly recommended.', name: 'Budi, Surabaya' },
      { quote: 'The quizzes and achievements keep my son motivated to learn.', name: 'Rina, Bandung' },
    ],
  },
  classroom: {
    eyebrow: 'Jupilit in the classroom',
    title: 'Jupilit for Schools',
    body: 'Used by teachers and students to grow a love of reading in class. Jupilit helps expand access to quality reading for kids everywhere.',
    cta: 'Educators, learn more',
  },
  footer: {
    tagline: 'Where classic reading meets fun games — turning passive screen time into a child’s reading adventure.',
    columns: [
      {
        heading: 'Jupilit',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Features', href: '/#features' },
          { label: 'Pricing', href: '/#pricing' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About Us', href: '/#features' },
          { label: 'Login', href: '/login' },
        ],
      },
      {
        heading: 'Legal',
        links: [
          { label: 'Terms & Conditions', href: '/terms' },
          { label: 'Privacy Policy', href: '/terms#data' },
        ],
      },
    ],
    contactHeading: 'Contact Us',
    download: 'Download Jupilit',
    rights: `© ${new Date().getFullYear()} ${COMPANY.legalName}. All rights reserved.`,
  },
  login: {
    title: 'Existing members, please log in here.',
    emailLabel: 'Member Email',
    emailError: 'Please enter an email address.',
    passwordLabel: 'Password',
    forgot: 'Forgot your password?',
    cta: 'Log In',
    notMember: 'Not a Member Yet?',
    learnMore: 'Learn More',
  },
};

export const getLandingContent = (lang: Lang): Content => (lang === 'id' ? ID : EN);
