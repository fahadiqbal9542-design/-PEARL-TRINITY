import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolutionsSection } from './components/SolutionsSection';
import { AiEstimatorSection } from './components/AiEstimatorSection';
import { ApproachSection } from './components/ApproachSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MessageWidget } from './components/MessageWidget';
import { SolutionItem } from './types';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Custom Software Development');

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setIsConsultationOpen(true);
  };

  const handleSelectSolution = (solution: SolutionItem) => {
    setSelectedService(solution.title);
    setIsConsultationOpen(true);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-[#2400FF] selection:text-white">
      {/* Navbar */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigate={handleNavigate}
      />

      {/* Hero Section */}
      <Hero
        onOpenConsultation={() => handleOpenConsultation()}
        onExploreSolutions={() => handleNavigate('solutions')}
        onOpenEstimator={() => handleNavigate('estimator')}
      />

      {/* Solutions Section */}
      <SolutionsSection
        onSelectSolution={handleSelectSolution}
      />

      {/* AI Estimator Section */}
      <AiEstimatorSection />

      {/* Approach Section */}
      <ApproachSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Industries Section */}
      <IndustriesSection />

      {/* Footer */}
      <Footer
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigate={handleNavigate}
      />

      {/* Scroll To Top Button */}
      <ScrollToTop />

      {/* Floating Direct Message Widget (Positioned above WhatsApp button) */}
      <MessageWidget onOpenConsultation={() => handleOpenConsultation()} />

      {/* Floating WhatsApp Chat Button */}
      <WhatsAppButton />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}
