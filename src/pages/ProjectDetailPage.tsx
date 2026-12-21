import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { Reveal } from '../components/Reveal';
import { HeaderParticleField } from '../components/flagship/HeaderParticleField';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

const PARTICLE_OVERLAY_CLASS = 'z-20 opacity-45 mix-blend-screen';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  usePageMeta({
    title: project ? `${project.name} — TRIVORA Case Study` : 'Project Not Found — TRIVORA',
    description: project?.tagline || 'Explore TRIVORA case studies and concept explorations.',
  });

  if (!project) return <NotFoundPage />;

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container relative isolate py-14 sm:py-20">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Projects</span>
        </Link>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="px-3 py-1 border border-[#3A3A3A] bg-[#111111] font-mono text-[10px] tracking-[0.18em] uppercase text-white">
              {project.status}
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A]">
              {project.category}
            </span>
          </div>
          <h1
            className="font-display font-semibold tracking-[-0.036em] leading-[1.02] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.4rem, 5.8vw, 5.25rem)' }}
          >
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-xl text-[#A1A1AA] font-light leading-relaxed">
            {project.tagline}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#1E1E1E] bg-[#111111]">
            <img
              src={project.imageUrl}
              alt={project.imageAlt || project.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        {project.isConcept && (
          <div className="mt-8 border-l-2 border-white bg-[#111111] px-6 py-4 text-sm text-[#D4D4D8]">
            <strong className="text-white font-medium">Concept Disclaimer:</strong> This case study
            is an original {project.status.toLowerCase()} created by TRIVORA to illustrate product
            design and software architecture. It does not represent a client engagement or measured
            commercial results.
          </div>
        )}

        <HeaderParticleField variant="center" className={PARTICLE_OVERLAY_CLASS} />
      </section>

      {/* Case study narrative — cohesive 2050 obsidian surface */}
      <section className="relative isolate py-20 sm:py-28 bg-[#08090C] border-y border-white/[0.07]">
        <div className="section-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8FA1B5]">
                Overview
              </p>
            </div>
            <div className="lg:col-span-8 text-lg sm:text-xl text-[#E4E8EE] leading-relaxed">
              {project.overview}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/[0.08]">
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8FA1B5] mb-3">
                The Challenge
              </h2>
              <p className="text-sm sm:text-[15px] text-[#A9B2BE] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8FA1B5] mb-3">
                The Requirement
              </h2>
              <p className="text-sm sm:text-[15px] text-[#A9B2BE] leading-relaxed">
                {project.requirement}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8FA1B5] mb-3">
                The Product
              </h2>
              <p className="text-sm sm:text-[15px] text-[#A9B2BE] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>
        </div>
        <HeaderParticleField variant="center" className={PARTICLE_OVERLAY_CLASS} />
      </section>

      {/* Features, UX, Stack */}
      <section className="relative isolate py-20 sm:py-28 bg-[#080808]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
              Product Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 pb-3 border-b border-[#1A1A1A] text-sm sm:text-base text-[#E4E4E7]"
                >
                  <Check className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-6 space-y-8" delay={0.08}>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A] mb-3">
                User Experience
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {project.userExperience}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A] mb-3">
                Development Approach
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {project.developmentApproach}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A] mb-3">
                Representative Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 border border-[#262626] bg-[#111111] font-mono text-xs text-[#E4E4E7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/start-project"
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-6 py-3.5 text-sm text-white transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
        <HeaderParticleField variant="center" className={PARTICLE_OVERLAY_CLASS} />
      </section>
    </div>
  );
}
