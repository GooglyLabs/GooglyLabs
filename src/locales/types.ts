import type { LocaleCode } from '../config/seoConfig';
import type { PortfolioCategory } from '../data/content';

export interface LocalizedFaqItem {
  question: string;
  answer: string;
}

export interface LocalizedServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  deliverables: string[];
  idealFor: string;
}

export interface LocalizedProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  categoryLabel: string;
  conceptLabel: string;
  summary: string;
  detailedOverview: string;
  imageAlt: string;
  highlights: string[];
  idealUseCase: string;
  focusArea: string;
  recommendedService: string;
}

export interface LocalizedPricingPackage {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  serviceMatch: string;
  budgetMatch: string;
}

export interface LocaleDictionary {
  locale: LocaleCode;
  seo: {
    title: string;
    description: string;
    ogImageAlt: string;
    breadcrumbHome: string;
    breadcrumbLocale: string;
    appDescription: string;
  };
  nav: {
    home: string;
    services: string;
    work: string;
    process: string;
    pricing: string;
    faq: string;
    about: string;
    contact: string;
    letsTalk: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    disciplines: string[];
    crystalAriaLabel: string;
  };
  intro: {
    kicker: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    pillars: Array<{ title: string; description: string }>;
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    learnMore: string;
    scopeLabel: string;
    deliverablesLabel: string;
    idealFitLabel: string;
    closeLabel: string;
    inquireCta: string;
    items: LocalizedServiceItem[];
  };
  portfolio: {
    kicker: string;
    heading: string;
    subtitle: string;
    allLabel: string;
    categories: Record<Exclude<PortfolioCategory, 'All'>, string>;
    viewConcept: string;
    backToConcepts: string;
    selectAndInquire: string;
    featuresLabel: string;
    idealUseCaseLabel: string;
    items: LocalizedProjectItem[];
  };
  whyUs: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: Array<{ id: string; title: string; description: string }>;
  };
  process: {
    kicker: string;
    heading: string;
    subtitle: string;
    steps: Array<{ step: string; title: string; description: string; detail: string }>;
  };
  pricing: {
    kicker: string;
    heading: string;
    subtitle: string;
    startingAt: string;
    choosePlan: string;
    footnote: string;
    packages: LocalizedPricingPackage[];
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    body: string;
    imageAlt: string;
    pillars: Array<{ title: string; description: string }>;
    cta: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: LocalizedFaqItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    whatsappLabel: string;
    emailLabel: string;
    whatNextTitle: string;
    whatNextBody: string;
    toastSaved: string;
    successTitle: string;
    successBody: string;
    openWhatsapp: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailFieldLabel: string;
    emailFieldPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    businessLabel: string;
    businessOptional: string;
    businessPlaceholder: string;
    serviceLabel: string;
    budgetLabel: string;
    referenceLabel: string;
    referenceOptional: string;
    referenceNone: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitIdle: string;
    submitSending: string;
    helperNote: string;
    customServiceOption: string;
    validationSummary: string;
    errName: string;
    errEmailRequired: string;
    errEmailInvalid: string;
    errPhoneRequired: string;
    errPhoneInvalid: string;
    errService: string;
    errDetails: string;
    errFallback: string;
    errNetwork: string;
  };
  footer: {
    tagline: string;
    summary: string;
    quickLinksTitle: string;
    servicesTitle: string;
    connectTitle: string;
    languagesTitle: string;
    startInquiry: string;
    copyright: string;
  };
}
