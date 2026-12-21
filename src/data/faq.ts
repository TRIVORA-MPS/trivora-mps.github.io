export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'types-of-projects',
    question: 'What types of projects does TRIVORA build?',
    answer:
      'We work across custom software, responsive websites, interactive web applications, mobile applications, AI and automation tools, UI/UX design, internal business management systems and early-stage MVPs. The exact stack and architecture are selected based on what each project requires.',
  },
  {
    id: 'specific-requirements',
    question: 'Can you develop a project based on my specific requirements?',
    answer:
      'Yes — that is the core of how TRIVORA operates. Rather than reselling generic, one-size-fits-all templates, we begin every engagement by understanding your individual workflow, audience, goals and constraints, then shape the solution around them.',
  },
  {
    id: 'how-to-start',
    question: 'How do I start a project?',
    answer:
      'Share an overview of your idea using the project inquiry section on this site, including your goals, approximate scope and timeline. From there, we review the details, discuss clarifications and outline a practical next step before any development begins.',
  },
  {
    id: 'pricing',
    question: 'How is project pricing determined?',
    answer:
      'Pricing depends on project scope, technical complexity, required integrations, design depth and desired timeline. Once requirements are clearly understood, we prepare a transparent proposal covering scope and agreed milestones.',
  },
  {
    id: 'timeline',
    question: 'How long does development take?',
    answer:
      'Timelines vary significantly by project size. Focused marketing websites or prototypes move faster, whereas custom web applications, mobile products or integrated business systems require staged discovery, engineering and testing. Realistic schedules are agreed during the Define phase.',
  },
  {
    id: 'existing-product',
    question: 'Can you improve an existing website or application?',
    answer:
      'Depending on the current codebase and technology stack, we can review an existing product to plan redesigns, performance refinements, UI/UX improvements or new feature additions. We will be transparent if a targeted refactor or fresh build makes more practical sense.',
  },
  {
    id: 'source-code',
    question: 'Do you provide source code and documentation?',
    answer:
      'Deliverables — including repository handover, source code ownership, setup instructions and documentation — are explicitly agreed as part of the project scope before work begins so there are no surprises at delivery.',
  },
  {
    id: 'maintenance',
    question: 'Is maintenance available after delivery?',
    answer:
      'Post-delivery updates, feature iterations and maintenance support can be discussed and structured separately according to the needs of the product and your team after the initial handover.',
  },
];
