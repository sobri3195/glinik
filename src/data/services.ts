import { BarChart3, Code2, GraduationCap, HeartPulse, MonitorCog, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: 'Website Development',
    description: 'Pembuatan landing page, company profile, dashboard admin, sistem informasi, dan website profesional.',
    icon: Code2,
  },
  {
    title: 'Mobile Apps',
    description: 'Pengembangan aplikasi mobile untuk bisnis, pendidikan, klinik, komunitas, dan layanan digital.',
    icon: Smartphone,
  },
  {
    title: 'Desktop Software',
    description: 'Software desktop untuk laporan, administrasi, input data, inventaris, kasir, dan sistem internal.',
    icon: MonitorCog,
  },
  {
    title: 'Medical & Clinic System',
    description: 'Sistem digital untuk dokter, klinik, appointment pasien, dashboard admin, dan layanan kesehatan.',
    icon: HeartPulse,
  },
  {
    title: 'Academic Support',
    description: 'Pendampingan skripsi, tesis, disertasi, artikel ilmiah, tugas kuliah, editing, proofreading, dan formatting.',
    icon: GraduationCap,
  },
  {
    title: 'Data Analysis',
    description: 'Olah data, statistik, visualisasi grafik, tabel penelitian, interpretasi hasil, dan laporan analisis.',
    icon: BarChart3,
  },
];
