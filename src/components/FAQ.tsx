import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../data/faq';

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section-padding px-4 md:px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">FAQ</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Pertanyaan Umum</h2>
        </motion.div>
        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = active === index;
            return (
              <motion.div key={item.question} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.04 }} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
                <button onClick={() => setActive(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-black text-white">
                  <span>{item.question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-cyan-300 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="px-5 pb-5 leading-8 text-slate-300">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
