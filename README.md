# Glinik Landing Page

Landing page profesional untuk **Glinik**: digital solution, medical system, development service, dan pendampingan akademik legal serta etis.

## Struktur Folder

```txt
src/
  components/
    Navbar.tsx
    Hero.tsx
    TrustBadges.tsx
    Services.tsx
    AcademicSupport.tsx
    MedicalSolutions.tsx
    Benefits.tsx
    Process.tsx
    Pricing.tsx
    Portfolio.tsx
    Testimonials.tsx
    FAQ.tsx
    ContactCTA.tsx
    Footer.tsx
  data/
    services.ts
    faq.ts
    portfolio.ts
    testimonials.ts
    pricing.ts
  App.tsx
  main.tsx
  index.css
```

## Dependency Utama

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

## Menjalankan Lokal

```bash
npm install
npm run dev
npm run build
```

## Deploy ke Vercel

1. Push repository ke GitHub/GitLab/Bitbucket.
2. Buka Vercel dan pilih **Add New Project**.
3. Import repository Glinik.
4. Gunakan konfigurasi default Vite:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Klik **Deploy**.

Landing page ini tidak membutuhkan backend, database, API server, login, atau autentikasi. Semua konten memakai static array lokal dan CTA diarahkan ke WhatsApp serta email.

## Disclaimer Etis

Layanan akademik Glinik bersifat pendampingan, konsultasi, editing, proofreading, formatting, dan edukasi. Glinik tidak mendukung plagiarisme, manipulasi data, atau pelanggaran integritas akademik.
