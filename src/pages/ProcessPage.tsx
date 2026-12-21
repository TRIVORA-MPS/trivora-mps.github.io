import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

interface ProcessStageV2 {
  number: string;
  title: string;
  caption: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  image: string;
  alt: string;
}

const STAGES: ProcessStageV2[] = [
  {
    number: '01',
    title: 'Discovery',
    caption: 'Ideas & requirement notes',
    summary:
      'Every engagement starts by listening carefully — understanding your vision, audience, constraints and operational context.',
    activities: ['Stakeholder conversations', 'Goal & audience clarification', 'Existing tool audit'],
    deliverables: ['Discovery summary', 'Initial priorities'],
    image: '/images/about-atrium.jpg',
    alt: 'Minimal monochrome architecture representing clarity in discovery',
  },
  {
    number: '02',
    title: 'Requirement Analysis',
    caption: 'Structured scope & architecture',
    summary:
      'We translate plain-language ideas into clear functional requirements, scope boundaries, milestones and technical recommendations.',
    activities: ['Feature prioritization', 'Data & workflow mapping', 'Feasibility framing'],
    deliverables: ['Scoped requirement brief', 'Milestone plan'],
    image: '/images/process-titanium.jpg',
    alt: 'Precision-machined brushed titanium blocks representing structured requirement analysis',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    caption: 'Interface layouts & prototypes',
    summary:
      'Visual direction, typography, user flows and responsive layouts come together so you can experience the product’s structure early.',
    activities: ['Information architecture', 'Visual direction & tokens', 'Interactive previews'],
    deliverables: ['Responsive screen designs', 'Clickable direction'],
    image: '/images/project-editorial-desktop.jpg',
    alt: 'Frameless studio monitor displaying refined editorial design',
  },
  {
    number: '04',
    title: 'Development',
    caption: 'Layered software engineering',
    summary:
      'We build maintainable, modular software using appropriate modern tools, disciplined code structure and iterative progress checkpoints.',
    activities: ['Frontend & backend engineering', 'API & data modeling', 'Incremental reviews'],
    deliverables: ['Working builds', 'Clean repository'],
    image: '/images/project-ops-laptop.jpg',
    alt: 'Matte-black laptop displaying structured application architecture',
  },
  {
    number: '05',
    title: 'Testing and Refinement',
    caption: 'Validation & quality checks',
    summary:
      'We verify functionality, responsiveness, accessibility, edge cases and alignment with every agreed requirement before launch.',
    activities: ['Cross-device viewport checks', 'Accessibility & keyboard pass', 'Performance tuning'],
    deliverables: ['Refined release candidate', 'QA checklist'],
    image: '/images/project-ai-mobile.jpg',
    alt: 'Two monochrome smartphones displaying validation and approval workflow',
  },
  {
    number: '06',
    title: 'Deployment and Handover',
    caption: 'Finished digital product',
    summary:
      'We prepare deployment, domain and hosting guidance, documentation and a smooth agreed handover so you move forward confidently.',
    activities: ['Production build & deployment', 'Documentation prep', 'Handover walkthrough'],
    deliverables: ['Live deployment', 'Setup documentation'],
    image: '/images/hero-sculpture.jpg',
    alt: 'Finished metallic TRIVORA sculptural emblem representing completed delivery',
  },
];

export default function ProcessPage() {
  usePageMeta({
    title: 'Our Process — TRIVORA | From your first idea to the final product.',
    description:
      'Discover TRIVORA’s six-stage development lifecycle from Discovery and Requirement Analysis through Design, Development, Testing, and Handover.',
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-32% 0px -45% 0px', threshold: 0.1 }
    );

    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentStage = STAGES[activeIndex] ?? STAGES[0];

  return (
    <div className="bg-[#050505] pt-28">
      {/* Header */}
      <section className="section-container py-16 sm:py-24 border-b border-[#1A1A1A]">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
            Our Process
          </p>
          <h1
            className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.5rem)' }}
          >
            From your first idea
            <br />
            <span className="text-[#71717A]">to the final product.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            A calm, transparent six-stage engineering rhythm — natural scrolling, clear deliverables
            and zero black boxes.
          </p>
        </Reveal>
      </section>

      {/* Split sticky visual + scrolling stages */}
      <section className="section-container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Scrolling stage details */}
          <div className="lg:col-span-6 space-y-12 sm:space-y-20">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={stage.number}
                  data-stage-index={idx}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  className={`pb-12 sm:pb-16 border-b border-[#1E1E1E] transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'lg:opacity-55'
                  }`}
                >
                  {/* Mobile inline image */}
                  <div className="lg:hidden aspect-[16/10] w-full overflow-hidden border border-[#262626] bg-[#111111] mb-6">
                    <img src={stage.image} alt={stage.alt} loading="lazy" className="w-full h-full object-cover" />
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-[0.22em] text-white">
                      {stage.number}
                    </span>
                    <span className="h-px w-8 bg-[#3F3F46]" />
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#71717A]">
                      {stage.caption}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
                    {stage.title}
                  </h2>

                  <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">{stage.summary}</p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#1A1A1A]">
                    <div>
                      <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A] mb-3">
                        Key Activities
                      </h3>
                      <ul className="space-y-2 text-sm text-[#D4D4D8]">
                        {stage.activities.map((a) => (
                          <li key={a} className="flex items-start gap-2">
                            <span className="mt-2 w-1.5 h-px bg-white/70 shrink-0" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A] mb-3">
                        Potential Deliverables
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {stage.deliverables.map((d) => (
                          <span
                            key={d}
                            className="px-2.5 py-1 border border-[#262626] bg-[#111111] font-mono text-[10px] uppercase tracking-[0.1em] text-[#D4D4D8]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky visual frame on desktop */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="border border-[#262626] bg-[#0D0D0D] overflow-hidden">
              <div className="aspect-[16/11] relative overflow-hidden bg-[#050505]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStage.number}
                    src={currentStage.image}
                    alt={currentStage.alt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#050505]/85 backdrop-blur border border-white/15 font-mono text-[10px] tracking-[0.2em] uppercase text-white">
                  Stage {currentStage.number} / 06
                </span>
              </div>

              <div className="p-6 flex items-center justify-between gap-6 border-t border-[#1E1E1E]">
                <div>
                  <p className="font-display text-xl font-medium text-white">{currentStage.title}</p>
                  <p className="text-xs text-[#71717A] mt-0.5">{currentStage.caption}</p>
                </div>
                <div className="flex gap-1.5">
                  {STAGES.map((st, idx) => (
                    <span
                      key={st.number}
                      className={`h-1 transition-all duration-300 ${
                        idx <= activeIndex ? 'w-6 bg-white' : 'w-3 bg-[#262626]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="surface-light py-20 sm:py-24">
        <div className="section-container flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#080808] tracking-[-0.025em]">
              Ready to begin Stage 01?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52525B]">
              Share your idea through our guided client requirement portal.
            </p>
          </div>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-[#080808] text-white hover:bg-[#27272A] px-7 py-4 text-sm font-medium shrink-0 transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
