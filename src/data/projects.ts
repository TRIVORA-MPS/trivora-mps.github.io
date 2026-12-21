/**
 * Reusable project showcase configuration.
 *
 * Truthfulness rule:
 * Only mark `isConcept: false` for real, delivered projects with verified details.
 * Until client engagements are published, entries below are transparently labeled
 * as Concept Explorations demonstrating TRIVORA's architectural and design approach.
 */

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  status: 'Concept Exploration' | 'In Development' | 'Delivered';
  isConcept: boolean;
  tagline: string;
  requirement: string;
  problemStatement: string;
  proposedSolution: string;
  technologies: string[];
  /** Optional real screenshot path (e.g. '/projects/my-app.webp'). Leave empty for architectural SVG preview. */
  screenshotUrl?: string;
  screenshotAlt?: string;
  /** Optional live demo link when available */
  demoUrl?: string;
  /** Visual blueprint pattern used when no screenshotUrl is supplied */
  blueprintVariant: 'grid' | 'workflow' | 'editorial';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-ops',
    index: '01',
    name: 'Operations Command Architecture',
    category: 'Business Management System',
    status: 'Concept Exploration',
    isConcept: true,
    tagline: 'A unified internal workspace blueprint for multi-team workflow coordination.',
    requirement:
      'Internal concept exploring how fragmented spreadsheets, task approvals and reporting records can be consolidated into one calm, role-aware platform.',
    problemStatement:
      'Growing teams often lose visibility across disconnected documents and manual status threads, leading to duplicated effort and unclear ownership.',
    proposedSolution:
      'A modular dashboard architecture pairing structured record views, filterable workflows and keyboard-first navigation with clean role separation.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js'],
    blueprintVariant: 'grid',
  },
  {
    id: 'atlas-workflow',
    index: '02',
    name: 'Intelligent Document Flow',
    category: 'AI & Automation Concept',
    status: 'Concept Exploration',
    isConcept: true,
    tagline: 'Human-in-the-loop automation interface for structured intake and review.',
    requirement:
      'Concept study examining how repetitive intake parsing and classification can be accelerated while keeping human reviewers firmly in control.',
    problemStatement:
      'Manual triage of unstructured briefs and requests consumes hours, yet fully opaque automation undermines trust and accuracy.',
    proposedSolution:
      'A two-pane review workspace combining automated field extraction, side-by-side source verification and one-click routing approvals.',
    technologies: ['Next.js', 'TypeScript', 'Python', 'API Integration'],
    blueprintVariant: 'workflow',
  },
  {
    id: 'monolith-commerce',
    index: '03',
    name: 'Editorial Digital Flagship',
    category: 'Website & Product Experience',
    status: 'Concept Exploration',
    isConcept: true,
    tagline: 'Minimalist web storefront and storytelling framework prioritizing speed and typography.',
    requirement:
      'Design and frontend architecture exploration demonstrating how high-contrast editorial typography elevates brand perception without heavy visuals.',
    problemStatement:
      'Many corporate and product websites suffer from cluttered layouts, generic templates and slow asset-heavy pages that dilute clarity.',
    proposedSolution:
      'A static-first responsive layout system built around disciplined spacing, crisp micro-interactions, accessible contrast and sub-second page painting.',
    technologies: ['React', 'Vite', 'Framer Motion', 'Semantic HTML'],
    blueprintVariant: 'editorial',
  },
];
