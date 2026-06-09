import { motion } from 'framer-motion';
import { HeartPulse, ShieldCheck } from 'lucide-react';

const features = ['Website dokter', 'Website klinik', 'Landing page layanan medis', 'Sistem booking pasien', 'Dashboard admin', 'Rekap pasien', 'Sistem antrean', 'Sistem laporan sederhana', 'Edukasi pasien online', 'Sistem keuangan sederhana'];

export default function MedicalSolutions() {
  return (
    <section id="kesehatan" className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-cyan-400/10 via-white/[0.03] to-emerald-400/10 p-6 md:p-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-2xl bg-cyan-300/10 p-4 text-cyan-200 ring-1 ring-cyan-300/20"><HeartPulse className="h-8 w-8" /></div>
            <h2 className="text-3xl font-black text-white md:text-5xl">Solusi Digital untuk Dokter, Klinik, dan Layanan Kesehatan</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">Bangun sistem kesehatan yang lebih rapi, modern, dan mudah digunakan untuk meningkatkan kepercayaan pasien dan efisiensi operasional.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy-950/45 p-4 text-slate-200 backdrop-blur-xl">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
                <span className="font-bold">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
