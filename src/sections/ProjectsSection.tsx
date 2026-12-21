import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectBlueprint } from '../components/ProjectBlueprint';
import { Reveal } from '../components/Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onStartProject: () => void;
}

export function ProjectsSection({ onSelectProject, onStartProject }: ProjectsSectionProps) {
  const hasOnlyConcepts = PROJECTS.length > 0 && PROJECTS.every((project) => project.isConcept);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#080808] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <Reveal className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
              Selected Work
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
            >
              Ideas brought to life.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {hasOnlyConcepts
                ? 'Our portfolio is actively taking shape. Below are clearly labeled architectural concept explorations reflecting how we think about structure, usability and design.'
                : 'Selected systems, websites and digital products designed and engineered around individual client requirements.'}
            </p>
          </Reveal>
        </div>

        {/* Project showcase */}
        <div className="space-y-10 sm:space-y-14">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="group border border-[#262626] bg-[#0D0D0D] hover:border-[#3F3F46] transition-colors duration-500 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                {/* Preview area */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open details for ${project.name}`}
                  className={`relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-7 overflow-hidden cursor-pointer border-b lg:border-b-0 border-[#262626] text-left ${
                    index % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                  }`}
                >
                  <ProjectBlueprint project={project} />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#080808]/90 border border-[#2E2E2E] font-mono text-[10px] tracking-[0.16em] uppercase text-[#E4E4E7]">
                    {project.status}
                  </span>
                </button>

                {/* Metadata column */}
                <div
                  className={`lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-mono text-xs text-[#71717A]">{project.index}</span>
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#71717A]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white leading-tight">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 border border-[#262626] bg-[#141414] font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#1E1E1E] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#D4D4D8] transition-colors cursor-pointer"
                    >
                      <span>View Architecture Brief</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] hover:text-white transition-colors"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Transparent note when displaying concepts */}
        {hasOnlyConcepts && (
          <Reveal delay={0.12} className="mt-12">
            <div className="border border-[#1E1E1E] bg-[#0D0D0D] px-6 py-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
                <span className="text-white font-medium">Our work is taking shape.</span>{' '}
                We never publish fabricated client testimonials or invented metrics. Verified client
                case studies will appear here as delivered engagements conclude.
              </p>
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-1.5 border border-[#3A3A3A] hover:border-white px-5 py-2.5 text-sm text-white transition-colors shrink-0 cursor-pointer"
              >
                <span>Commission a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
