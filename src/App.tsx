import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { PageOverlay } from '@/components/PageOverlay';
import { CookieConsent } from '@/components/CookieConsent';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { NewsletterCTA } from '@/sections/NewsletterCTA';
import { Services } from '@/sections/Services';
import { Portfolio } from '@/sections/Portfolio';
import { Testimonials } from '@/sections/Testimonials';
import { CTA } from '@/sections/CTA';
import { Footer } from '@/sections/Footer';
import { usePageLoad } from '@/hooks/usePageLoad';
import { Blog } from '@/pages/Blog';
import { About as AboutPage } from '@/pages/About';
import { Gallery } from '@/pages/Gallery';

function HomePage() {
  const { showOverlay } = usePageLoad(500);

  return (
    <div className="min-h-screen bg-white">
      {/* Page Load Overlay */}
      <PageOverlay isVisible={showOverlay} />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <NewsletterCTA />
        <Services />
        <Portfolio />
        <Testimonials />
        <CTA />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Cookie Consent */}
      <CookieConsent />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/o-mne" element={<AboutPage />} />
        <Route path="/galerie" element={<Gallery />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
