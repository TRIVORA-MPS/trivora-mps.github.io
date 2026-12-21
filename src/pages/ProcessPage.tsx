import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProcessVisualStage } from '../components/ProcessVisualStage';
import { EDITORIAL_EASE, MaskLineReveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

const CHAPTERS = [
  {
    number: '01',
    title: 'Discover',
    caption: 'Listening & ideation',
    copy: 'Goals, users and context captured before architecture begins.',
  },
  {
    number: '02',
    title: 'Define',
    caption: 'Structured scope',
    copy: 'Clear priorities, technical choices and honest milestones.',
  },
  {
    number: '03',
    title: 'Design',
    caption: 'Visual systems',
    copy: 'Interface flows, typography and interactive direction shaped early.',
  },
  {
    number: '04',
    title: 'Develop',
    caption: 'Modular engineering',
    copy: 'Clean components, dependable APIs and iterative builds.',
  },
  {
    number: '05',
    title: 'Refine',
    caption: 'Validation & QA',
    copy: 'Cross-device checks, accessibility and performance polish.',
  },
  {
    number: '06',
    title: 'Deliver',
    caption: 'Deployment & handover',
    copy: 'Production launch, documentation and clean transition.',
  },
];

export default function ProcessPage() {
  usePageMeta({
    title: 'Our Process — TRIVORA',
    description: 'A six-chapter visual journey from initial discovery to final delivery.',
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-ch'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-34% 0px -44% 0px', threshold: 0.1 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (index: number) => {
    setActiveIndex(index);
    const el = refs.current[index];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const current = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container py-14 sm:py-20 border-b border-[#1A1A1A]">
        <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
          Process
        </p>
        <h1
          className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
        >
          <MaskLineReveal immediate>Six chapters.</MaskLineReveal>
          <MaskLineReveal immediate delay={0.1} className="text-[#71717A]">
            One disciplined craft.
          </MaskLineReveal>
        </h1>
      </section>

      <section className="section-container py-16 sm:py-24">
        {/* Interactive clickable progress skip bar */}
        <div className="flex flex-wrap gap-2 mb-12 lg:mb-16">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.number}
              type="button"
              onClick={() => jumpTo(idx)}
              className={`px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'bg-white text-[#050505] border-white font-medium'
                  : 'border-[#262626] text-[#71717A] hover:text-white'
              }`}
            >
              {ch.number} · {ch.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-12 lg:space-y-28">
            {CHAPTERS.map((ch, idx) => {
              const active = idx === activeIndex;
              return (
                <div
                  key={ch.number}
                  data-ch={idx}
                  ref={(el) => {
                    refs.current[idx] = el;
                  }}
                  className={`pb-12 border-b border-[#1A1A1A] transition-opacity duration-500 ${
                    active ? 'opacity-100' : 'lg:opacity-40'
                  }`}
                >
                  <div className="lg:hidden aspect-[16/10] border border-[#262626] overflow-hidden mb-6">
                    <ProcessVisualStage stageNumber={ch.number} />
                  </div>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#71717A]">
                    Chapter {ch.number} — {ch.caption}
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
                    {ch.title}
                  </h2>
                  <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">{ch.copy}</p>
                </div>
              );
            })}
          </div>

          {/* Sticky evolving stage */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
            <div className="border border-[#262626] bg-[#0B0B0B] overflow-hidden">
              <div className="aspect-[16/10] relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="w-full h-full"
                  >
                    <ProcessVisualStage stageNumber={current.number} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="px-6 py-4 border-t border-[#1E1E1E] flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                <span>
                  {current.number} · {current.title}
                </span>
                <span>{current.caption}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-light py-20">
        <div className="section-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#080808] tracking-[-0.025em]">
            Begin Chapter 01.
          </h2>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-[#080808] text-white hover:bg-[#27272A] px-7 py-3.5 text-sm font-medium transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
