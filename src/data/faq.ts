export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: 'Apakah Glinik mengerjakan skripsi atau tesis sepenuhnya?',
    answer: 'Tidak. Glinik menyediakan pendampingan, konsultasi, editing, proofreading, formatting, analisis data, dan bimbingan metodologi secara etis. Tanggung jawab akademik tetap berada pada pengguna.',
  },
  {
    question: 'Apakah bisa membuat website klinik?',
    answer: 'Bisa. Glinik dapat membantu membuat website dokter, website klinik, sistem booking, dashboard admin, dan sistem informasi sederhana.',
  },
  {
    question: 'Apakah website ini memakai backend?',
    answer: 'Landing page ini tidak memakai backend. Semua konten menggunakan data statis lokal dan CTA diarahkan ke WhatsApp atau email.',
  },
  {
    question: 'Apakah bisa custom aplikasi?',
    answer: 'Bisa. Kebutuhan akan dianalisis terlebih dahulu, lalu dibuatkan rancangan fitur dan alur sistem.',
  },
  {
    question: 'Apakah data klien aman?',
    answer: 'Ya. Privasi dokumen, data, dan kebutuhan klien menjadi prioritas.',
  },
  {
    question: 'Apakah bisa revisi?',
    answer: 'Bisa. Revisi dilakukan sesuai ruang lingkup dan paket layanan yang disepakati.',
  },
];
