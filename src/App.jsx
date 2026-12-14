import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/MotionPrimitives';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusinessChallenges from './components/BusinessChallenges';
import BusinessOutcomes from './components/BusinessOutcomes';
import Services from './components/Services';
import BrandStatement from './components/BrandStatement';
import Approach from './components/Approach';
import About from './components/About';
import FreeResource from './components/FreeResource';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [selectedService, setSelectedService] = useState('strategy-finance');
  const [legalModal, setLegalModal] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content">
        <Hero />
        <BusinessChallenges />
        <BusinessOutcomes />
        <Services onSelectService={setSelectedService} />
        <BrandStatement />
        <Approach />
        <About />
        <FreeResource onOpenPrivacy={() => setLegalModal('privacy')} />
        <FAQ />
        <Contact
          selectedService={selectedService}
          onOpenPrivacy={() => setLegalModal('privacy')}
        />
      </main>
      <Footer
        onOpenLegal={(type) => setLegalModal(type)}
        onSelectService={setSelectedService}
      />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      <WhatsAppButton />
    </MotionConfig>
  );
}
