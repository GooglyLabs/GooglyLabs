import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { About } from './components/About';
import { Contact, type InquiryPrefill } from './components/Contact';
import { Footer } from './components/Footer';
import type { DemoProjectItem, PricingPackage } from './data/content';

export default function App() {
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | undefined>(undefined);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestService = (serviceLabel: string) => {
    setInquiryPrefill({
      service: serviceLabel,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  const handleSelectConcept = (project: DemoProjectItem) => {
    setInquiryPrefill({
      service: project.recommendedService,
      referenceProject: project.title,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  const handleChoosePlan = (pkg: PricingPackage) => {
    setInquiryPrefill({
      service: pkg.serviceMatch,
      budget: pkg.budgetMatch,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero
          onStartProject={() => scrollToSection('contact')}
          onExploreWork={() => scrollToSection('work')}
        />
        <Introduction />
        <Services onSelectService={handleRequestService} />
        <Portfolio onSelectConcept={handleSelectConcept} />
        <WhyChooseUs />
        <Process />
        <Pricing onChoosePlan={handleChoosePlan} />
        <About onContactClick={() => scrollToSection('contact')} />
        <Contact prefill={inquiryPrefill} />
      </main>

      <Footer onSelectService={handleRequestService} />
    </div>
  );
}
