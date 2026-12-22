import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { BrandPromise } from './components/BrandPromise';
import { Categories } from './components/Categories';
import { PartnershipTiers } from './components/PartnershipTiers';
import { Team } from './components/Team';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';
import { FloatingSponsorCTA } from './components/FloatingSponsorCTA';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-navy text-primary">
        <Navbar />
        <main>
          <Hero />
          <About />
          <BrandPromise />
          <Categories />
          <PartnershipTiers />
          <Team />
          <ClosingCta />
        </main>
        <Footer />
        <FloatingSponsorCTA />
      </div>
    </LanguageProvider>
  );
}