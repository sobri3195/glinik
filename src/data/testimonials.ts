export type Testimonial = {
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  { role: 'Mahasiswa S2', quote: 'Pendampingannya membantu saya memahami struktur tesis dan memperbaiki format naskah dengan lebih rapi.' },
  { role: 'Dokter Klinik', quote: 'Konsep website klinik dibuat jelas, profesional, dan mudah dipahami oleh pasien.' },
  { role: 'Owner UMKM', quote: 'Komunikasinya responsif dan solusi websitenya sesuai kebutuhan promosi bisnis saya.' },
  { role: 'Peneliti', quote: 'Bantuan analisis data dan visualisasi membuat laporan penelitian lebih terarah.' },
  { role: 'Admin Institusi', quote: 'Rancangan dashboard internalnya praktis dan membantu memetakan proses kerja harian.' },
];
