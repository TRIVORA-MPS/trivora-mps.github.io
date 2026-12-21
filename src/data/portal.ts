export type ContactMethod = 'Email' | 'Phone' | 'WhatsApp';

export interface ProjectTypeOption {
  id: string;
  label: string;
  category: 'website' | 'app' | 'ai' | 'custom' | 'design' | 'unsure';
  description: string;
}

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  { id: 'business-website', label: 'Business website', category: 'website', description: 'Corporate & brand presence' },
  { id: 'portfolio-website', label: 'Portfolio website', category: 'website', description: 'Personal or studio showcase' },
  { id: 'ecommerce-website', label: 'E-commerce website', category: 'website', description: 'Storefront, catalog & checkout' },
  { id: 'landing-page', label: 'Landing page', category: 'website', description: 'Focused launch or campaign' },
  { id: 'web-application', label: 'Web application', category: 'app', description: 'Interactive browser platform' },
  { id: 'android-application', label: 'Android application', category: 'app', description: 'Dedicated Android experience' },
  { id: 'ios-application', label: 'iOS application', category: 'app', description: 'Dedicated iPhone / iPad app' },
  { id: 'cross-platform-mobile', label: 'Cross-platform mobile app', category: 'app', description: 'Single codebase for Android & iOS' },
  { id: 'custom-software', label: 'Custom software', category: 'custom', description: 'Tailored workflow engineering' },
  { id: 'management-system', label: 'Management system', category: 'custom', description: 'Internal dashboard & admin hub' },
  { id: 'ai-application', label: 'AI-powered application', category: 'ai', description: 'Intelligent product workflows' },
  { id: 'automation-solution', label: 'Automation solution', category: 'ai', description: 'Eliminate repetitive manual tasks' },
  { id: 'ui-ux-design', label: 'UI/UX design', category: 'design', description: 'Wireframes, prototypes & systems' },
  { id: 'existing-improvement', label: 'Existing project improvement', category: 'custom', description: 'Redesign, optimize or extend' },
  { id: 'not-sure', label: "I'm not sure yet", category: 'unsure', description: 'Let us help define the right path' },
  { id: 'other', label: 'Other', category: 'custom', description: 'Describe a custom concept' },
];

export const FEATURE_GROUPS = {
  website: [
    'Responsive design',
    'Contact forms',
    'Content management',
    'Search engine optimization',
    'Blog',
    'Product catalogue',
    'E-commerce',
    'Online payments',
    'Booking system',
    'Analytics',
  ],
  app: [
    'User registration',
    'Authentication',
    'User profiles',
    'Admin dashboard',
    'Database',
    'Notifications',
    'Real-time chat',
    'Payment integration',
    'File uploads',
    'API integration',
    'Reports and analytics',
    'Role-based access',
  ],
  ai: [
    'AI chatbot',
    'Document processing',
    'Workflow automation',
    'Data analysis',
    'Recommendation system',
    'External service integrations',
  ],
} as const;

export interface VisualStyleOption {
  id: string;
  label: string;
  note: string;
  palette: [string, string, string];
  previewBg: string;
  previewInk: string;
  previewAccent: string;
}

export const VISUAL_STYLE_OPTIONS: VisualStyleOption[] = [
  {
    id: 'minimalist',
    label: 'Minimalist',
    note: 'Generous whitespace, crisp restraint',
    palette: ['#FFFFFF', '#E4E4E7', '#111111'],
    previewBg: '#FAFAFA',
    previewInk: '#111111',
    previewAccent: '#D4D4D8',
  },
  {
    id: 'corporate',
    label: 'Corporate',
    note: 'Structured, authoritative, clear',
    palette: ['#0F172A', '#E2E8F0', '#334155'],
    previewBg: '#0F172A',
    previewInk: '#F8FAFC',
    previewAccent: '#475569',
  },
  {
    id: 'modern',
    label: 'Modern',
    note: 'Clean geometry & fluid rhythm',
    palette: ['#18181B', '#F4F4F5', '#52525B'],
    previewBg: '#18181B',
    previewInk: '#FFFFFF',
    previewAccent: '#71717A',
  },
  {
    id: 'luxury',
    label: 'Luxury',
    note: 'Editorial serif poise & deep blacks',
    palette: ['#050505', '#E5E5E5', '#737373'],
    previewBg: '#050505',
    previewInk: '#F5F5F5',
    previewAccent: '#A3A3A3',
  },
  {
    id: 'cinematic',
    label: 'Cinematic',
    note: 'High contrast, dramatic scale & motion',
    palette: ['#080808', '#FFFFFF', '#404040'],
    previewBg: '#09090B',
    previewInk: '#FFFFFF',
    previewAccent: '#52525B',
  },
  {
    id: 'colourful',
    label: 'Colourful',
    note: 'Expressive brand palette & warmth',
    palette: ['#1E1B4B', '#FDE68A', '#FB7185'],
    previewBg: '#1E1B4B',
    previewInk: '#FFFFFF',
    previewAccent: '#FB7185',
  },
  {
    id: 'futuristic',
    label: 'Futuristic',
    note: 'Technical precision & metallic accents',
    palette: ['#09090B', '#D4D4D8', '#27272A'],
    previewBg: '#09090B',
    previewInk: '#E4E4E7',
    previewAccent: '#A1A1AA',
  },
  {
    id: 'open',
    label: 'Open to suggestions',
    note: 'Recommend the best direction for us',
    palette: ['#262626', '#A1A1AA', '#FFFFFF'],
    previewBg: '#141414',
    previewInk: '#E4E4E7',
    previewAccent: '#3F3F46',
  },
];

export const ANIMATION_PREFERENCES = [
  'Subtle & restrained',
  'Balanced editorial motion',
  'Rich cinematic storytelling',
  'Minimal / fast static focus',
  'Open to recommendation',
] as const;

export const BUDGET_OPTIONS_INR = [
  'Below ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹75,000',
  '₹75,000–₹1,50,000',
  'Above ₹1,50,000',
  'Flexible budget',
  'Need a quotation',
] as const;

export const TIMELINE_OPTIONS = [
  'Within one week',
  'Within two weeks',
  'Within one month',
  'Within two to three months',
  'Flexible timeline',
  'Need consultation',
] as const;

export const DELIVERY_SUPPORT_OPTIONS = [
  'Hosting assistance',
  'Domain setup',
  'Deployment',
  'Source code handover',
  'Documentation',
  'Ongoing maintenance',
] as const;

export const INQUIRY_STATUSES = [
  'New',
  'Under Review',
  'Contacted',
  'Quotation Prepared',
  'Accepted',
  'In Development',
  'Completed',
  'Declined',
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];
