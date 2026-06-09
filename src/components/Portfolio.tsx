import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioItems } from '../data/portfolio';

export default function Portfolio() {
  return (
    <section id="portofolio" className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">Portfolio</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Contoh Use Case</h2>
        </motion.div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {portfolioItems.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.03, y: -6 }} transition={{ duration: 0.45, delay: index * 0.04 }} className="group rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl hover:border-cyan-300/35 hover:shadow-glow">
              <div className="mb-6 h-32 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.26),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.9),rgba(6,78,59,0.28))] p-4">
                <div className="h-3 w-20 rounded-full bg-cyan-200/40" />
                <div className="mt-4 h-3 w-28 rounded-full bg-white/20" />
                <div className="mt-3 h-12 rounded-2xl bg-emerald-300/15" />
              </div>
              <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-black text-cyan-200">{item.category}</span>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="text-lg font-black text-white">{item.title}</h3>
                <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-cyan-300" />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
