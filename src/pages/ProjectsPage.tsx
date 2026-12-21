import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  LIVE_DEMO_PROJECTS,
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategoryFilter,
} from '../data/projects';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { EDITORIAL_EASE } from '../components/Reveal';
import { CurtainImage, InteractiveTiltStage } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProjectsPage() {
  usePageMeta({
    title: 'Projects & Concept Work — TRIVORA',
    description:
      'Explore live TRIVORA demos alongside concept projects and internal prototypes across websites, software, mobile apps, and AI automation.',
  });

  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategories.includes(activeFilter));

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow="Projects · Digital Museum"
        titleLine1="Ideas shaped into"
        titleLine2="tangible products."
        subtitle="Live demos, original concepts, and internal prototypes — clearly identified."
        variant="left"
      />
      <section className="section-container py-16 sm:py-20">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8FA1B5]">
              Selected work · Live experiences
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-[-0.04em] text-white">
              Six ideas.
              <span className="block text-[#9AA4B0]">Six live worlds.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Explore six working demos spanning retail, e-commerce, portfolios, event design, and
              movie discovery.
            </p>
            <p className="mt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A]">
              TRIVORA Studio · 01—06
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {LIVE_DEMO_PROJECTS.map((project) => (
            <article
              key={project.url}
              className={`group relative isolate flex min-h-[330px] flex-col overflow-hidden border border-white/[0.1] bg-[#08090C] p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/30 ${
                project.index === '01'
                  ? 'md:col-span-2 xl:col-span-2'
                  : project.index === '06'
                    ? 'md:col-span-2 xl:col-span-3'
                    : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(ellipse 70% 70% at 100% 0%, rgba(220,233,247,0.10), transparent 72%)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-5 select-none font-display text-[10rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.055]"
              >
                {project.index}
              </span>
              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/[0.1] pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#A1AAB5]">
                  LIVE DEMO · {project.index} / 06
                </span>
                <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] uppercase text-[#8FA1B5]">
                  <span className="h-1.5 w-1.5 bg-[#DCE9F7] shadow-[0_0_10px_rgba(220,233,247,0.7)]" />
                  {project.category}
                </span>
              </div>
              <div className="relative z-10 mt-8">
                <h3
                  className={`max-w-2xl font-display font-medium leading-tight tracking-[-0.025em] text-white ${
                    project.index === '01' ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {project.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>
              <div className="relative z-10 mt-auto pt-8">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-3 border border-white/15 px-4 py-3 text-xs font-mono tracking-[0.14em] uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                >
                  <span>Explore live demo</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-container py-16 sm:py-24">
        <div className="mb-8">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8FA1B5]">
            Concept & prototype showcase
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-12 flex flex-wrap gap-2 pb-10 border-b border-[#1E1E1E]"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-mono tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#050505] border-white font-medium'
                    : 'bg-[#0E0E0E] text-[#A1A1AA] border-[#262626] hover:border-[#52525B] hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-14 space-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                className="group"
              >
                <Link to={`/projects/${project.slug}`} className="block">
                  <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#1E1E1E] hover:border-[#3F3F46] bg-[#0B0B0B] overflow-hidden transition-colors">
                    <div
                      className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#111111] ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <InteractiveTiltStage className="w-full h-full" intensity={3.5}>
                        <CurtainImage
                          src={project.imageUrl || '/images/project-ops-laptop.jpg'}
                          alt={project.imageAlt || project.name}
                          containerClassName="w-full h-full"
                        />
                      </InteractiveTiltStage>
                      <span className="absolute top-4 left-4 px-3 py-1 bg-[#050505]/85 backdrop-blur border border-white/15 font-mono text-[10px] tracking-[0.16em] uppercase text-[#E4E4E7]">
                        {project.status}
                      </span>
                    </div>

                    <div
                      className={`lg:col-span-5 p-8 sm:p-11 flex flex-col justify-between gap-8 ${
                        idx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A]">
                          {project.index} · {project.category}
                        </span>
                        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white">
                          {project.name}
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                          {project.tagline}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 border border-[#262626] bg-[#121212] font-mono text-[10px] text-[#D4D4D8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 border-t border-[#1E1E1E] flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                          <span>Read Case Study</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Truthful note */}
        <div className="mt-20 border border-[#1E1E1E] bg-[#0D0D0D] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
            <strong className="text-white font-medium">Honest showcase policy:</strong> Generated
            concept mockups are never presented as completed client engagements. Verified client
            case studies are added as projects conclude.
          </p>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3 text-sm font-medium shrink-0 transition-colors"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
