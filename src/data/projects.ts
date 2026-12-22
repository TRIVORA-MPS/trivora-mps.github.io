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

export interface LiveDemoProject {
  index: string;
  name: string;
  category: string;
  description: string;
  url: string;
}

export const LIVE_DEMO_PROJECTS: LiveDemoProject[] = [
  {
    index: '01',
    name: 'Saropavi Opticals',
    category: 'Retail · Optical showroom',
    description:
      'An optical retailer experience with eyewear collections, an interactive showcase, and showroom information.',
    url: 'https://saropavi-opticals.vercel.app/',
  },
  {
    index: '02',
    name: 'OCHA — A World of Tea',
    category: 'E-commerce · Tea',
    description:
      'A tea storefront presenting curated loose-leaf harvests and botanical infusions from heritage growing regions.',
    url: 'https://ocha-tea-store.vercel.app/',
  },
  {
    index: '03',
    name: 'Murasoli Balaji — Developer Portfolio',
    category: 'Portfolio · Software & AI',
    description:
      'A developer portfolio highlighting software engineering, full-stack, and AI projects.',
    url: 'https://murasolib.github.io/',
  },
  {
    index: '04',
    name: 'Pavinesh D P — Portfolio',
    category: 'Portfolio · Computer engineering',
    description:
      'A computer engineering portfolio exploring software development, AI, and cybersecurity.',
    url: 'https://pavinesh-portfolio.vercel.app/',
  },
  {
    index: '05',
    name: 'Meenakshi & Karthik — Wedding Demo',
    category: 'Event · Wedding invitation',
    description:
      'A digital wedding invitation featuring the couple’s story, celebration details, and venue information.',
    url: 'https://wedding-website-demo-peach.vercel.app/',
  },
  {
    index: '06',
    name: 'Grand Line — Movie Discovery',
    category: 'Entertainment · Movie discovery',
    description:
      'A movie discovery experience for exploring trending, popular, and top-rated films with genre filters and a watchlist.',
    url: 'https://one-peice.vercel.app/',
  },
  {
    index: '07',
    name: 'ULTRON — AI Agent',
    category: 'AI & Automation · Cloud agent',
    description:
      'A cloud-hosted AI agent with a holographic command interface for conversational assistance, voice interaction, and memory workflows. Password-protected; contact TRIVORA privately for access credentials.',
    url: 'https://huggingface.co/spaces/Murasoli/Ultron',
  },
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
  imageUrl: string;
  imageAlt: string;
  demoUrl?: string;
  mockupVariant: 'laptop-ops' | 'mobile-ai' | 'desktop-editorial' | 'webapp-suite' | 'mobile-trio';
}

