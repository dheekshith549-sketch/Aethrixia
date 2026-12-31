export type ServiceId =
  | 'website-design'
  | 'website-development'
  | 'business-websites'
  | 'ecommerce-websites';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  websiteTypeLabel: string;
  description: string;
  highlights: string[];
}

export interface ConceptProject {
  id: 'nova' | 'lumora' | 'velora';
  name: string;
  category: string;
  industry: string;
  websiteType: string;
  image: string;
  imageAlt: string;
  headline: string;
  description: string;
  highlights: string[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const HERO_3D_IMAGE = '/src/assets/images/hero_aethrixia_3d_1798454293743.jpg';

export const WEBSITE_TYPE_OPTIONS = [
  'Website Design',
  'Website Development',
  'Business Website',
  'E-commerce Website',
  'Landing Page',
  'Custom Project',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    index: '01',
    title: 'Website Design',
    websiteTypeLabel: 'Website Design',
    description:
      'Distinctive digital interfaces shaped around clarity, visual hierarchy, and your brand’s identity across every viewport.',
    highlights: ['Modern UI/UX', 'Responsive layouts', 'Premium visual design'],
  },
  {
    id: 'website-development',
    index: '02',
    title: 'Website Development',
    websiteTypeLabel: 'Website Development',
    description:
      'Clean, maintainable front-end and full-stack builds engineered for speed, accessibility, and effortless interaction.',
    highlights: ['Fast websites', 'Responsive development', 'Functional interfaces'],
  },
  {
    id: 'business-websites',
    index: '03',
    title: 'Business Websites',
    websiteTypeLabel: 'Business Website',
    description:
      'Structured web platforms that sharpen credibility, explain what you offer clearly, and turn visitors into inquiries.',
    highlights: ['Corporate websites', 'Small business websites', 'Landing pages'],
  },
  {
    id: 'ecommerce-websites',
    index: '04',
    title: 'E-commerce Websites',
    websiteTypeLabel: 'E-commerce Website',
    description:
      'Thoughtful digital storefronts built to present products with restraint and guide shoppers cleanly from discovery to checkout.',
    highlights: ['Product displays', 'Shopping experiences', 'Storefront design'],
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'nova',
    name: 'NOVA',
    category: 'Fashion & Apparel',
    industry: 'Premium Fashion Brand',
    websiteType: 'E-commerce Website',
    image: '/src/assets/images/concept_nova_fashion_1798454295395.jpg',
    imageAlt: 'Editorial fashion lookbook model wearing a tailored obsidian wool overcoat against a dark concrete wall',
    headline: 'Monochrome editorial storefront and seasonal lookbook concept.',
    description:
      'A high-contrast fashion e-commerce concept built around full-bleed garment photography, calm typographic grids, and an interactive collection filter with bag preview.',
    highlights: ['Editorial lookbook', 'Size & variant selector', 'Minimalist cart drawer'],
  },
  {
    id: 'lumora',
    name: 'LUMORA',
    category: 'Architecture',
    industry: 'Modern Architecture Studio',
    websiteType: 'Business Website',
    image: '/src/assets/images/concept_lumora_arch_1798454295513.jpg',
    imageAlt: 'Minimalist concrete, bronze, and glass architectural residence reflecting on a dark courtyard pool at twilight',
    headline: 'Architectural monograph platform with discipline filtering.',
    description:
      'A serene practice website concept presenting residential, cultural, and civic commissions alongside measured project specifications and a direct dossier inquiry flow.',
    highlights: ['Commission index', 'Typology filter tabs', 'Dossier request flow'],
  },
  {
    id: 'velora',
    name: 'VELORA',
    category: 'Hospitality',
    industry: 'Premium Restaurant',
    websiteType: 'Website Design',
    image: '/src/assets/images/concept_velora_dining_1798454296295.jpg',
    imageAlt: 'Intimate fine dining table set with handmade charcoal ceramics, smoked glass, and warm candlelight',
    headline: 'Atmospheric dining room experience with interactive tasting menu.',
    description:
      'A hospitality website concept capturing evening ambiance through moody photography, switchable seasonal menus, wine pairings, and a live table seating preview.',
    highlights: ['Seasonal course switcher', 'Seating preview', 'Atmosphere-first design'],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Modern and thoughtful design',
    description:
      'Every layout, spacing ratio, and typographic pairing serves a clear purpose instead of chasing fleeting visual gimmicks.',
  },
  {
    number: '02',
    title: 'Mobile-first experiences',
    description:
      'Interfaces are shaped to feel sharp, effortless, and legible on smartphones first—then expanded gracefully to desktop displays.',
  },
  {
    number: '03',
    title: 'Performance-focused development',
    description:
      'Lean assets, semantic HTML, and smooth compositor-driven motion keep load times tight and browsing responsive.',
  },
  {
    number: '04',
    title: 'Attention to detail',
    description:
      'From contrast ratios and focus outlines to hover timing and form validation, small refinements define the whole impression.',
  },
  {
    number: '05',
    title: 'Clear communication',
    description:
      'Straightforward milestones, regular progress previews, and clear updates at every stage—with completion timing depending on the scope of the work.',
  },
  {
    number: '06',
    title: 'Solutions tailored to each business',
    description:
      'Restaurants, clinics, schools, real estate firms, and startups each need different digital structures—we design around yours.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the client’s vision and requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create the visual direction and website structure.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build and test the website.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Launch the website and provide handover support.',
  },
];

export const TARGET_AUDIENCES = [
  'Small and medium businesses in India',
  'International businesses and startups',
  'Restaurants & hospitality',
  'Clinics & healthcare practices',
  'Educational institutions',
  'Real estate businesses',
  'Entrepreneurs & emerging brands',
];

export const CONTACT_INFO = {
  email: 'aethrixia123@gmail.com',
  phone: '+91 82482 04047',
  phoneHref: 'tel:+918248204047',
  whatsappHref: 'https://wa.me/918248204047',
  location: 'India | Working Worldwide',
};
