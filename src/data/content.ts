export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  iconName: 'Building2' | 'ShoppingBag' | 'Rocket' | 'RefreshCw' | 'Layers' | 'ShieldCheck';
  deliverables: string[];
  idealFor: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Business Websites'
  | 'Coaching Websites'
  | 'E-commerce Websites'
  | 'Landing Pages';

export interface DemoProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  conceptLabel: string;
  summary: string;
  detailedOverview: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  idealUseCase: string;
  focusArea: string;
  recommendedService: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'MonitorSmartphone' | 'Compass' | 'Code2' | 'LifeBuoy';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface PricingPackage {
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

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-website',
    title: 'Business Website Development',
    shortDescription:
      'Structured, fast-loading company websites designed to build credibility, communicate your offering clearly, and generate qualified inquiries.',
    iconName: 'Building2',
    deliverables: [
      'Custom responsive page architecture',
      'Clear service pages and lead capture forms',
      'Technical SEO foundations and semantic markup',
      'Mobile, tablet, and desktop optimization',
    ],
    idealFor: 'Growing companies, consultancies, and service businesses establishing a strong digital home.',
  },
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website Development',
    shortDescription:
      'Clean online storefronts built for effortless product discovery, intuitive cart flows, and smooth checkout experiences across every device.',
    iconName: 'ShoppingBag',
    deliverables: [
      'Structured product catalog and category filtering',
      'Streamlined cart and checkout user journeys',
      'Mobile-first product galleries and clear pricing',
      'Performance optimization for fast catalog browsing',
    ],
    idealFor: 'Retail brands and direct-to-consumer sellers launching or upgrading their online store.',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    shortDescription:
      'Focused campaign and product launch pages engineered around a single clear message, strong visual hierarchy, and frictionless conversion.',
    iconName: 'Rocket',
    deliverables: [
      'Conversion-oriented section structure',
      'Clear calls-to-action and validated inquiry capture',
      'Lightweight assets for rapid first-paint speed',
      'Analytics-ready event and link structure',
    ],
    idealFor: 'Product launches, paid acquisition campaigns, and focused service promotions.',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    shortDescription:
      'Thoughtful modernization of outdated websites to improve visual clarity, mobile usability, accessibility, and frontend performance.',
    iconName: 'RefreshCw',
    deliverables: [
      'UX and layout audit of existing pages',
      'Modernized typography, spacing, and visual hierarchy',
      'Responsive rebuild with clean component code',
      'URL structure preservation and content migration',
    ],
    idealFor: 'Established businesses whose current website no longer reflects the quality of their work.',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription:
      'Intentional interface systems and user flows crafted to reduce friction, guide visitor attention, and make digital products intuitive to use.',
    iconName: 'Layers',
    deliverables: [
      'Information architecture and wireframing',
      'Accessible color contrast and typographic systems',
      'Reusable UI component specifications',
      'Interactive prototypes for stakeholder review',
    ],
    idealFor: 'Founders and teams shaping new web applications or refining existing user journeys.',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    shortDescription:
      'Ongoing updates, visual refinements, dependency care, and technical checks to keep your published website secure, fast, and dependable.',
    iconName: 'ShieldCheck',
    deliverables: [
      'Routine content and layout updates',
      'Browser and device compatibility verification',
      'Performance and broken-link audits',
      'Structured handover documentation and support',
    ],
    idealFor: 'Teams that want reliable post-launch care without managing technical upkeep alone.',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Business Websites',
  'Coaching Websites',
  'E-commerce Websites',
  'Landing Pages',
];

