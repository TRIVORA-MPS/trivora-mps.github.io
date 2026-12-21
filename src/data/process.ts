export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    summary:
      'Understand the client’s goals, requirements, audience, challenges and expectations before writing a single line of code.',
    outputs: ['Requirement brief', 'Goal alignment', 'Constraint mapping'],
  },
  {
    number: '02',
    title: 'Define',
    summary:
      'Establish the project scope, technical requirements, priorities, milestones and a transparent development strategy.',
    outputs: ['Scope outline', 'Technical plan', 'Milestone roadmap'],
  },
  {
    number: '03',
    title: 'Design',
    summary:
      'Create wireframes, prototypes, user interfaces and a cohesive visual direction aligned closely with your vision.',
    outputs: ['User flows', 'Interface design', 'Interactive preview'],
  },
  {
    number: '04',
    title: 'Develop',
    summary:
      'Build the product using appropriate technologies, maintainable architecture and disciplined modern engineering practices.',
    outputs: ['Modular codebase', 'Iterative builds', 'Progress check-ins'],
  },
  {
    number: '05',
    title: 'Test and Refine',
    summary:
      'Validate functionality, responsiveness, accessibility, performance and alignment with every agreed client requirement.',
    outputs: ['Device & viewport QA', 'Accessibility review', 'Refinement passes'],
  },
  {
    number: '06',
    title: 'Deliver',
    summary:
      'Prepare the product for deployment, provide clear documentation and complete the agreed handover smoothly.',
    outputs: ['Deployment setup', 'Technical docs', 'Structured handover'],
  },
];
