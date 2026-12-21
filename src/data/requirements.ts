import type { InquiryProjectType } from './services';

export interface RequirementOption {
  id: string;
  label: string;
  headline: string;
  description: string;
  typicalFocus: string[];
  inquiryType: InquiryProjectType;
}

export const REQUIREMENT_WORKFLOW_STEPS = [
  'Your Idea',
  'Requirements',
  'Design',
  'Engineering',
  'Your Product',
];

export const REQUIREMENT_OPTIONS: RequirementOption[] = [
  {
    id: 'website',
    label: 'Website',
    headline: 'A distinctive digital presence built for speed and clarity.',
    description:
      'Ideal for launching a brand, company portal, portfolio or product showcase with responsive craftsmanship and strong editorial presentation.',
    typicalFocus: ['Visual direction', 'Responsive layouts', 'Performance & SEO', 'Interactive polish'],
    inquiryType: 'Website',
  },
  {
    id: 'mobile-app',
    label: 'Mobile application',
    headline: 'Purpose-built mobile software shaped around everyday usability.',
    description:
      'Designed for intuitive touch ergonomics, reliable backend integration and smooth experiences across modern smartphone devices.',
    typicalFocus: ['App architecture', 'Touch-first UI', 'API integration', 'Cross-platform delivery'],
    inquiryType: 'Mobile application',
  },
  {
    id: 'web-app',
    label: 'Web application',
    headline: 'Interactive, browser-native platforms ready to grow with you.',
    description:
      'From client portals and SaaS tools to collaborative platforms, engineered with clean architecture and dependable interfaces.',
    typicalFocus: ['Core product UX', 'Scalable frontend', 'Backend & auth', 'Data modeling'],
    inquiryType: 'Web application',
  },
  {
    id: 'custom-software',
    label: 'Custom software',
    headline: 'Tailored engineering for problems no generic tool solves.',
    description:
      'Built directly around your rules, workflows and constraints — removing friction while giving you full clarity over the codebase.',
    typicalFocus: ['Requirements mapping', 'Custom logic', 'System integration', 'Documentation'],
    inquiryType: 'Custom software',
  },
  {
    id: 'ai-solution',
    label: 'AI solution',
    headline: 'Practical intelligence and automation integrated with care.',
    description:
      'Streamline repetitive workflows, surface insights or introduce AI-powered interactions where they genuinely elevate user experience.',
    typicalFocus: ['Workflow automation', 'AI integration', 'Data handling', 'Human oversight'],
    inquiryType: 'AI and automation',
  },
  {
    id: 'business-system',
    label: 'Business management system',
    headline: 'Unified internal tools that bring order to complex operations.',
    description:
      'Replace scattered spreadsheets and rigid tools with custom dashboards, administrative panels and structured team workflows.',
    typicalFocus: ['Admin dashboards', 'Role permissions', 'Process tracking', 'Structured reporting'],
    inquiryType: 'Custom software',
  },
  {
    id: 'something-new',
    label: 'Something entirely new',
    headline: 'Start with a blank slate and an honest conversation.',
    description:
      'Early concept, hybrid system or unconventional idea — share what you envision and we will help shape the right path from first principles.',
    typicalFocus: ['Discovery session', 'Feasibility framing', 'Prototype direction', 'Phased roadmap'],
    inquiryType: 'Other',
  },
];
