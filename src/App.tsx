import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Team } from './components/Team';
import { Sponsor } from './components/Sponsor';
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
          <Team />
          <Sponsor />
        </main>
        <Footer />
        <FloatingSponsorCTA />
      </div>
    </LanguageProvider>
  );
}