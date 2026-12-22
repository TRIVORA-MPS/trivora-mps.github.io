import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlug } from '../data/services';
import { PROJECTS } from '../data/projects';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { InteractiveLabDemo, type LabDemoId } from '../components/flagship/InteractiveLabDemos';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

function mapDemo(id: string): LabDemoId {
  if (id.includes('website')) return 'website';
  if (id.includes('mobile')) return 'mobile';
  if (id.includes('ui-ux')) return 'ui-ux';
  if (id.includes('ai')) return 'ai';
  if (id.includes('management')) return 'management';
  if (id.includes('mvp')) return 'mvp';
  return 'software';
}

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  usePageMeta({
    title: service ? `${service.title} — TRIVORA` : 'Service Not Found — TRIVORA',
    description: service?.shortDescription || 'Explore TRIVORA engineering services.',
  });

  if (!service) return <NotFoundPage />;
  const related = PROJECTS.filter((p) => service.relatedProjectSlugs.includes(p.slug));

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow={`Engineering Lab · ${service.index}`}
        titleLine1={service.title}
        subtitle={service.heroLead}
        variant="center"
      >
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to={`/start-project?service=${service.slug}`}
            className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] px-7 py-3.5 text-sm font-medium transition-colors"
          >
            <span>Configure This Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-white px-6 py-3.5 text-sm text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Services</span>
          </Link>
        </div>
      </ArchitecturalHeader>

      {/* Live interactive demonstration */}
      <section className="section-container py-16 sm:py-24">
        <div className="border border-white/12 bg-[#0B0D10] min-h-[380px] overflow-hidden">
          <InteractiveLabDemo demoId={mapDemo(service.id)} />
        </div>
      </section>

      {/* Unified dark obsidian capability breakdown */}
      <section className="py-20 bg-[#08090C] border-y border-white/[0.07]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8FA1B5]">
              Challenges Solved
            </p>
            <ul className="space-y-4">
              {service.problemsSolved.map((p) => (
                <li
                  key={p}
                  className="border-l border-[#DCE9F7]/40 pl-4 text-sm sm:text-base text-[#C4CBD4] leading-relaxed"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8FA1B5]">
              Core Capabilities
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.possibleFeatures.map((feat) => (
                <div
                  key={feat}
                  className="border border-white/10 bg-[#0E1015] p-4 flex items-start gap-3 text-sm text-[#E4E8EE]"
                >
                  <Check className="w-4 h-4 text-[#DCE9F7] mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related concepts */}
      {related.length > 0 && (
        <section className="section-container py-20">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8FA1B5] mb-8">
            Related Concept Installations
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="group border border-white/10 hover:border-[#DCE9F7]/40 bg-[#0A0C0F] overflow-hidden transition-colors"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={proj.imageUrl}
                    alt={proj.imageAlt || proj.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex items-baseline justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#85888E]">
                      {proj.status}
                    </span>
                    <h3 className="font-display text-xl text-white mt-1">{proj.name}</h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#85888E] group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
