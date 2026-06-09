export type PortfolioItem = {
  title: string;
  category: 'Website' | 'Medical' | 'Academic' | 'Software' | 'Dashboard';
  description: string;
};

export const portfolioItems: PortfolioItem[] = [
  { title: 'Website Klinik Modern', category: 'Medical', description: 'Company profile klinik dengan halaman layanan, dokter, dan CTA appointment.' },
  { title: 'Dashboard Appointment Pasien', category: 'Dashboard', description: 'Mockup alur booking, status kunjungan, dan rekap jadwal pasien.' },
  { title: 'Landing Page Dokter Spesialis', category: 'Website', description: 'Landing page personal branding dokter dengan edukasi pasien online.' },
  { title: 'Sistem Laporan Internal', category: 'Software', description: 'Alur input, rekap, export, dan pelaporan operasional sederhana.' },
  { title: 'Aplikasi Manajemen Tugas', category: 'Software', description: 'Rancangan aplikasi produktivitas untuk tim, kampus, atau komunitas.' },
  { title: 'Dashboard Analisis Data', category: 'Dashboard', description: 'Visualisasi grafik, tabel ringkasan, dan interpretasi hasil analisis.' },
  { title: 'Template Artikel Ilmiah', category: 'Academic', description: 'Formatting naskah, struktur artikel, sitasi, dan daftar pustaka.' },
  { title: 'Website Company Profile', category: 'Website', description: 'Website bisnis modern untuk UMKM, institusi, dan layanan profesional.' },
];
