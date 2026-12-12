import { useEffect, useState } from 'react';
import {
  getLocaleConfig,
  resolveLocaleFromPath,
  type LocaleCode,
} from './config/seoConfig';
import { getDictionary } from './locales';
import type { LocalizedPricingPackage, LocalizedProjectItem } from './locales/types';
import { syncClientDocumentSeo } from './lib/seoSchema';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { About } from './components/About';
import { Faq } from './components/Faq';
import { Contact, type InquiryPrefill } from './components/Contact';
import { Footer } from './components/Footer';

interface AppProps {
  initialLocale?: LocaleCode;
}

export default function App({ initialLocale }: AppProps) {
  const [locale, setLocale] = useState<LocaleCode>(() => {
    if (initialLocale) return initialLocale;
    if (typeof window !== 'undefined') {
      return resolveLocaleFromPath(window.location.pathname);
    }
    return 'en';
  });
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | undefined>(undefined);

  const dict = getDictionary(locale);
  const localeConfig = getLocaleConfig(locale);

  useEffect(() => {
    syncClientDocumentSeo(locale, dict);
  }, [locale, dict]);

  useEffect(() => {
    const handlePopState = () => {
      setLocale(resolveLocaleFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLocaleChange = (nextLocale: LocaleCode) => {
    if (nextLocale === locale) return;
    const nextConfig = getLocaleConfig(nextLocale);
    setLocale(nextLocale);

    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextConfig.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestService = (canonicalServiceLabel: string) => {
    setInquiryPrefill({
      service: canonicalServiceLabel,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  const handleSelectConcept = (project: LocalizedProjectItem) => {
    setInquiryPrefill({
      service: project.recommendedService,
      referenceProject: project.id,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  const handleChoosePlan = (pkg: LocalizedPricingPackage) => {
    setInquiryPrefill({
      service: pkg.serviceMatch,
      budget: pkg.budgetMatch,
      token: Date.now(),
    });
    scrollToSection('contact');
  };

  return (
    <div
      dir={localeConfig.dir}
      lang={localeConfig.htmlLang}
      className="min-h-screen bg-white text-[#111827]"
      style={localeConfig.fontFamilyCss ? { fontFamily: localeConfig.fontFamilyCss } : undefined}
    >
      <Navbar
        locale={locale}
        navCopy={dict.nav}
        onNavigate={scrollToSection}
        onLocaleChange={handleLocaleChange}
      />

      <main>
        <Hero
          copy={dict.hero}
          onStartProject={() => scrollToSection('contact')}
          onExploreWork={() => scrollToSection('work')}
        />
        <Introduction copy={dict.intro} />
        <Services copy={dict.services} onSelectService={handleRequestService} />
        <Portfolio copy={dict.portfolio} onSelectConcept={handleSelectConcept} />
        <WhyChooseUs copy={dict.whyUs} />
        <Process copy={dict.process} />
        <Pricing copy={dict.pricing} onChoosePlan={handleChoosePlan} />
        <About copy={dict.about} onContactClick={() => scrollToSection('contact')} />
        <Faq copy={dict.faq} />
        <Contact
          copy={dict.contact}
          servicesCopy={dict.services}
          portfolioCopy={dict.portfolio}
          prefill={inquiryPrefill}
        />
      </main>

      <Footer
        locale={locale}
        navCopy={dict.nav}
        servicesCopy={dict.services}
        copy={dict.footer}
        onSelectService={handleRequestService}
        onLocaleChange={handleLocaleChange}
      />
    </div>
  );
}
