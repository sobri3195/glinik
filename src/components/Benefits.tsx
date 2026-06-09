import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';

const benefits = ['Tampilan profesional', 'Bisa custom', 'Komunikasi fleksibel', 'Cocok untuk individu dan institusi', 'Privasi dokumen dijaga', 'Proses kerja terarah', 'Desain mobile friendly', 'Support revisi sesuai paket'];

export default function Benefits() {
  return (
    <section className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Keunggulan</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Mengapa Memilih Glinik?</h2>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div key={benefit} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.04 }} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:border-emerald-300/30 hover:bg-white/[0.07]">
              <BadgeCheck className="mb-4 h-7 w-7 text-emerald-300" />
              <p className="text-lg font-black text-white">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
