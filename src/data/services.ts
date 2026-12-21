export type ServiceIconId =
  | 'custom-software'
  | 'website'
  | 'web-app'
  | 'mobile'
  | 'ai'
  | 'ui-ux'
  | 'management'
  | 'mvp';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  icon: ServiceIconId;
  /** Preselects matching Step 2 option IDs in Start a Project portal */
  portalTypeIds: string[];
  heroLead: string;
  problemsSolved: string[];
  possibleFeatures: string[];
  approach: string[];
  technologies: string[];
  faqs: ServiceFaq[];
  relatedProjectSlugs: string[];
  previewVariant: 'software' | 'website' | 'webapp' | 'mobile' | 'ai' | 'uiux' | 'management' | 'mvp';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    slug: 'custom-software-development',
    index: '01',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    tagline: 'Purpose-built systems engineered around your exact workflows.',
    shortDescription:
      'Tailored software solutions designed around specific business requirements, operational challenges and unique workflows.',
    icon: 'custom-software',
    portalTypeIds: ['custom-software'],
    heroLead:
      'Off-the-shelf software forces growing organizations to bend their operations around rigid defaults. We design and engineer bespoke systems modeled precisely around how you work.',
    problemsSolved: [
      'Fragmented workflows spread across disconnected spreadsheets and manual tools.',
      'Rigid third-party subscriptions that miss critical operational rules.',
      'Legacy utilities that are difficult to maintain, extend or audit.',
    ],
    possibleFeatures: [
      'Custom business logic & rule engines',
      'Role-based access & structured permissions',
      'Automated reporting & data exports',
      'External API & webhook integrations',
      'Audit logs & operational tracking',
      'Technical documentation & clean handover',
    ],
    approach: [
      'Map operational workflows and constraints with stakeholders before architecting.',
      'Define modular boundaries so future features slot in cleanly without rewrites.',
      'Build iteratively with testable milestones and transparent progress reviews.',
    ],
    technologies: ['TypeScript', 'Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB'],
    faqs: [
      {
        q: 'Do we own the source code of custom software?',
        a: 'Source code ownership, repository transfer and documentation terms are explicitly agreed upfront as part of the project scope before engineering begins.',
      },
      {
        q: 'Can you integrate with tools we already use?',
        a: 'Yes — where external platforms expose documented APIs or export formats, we can design clean integrations tailored to your workflow.',
      },
    ],
    relatedProjectSlugs: ['operations-command-architecture'],
    previewVariant: 'software',
  },
  {
    id: 'website-development',
    slug: 'website-development',
    index: '02',
    title: 'Website Development',
    shortTitle: 'Websites',
    tagline: 'Editorial precision, speed and presence across every screen.',
    shortDescription:
      'High-performance, responsive, visually exceptional websites designed to establish a strong digital presence.',
    icon: 'website',
    portalTypeIds: ['business-website'],
    heroLead:
      'Your website is often the very first impression people experience. We craft distinctive, fast-loading digital flagships designed to communicate clarity, credibility and craft.',
    problemsSolved: [
      'Outdated templates that fail to reflect the caliber of your brand or work.',
      'Slow, cluttered pages that lose visitors on mobile devices.',
      'Weak messaging hierarchy that obscures what you offer or how to reach you.',
    ],
    possibleFeatures: [
      'Bespoke responsive layout architecture',
      'Editorial typography & motion choreography',
      'SEO-ready semantic markup & metadata',
      'Interactive inquiry & contact workflows',
      'Blog or content publishing structure',
      'Static-first speed & deployment setup',
    ],
    approach: [
      'Establish visual direction, typographic scale and page narrative first.',
      'Engineer clean, accessible responsive components tuned for fast initial loads.',
      'Validate rendering across mobile, tablet, laptop and ultrawide viewports.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    faqs: [
      {
        q: 'Will my website look good on mobile phones?',
        a: 'Yes. Every layout is designed and tested from compact 320px mobile screens up to ultrawide desktop monitors.',
      },
      {
        q: 'Can we update content easily later?',
        a: 'Content can be structured in clean editable configuration files or paired with a headless CMS depending on your preference.',
      },
    ],
    relatedProjectSlugs: ['editorial-digital-flagship'],
    previewVariant: 'website',
  },
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    index: '03',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    tagline: 'Browser-native products built for complex everyday interactions.',
    shortDescription:
      'Scalable and interactive web applications with intuitive interfaces and dependable architecture.',
    icon: 'web-app',
    portalTypeIds: ['web-application'],
    heroLead:
      'From client portals and collaborative platforms to SaaS foundations, we engineer interactive web applications that stay calm, responsive and maintainable under real usage.',
    problemsSolved: [
      'Sluggish browser interfaces that frustrate daily users.',
      'Unstructured frontend codebases where small changes cause regressions.',
      'Complex multi-step flows lacking clear feedback and error handling.',
    ],
    possibleFeatures: [
      'Authenticated user workspaces & profiles',
      'Real-time updates & notification flows',
      'Interactive data tables, filters & search',
      'File uploads & structured document storage',
      'Payment & subscription integrations',
      'REST / serverless API architectures',
    ],
    approach: [
      'Architect clean data models and state flows before building screens.',
      'Prioritize keyboard accessibility, clear loading states and honest error handling.',
      'Structure modular components so the application evolves smoothly post-launch.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase'],
    faqs: [
      {
        q: 'Can web applications support multiple user roles?',
        a: 'Yes. Role-based access control and server-enforced policies are designed directly into the data layer.',
      },
      {
        q: 'Do you help with deployment and hosting setup?',
        a: 'Hosting guidance, domain configuration and deployment pipelines can be included in your agreed project scope.',
      },
    ],
    relatedProjectSlugs: ['operations-command-architecture', 'intelligent-document-flow'],
    previewVariant: 'webapp',
  },
  {
    id: 'mobile-application-development',
    slug: 'mobile-application-development',
    index: '04',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Fluid mobile experiences shaped around real-world ergonomics.',
    shortDescription:
      'Modern mobile experiences designed for usability, performance and real-world requirements.',
    icon: 'mobile',
    portalTypeIds: ['cross-platform-mobile'],
    heroLead:
      'Mobile software lives in your customers’ hands. We build intuitive, responsive mobile experiences focused on effortless navigation, crisp touch ergonomics and dependable performance.',
    problemsSolved: [
      'Desktop experiences squeezed clumsily onto small smartphone screens.',
      'Slow or confusing navigation that causes drop-offs during everyday tasks.',
      'Duplicated engineering effort across Android and iOS platforms.',
    ],
    possibleFeatures: [
      'Cross-platform Android & iOS engineering',
      'Ergonomic bottom navigation & gesture UX',
      'Push notification readiness & auth flows',
      'Offline-aware caching & graceful retries',
      'Camera, media & document upload support',
      'Connected backend & admin dashboards',
    ],
    approach: [
      'Design thumb-friendly screen flows and core interaction states early.',
      'Engineer clean cross-platform architecture backed by structured APIs.',
      'Test responsiveness, readability and performance across varied screen sizes.',
    ],
    technologies: ['Flutter', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase / Supabase'],
    faqs: [
      {
        q: 'Should I choose cross-platform or native?',
        a: 'For most products, cross-platform development lowers maintenance effort while maintaining strong performance. We discuss trade-offs transparently during discovery.',
      },
    ],
    relatedProjectSlugs: ['intelligent-document-flow'],
    previewVariant: 'mobile',
  },
  {
    id: 'ai-automation-solutions',
    slug: 'ai-and-automation',
    index: '05',
    title: 'AI and Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Practical intelligence designed with human oversight and clarity.',
    shortDescription:
      'Intelligent tools, AI-powered applications and automation systems designed to simplify repetitive processes.',
    icon: 'ai',
    portalTypeIds: ['ai-application', 'automation-solution'],
    heroLead:
      'AI delivers real value when applied thoughtfully to concrete friction points. We build transparent, human-in-the-loop automation and AI-assisted applications that save time without sacrificing control.',
    problemsSolved: [
      'Hours spent manually sorting, summarizing or re-typing repetitive documents.',
      'Disconnected tools requiring tedious copy-pasting across systems.',
      'Opaque black-box automations that teams cannot review or trust.',
    ],
    possibleFeatures: [
      'AI-assisted intake & document extraction',
      'Conversational interfaces & internal assistants',
      'Multi-step workflow automation pipelines',
      'Human-in-the-loop review & approval screens',
      'Structured data classification & summaries',
      'API & webhook orchestration',
    ],
    approach: [
      'Audit repetitive tasks to isolate where automation genuinely helps.',
      'Pair model outputs with clear validation, source verification and fallbacks.',
      'Keep prompts, API keys and processing safely on server-side infrastructure.',
    ],
    technologies: ['Python', 'TypeScript', 'Node.js', 'REST APIs', 'PostgreSQL', 'Supabase Edge'],
    faqs: [
      {
        q: 'Will my data or API keys remain secure?',
        a: 'Yes. Secret credentials stay exclusively on server-side environments — never exposed inside client bundles.',
      },
    ],
    relatedProjectSlugs: ['intelligent-document-flow'],
    previewVariant: 'ai',
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    index: '06',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    tagline: 'Visual sophistication grounded in clarity and accessibility.',
    shortDescription:
      'Thoughtful digital experiences combining visual sophistication, accessibility and intuitive interaction.',
    icon: 'ui-ux',
    portalTypeIds: ['ui-ux-design'],
    heroLead:
      'Great engineering shines brightest through calm, unmistakable design. We craft cohesive visual languages, structured user flows and accessible interactive prototypes.',
    problemsSolved: [
      'Cluttered interfaces that overwhelm users and increase support questions.',
      'Inconsistent typography, spacing and buttons across product screens.',
      'Designs that look attractive in mockups but break down in responsive code.',
    ],
    possibleFeatures: [
      'User journey mapping & wireframing',
      'High-fidelity responsive interface design',
      'Reusable typography, color & spacing systems',
      'Interactive prototypes for early validation',
      'Accessibility contrast & focus audits',
      'Developer-ready component specifications',
    ],
    approach: [
      'Start with information architecture so every screen serves a clear goal.',
      'Craft restrained, distinctive aesthetics aligned with your brand personality.',
      'Ensure practical engineering handoff with consistent tokens and states.',
    ],
    technologies: ['Design Systems', 'Responsive Grids', 'Framer Motion', 'WCAG Contrast', 'Figma'],
    faqs: [
      {
        q: 'Can you redesign an existing product without rebuilding everything?',
        a: 'Yes. Depending on the codebase, we can provide refreshed interface specifications or implement phased visual upgrades.',
      },
    ],
    relatedProjectSlugs: ['editorial-digital-flagship'],
    previewVariant: 'uiux',
  },
  {
    id: 'business-management-systems',
    slug: 'business-management-systems',
    index: '07',
    title: 'Business Management Systems',
    shortTitle: 'Management Systems',
    tagline: 'Bring order, visibility and control to internal operations.',
    shortDescription:
      'Custom dashboards, management platforms, administrative tools and workflow solutions.',
    icon: 'management',
    portalTypeIds: ['management-system'],
    heroLead:
      'Replace fragile spreadsheets and scattered chat threads with one calm, structured operational hub tailored directly to your teams, records and approval processes.',
    problemsSolved: [
      'Lack of real-time visibility into tasks, inquiries, stock or records.',
      'Error-prone manual handoffs between sales, operations and delivery.',
      'Overly complex enterprise platforms packed with features you never use.',
    ],
    possibleFeatures: [
      'Executive overview & clean status tracking',
      'Searchable & filterable record directories',
      'Approval workflows & internal notes',
      'CSV / PDF report exports',
      'Role-based team access controls',
      'Activity history & timestamps',
    ],
    approach: [
      'Streamline daily staff actions so common workflows take minimal clicks.',
      'Model relational data cleanly for accurate filtering and reporting.',
      'Apply strict access controls so sensitive records stay protected.',
    ],
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Node.js', 'Supabase RLS'],
    faqs: [
      {
        q: 'Can we start small and expand modules later?',
        a: 'Absolutely. Starting with the core workflow lets your team adopt the system quickly before adding secondary modules.',
      },
    ],
    relatedProjectSlugs: ['operations-command-architecture'],
    previewVariant: 'management',
  },
  {
    id: 'mvp-product-development',
    slug: 'mvp-product-development',
    index: '08',
    title: 'MVP and Product Development',
    shortTitle: 'MVP Development',
    tagline: 'From early concept to a functional product ready for real feedback.',
    shortDescription:
      'Transform early-stage ideas into functional digital products ready for testing and future improvement.',
    icon: 'mvp',
    portalTypeIds: ['web-application', 'custom-software'],
    heroLead:
      'Early-stage ideas need momentum without reckless shortcuts. We help founders and teams carve out the essential v1, build it on dependable foundations and prepare for real user testing.',
    problemsSolved: [
      'Ambitious feature lists that delay launching a testable first version.',
      'Throwaway prototypes that require a complete rewrite after validation.',
      'Difficulty translating abstract concepts into concrete interactive products.',
    ],
    possibleFeatures: [
      'Core scope prioritization & roadmap framing',
      'End-to-end design & functional engineering',
      'User onboarding & feedback capture',
      'Clean architecture ready for v2 iterations',
      'Interactive stakeholder demos',
      'Deployment & documentation basics',
    ],
    approach: [
      'Isolate the single core problem your product must solve convincingly first.',
      'Ship a cohesive, high-craft v1 rather than ten half-finished features.',
      'Structure code cleanly so validated learnings drive rapid next cycles.',
    ],
    technologies: ['React', 'Next.js', 'Flutter', 'TypeScript', 'PostgreSQL', 'Supabase'],
    faqs: [
      {
        q: 'Can you help define the MVP scope if I only have an idea?',
        a: 'Yes. Through the Discovery and Requirement Analysis stages, we help clarify priorities and separate essential v1 capabilities from future enhancements.',
      },
    ],
    relatedProjectSlugs: ['operations-command-architecture', 'editorial-digital-flagship'],
    previewVariant: 'mvp',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
