import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CORE_VALUES } from '../data/principles';
import { FOUNDERS } from '../data/founders';
import { Reveal } from '../components/Reveal';
import { CurtainImage, MaskLineReveal, ScrollParallaxFrame } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

function MetallicConvergenceArtwork() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const leftShift = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-55, 0]);
  const rightShift = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [55, 0]);
  const topShift = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-48, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-18, 0]);
  const coreScale = useTransform(scrollYProgress, [0.3, 1], prefersReducedMotion ? [1, 1] : [0.4, 1]);

  return (
    <div
      ref={ref}
      className="relative aspect-square w-full max-w-[460px] mx-auto bg-[#080808] border border-[#1E1E1E] flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.12), transparent 60%)',
        }}
      />
      <motion.svg
        viewBox="0 0 240 240"
        className="relative z-10 w-[76%] h-[76%]"
        style={{ rotate }}
      >
        <defs>
          <linearGradient id="metalTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#D4D4D8" />
            <stop offset="100%" stopColor="#52525B" />
          </linearGradient>
          <linearGradient id="metalLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E4E4E7" />
            <stop offset="60%" stopColor="#71717A" />
            <stop offset="100%" stopColor="#27272A" />
          </linearGradient>
          <linearGradient id="metalRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#A1A1AA" />
            <stop offset="100%" stopColor="#3F3F46" />
          </linearGradient>
        </defs>

        {/* Three interlocking structural facets */}
        <motion.path
          d="M120 30L192 71.5L163 88L120 63L77 88L48 71.5L120 30Z"
          fill="url(#metalTop)"
          style={{ y: topShift }}
        />
        <motion.path
          d="M42 86L71 102.5V152L114 177V210L42 168V86Z"
          fill="url(#metalLeft)"
          style={{ x: leftShift }}
        />
        <motion.path
          d="M198 86V168L126 210V177L169 152V102.5L198 86Z"
          fill="url(#metalRight)"
          style={{ x: rightShift }}
        />

        {/* Central precision hexagon */}
        <motion.polygon
          points="120,96 141,108.5 141,133.5 120,146 99,133.5 99,108.5"
          fill="url(#metalTop)"
          style={{ scale: coreScale, transformOrigin: '120px 121px' }}
        />
      </motion.svg>
      <span className="absolute bottom-4 inset-x-0 text-center font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A]">
        Three Elements · One Unified Form
      </span>
    </div>
  );
}

export default function AboutPage() {
  usePageMeta({
    title: 'About TRIVORA — Built with ambition. Driven by purpose.',
    description:
      'Learn about TRIVORA, our founding philosophy, vision, mission, values, and requirement-driven engineering approach.',
  });

  return (
    <div className="bg-[#050505] pt-28">
      {/* Editorial Hero */}
      <section className="section-container py-16 sm:py-24">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
            About TRIVORA
          </p>
          <h1
            className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 6.4vw, 5.75rem)' }}
          >
            Built with ambition.
            <br />
            <span className="text-[#71717A]">Driven by purpose.</span>
          </h1>
        </Reveal>

        {/* Full-bleed monochrome architectural photograph */}
        <Reveal delay={0.12} className="mt-14 sm:mt-20">
          <div className="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden border border-[#1E1E1E] bg-[#0D0D0D]">
            <CurtainImage
              src="/images/about-atrium.jpg"
              alt="Monochromatic architectural atrium representing clarity and engineering discipline"
              containerClassName="w-full h-full"
              loading="eager"
            />
          </div>
        </Reveal>
      </section>

      {/* Platinum light contrast story band */}
      <section className="surface-light py-24 sm:py-32">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#52525B] mb-5">
                Vision &amp; Mission
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.03] text-[#080808]"
                style={{ fontSize: 'clamp(2.2rem, 4.8vw, 4rem)' }}
              >
                <MaskLineReveal>Meaningful software begins</MaskLineReveal>
                <MaskLineReveal delay={0.08} className="text-[#71717A]">
                  with understanding people.
                </MaskLineReveal>
              </h2>
            </div>

            <div className="lg:col-span-5 text-base sm:text-lg text-[#3F3F46] leading-relaxed">
              We craft custom digital products shaped by real requirements — never generic
              templates or inflated claims.
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#D4D4D8] grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#52525B] mb-3">
                Vision
              </p>
              <p className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#080808] leading-snug">
                Empower ambitious ideas to become lasting digital products.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#52525B] mb-3">
                Mission
              </p>
              <p className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#080808] leading-snug">
                Engineer thoughtful, reliable software around each client’s needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive brutalist concrete architectural interlude */}
      <section className="bg-[#050505]">
        <ScrollParallaxFrame distance={32} className="aspect-[16/8] sm:aspect-[21/9] w-full">
          <CurtainImage
            src="/images/about-concrete-monolith.jpg"
            alt="Sculptural monochrome concrete walls framing pure silver daylight"
            containerClassName="w-full h-[116%] -mt-[4%]"
          />
        </ScrollParallaxFrame>
      </section>

      {/* Convergence artwork + core values */}
      <section className="py-24 sm:py-32 bg-[#080808]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <MetallicConvergenceArtwork />
            <p className="mt-5 text-center font-display text-lg text-[#D4D4D8]">
              Three independent perspectives. One shared vision.
            </p>
          </Reveal>

          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-4">
                Core Values
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
              >
                Principles guiding every decision.
              </h2>
            </Reveal>

            <div className="border-t border-[#1E1E1E] divide-y divide-[#1E1E1E]">
              {CORE_VALUES.map((value, idx) => (
                <Reveal key={value} delay={idx * 0.04}>
                  <div className="py-4 flex items-center justify-between">
                    <span className="font-display text-lg sm:text-xl text-white">{value}</span>
                    <span className="font-mono text-xs text-[#52525B]">0{idx + 1}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founders introduction */}
      <section className="py-24 bg-[#0D0D0D] border-t border-[#1E1E1E]">
        <div className="section-container flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-4">
              Founding Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Founded equally by {FOUNDERS.map((f) => f.name).join(', ')}.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Three co-founders united by curiosity, creativity and disciplined engineering.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/founders"
              className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-6 py-3 text-sm text-white transition-colors"
            >
              <span>Meet the Founders</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/start-project"
              className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
