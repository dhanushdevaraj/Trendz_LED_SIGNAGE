import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import CustomersAndSuggestionsSection from './components/CustomersAndSuggestionsSection';
import WhyChooseSection from './components/WhyChooseSection';
import ContactAndHoursSection from './components/ContactAndHoursSection';
import Footer from './components/Footer';
import FloatingQuickActions from './components/FloatingQuickActions';

function TrendzContent() {
  const { t, language } = useLanguage();
  const [preselectedService, setPreselectedService] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceId) => {
    setPreselectedService(serviceId);
    setPrefilledNote('');
    scrollToContact();
  };

  const handleEnquireProject = (projectTitle) => {
    setPreselectedService('custom-signage-designs');
    setPrefilledNote(
      language === 'ta'
        ? `"${projectTitle}" போன்ற வடிவமைப்பு எங்கள் கடைக்குத் தேவை.`
        : `I would like a quote for a design similar to "${projectTitle}".`
    );
    scrollToContact();
  };

  const handleAdviceClick = () => {
    setPreselectedService('custom-signage-designs');
    setPrefilledNote(
      language === 'ta'
        ? 'எங்கள் கடைக்கு எந்த வகை LED அல்லது 3D பலகை சிறந்தது என ஆலோசனை தேவை.'
        : 'Looking for design suggestions on the best LED or 3D signboard for my shop.'
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white">
      <Navbar onQuoteClick={scrollToContact} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection onEnquireProject={handleEnquireProject} />
        <CustomersAndSuggestionsSection onAdviceClick={handleAdviceClick} />
        <WhyChooseSection />
        <ContactAndHoursSection
          preselectedService={preselectedService}
          prefilledNote={prefilledNote}
        />
      </main>
      <Footer onSelectService={handleSelectService} />
      <FloatingQuickActions />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <TrendzContent />
    </LanguageProvider>
  );
}
