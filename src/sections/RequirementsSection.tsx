import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { REQUIREMENT_OPTIONS, REQUIREMENT_WORKFLOW_STEPS } from '../data/requirements';
import type { InquiryProjectType } from '../data/services';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';

interface RequirementsSectionProps {
  onConfigureInquiry: (projectType: InquiryProjectType, note: string) => void;
}

export function RequirementsSection({ onConfigureInquiry }: RequirementsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(REQUIREMENT_OPTIONS[0].id);
  const activeOption =
    REQUIREMENT_OPTIONS.find((item) => item.id === selectedId) ?? REQUIREMENT_OPTIONS[0];

  return (
    <section
      id="requirements"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#080808] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <Reveal className="max-w-4xl">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
            Client Requirements
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
          >
            You bring the idea.
            <br />
            <span className="text-[#71717A]">We build the solution.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Every project begins with your requirements. Whether you need a simple website, a custom
            application or a complete digital platform, we work with your vision to create a
            solution tailored to your needs.
          </p>
        </Reveal>

        {/* Animated workflow pipeline */}
        <Reveal delay={0.12} className="mt-14 sm:mt-16">
          <div className="border border-[#1E1E1E] bg-[#0D0D0D] px-5 py-6 sm:px-8 sm:py-7 overflow-x-auto">
            <ol
              aria-label="Project transformation workflow"
              className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-y-4 gap-x-3"
            >
              {REQUIREMENT_WORKFLOW_STEPS.map((step, index) => (
                <li key={step} className="flex items-center gap-3 sm:gap-4 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-[#71717A]">0{index + 1}</span>
                    <span
                      className={`font-display text-sm sm:text-base font-medium tracking-[-0.01em] ${
                        index === REQUIREMENT_WORKFLOW_STEPS.length - 1
                          ? 'text-white'
                          : 'text-[#D4D4D8]'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  {index < REQUIREMENT_WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#52525B] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* Interactive requirement selector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-5">
              Select what you want to build
            </p>
            <div
              role="radiogroup"
              aria-label="Project type selector"
              className="flex flex-wrap gap-2.5"
            >
              {REQUIREMENT_OPTIONS.map((option) => {
                const isSelected = option.id === activeOption.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(option.id)}
                    className={`px-4 py-3 text-sm font-medium border transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-white text-[#080808] border-white'
                        : 'bg-[#101010] text-[#D4D4D8] border-[#262626] hover:border-[#52525B] hover:text-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#262626] bg-[#101010] p-7 sm:p-9 min-h-[270px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOption.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A]">
                    Selected Focus — {activeOption.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-medium tracking-[-0.02em] text-white leading-snug">
                    {activeOption.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
                    {activeOption.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeOption.typicalFocus.map((focus) => (
                      <span
                        key={focus}
                        className="px-2.5 py-1 border border-[#262626] bg-[#151515] font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-6 border-t border-[#1E1E1E] flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-[#71717A]">
                  Preselects “{activeOption.inquiryType}” in inquiry
                </span>
                <button
                  type="button"
                  onClick={() => onConfigureInquiry(activeOption.inquiryType, activeOption.label)}
                  className="inline-flex items-center gap-2 bg-white text-[#080808] hover:bg-[#E4E4E7] px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Continue with this requirement</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
