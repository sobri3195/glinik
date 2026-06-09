const services = ['Website Development', 'Mobile Apps', 'Desktop Software', 'Medical System', 'Academic Support', 'Data Analysis'];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-lg font-black text-navy-950">G</div>
            <div>
              <p className="text-lg font-black text-white">Glinik</p>
              <p className="text-xs font-medium text-slate-400">Digital & Academic Support</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl leading-7 text-slate-400">Platform layanan profesional untuk pengembangan website, aplikasi, software desktop, sistem klinik, konsultasi digital, dan pendampingan akademik yang legal serta etis.</p>
          <p className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">Layanan akademik Glinik bersifat pendampingan, konsultasi, editing, proofreading, formatting, dan edukasi. Glinik tidak mendukung plagiarisme, manipulasi data, atau pelanggaran integritas akademik.</p>
        </div>
        <div>
          <h3 className="font-black text-white">Menu Layanan</h3>
          <ul className="mt-4 space-y-3 text-slate-400">
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-black text-white">Kontak</h3>
          <ul className="mt-4 space-y-3 text-slate-400">
            <li><a className="hover:text-cyan-200" href="mailto:glinik@example.com">glinik@example.com</a></li>
            <li><a className="hover:text-cyan-200" href="https://wa.me/6281234567890?text=Halo%20Glinik%2C%20saya%20ingin%20konsultasi" target="_blank" rel="noreferrer">WhatsApp Glinik</a></li>
            <li>Tanpa backend, database, atau login.</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-500">© {new Date().getFullYear()} Glinik. All rights reserved.</div>
    </footer>
  );
}
