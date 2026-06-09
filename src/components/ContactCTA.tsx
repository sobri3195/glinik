import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';

const whatsappLink = 'https://wa.me/6281234567890?text=Halo%20Glinik%2C%20saya%20ingin%20konsultasi';

export default function ContactCTA() {
  return (
    <section id="kontak" className="px-4 py-20 md:px-6 md:py-28">
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-400/20 via-navy-900 to-emerald-400/20 p-8 text-center shadow-glow md:p-14">
        <h2 className="text-3xl font-black text-white md:text-5xl">Siap Konsultasi Kebutuhan Anda?</h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">Diskusikan kebutuhan website, aplikasi, software, sistem klinik, atau pendampingan akademik bersama Glinik.</p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-4 font-black text-navy-950">
            <MessageCircle className="h-5 w-5" /> Chat WhatsApp
          </a>
          <a href="mailto:glinik@example.com" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-7 py-4 font-black text-white transition hover:border-cyan-300/40 hover:bg-white/15">
            <Mail className="h-5 w-5" /> Kirim Email
          </a>
        </div>
      </motion.div>
    </section>
  );
}
