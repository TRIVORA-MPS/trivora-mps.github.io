import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceVisualStage } from '../components/ServiceVisualStage';
import { EDITORIAL_EASE, MaskLineReveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * V3 Interactive Services Explorer:
 * Desktop: large service index on the left, live transforming visual stage on the right.
 * Mobile: touch-friendly accordion/selector revealing each service's exclusive visual state.
 */
export default function ServicesPage() {
  usePageMeta({
    title: 'Services — TRIVORA | Interactive Explorer',
    description:
      'Explore TRIVORA’s 8 custom engineering and design capabilities through an interactive visual stage.',
  });

  const [activeId, setActiveId] = useState(SERVICES[1].id); // Default to Website Development exclusive showcase
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <div className="bg-[#050505] pt-28 min-h-screen">
      {/* Compact Header */}
      <section className="section-container py-14 sm:py-20 border-b border-[#1A1A1A]">
        <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
          Capabilities
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1
            className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
          >
            <MaskLineReveal immediate>Designed with purpose.</MaskLineReveal>
            <MaskLineReveal immediate delay={0.1} className="text-[#71717A]">
              Engineered for what matters.
            </MaskLineReveal>
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xs leading-relaxed">
            Select any discipline to preview how we shape custom products.
          </p>
        </div>
      </section>

      {/* Interactive Split Explorer */}
      <section className="section-container py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Service Index */}
          <div className="lg:col-span-5 divide-y divide-[#1A1A1A] border-t border-b border-[#1A1A1A]">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <div key={service.id}>
                  <button
                    type="button"
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) setActiveId(service.id);
                    }}
                    onFocus={() => setActiveId(service.id)}
                    onClick={() => setActiveId(service.id)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                      isActive ? 'pl-3 text-white' : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px]">{service.index}</span>
                      <span className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em]">
                        {service.shortTitle}
                      </span>
                    </div>
                    <span
                      className={`h-px transition-all duration-300 ${
                        isActive ? 'w-8 bg-white' : 'w-3 bg-[#2E2E2E]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mobile inline expandable visual stage */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="lg:hidden overflow-hidden pb-6 space-y-4"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden border border-[#262626]">
                          <ServiceVisualStage service={service} />
                        </div>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          {service.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <Link
                            to={`/services/${service.slug}`}
                            className="inline-flex items-center gap-1.5 bg-white text-[#050505] px-5 py-2.5 text-xs font-medium"
                          >
                            <span>Explore Service</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            to={`/start-project?service=${service.slug}`}
                            className="inline-flex items-center gap-1.5 border border-[#3F3F46] text-white px-5 py-2.5 text-xs"
                          >
                            <span>Start a Project</span>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Desktop Cinematic Stage */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28 space-y-6">
            <div className="aspect-[16/10] w-full border border-[#262626] bg-[#0B0B0B] overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  className="w-full h-full"
                >
                  <ServiceVisualStage service={activeService} />
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${activeService.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="flex items-start justify-between gap-8 pt-2"
              >
                <div className="max-w-xl">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A]">
                    {activeService.index} · {activeService.title}
                  </span>
                  <p className="mt-2 text-base text-[#D4D4D8] leading-relaxed">
                    {activeService.tagline}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3 text-sm font-medium transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
