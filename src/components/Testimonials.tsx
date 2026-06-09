import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Testimonial</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Kesan Klien Glinik</h2>
        </motion.div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {testimonials.map((testimonial, index) => (
            <motion.article key={testimonial.role} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="glass-card rounded-3xl p-5">
              <Quote className="mb-4 h-7 w-7 text-emerald-300" />
              <p className="leading-7 text-slate-300">“{testimonial.quote}”</p>
              <p className="mt-5 font-black text-white">{testimonial.role}</p>
              <p className="text-sm text-slate-500">Identitas anonim</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
