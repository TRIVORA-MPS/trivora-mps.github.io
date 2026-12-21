import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

const PREVIEW_IMAGES: Record<string, string> = {
  software: '/images/project-ops-laptop.jpg',
  website: '/images/project-editorial-desktop.jpg',
  webapp: '/images/project-ops-laptop.jpg',
  mobile: '/images/project-ai-mobile.jpg',
  ai: '/images/project-ai-mobile.jpg',
  uiux: '/images/project-editorial-desktop.jpg',
  management: '/images/project-ops-laptop.jpg',
  mvp: '/images/hero-sculpture.jpg',
};

export default function ServicesPage() {
  usePageMeta({
    title: 'Services — TRIVORA | Engineering solutions. Creating possibilities.',
    description:
      'Explore TRIVORA’s custom software, website, web app, mobile app, AI & automation, UI/UX design, business management systems and MVP development capabilities.',
  });

  return (
    <div className="bg-[#050505] pt-28">
      {/* Header */}
      <section className="section-container py-16 sm:py-24 border-b border-[#1A1A1A]">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
            Our Services
          </p>
          <h1
            className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 6.4vw, 5.75rem)' }}
          >
            Engineering solutions.
            <br />
            <span className="text-[#71717A]">Creating possibilities.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Every capability below is shaped directly around your requirements. Select any service
            to explore typical features, engineering approach and relevant project concepts.
          </p>
        </Reveal>
      </section>

      {/* Alternating editorial service sections */}
      <section className="divide-y divide-[#1A1A1A]">
        {SERVICES.map((service, idx) => {
          const isLight = idx === 2 || idx === 6;
          return (
            <div
              key={service.id}
              className={isLight ? 'surface-light py-20 sm:py-28' : 'bg-[#080808] py-20 sm:py-28'}
            >
              <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <Reveal
                    className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs ${
                          isLight ? 'text-[#52525B]' : 'text-[#71717A]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 border ${
                          isLight
                            ? 'border-[#D4D4D8] text-[#080808]'
                            : 'border-[#262626] text-white'
                        }`}
                      >
                        <ServiceIcon id={service.icon} className="w-4 h-4" />
                      </span>
                    </div>

                    <h2
                      className={`font-display font-semibold tracking-[-0.03em] leading-[1.06] ${
                        isLight ? 'text-[#080808]' : 'text-white'
                      }`}
                      style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
                    >
                      {service.title}
                    </h2>

                    <p
                      className={`text-base sm:text-[17px] leading-relaxed max-w-xl ${
                        isLight ? 'text-[#3F3F46]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {service.heroLead}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 border font-mono text-[11px] ${
                            isLight
                              ? 'border-[#D4D4D8] text-[#3F3F46] bg-white'
                              : 'border-[#262626] text-[#A1A1AA] bg-[#111111]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap gap-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors ${
                          isLight
                            ? 'bg-[#080808] text-white hover:bg-[#27272A]'
                            : 'bg-white text-[#050505] hover:bg-[#E4E4E7]'
                        }`}
                      >
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/start-project?service=${service.slug}`}
                        className={`inline-flex items-center gap-2 border px-6 py-3 text-sm transition-colors ${
                          isLight
                            ? 'border-[#080808]/30 text-[#080808] hover:border-[#080808]'
                            : 'border-[#3A3A3A] text-white hover:border-white'
                        }`}
                      >
                        <span>Start a Project</span>
                      </Link>
                    </div>
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className={`group block aspect-[16/10] overflow-hidden border ${
                        isLight ? 'border-[#D4D4D8] bg-[#111111]' : 'border-[#262626] bg-[#111111]'
                      }`}
                    >
                      <img
                        src={PREVIEW_IMAGES[service.previewVariant] || '/images/hero-sculpture.jpg'}
                        alt={`${service.title} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
