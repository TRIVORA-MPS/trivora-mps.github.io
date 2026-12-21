export type ServiceIconId =
  | 'custom-software'
  | 'website'
  | 'web-app'
  | 'mobile'
  | 'ai'
  | 'ui-ux'
  | 'management'
  | 'mvp';

export type InquiryProjectType =
  | 'Website'
  | 'Web application'
  | 'Mobile application'
  | 'Custom software'
  | 'AI and automation'
  | 'Other';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconId;
  inquiryType: InquiryProjectType;
  details: {
    overview: string;
    capabilities: string[];
    idealFor: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    index: '01',
    title: 'Custom Software Development',
    shortDescription:
      'Tailored software solutions designed around specific business requirements, operational challenges and unique workflows.',
    icon: 'custom-software',
    inquiryType: 'Custom software',
    details: {
      overview:
        'When off-the-shelf tools force compromises, we architect purpose-built systems modeled closely around how your team actually operates.',
      capabilities: [
        'Requirements discovery & system architecture',
        'Workflow-specific backend & API development',
        'Legacy system modernization & data structuring',
        'Maintainable codebases with clear documentation',
      ],
      idealFor: 'Organizations with specialized operational workflows or unique product requirements.',
    },
  },
  {
    id: 'website-development',
    index: '02',
    title: 'Website Development',
    shortDescription:
      'High-performance, responsive, visually exceptional websites designed to establish a strong digital presence.',
    icon: 'website',
    inquiryType: 'Website',
    details: {
      overview:
        'Every website is designed from first principles for speed, editorial clarity, accessibility and responsive craftsmanship across devices.',
      capabilities: [
        'Corporate & brand websites',
        'Performance-tuned responsive layouts',
        'Search-friendly semantic structure & metadata',
        'Intentional motion & interactive storytelling',
      ],
      idealFor: 'Companies, studios, startups and independent initiatives launching or elevating their online identity.',
    },
  },
  {
    id: 'web-application-development',
    index: '03',
    title: 'Web Application Development',
    shortDescription:
      'Scalable and interactive web applications with intuitive interfaces and dependable architecture.',
    icon: 'web-app',
    inquiryType: 'Web application',
    details: {
      overview:
        'We engineer browser-based applications built for complex user journeys, clean state management and reliable day-to-day performance.',
      capabilities: [
        'Interactive single-page & full-stack web apps',
        'Role-based views & authenticated workflows',
        'RESTful & real-time data integrations',
        'Modular component systems built to evolve',
      ],
      idealFor: 'Products, client portals and browser-native tools requiring rich interactivity.',
    },
  },
  {
    id: 'mobile-application-development',
    index: '04',
    title: 'Mobile Application Development',
    shortDescription:
      'Modern mobile experiences designed for usability, performance and real-world requirements.',
    icon: 'mobile',
    inquiryType: 'Mobile application',
    details: {
      overview:
        'From early prototypes to production-ready builds, we craft mobile applications focused on fluid ergonomics, speed and reliability.',
      capabilities: [
        'Cross-platform mobile application engineering',
        'Touch-first navigation & ergonomic interfaces',
        'API & backend service integration',
        'Offline-aware UX & responsive device support',
      ],
      idealFor: 'Businesses and founders bringing dedicated experiences to iOS and Android users.',
    },
  },
  {
    id: 'ai-automation-solutions',
    index: '05',
    title: 'AI and Automation Solutions',
    shortDescription:
      'Intelligent tools, AI-powered applications and automation systems designed to simplify repetitive processes.',
    icon: 'ai',
    inquiryType: 'AI and automation',
    details: {
      overview:
        'We apply AI thoughtfully where it provides measurable clarity — removing manual bottlenecks without sacrificing control or transparency.',
      capabilities: [
        'Custom AI-assisted workflows & interfaces',
        'Document, data & task automation pipelines',
        'LLM & external API integrations',
        'Human-in-the-loop review systems',
      ],
      idealFor: 'Teams looking to reduce repetitive manual effort or introduce intelligent features into products.',
    },
  },
  {
    id: 'ui-ux-design',
    index: '06',
    title: 'UI/UX Design',
    shortDescription:
      'Thoughtful digital experiences combining visual sophistication, accessibility and intuitive interaction.',
    icon: 'ui-ux',
    inquiryType: 'Other',
    details: {
      overview:
        'Design is how requirements become effortless to use. We structure clear information hierarchies, visual languages and interactive flows.',
      capabilities: [
        'User flows, wireframes & interactive prototypes',
        'Design systems, typography & visual direction',
        'Accessible contrast, focus & keyboard UX',
        'Responsive interface specifications for engineering',
      ],
      idealFor: 'New products, redesigns and teams needing cohesive visual and interaction direction.',
    },
  },
  {
    id: 'business-management-systems',
    index: '07',
    title: 'Business Management Systems',
    shortDescription:
      'Custom dashboards, management platforms, administrative tools and workflow solutions.',
    icon: 'management',
    inquiryType: 'Custom software',
    details: {
      overview:
        'Centralize visibility and simplify coordination with tailored internal platforms designed around your exact teams, records and permissions.',
      capabilities: [
        'Operational dashboards & reporting views',
        'Inventory, scheduling & record management tools',
        'Internal approval & tracking workflows',
        'Clean administrative panels & audit trails',
      ],
      idealFor: 'Teams outgrowing spreadsheets and fragmented tools who need one structured hub.',
    },
  },
  {
    id: 'mvp-product-development',
    index: '08',
    title: 'MVP and Product Development',
    shortDescription:
      'Transform early-stage ideas into functional digital products ready for testing and future improvement.',
    icon: 'mvp',
    inquiryType: 'Web application',
    details: {
      overview:
        'We help turn focused product concepts into working first versions built on clean foundations — so you can validate with real users and iterate.',
      capabilities: [
        'Scope prioritization & core feature definition',
        'Rapid yet maintainable end-to-end engineering',
        'Interactive demonstrations for stakeholder feedback',
        'Structured foundation for post-launch iterations',
      ],
      idealFor: 'Founders and teams validating a new idea before committing to full-scale expansion.',
    },
  },
];