/**
 * 5 strictly distinct domain showcase concepts — 1 exclusive image and 1 original
 * description per filter domain (`Websites`, `Web Applications`, `Mobile Applications`,
 * `AI & Automation`, `Custom Software`).
 *
 * Truthfulness rule: Zero fabricated client names, testimonials or business outcomes.
 * Update `isConcept: false` only for verified delivered engagements.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'editorial-flagship',
    slug: 'editorial-digital-flagship',
    index: '01',
    name: 'Editorial Digital Flagship',
    category: 'Website & Brand Experience',
    filterCategories: ['Websites'],
    status: 'Concept Project',
    isConcept: true,
    tagline:
      'High-contrast corporate storytelling website crafted for typography, speed and visual restraint.',
    overview:
      'A web design and frontend architecture study showing how disciplined negative space, crisp editorial grids and fast static delivery elevate brand perception without clutter.',
    requirement:
      'Deliver a responsive multi-page flagship website that feels composed like an architectural print monograph while painting rapidly on every device.',
    problemStatement:
      'Generic corporate templates hide messaging behind repetitive rounded cards, stock illustrations and sluggish script-heavy bundles.',
    proposedSolution:
      'A static-first responsive layout pairing route-level code splitting, semantic markup, restrained scroll reveals and unmistakable typographic hierarchy.',
    features: [
      'Responsive editorial grid from 320px phones to ultrawide monitors',
      'Semantic HTML structure & SEO metadata ready for indexing',
      'Subtle curtain image reveals with reduced-motion fallback',
      'Focused single-column storytelling & clear inquiry path',
      'Zero heavy runtime dependencies or third-party bloat',
    ],
    userExperience:
      'Uncluttered pacing, decisive contrast and calm breathing room that guide visitors smoothly from brand story to action.',
    developmentApproach:
      'Modular TypeScript components compiled with Vite, optimized Tailwind CSS tokens and lightweight Framer Motion transitions.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    imageUrl: '/images/project-editorial-desktop.webp',
    imageAlt: 'Editorial Digital Flagship website concept shown on a frameless studio monitor',
    mockupVariant: 'desktop-editorial',
  },
  {
    id: 'studio-archive-webapp',
    slug: 'synced-studio-web-platform',
    index: '02',
    name: 'Synced Studio Web Platform',
    category: 'Interactive Web Application',
    filterCategories: ['Web Applications'],
    status: 'Concept Project',
    isConcept: true,
    tagline:
      'Browser-native collaborative workspace adapting fluidly across desktop, tablet and phone screens.',
    overview:
      'An interactive web application concept illustrating how content archives, client reviews and multi-device publishing stay synchronized inside one unified browser workspace.',
    requirement:
      'Provide a single responsive web platform where teams manage visual catalogs, publish structured updates and review feedback from any screen size.',
    problemStatement:
      'Teams frequently maintain separate desktop tools and stripped-down mobile views, causing broken layouts, version drift and slow publishing cycles.',
    proposedSolution:
      'A unified responsive web app built on shared layout tokens, structured state management, instant filtering and real-time preview synchronization across viewports.',
    features: [
      'Synchronized desktop, tablet and mobile preview modes',
      'Structured archive browsing with instant search & tags',
      'Authenticated client review & feedback threads',
      'Reusable design token & component library',
      'Clean API abstraction prepared for cloud persistence',
    ],
    userExperience:
      'Consistent ergonomics across wide studio displays, handheld tablets and phones — zero jarring switches or hidden controls.',
    developmentApproach:
      'React and Next.js-compatible component architecture backed by TypeScript contracts and modular REST/serverless endpoints.',
    technologies: ['Next.js', 'React', 'TypeScript', 'REST APIs', 'PostgreSQL'],
    imageUrl: '/images/svc-website-devices.webp',
    imageAlt: 'Synced Studio Web Platform running simultaneously across monitor, tablet and smartphone',
    mockupVariant: 'webapp-suite',
  },
  {
    id: 'field-companion-mobile',
    slug: 'field-companion-mobile-suite',
    index: '03',
    name: 'Field Companion Mobile Suite',
    category: 'Cross-Platform Mobile Application',
    filterCategories: ['Mobile Applications'],
    status: 'Concept Project',
    isConcept: true,
    tagline:
      'Thumb-first mobile application designed for rapid daily check-ins, tracking and offline clarity.',
    overview:
      'A cross-platform mobile design concept focused on ergonomic one-handed navigation, clear card hierarchy and dependable screen transitions for teams working on the move.',
    requirement:
      'Enable everyday mobile users to inspect status summaries, complete checklists and receive timely updates quickly without desktop-style clutter.',
    problemStatement:
      'Squeezing complex desktop portals onto smartphones produces tiny tap targets, nested menus and slow interactions that fail in real-world use.',
    proposedSolution:
      'A focused three-screen mobile architecture pairing bottom-tab navigation, crisp glanceable summary cards, swipeable checklists and offline-ready local caching.',
    features: [
      'Single codebase targeting both Android and iOS devices',
      'Ergonomic bottom-tab bar & thumb-zone primary controls',
      'Glanceable overview cards with clean grayscale charts',
      'Offline-aware task caching & graceful sync retries',
      'Push notification readiness & biometric-safe auth pattern',
    ],
    userExperience:
      'High-legibility typography, crisp touch feedback and minimal taps per task so essential actions finish in seconds.',
    developmentApproach:
      'Flutter cross-platform UI engineered against structured API schemas with dedicated state management and responsive scaling.',
    technologies: ['Flutter', 'Dart', 'TypeScript', 'Node.js', 'REST APIs'],
    imageUrl: '/images/svc-mobile-trio.webp',
    imageAlt: 'Field Companion Mobile Suite displayed on three suspended matte-titanium smartphones',
    mockupVariant: 'mobile-trio',
  },
  {
    id: 'intelligent-document-flow',
    slug: 'intelligent-document-flow',
    index: '04',
    name: 'Intelligent Document Flow',
    category: 'AI & Workflow Automation',
    filterCategories: ['AI & Automation'],
    status: 'Internal Prototype',
    isConcept: true,
    tagline:
      'Human-in-the-loop document parsing and automated routing pipeline built for trust and control.',
    overview:
      'An internal prototype exploring how AI-assisted extraction accelerates repetitive intake triage while keeping human reviewers explicitly in charge of every final approval.',
    requirement:
      'Extract structured fields from incoming plain-language briefs and route verified records through repeatable approval steps without opaque black-box decisions.',
    problemStatement:
      'Manual triage of unstructured requests consumes hours every week, yet unverified fully automated pipelines risk silent errors and lost accountability.',
    proposedSolution:
      'A dual-stage workflow pairing server-side parsing and confidence flags with side-by-side human verification, explicit Approve/Flag actions and audit logs.',
    features: [
      'Automated field extraction from plain-language submissions',
      'Side-by-side source highlight verification before approval',
      'Explicit human Approve / Flag review gates',
      'Automated downstream routing & archival stages',
      'Server-side secret handling — zero exposed API keys',
    ],
    userExperience:
      'Calm binary decision controls, transparent visual flow states (Ingest → Analyze → Approve → Archive) and zero confusing jargon.',
    developmentApproach:
      'Serverless Edge Function orchestration connecting structured validation rules, optional AI extraction providers and auditable PostgreSQL state transitions.',
    technologies: ['Python', 'TypeScript', 'Supabase Edge', 'PostgreSQL', 'REST APIs'],
    imageUrl: '/images/project-ai-mobile.webp',
    imageAlt: 'Intelligent Document Flow AI review and workflow automation prototype on two matte-black phones',
    mockupVariant: 'mobile-ai',
  },
  {
    id: 'operations-command',
    slug: 'operations-command-architecture',
    index: '05',
    name: 'Operations Command Architecture',
    category: 'Custom Software & Management System',
    filterCategories: ['Custom Software'],
    status: 'Concept Project',
    isConcept: true,
    tagline:
      'Purpose-built internal operations console replacing fragmented spreadsheets and manual handoffs.',
    overview:
      'An original custom software blueprint showing how multi-team records, role-based permissions, status pipelines and reporting exports unify inside one disciplined workspace.',
    requirement:
      'Consolidate scattered operational trackers, ownership logs and approval threads into a single tailored platform built around specific internal rules.',
    problemStatement:
      'Growing organizations lose time and clarity across disconnected spreadsheets, email chains and ad-hoc chat messages with no single source of truth.',
    proposedSolution:
      'A modular operational console with strict Row Level Security, filterable record queues, founder/owner assignment, private internal notes and instant CSV/PDF export.',
    features: [
      'Filterable operational queue & multi-stage status pipeline',
      'Role-based access control & server-enforced RLS policies',
      'Slide-over detail drawer with private internal notes',
      'Activity timestamps & structured owner assignment',
      'One-click CSV and print-ready PDF brief exports',
    ],
    userExperience:
      'High-contrast monochromatic hierarchy so bottlenecks, ownership and next steps scan effortlessly without visual clutter.',
    developmentApproach:
      'Component-driven TypeScript frontend engineered directly atop normalized relational PostgreSQL schemas and strict access policies.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase RLS'],
    imageUrl: '/images/project-ops-laptop.webp',
    imageAlt: 'Operations Command Architecture custom software dashboard on a matte-black laptop over a dark monolith',
    mockupVariant: 'laptop-ops',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
