import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const whatsappLink = 'https://wa.me/6281234567890?text=Halo%20Glinik%2C%20saya%20ingin%20konsultasi';
const dashboardItems = ['Medical System', 'Academic Support', 'Website Development', 'Mobile Apps'];

export default function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden px-4 pb-20 pt-32 md:px-6 md:pb-28 md:pt-40">
      <div className="absolute left-[-12rem] top-20 h-80 w-80 animate-blob rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute right-[-10rem] top-28 h-96 w-96 animate-blob rounded-full bg-emerald-400/20 blur-3xl [animation-delay:2s]" />
      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 animate-blob rounded-full bg-blue-500/10 blur-3xl [animation-delay:4s]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <Sparkles className="h-4 w-4 text-emerald-300" /> Website • Apps • Software • Medical System • Academic Support
          </div>
          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Solusi Digital, Kesehatan, dan Akademik dalam <span className="gradient-text">Satu Platform</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Glinik membantu Anda membangun website, aplikasi, software desktop, sistem klinik, serta memberikan pendampingan akademik profesional secara legal, etis, dan terarah.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-4 font-black text-navy-950">
              Konsultasi Sekarang <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#layanan" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:border-cyan-300/40 hover:bg-white/10">
              Lihat Layanan
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="relative"
        >
          <div className="glass-card rounded-3xl p-4 md:p-6">
            <div className="rounded-[1.5rem] border border-white/10 bg-navy-900/80 p-5 shadow-glow">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Project Status</p>
                  <h2 className="text-2xl font-black text-white">Glinik Control</h2>
                </div>
                <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-300">
                  <Layers className="h-6 w-6" />
                </div>
              </div>
              <div className="grid gap-4">
                {dashboardItems.map((item, index) => (
                  <motion.div
                    key={item}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                        <span className="font-bold text-slate-100">{item}</span>
                      </div>
                      <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">Active</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-800">
                      <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" style={{ width: `${86 - index * 9}%` }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
