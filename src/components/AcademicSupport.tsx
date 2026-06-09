import { motion } from 'framer-motion';
import { AlertTriangle, Check } from 'lucide-react';

const features = ['Konsultasi judul', 'Research gap', 'Kerangka proposal', 'Metodologi penelitian', 'Editing akademik', 'Proofreading', 'Sitasi dan daftar pustaka', 'Formatting template kampus/jurnal', 'Analisis statistik', 'Visualisasi data', 'Persiapan artikel jurnal', 'Parafrase etis'];

export default function AcademicSupport() {
  return (
    <section id="akademik" className="section-padding px-4 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">Academic Support</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Pendampingan Akademik yang Legal, Etis, dan Terarah</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Glinik membantu proses akademik Anda melalui konsultasi, editing, proofreading, formatting, analisis data, dan pendampingan metodologi. Kami tidak menggantikan tanggung jawab akademik pengguna, tetapi membantu meningkatkan kualitas, struktur, dan pemahaman naskah.
          </p>
          <div className="mt-6 rounded-3xl border border-amber-300/25 bg-amber-300/10 p-5 text-amber-100">
            <div className="flex gap-3">
              <AlertTriangle className="mt-1 h-5 w-5 shrink-0" />
              <p className="font-semibold">Glinik tidak mendukung plagiarisme, manipulasi data, atau pelanggaran integritas akademik.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="glass-card rounded-3xl p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-slate-200">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300"><Check className="h-4 w-4" /></span>
                <span className="font-semibold">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
