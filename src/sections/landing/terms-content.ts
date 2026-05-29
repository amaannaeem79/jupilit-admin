// ----------------------------------------------------------------------
// Official Terms & Conditions (Syarat dan Ketentuan Penggunaan).
// Source: Jupilit "Terms and Conditions" document. This is a binding legal
// contract — kept verbatim in Bahasa Indonesia (the governing language).
// To amend the legal text, edit here; the /terms page renders it directly.
// ----------------------------------------------------------------------

export type TermsBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: { label?: string; text: string }[] };

export type TermsSection = {
  id?: string;
  heading: string;
  blocks: TermsBlock[];
};

export const TERMS = {
  title: 'Syarat dan Ketentuan Penggunaan',
  updated: 'Terakhir Diperbarui: 1 Juli 2026',
  intro: [
    'Selamat datang di Jupilit ("Aplikasi"). Syarat dan Ketentuan ini ("Ketentuan") merupakan kontrak elektronik yang mengikat secara hukum antara Anda selaku pengguna ("Pengguna", "Anda", atau "Orang Tua/Wali") dan PT. Jupiter Digital Gemilang ("Perusahaan", "Kami") selaku pengelola Aplikasi.',
    'Aplikasi ini dirancang sebagai platform membaca cerita digital untuk anak-anak berusia 7 hingga 15 tahun ("Anak").',
    'Dengan mengklik "Setuju", "Daftar", "Beli", atau dengan melanjutkan akses ke Aplikasi ini, Anda menyatakan persetujuan tanpa syarat terhadap Ketentuan ini berdasarkan Pasal 18 UU ITE. Jika Anda tidak menyetujui Ketentuan ini, mohon untuk tidak melanjutkan pembelian atau penggunaan Aplikasi.',
  ],
  sections: [
    {
      heading: '1. Kapasitas Hukum, Pendampingan, dan Izin Orang Tua',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mengingat target pengguna Aplikasi ini adalah Anak di bawah umur (7-15 tahun), maka berdasarkan Pasal 1320 & 330 KUHPerdata serta ketentuan perlindungan anak dalam UU ITE No. 1/2024:',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Persyaratan Wali:',
              text: 'Transaksi pembelian, pendaftaran akun, dan persetujuan Ketentuan ini wajib dilakukan oleh orang tua atau wali hukum yang sah yang telah berusia minimal 18 tahun atau sudah menikah.',
            },
            {
              label: 'Tanggung Jawab Hukum:',
              text: 'Orang tua atau wali bertanggung jawab penuh secara hukum dan finansial atas seluruh aktivitas, pembelian konten, serta pengawasan Anak selama menggunakan Aplikasi ini.',
            },
          ],
        },
      ],
    },
    {
      heading: '2. Pembelian Digital dan Lisensi Penggunaan',
      blocks: [
        {
          type: 'list',
          items: [
            {
              label: 'Hak Lisensi:',
              text: 'Setelah pembayaran berhasil, Kami memberikan lisensi terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan dapat ditarik kembali kepada Anda untuk mengunduh dan menggunakan Aplikasi demi tujuan edukasi dan hiburan pribadi (non-komersial) Anak.',
            },
            {
              label: 'Harga dan Pajak:',
              text: 'Semua harga yang tertera di dalam Aplikasi menggunakan mata uang Rupiah (IDR). Harga tersebut sudah termasuk Pajak Pertambahan Nilai (PPN) digital yang berlaku di Indonesia, kecuali jika dinyatakan sebaliknya pada halaman pembayaran.',
            },
            {
              label: 'Keabsahan Transaksi:',
              text: 'Transaksi pembelian online dianggap sah, final, dan mengikat setelah pembayaran berhasil diverifikasi dan akses/konten cerita digital telah terbuka di Aplikasi.',
            },
          ],
        },
      ],
    },
    {
      heading: '3. Metode Pembayaran dan Keamanan Transaksi',
      blocks: [
        {
          type: 'list',
          items: [
            {
              label: 'Gerbang Pembayaran:',
              text: 'Seluruh transaksi diproses melalui mitra penyedia gerbang pembayaran (payment gateway) resmi yang berizin dari Bank Indonesia (BI) atau Otoritas Jasa Keuangan (OJK).',
            },
          ],
        },
      ],
    },
    {
      heading: '4. Kebijakan Pengembalian Dana (Refund) dan Hak Konsumen',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sesuai dengan UU No. 8/1999 tentang Perlindungan Konsumen:',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Akurasi Konten:',
              text: 'Kami menjamin bahwa deskripsi cerita, fitur, dan batasan umur yang tertera pada Aplikasi adalah akurat dan tidak menyesatkan.',
            },
            {
              label: 'Kebijakan Non-Refund:',
              text: 'Karena sifat produk digital yang langsung dapat diakses setelah dibeli, semua transaksi bersifat final dan tidak dapat diuangkan kembali (non-refundable).',
            },
          ],
        },
      ],
    },
    {
      heading: '5. Batasan Konten dan Penyalahgunaan Aplikasi',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pengguna (termasuk Anak) dilarang keras memanfaatkan Aplikasi ini untuk tindakan yang melanggar hukum di Indonesia (UU ITE No. 1/2024), seperti:',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Mencoba memodifikasi, meretas, menyalin, atau mendistribusikan ulang teks, ilustrasi, suara, atau aset digital di dalam cerita tanpa izin tertulis dari Perusahaan (Pelanggaran Hak Cipta).',
            },
          ],
        },
      ],
    },
    {
      id: 'data',
      heading: '6. Perlindungan Data Pribadi Anak',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kami berkomitmen penuh untuk melindungi privasi Anak Anda. Seluruh pengumpulan, pemrosesan, dan penyimpanan data pribadi (seperti nama, usia, atau riwayat membaca) dilakukan secara ketat mematuhi UU No. 27/2022 tentang Perlindungan Data Pribadi (UU PDP). Detil mengenai pengelolaan data ini dapat diakses secara transparan melalui Kebijakan Privasi Kami yang merupakan bagian tidak terpisahkan dari Ketentuan ini.',
        },
      ],
    },
    {
      heading: '7. Pembatasan Tanggung Jawab',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sejauh yang diizinkan oleh hukum yang berlaku di Indonesia, Perusahaan tidak bertanggung jawab atas:',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Gangguan psikologis atau dampak kesehatan mata pada Anak akibat durasi waktu layar (screen time) yang tidak diawasi atau diatur oleh Orang Tua.',
            },
            {
              text: 'Pembelian tidak sengaja yang dilakukan oleh Anak akibat kelalaian Orang Tua dalam menjaga kerahasiaan kata sandi, PIN, atau perangkat genggamnya.',
            },
          ],
        },
      ],
    },
    {
      heading: '8. Hukum yang Mengatur dan Penyelesaian Sengketa',
      blocks: [
        {
          type: 'list',
          items: [
            {
              label: 'Hukum yang Mengatur:',
              text: 'Berdasarkan Pasal 18A UU No. 1/2024, Ketentuan ini dan segala kontrak elektronik yang timbul darinya wajib tunduk pada dan ditafsirkan berdasarkan hukum Negara Republik Indonesia.',
            },
            {
              label: 'Musyawarah:',
              text: 'Segala perselisihan yang timbul dari penggunaan Aplikasi ini akan diselesaikan terlebih dahulu secara kekeluargaan melalui musyawarah untuk mufakat.',
            },
            {
              label: 'Domisili Hukum:',
              text: 'Jika penyelesaian secara kekeluargaan tidak tercapai dalam waktu 30 hari, maka sengketa akan diselesaikan melalui Pengadilan Negeri Jakarta Utara, atau melalui Badan Penyelesaian Sengketa Konsumen (BPSK) setempat.',
            },
          ],
        },
      ],
    },
    {
      heading: '9. Layanan Pengaduan Konsumen',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sesuai dengan regulasi Kementerian Komunikasi dan Digital serta UU Perlindungan Konsumen, jika Anda memiliki pertanyaan, kendala teknis, atau ingin mengajukan pengaduan, silakan hubungi saluran resmi Kami:',
        },
        {
          type: 'list',
          items: [
            { label: 'Nama Perusahaan:', text: 'PT. Jupiter Digital Gemilang' },
            { label: 'Email Dukungan:', text: 'halo@jupilit.com' },
            {
              label: 'Alamat Kantor:',
              text: 'Gold Coast Office, Eiffel Tower, Lantai 12 - E, Jalan Pantai Indah Kapuk RT 006 RW 002, Kamal Muara, Penjaringan, Kota Adm. Jakarta Utara, DKI Jakarta.',
            },
          ],
        },
      ],
    },
  ] as TermsSection[],
};
