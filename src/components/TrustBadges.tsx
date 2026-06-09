import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const badges = ['Profesional', 'Cepat & Responsif', 'Privasi Terjaga', 'Legal & Etis', 'Custom Sesuai Kebutuhan', 'Siap Online'];

export default function TrustBadges() {
  return (
    <section className="px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
      >
        {badges.map((badge) => (
          <div key={badge} className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-bold text-emerald-100">
            <CheckCircle2 className="h-4 w-4" /> {badge}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
