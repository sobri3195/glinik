import AcademicSupport from './components/AcademicSupport';
import Benefits from './components/Benefits';
import ContactCTA from './components/ContactCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MedicalSolutions from './components/MedicalSolutions';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import TrustBadges from './components/TrustBadges';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-navy-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <Services />
        <AcademicSupport />
        <MedicalSolutions />
        <Benefits />
        <Process />
        <Pricing />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
