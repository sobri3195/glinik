export type PricingPlan = {
  name: string;
  label: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    label: 'Mulai dari konsultasi',
    description: 'Untuk landing page sederhana, editing ringan, konsultasi awal, dan tugas kecil.',
    features: ['Diskusi kebutuhan', 'Ruang lingkup sederhana', 'Revisi sesuai kesepakatan'],
  },
  {
    name: 'Professional',
    label: 'Mulai dari konsultasi',
    description: 'Untuk website bisnis, sistem klinik sederhana, analisis data, dan pendampingan akademik intensif.',
    features: ['Rancangan solusi', 'Pendampingan terarah', 'Prioritas komunikasi'],
    highlighted: true,
  },
  {
    name: 'Custom Project',
    label: 'Mulai dari konsultasi',
    description: 'Untuk aplikasi, software desktop, dashboard, sistem informasi kompleks, dan kebutuhan institusi.',
    features: ['Analisis fitur', 'Timeline custom', 'Support lanjutan'],
  },
];
