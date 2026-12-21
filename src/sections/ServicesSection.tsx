import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES, type InquiryProjectType } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';

interface ServicesSectionProps {
  onSelectServiceInquiry: (projectType: InquiryProjectType, titleHint: string) => void;
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0]?.id ?? null);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#0D0D0D] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <Reveal className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
              What We Build
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
            >
              Built around your requirements.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Every engagement starts with your objective. Expand any capability below to explore
              how we approach custom engineering and design.
            </p>
          </Reveal>
        </div>

        {/* Editorial expandable service rows */}
        <div className="border-t border-[#262626] divide-y divide-[#262626]">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`group transition-colors duration-300 ${
                  isOpen ? 'bg-[#121212]' : 'hover:bg-[#101010]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  className="w-full text-left px-4 sm:px-7 py-7 sm:py-9 grid grid-cols-12 gap-4 items-center cursor-pointer"
                >
                  {/* Index + Icon */}
                  <div className="col-span-3 sm:col-span-2 lg:col-span-2 flex items-center gap-3 sm:gap-5">
                    <span className="font-mono text-xs text-[#71717A] group-hover:text-white transition-colors">
                      {service.index}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 border transition-colors duration-300 ${
                        isOpen
                          ? 'border-white text-white bg-white/[0.06]'
                          : 'border-[#262626] text-[#A1A1AA] group-hover:border-[#52525B] group-hover:text-white'
                      }`}
                    >
                      <ServiceIcon id={service.icon} className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Title & summary */}
                  <div className="col-span-7 sm:col-span-8 lg:col-span-9 pr-2">
                    <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-[#A1A1AA] max-w-2xl leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Expand icon */}
                  <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 border transition-colors duration-300 ${
                        isOpen
                          ? 'border-white text-white'
                          : 'border-[#262626] text-[#71717A] group-hover:border-[#52525B] group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-7 pb-9 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#1E1E1E]">
                        <div className="lg:col-span-2 hidden lg:block" />

                        <div className="lg:col-span-5 space-y-4 pt-4">
                          <h4 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A]">
                            Approach
                          </h4>
                          <p className="text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed">
                            {service.details.overview}
                          </p>
                          <p className="text-xs sm:text-sm text-[#71717A] pt-1">
                            <span className="text-[#A1A1AA] font-medium">Ideal for:</span>{' '}
                            {service.details.idealFor}
                          </p>
                        </div>

                        <div className="lg:col-span-5 pt-4 flex flex-col justify-between gap-6">
                          <div>
                            <h4 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-3.5">
                              Typical Scope Elements
                            </h4>
                            <ul className="space-y-2">
                              {service.details.capabilities.map((cap) => (
                                <li
                                  key={cap}
                                  className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                                >
                                  <span className="mt-2 w-1.5 h-px bg-white/70 shrink-0" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                onSelectServiceInquiry(service.inquiryType, service.title)
                              }
                              className="inline-flex items-center gap-2 border border-white/80 hover:bg-white hover:text-[#080808] text-white px-5 py-2.5 text-xs font-mono tracking-[0.12em] uppercase transition-colors duration-300 cursor-pointer"
                            >
                              <span>Inquire About This Service</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
