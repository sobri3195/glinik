import { motion } from 'framer-motion';
import { services } from '../data/services';

export default function Services() {
  return (
    <section id="layanan" className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Development Service</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Layanan Utama Glinik</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">Solusi digital dan professional assistance yang dirancang untuk individu, bisnis, klinik, pendidikan, UMKM, dan institusi.</p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="glass-card group rounded-3xl p-6 transition duration-300 hover:border-cyan-300/35 hover:shadow-glow"
              >
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 text-cyan-200 ring-1 ring-white/10">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-black text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
