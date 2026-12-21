export type ProjectCategoryFilter =
  | 'All'
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'AI & Automation'
  | 'Custom Software';

export const PROJECT_FILTERS: ProjectCategoryFilter[] = [
  'All',
  'Websites',
  'Web Applications',
  'Mobile Applications',
  'AI & Automation',
  'Custom Software',
];

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  filterCategories: ProjectCategoryFilter[];
  status: 'Concept Project' | 'Internal Prototype' | 'In Development' | 'Delivered';
  isConcept: boolean;
  tagline: string;
  overview: string;
  requirement: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  userExperience: string;
  developmentApproach: string;
  technologies: string[];
  /** Optional real image path inside /public/images/ — falls back to realistic device mockup component */
  imageUrl?: string;
  imageAlt?: string;
  demoUrl?: string;
  mockupVariant: 'laptop-ops' | 'mobile-ai' | 'desktop-editorial';
}

/**
 * Transparently labeled project showcase.
 * Never fabricate client names, testimonials or business outcomes.
 * Update `isConcept: false` only for verified delivered engagements.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-ops',
    slug: 'operations-command-architecture',
    index: '01',
    name: 'Operations Command Architecture',
    category: 'Custom Software & Web Application',
    filterCategories: ['Web Applications', 'Custom Software'],
    status: 'Concept Project',
    isConcept: true,
    tagline: 'A calm, role-aware operational workspace designed to replace fragmented internal spreadsheets.',
    overview:
      'An original architectural concept exploring how multi-team task tracking, inquiry lifecycles and structured approvals can live inside one high-contrast, keyboard-friendly platform.',
    requirement:
      'Demonstrate how custom management software organizes records, ownership and progress statuses without overwhelming operators.',
    problemStatement:
      'Growing teams frequently lose operational visibility across disconnected spreadsheets, email threads and messaging apps, resulting in duplicated effort and unclear handoffs.',
    proposedSolution:
      'A modular web application combining searchable record views, structured status pipelines, assignment controls, internal notes and clean exportable summaries.',
    features: [
      'Filterable inquiry & project lifecycle table',
      'Slide-over detail workspace with internal notes',
      'Role-based access & founder/owner assignment',
      'Structured status pipeline from New to Completed',
      'One-click CSV & print-ready brief export',
    ],
    userExperience:
      'Designed around restrained monochromatic hierarchy so critical statuses, unread items and next actions read instantly without visual noise.',
    developmentApproach:
      'Component-driven TypeScript frontend paired with strict relational schema design and server-enforced Row Level Security policies.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
    imageUrl: '/images/project-ops-laptop.jpg',
    imageAlt: 'Concept preview of Operations Command Architecture displayed on a matte-black laptop',
    mockupVariant: 'laptop-ops',
  },
  {
    id: 'atlas-workflow',
    slug: 'intelligent-document-flow',
    index: '02',
    name: 'Intelligent Document Flow',
    category: 'AI, Automation & Mobile Concept',
    filterCategories: ['AI & Automation', 'Mobile Applications', 'Web Applications'],
    status: 'Internal Prototype',
    isConcept: true,
    tagline: 'Human-in-the-loop intake parsing and approval interface built for clarity and trust.',
    overview:
      'An internal concept study examining how AI-assisted extraction can speed up repetitive requirement intake while preserving full human verification before any action commits.',
    requirement:
      'Explore mobile-first review ergonomics for approving, editing or rejecting structured summaries derived from unstructured client messages and briefs.',
    problemStatement:
      'Manual triage of long-form submissions consumes hours, yet fully automated black-box routing undermines accuracy and stakeholder confidence.',
    proposedSolution:
      'A dual-view mobile & web workflow pairing highlighted source excerpts alongside editable structured fields and explicit human sign-off controls.',
    features: [
      'Structured field extraction from plain-language briefs',
      'Side-by-side source highlight verification',
      'Confidence cues prompting manual review when ambiguous',
      'One-tap approval, edit or clarification routing',
      'Server-side secret handling & audit trail',
    ],
    userExperience:
      'Thumb-friendly approval cards, clear typographic separation between source text and proposed fields, and crisp tactile state feedback.',
    developmentApproach:
      'API-first orchestration keeping model credentials exclusively server-side, paired with a responsive React/Flutter-ready interface pattern.',
    technologies: ['Flutter', 'TypeScript', 'Python', 'REST APIs', 'Supabase Edge'],
    imageUrl: '/images/project-ai-mobile.jpg',
    imageAlt: 'Internal prototype preview of Intelligent Document Flow displayed on two matte-black smartphones',
    mockupVariant: 'mobile-ai',
  },
  {
    id: 'monolith-commerce',
    slug: 'editorial-digital-flagship',
    index: '03',
    name: 'Editorial Digital Flagship',
    category: 'Website & Brand Experience',
    filterCategories: ['Websites'],
    status: 'Concept Project',
    isConcept: true,
    tagline: 'High-contrast corporate storytelling and product showcase built for speed and restraint.',
    overview:
      'A web design and frontend architecture study demonstrating how bold editorial typography, alternating light/dark contrast bands and intentional motion elevate digital presence.',
    requirement:
      'Create a scalable multi-page website pattern that feels refined like a flagship consumer hardware launch without heavy runtime overhead.',
    problemStatement:
      'Generic agency and product templates blur together behind rounded card grids, loud gradients and sluggish asset-heavy bundles.',
    proposedSolution:
      'A static-first multi-page React framework pairing code-split routes, crisp responsive spacing, masked editorial reveals and alternating obsidian/platinum chapters.',
    features: [
      'Alternating obsidian dark & platinum off-white sections',
      'Route-level code splitting & lazy-loaded assets',
      'Masked typographic reveals & subtle scroll storytelling',
      'Accessible keyboard navigation & reduced-motion support',
      'SEO-ready metadata, Open Graph & static deployment',
    ],
    userExperience:
      'Uncluttered pacing, generous negative space and decisive visual hierarchy that guides visitors naturally toward action.',
    developmentApproach:
      'Modular TypeScript architecture compiled with Vite, optimized Tailwind CSS tokens and Framer Motion / GSAP transitions.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    imageUrl: '/images/project-editorial-desktop.jpg',
    imageAlt: 'Concept preview of Editorial Digital Flagship website displayed on a frameless studio monitor',
    mockupVariant: 'desktop-editorial',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
