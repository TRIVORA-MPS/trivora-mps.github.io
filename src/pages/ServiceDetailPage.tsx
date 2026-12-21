import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlug } from '../data/services';
import { PROJECTS } from '../data/projects';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  usePageMeta({
    title: service ? `${service.title} — TRIVORA` : 'Service Not Found — TRIVORA',
    description: service?.shortDescription || 'Explore TRIVORA engineering services.',
  });

  if (!service) return <NotFoundPage />;

  const relatedProjects = PROJECTS.filter((p) => service.relatedProjectSlugs.includes(p.slug));

  return (
    <div className="bg-[#050505] pt-28">
      {/* Service Hero */}
      <section className="section-container py-14 sm:py-20 border-b border-[#1A1A1A]">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Services</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <Reveal className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs text-[#71717A]">{service.index}</span>
              <span className="inline-flex items-center justify-center w-10 h-10 border border-[#262626] text-white">
                <ServiceIcon id={service.icon} className="w-4 h-4" />
              </span>
            </div>
            <h1
              className="font-display font-semibold tracking-[-0.036em] leading-[1.02] text-white"
              style={{ fontSize: 'clamp(2.4rem, 5.8vw, 5.25rem)' }}
            >
              {service.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-xl text-[#A1A1AA] font-light leading-relaxed">
              {service.heroLead}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 flex lg:justify-end" delay={0.1}>
            <Link
              to={`/start-project?service=${service.slug}`}
              className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-7 py-4 text-sm font-medium transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Problems solved + Possible features */}
      <section className="surface-light py-20 sm:py-28">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#52525B]">
              Problems It Solves
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#080808] tracking-[-0.025em]">
              Removing friction at the source.
            </h2>
            <ul className="space-y-4 pt-2">
              {service.problemsSolved.map((problem) => (
                <li
                  key={problem}
                  className="border-l-2 border-[#080808] pl-4 text-sm sm:text-base text-[#3F3F46] leading-relaxed"
                >
                  {problem}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-6" delay={0.08}>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#52525B]">
              Possible Features
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.possibleFeatures.map((feat) => (
                <div
                  key={feat}
                  className="bg-white border border-[#D4D4D8] p-5 flex items-start gap-3"
                >
                  <Check className="w-4 h-4 text-[#080808] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span className="text-sm text-[#18181B] leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Development approach & representative stack */}
      <section className="py-20 sm:py-28 bg-[#080808] border-t border-[#1A1A1A]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
              Development Approach
            </p>
            <div className="divide-y divide-[#1E1E1E] border-t border-[#1E1E1E]">
              {service.approach.map((step, i) => (
                <div key={step} className="py-6 flex gap-5">
                  <span className="font-mono text-xs text-[#71717A] mt-1">0{i + 1}</span>
                  <p className="text-base sm:text-lg text-[#E4E4E7] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 space-y-6" delay={0.1}>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
              Representative Technologies
            </p>
            <div className="flex flex-wrap gap-2.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 border border-[#262626] bg-[#111111] font-mono text-xs text-[#E4E4E7]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-xs text-[#71717A] leading-relaxed">
              Exact tools are selected around each project’s requirements and maintainability goals.
            </p>

            {service.faqs.length > 0 && (
              <div className="pt-6 border-t border-[#1E1E1E] space-y-5">
                <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
                  Quick FAQ
                </p>
                {service.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="font-display text-base font-medium text-white">{faq.q}</h3>
                    <p className="mt-1.5 text-sm text-[#A1A1AA] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Related concept projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 bg-[#050505] border-t border-[#1A1A1A]">
          <div className="section-container">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A] mb-8">
              Related Concept Explorations
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="group border border-[#1E1E1E] hover:border-[#3F3F46] bg-[#0D0D0D] overflow-hidden transition-colors"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#111111]">
                    <img
                      src={proj.imageUrl}
                      alt={proj.imageAlt || proj.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#71717A]">
                        {proj.status}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-medium text-white">
                        {proj.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-white shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
