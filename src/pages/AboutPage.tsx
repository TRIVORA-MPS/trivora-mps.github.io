import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CORE_VALUES } from '../data/principles';
import { FOUNDERS } from '../data/founders';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { CurtainImage, ScrollParallaxFrame } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

function ThreePillarsConvergence() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-52, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [52, 0]);
  const centerY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-36, 0]);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full max-w-[520px] mx-auto border border-white/12 bg-[#08090C] overflow-hidden flex items-end justify-center p-10"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 42%, rgba(210,230,248,0.18), transparent 72%)',
        }}
      />
      <div className="relative z-10 flex items-end justify-center gap-4 sm:gap-6 h-[78%]">
        <motion.div
          style={{ x: leftX }}
          className="w-16 sm:w-20 h-[72%] bg-gradient-to-b from-[#3A404A] via-[#1B1E24] to-[#0B0C0E] border border-white/15"
        />
        <motion.div
          style={{ y: centerY }}
          className="w-16 sm:w-20 h-full bg-gradient-to-b from-[#DCE9F7] via-[#4C5663] to-[#111317] border border-white/40"
        />
        <motion.div
          style={{ x: rightX }}
          className="w-16 sm:w-20 h-[72%] bg-gradient-to-b from-[#3A404A] via-[#1B1E24] to-[#0B0C0E] border border-white/15"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DCE9F7]/50 to-transparent" />
    </div>
  );
}

export default function AboutPage() {
  usePageMeta({
    title: 'About — TRIVORA | The Origin',
    description: 'Three independent perspectives aligned into one digital engineering studio.',
  });

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow="About · The Origin"
        titleLine1="Three minds."
        titleLine2="One vision."
        subtitle="Built with ambition. Driven by purpose."
        variant="triad"
      />

      {/* Atrium architectural plate */}
      <section className="section-container py-16 sm:py-24">
        <div className="aspect-[16/9] sm:aspect-[21/10] border border-white/10 overflow-hidden">
          <CurtainImage
            src="/images/about-atrium.webp"
            alt="Monochromatic concrete and steel architectural atrium"
            containerClassName="w-full h-full"
            loading="eager"
          />
        </div>
      </section>

      {/* Three structural pillars converging */}
      <section className="py-20 sm:py-28 bg-[#08090C] border-y border-white/[0.07]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <ThreePillarsConvergence />
          </div>
          <div className="lg:col-span-6 space-y-8">
            <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#8FA1B5]">
              Origin Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.06]">
              Technology shaped around people — never templates.
            </h2>
            <p className="text-base text-[#A9B2BE] leading-relaxed max-w-lg">
              Founded equally by {FOUNDERS.map((f) => f.name).join(', ')}. We listen deeply,
              architect cleanly and engineer software that lasts.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8FA1B5] mb-2">
                  Our Purpose
                </p>
                <p className="text-sm text-[#E4E8EE] leading-relaxed">
                  Build technology around people, ideas and real requirements.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8FA1B5] mb-2">
                  Our Direction
                </p>
                <p className="text-sm text-[#E4E8EE] leading-relaxed">
                  Turn ambitious concepts into enduring digital products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concrete monolith visual interlude */}
      <section className="bg-[#050505]">
        <ScrollParallaxFrame distance={30} className="aspect-[16/8] sm:aspect-[21/9] w-full">
          <CurtainImage
            src="/images/about-concrete-monolith.webp"
            alt="Sculptural concrete walls opening to silver daylight"
            containerClassName="w-full h-[116%] -mt-[4%]"
          />
        </ScrollParallaxFrame>
      </section>

      {/* Values strip */}
      <section className="py-20 sm:py-28 bg-[#050505] border-t border-white/[0.07]">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#8FA1B5]">
                Core Values
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {CORE_VALUES.map((val, i) => (
                <div key={val} className="py-5 flex items-center justify-between">
                  <span className="font-display text-xl sm:text-2xl text-white">{val}</span>
                  <span className="font-mono text-xs text-[#6E7785]">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-4 justify-end">
            <Link
              to="/founders"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white px-6 py-3 text-sm text-white transition-colors"
            >
              <span>Meet the Founders</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/start-project"
              className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