export const DEMO_PROJECTS: DemoProjectItem[] = [
  {
    id: 'demo-corporate-consulting',
    title: 'Vertex Advisory Concept',
    category: 'Business Websites',
    conceptLabel: 'Demo Project',
    summary:
      'A clean corporate consulting concept built around crisp service grids, clear capability narratives, and direct inquiry pathways.',
    detailedOverview:
      'Vertex Advisory is designed for multi-disciplinary consulting firms that need to communicate authority quickly. It pairs structured service pillars with clean editorial spacing, fast-loading responsive grids, and distraction-free inquiry pathways.',
    imageUrl: '/src/assets/images/demo_business_web_1796292085309.jpg',
    imageAlt: 'Demo mockup of a modern corporate advisory website displayed on a frameless desktop monitor',
    highlights: [
      'Responsive multi-column capability & advisory layout',
      'Speed-optimized static architecture with crisp typography',
      'Modular service cards and high-conversion consultation form',
    ],
    idealUseCase:
      'Consulting agencies, financial advisors, legal practices, and B2B service firms seeking executive credibility.',
    focusArea: 'Information Clarity & Corporate Credibility',
    recommendedService: 'Business Website Development',
  },
  {
    id: 'demo-executive-coaching',
    title: 'Elevate Leadership Studio',
    category: 'Coaching Websites',
    conceptLabel: 'Demo Project',
    summary:
      'A calm, editorial coaching platform concept combining personal positioning with a straightforward session scheduling experience.',
    detailedOverview:
      'Elevate Leadership Studio balances warm personal storytelling with practical conversion architecture. Prospective clients can explore coaching methodology, review available time slots across desktop and tablet, and reserve discovery sessions effortlessly.',
    imageUrl: '/src/assets/images/demo_coaching_web_1796292085673.jpg',
    imageAlt: 'Demo mockup of an executive coaching website shown across laptop and tablet screens',
    highlights: [
      'Responsive desktop & tablet session scheduling grid',
      'Editorial typography tailored for personal authority',
      'Clean program overview components with direct booking CTA',
    ],
    idealUseCase:
      'Executive coaches, career mentors, consultants, and boutique training studios offering 1-on-1 or cohort programs.',
    focusArea: 'Personal Authority & Frictionless Booking',
    recommendedService: 'Business Website Development',
  },
  {
    id: 'demo-minimal-ecommerce',
    title: 'Aura Home Goods Concept',
    category: 'E-commerce Websites',
    conceptLabel: 'Demo Project',
    summary:
      'A minimalist direct-to-consumer storefront concept emphasizing crisp product photography, clear variants, and an unobtrusive slide-over bag.',
    detailedOverview:
      'Aura Home Goods showcases how clean visual restraint boosts product appeal. Built with a responsive catalog grid, intuitive variant selection, and an instant slide-over shopping bag, shoppers can browse and check out without unnecessary friction.',
    imageUrl: '/src/assets/images/demo_ecommerce_web_1796292085629.jpg',
    imageAlt: 'Demo mockup of a minimalist home goods online store with product grid and shopping bag',
    highlights: [
      'Responsive product catalog cards with clean variant controls',
      'Persistent slide-over shopping bag & smooth checkout UI',
      'Lazy-loaded imagery for fast mobile storefront browsing',
    ],
    idealUseCase:
      'Direct-to-consumer retail brands, lifestyle stores, home decor shops, and curated product catalogs.',
    focusArea: 'Product Presentation & Checkout Flow',
    recommendedService: 'E-commerce Website Development',
  },
  {
    id: 'demo-product-launch',
    title: 'Hardware Launch Page Concept',
    category: 'Landing Pages',
    conceptLabel: 'Demo Project',
    summary:
      'A high-contrast campaign landing page concept for NEXUS PRO X1 pairing bold dark-mode hero framing with concise feature breakdowns and a single primary CTA.',
    detailedOverview:
      'Built around the NEXUS PRO X1 hardware showcase, this launch page demonstrates high-contrast conversion design. A commanding dark above-the-fold hero leads directly into scannable technical specification cards and a single focused pre-order or lead capture action.',
    imageUrl: '/src/assets/images/demo_landing_page_nexus_1796445212261.jpg',
    imageAlt: 'Demo mockup of the NEXUS PRO X1 dark charcoal and green product launch landing page on a sleek laptop',
    highlights: [
      'High-contrast hero section engineered for immediate visual focus',
      'Three-column technical feature cards with clean iconography',
      'Ultra-lightweight bundle tuned for paid ad and launch traffic',
    ],
    idealUseCase:
      'Product launches, SaaS pre-orders, hardware announcements, and focused lead-generation ad campaigns.',
    focusArea: 'Conversion Hierarchy & Campaign Speed',
    recommendedService: 'Landing Page Development',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'modern-responsive',
    title: 'Modern & Responsive Design',
    description:
      'Every interface is crafted to adapt seamlessly across mobile phones, tablets, and wide desktop displays with consistent visual polish.',
    iconName: 'MonitorSmartphone',
  },
  {
    id: 'user-focused',
    title: 'User-Focused Experiences',
    description:
      'Navigation, layout rhythm, and calls-to-action are structured around how real visitors read, decide, and get in touch.',
    iconName: 'Compass',
  },
  {
    id: 'quality-development',
    title: 'Quality Development',
    description:
      'Clean TypeScript architecture, semantic HTML, accessible contrast, and fast-loading assets form the foundation of every build.',
    iconName: 'Code2',
  },
  {
    id: 'reliable-support',
    title: 'Reliable Support',
    description:
      'Clear communication from kickoff through launch handover, with dependable ongoing maintenance whenever your business evolves.',
    iconName: 'LifeBuoy',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's business and requirements.",
    detail:
      'We align on your goals, target audience, core offerings, and technical scope before any layout decisions are made.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create the website structure and visual experience.',
    detail:
      'We map page hierarchy, typography, and responsive interface components so every section serves a clear purpose.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build and test the website.',
    detail:
      'We translate approved designs into clean, accessible, fast-loading code verified across screen sizes and browsers.',
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Publish the website and provide handover support.',
    detail:
      'We deploy your site cleanly, verify live behavior, and walk your team through managing and growing your new platform.',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter-landing-page',
    name: 'Starter Landing Page',
    price: '₹6,999',
    subtitle: 'Focused single-page presence built to capture leads quickly.',
    features: [
      '1-Page High-Converting Design',
      'Mobile Responsive',
      'WhatsApp & Contact Form',
      'Basic SEO',
      '5-Day Delivery',
    ],
    serviceMatch: 'Landing Page Development',
    budgetMatch: 'Under ₹10,000',
  },
  {
    id: 'business-website',
    name: 'Business Website',
    price: '₹12,999',
    subtitle: 'Complete multi-page website tailored for established credibility.',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Up to 5–7 Custom Pages',
      'Modern UI/UX',
      'Speed & Mobile Optimization',
      'Google Maps & Social Integration',
      '1 Month Free Support',
    ],
    serviceMatch: 'Business Website Development',
    budgetMatch: '₹10,000 – ₹20,000',
  },
  {
    id: 'ecommerce-store',
    name: 'E-commerce Store',
    price: '₹21,999',
    subtitle: 'Full-featured online store designed for smooth browsing and checkout.',
    features: [
      'Product Catalog & Variants',
      'Slide-over Cart & Smooth Checkout',
      'Payment Gateway Setup',
      'Easy Admin Panel',
    ],
    serviceMatch: 'E-commerce Website Development',
    budgetMatch: '₹20,000 – ₹35,000',
  },
];

export const REFERENCE_PROJECT_OPTIONS = [
  'None / Custom Design',
  'Vertex Advisory Concept',
  'Elevate Leadership Studio',
  'Aura Home Goods Concept',
  'Hardware Launch Page Concept',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹35,000',
  '₹35,000+',
] as const;
