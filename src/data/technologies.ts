export interface TechnologyCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

/**
 * Editable technology stack configuration.
 * Presented as tools selected based on each project's individual requirements —
 * without implying official partnerships or sponsorships.
 */
export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & Interface',
    description: 'Fast, responsive and accessible user interfaces.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'backend',
    label: 'Backend & Languages',
    description: 'Maintainable logic, APIs and server architectures.',
    items: ['Node.js', 'Python', 'Java', 'PHP'],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    description: 'Cross-platform mobile product experiences.',
    items: ['Flutter'],
  },
  {
    id: 'data',
    label: 'Data & Storage',
    description: 'Structured relational and document persistence.',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    id: 'platform',
    label: 'Engineering & Deployment',
    description: 'Version control, collaboration and modern cloud delivery.',
    items: ['GitHub', 'Cloud Platforms'],
  },
];
