import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { InteractiveLabDemo, type LabDemoId } from '../components/flagship/InteractiveLabDemos';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

function mapServiceToDemo(id: string): LabDemoId {
  if (id.includes('website')) return 'website';
  if (id.includes('mobile')) return 'mobile';
  if (id.includes('ui-ux')) return 'ui-ux';
  if (id.includes('ai')) return 'ai';
  if (id.includes('management')) return 'management';
  if (id.includes('mvp')) return 'mvp';
  return 'software';
}

export default function ServicesPage() {
  usePageMeta({
    title: 'Services — TRIVORA | The Engineering Lab',
    description:
      'Interactive demonstrations across custom software, websites, web apps, mobile apps, AI automation and UI/UX design.',
  });

  const [activeId, setActiveId] = useState(SERVICES[1].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow="Services · The Engineering Lab"
        titleLine1="Test the craft."
        titleLine2="Explore every discipline."
        subtitle="Interact with live miniature demonstrations representing what TRIVORA engineers."
        variant="left"
      />

      <section className="section-container py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Discipline list */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {SERVICES.map((svc) => {
              const isActive = svc.id === activeService.id;
              return (
                <div key={svc.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(svc.id)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-5 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                      isActive ? 'pl-3 text-white' : 'text-[#7F8792] hover:text-[#DCE2E8]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px]">{svc.index}</span>
                      <span className="font-display text-xl font-medium">{svc.title}</span>
                    </div>
                    <span
                      className={`h-px transition-all ${
                        isActive ? 'w-7 bg-[#DCE9F7]' : 'w-2 bg-white/15'
                      }`}
                    />
                  </button>

                  {/* Mobile inline interactive demo */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="lg:hidden overflow-hidden pb-6 space-y-4"
                      >
                        <div className="border border-white/12 bg-[#0B0D10] min-h-[300px]">
                          <InteractiveLabDemo demoId={mapServiceToDemo(svc.id)} />
                        </div>
                        <p className="text-sm text-[#A1A9B3]">{svc.tagline}</p>
                        <Link
                          to={`/services/${svc.slug}`}
                          className="inline-flex items-center gap-1.5 bg-white text-[#050505] px-5 py-2.5 text-xs font-medium"
                        >
                          <span>Service Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky live lab chamber */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28 border border-white/12 bg-[#0B0D10]">
            <div className="min-h-[430px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full"
                >
                  <InteractiveLabDemo demoId={mapServiceToDemo(activeService.id)} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="p-7 border-t border-white/[0.08] bg-[#0D0F13] flex items-center justify-between gap-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
                  {activeService.index} · {activeService.title}
                </span>
                <p className="mt-1.5 text-sm text-[#C4CBD4] max-w-md">{activeService.tagline}</p>
              </div>
              <Link
                to={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] px-6 py-3 text-sm font-medium shrink-0 transition-colors"
              >
                <span>Open Lab Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
