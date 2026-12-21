export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const PHILOSOPHY_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Understand deeply.',
    description:
      'Every meaningful solution begins with listening carefully to context, goals, constraints and the people who will rely on what we build.',
  },
  {
    number: '02',
    title: 'Engineer precisely.',
    description:
      'Thoughtful architecture, readable code and intentional interfaces ensure every decision serves a clear functional and aesthetic purpose.',
  },
  {
    number: '03',
    title: 'Deliver with purpose.',
    description:
      'From initial prototype to final handover, we focus on reliability, clarity and building foundations prepared for real-world growth.',
  },
];

export const CORE_VALUES: string[] = [
  'Innovation',
  'Integrity',
  'Collaboration',
  'Quality',
  'Continuous improvement',
  'Client-focused development',
];

export interface WhyTrivoraItem {
  index: string;
  title: string;
  description: string;
  icon: 'target' | 'message' | 'layers' | 'sparkles' | 'file' | 'git' | 'shield';
}

export const WHY_TRIVORA_ITEMS: WhyTrivoraItem[] = [
  {
    index: '01',
    title: 'Solutions tailored to individual requirements.',
    description:
      'We do not force your ideas into rigid templates. Architecture, design and features are shaped directly around what your project demands.',
    icon: 'target',
  },
  {
    index: '02',
    title: 'Clear communication throughout development.',
    description:
      'Regular updates, direct founder involvement and straightforward conversations keep expectations aligned at every stage.',
    icon: 'message',
  },
  {
    index: '03',
    title: 'Modern and maintainable engineering.',
    description:
      'Clean structure, contemporary tooling and disciplined conventions make your software easier to understand, extend and support over time.',
    icon: 'layers',
  },
  {
    index: '04',
    title: 'Attention to design and usability.',
    description:
      'Visual precision and practical ergonomics work hand in hand — so your product feels composed, fast and intuitive from first interaction.',
    icon: 'sparkles',
  },
  {
    index: '05',
    title: 'Transparent project scope.',
    description:
      'Priorities, deliverables and milestones are defined clearly upfront so everyone knows what is being built and how decisions are made.',
    icon: 'file',
  },
  {
    index: '06',
    title: 'Flexible development approach.',
    description:
      'Requirements evolve. Our iterative workflow adapts thoughtfully without sacrificing structural clarity or technical discipline.',
    icon: 'git',
  },
  {
    index: '07',
    title: 'Quality-focused delivery.',
    description:
      'Before handover, work is reviewed across responsiveness, accessibility, edge cases and functional alignment with your brief.',
    icon: 'shield',
  },
];
