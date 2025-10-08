import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {
      // Common
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.reset': 'Reset',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.create': 'Create',
      'common.update': 'Update',
      'common.actions': 'Actions',
      'common.status': 'Status',
      'common.role': 'Role',
      'common.source': 'Source',

      // Navigation
      'nav.dashboard': 'Dashboard',
      'nav.users': 'Users',
      'nav.stories': 'Stories',
      'nav.announcements': 'Announcements',

      // Dashboard
      'dashboard.welcome': 'Hi, Welcome back',
      'dashboard.totalUsers': 'Total Users',
      'dashboard.totalStories': 'Total Stories',
      'dashboard.premiumUsers': 'Premium Users',
      'dashboard.announcements': 'Announcements',
      'dashboard.userStatistics': 'User Statistics',
      'dashboard.overviewOfAllUsers': 'Overview of all users',
      'dashboard.activeUsers': 'Active Users',
      'dashboard.newThisMonth': 'New This Month',
      'dashboard.byAgeGroup': 'By Age Group',
      'dashboard.userSource': 'User Source',
      'dashboard.adminCreated': 'Admin Created',
      'dashboard.appRegistered': 'App Registered',

      // Users
      'users.title': 'Users Management',
      'users.newUser': 'New User',
      'users.searchUser': 'Search user...',
      'users.allRoles': 'All Roles',
      'users.allStatuses': 'All Statuses',
      'users.allSources': 'All Sources',
      'users.admin': 'Admin',
      'users.user': 'User',
      'users.active': 'Active',
      'users.inactive': 'Inactive',
      'users.suspended': 'Suspended',
      'users.adminSource': 'Admin',
      'users.appSource': 'App',
      'users.name': 'Name',
      'users.email': 'Email',
      'users.createdAt': 'Created At',
      'users.selected': 'selected',

      // Stories
      'stories.title': 'Stories Management',
      'stories.newStory': 'New Story',
      'stories.searchStories': 'Search stories...',
      'stories.allCategories': 'All Categories',
      'stories.allAges': 'All Ages',
      'stories.allAccess': 'All Access',
      'stories.allStatus': 'All Status',
      'stories.category': 'Category',
      'stories.ageGroup': 'Age Group',
      'stories.access': 'Access',
      'stories.storyTitle': 'Title',
      'stories.author': 'Author',

      // Announcements
      'announcements.title': 'Announcements Management',
      'announcements.newAnnouncement': 'New Announcement',
      'announcements.searchAnnouncements': 'Search announcements...',
      'announcements.all': 'All',
      'announcements.scheduled': 'Scheduled',
      'announcements.expired': 'Expired',
    },
  },
  id: {
    translation: {
      // Common
      'common.search': 'Cari',
      'common.filter': 'Saring',
      'common.reset': 'Setel Ulang',
      'common.delete': 'Hapus',
      'common.edit': 'Edit',
      'common.view': 'Lihat',
      'common.cancel': 'Batal',
      'common.save': 'Simpan',
      'common.create': 'Buat',
      'common.update': 'Perbarui',
      'common.actions': 'Aksi',
      'common.status': 'Status',
      'common.role': 'Peran',
      'common.source': 'Sumber',

      // Navigation
      'nav.dashboard': 'Dasbor',
      'nav.users': 'Pengguna',
      'nav.stories': 'Cerita',
      'nav.announcements': 'Pengumuman',

      // Dashboard
      'dashboard.welcome': 'Hai, Selamat datang kembali',
      'dashboard.totalUsers': 'Total Pengguna',
      'dashboard.totalStories': 'Total Cerita',
      'dashboard.premiumUsers': 'Pengguna Premium',
      'dashboard.announcements': 'Pengumuman',
      'dashboard.userStatistics': 'Statistik Pengguna',
      'dashboard.overviewOfAllUsers': 'Ringkasan semua pengguna',
      'dashboard.activeUsers': 'Pengguna Aktif',
      'dashboard.newThisMonth': 'Baru Bulan Ini',
      'dashboard.byAgeGroup': 'Berdasarkan Kelompok Usia',
      'dashboard.userSource': 'Sumber Pengguna',
      'dashboard.adminCreated': 'Dibuat Admin',
      'dashboard.appRegistered': 'Terdaftar Aplikasi',

      // Users
      'users.title': 'Manajemen Pengguna',
      'users.newUser': 'Pengguna Baru',
      'users.searchUser': 'Cari pengguna...',
      'users.allRoles': 'Semua Peran',
      'users.allStatuses': 'Semua Status',
      'users.allSources': 'Semua Sumber',
      'users.admin': 'Admin',
      'users.user': 'Pengguna',
      'users.active': 'Aktif',
      'users.inactive': 'Tidak Aktif',
      'users.suspended': 'Ditangguhkan',
      'users.adminSource': 'Admin',
      'users.appSource': 'Aplikasi',
      'users.name': 'Nama',
      'users.email': 'Email',
      'users.createdAt': 'Dibuat Pada',
      'users.selected': 'dipilih',

      // Stories
      'stories.title': 'Manajemen Cerita',
      'stories.newStory': 'Cerita Baru',
      'stories.searchStories': 'Cari cerita...',
      'stories.allCategories': 'Semua Kategori',
      'stories.allAges': 'Semua Usia',
      'stories.allAccess': 'Semua Akses',
      'stories.allStatus': 'Semua Status',
      'stories.category': 'Kategori',
      'stories.ageGroup': 'Kelompok Usia',
      'stories.access': 'Akses',
      'stories.storyTitle': 'Judul',
      'stories.author': 'Penulis',

      // Announcements
      'announcements.title': 'Manajemen Pengumuman',
      'announcements.newAnnouncement': 'Pengumuman Baru',
      'announcements.searchAnnouncements': 'Cari pengumuman...',
      'announcements.all': 'Semua',
      'announcements.scheduled': 'Terjadwal',
      'announcements.expired': 'Kedaluwarsa',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    lng: 'en', // Default language
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
