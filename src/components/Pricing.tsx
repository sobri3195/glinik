import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { pricingPlans } from '../data/pricing';

const whatsappLink = 'https://wa.me/6281234567890?text=Halo%20Glinik%2C%20saya%20ingin%20konsultasi';

export default function Pricing() {
  return (
    <section className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Paket Fleksibel</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Pilih Paket Sesuai Kebutuhan</h2>
        </motion.div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.article key={plan.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className={`rounded-3xl p-6 ${plan.highlighted ? 'border border-cyan-300/40 bg-cyan-300/10 shadow-glow' : 'glass-card'}`}>
              {plan.highlighted && <span className="mb-4 inline-flex rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-navy-950">Rekomendasi</span>}
              <h3 className="text-2xl font-black text-white">{plan.name}</h3>
              <p className="mt-2 text-lg font-black text-cyan-200">{plan.label}</p>
              <p className="mt-4 min-h-20 leading-7 text-slate-300">{plan.description}</p>
              <div className="my-6 h-px bg-white/10" />
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-slate-200"><Check className="h-5 w-5 text-emerald-300" /> {feature}</li>
                ))}
              </ul>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="cta-glow mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-5 py-3 font-black text-white hover:bg-cyan-300/15">
                <MessageCircle className="h-5 w-5" /> Konsultasi Paket
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
