import { motion } from 'framer-motion';

const steps = ['Konsultasi kebutuhan', 'Analisis masalah', 'Rancangan solusi', 'Pengembangan atau pendampingan', 'Revisi dan finalisasi', 'Support lanjutan'];

export default function Process() {
  return (
    <section className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">Workflow</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Proses Kerja yang Jelas</h2>
        </motion.div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="glass-card relative overflow-hidden rounded-3xl p-6">
              <span className="absolute right-5 top-4 text-6xl font-black text-white/[0.04]">0{index + 1}</span>
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 font-black text-navy-950">{index + 1}</div>
              <h3 className="text-xl font-black text-white">{step}</h3>
              <p className="mt-3 leading-7 text-slate-400">Setiap tahap disepakati secara transparan agar hasil tetap rapi, realistis, dan sesuai kebutuhan.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
