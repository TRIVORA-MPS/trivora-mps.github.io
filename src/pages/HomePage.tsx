import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { FOUNDERS } from '../data/founders';
import {
  CurtainImage,
  EDITORIAL_EASE,
  MaskLineReveal,
  ScrollParallaxFrame,
  SplitRule,
} from '../components/MotionPrimitives';
import { MagneticButton } from '../components/MagneticButton';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * TRIVORA V3 Homepage:
 * Intentional restraint, 50%+ tighter copy, ZERO duplicated decorative imagery.
 * Exclusive images owned by Home: `hero-sculpture.webp` & `home-chrome-ribbon.webp`.
 */
export default function HomePage() {
  usePageMeta({
    title: 'TRIVORA — Your Vision. Our Engineering.',
    description:
      'TRIVORA turns ambitious requirements into precisely engineered digital products.',
  });

  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sculptureScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.12]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 110]);
  const headlineY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -50]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], prefersReducedMotion ? [1, 1] : [1, 0.25]);

  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10, tx: nx * 20, ty: ny * 16 });
  };

  const capabilitiesIndex = [
    { num: '01', name: 'Custom Software', slug: 'custom-software-development' },
    { num: '02', name: 'Websites & Flagships', slug: 'website-development' },
    { num: '03', name: 'Web Applications', slug: 'web-application-development' },
    { num: '04', name: 'Mobile Applications', slug: 'mobile-application-development' },
    { num: '05', name: 'AI & Automation', slug: 'ai-and-automation' },
    { num: '06', name: 'UI/UX Design', slug: 'ui-ux-design' },
  ];

  return (
    <div className="bg-[#050505]">
      {/* 01 — CINEMATIC HERO */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 })}
        className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#050505]"
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ scale: sculptureScale, y: sculptureY, perspective: 1400 }}
        >
          <motion.img
            src="/images/hero-sculpture.webp"
            alt=""
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-[72%_center] md:object-center opacity-40 md:opacity-65 lg:opacity-95 select-none"
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry, x: tilt.tx, y: tilt.ty }}
            transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 0.6 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.88) 42%, rgba(5,5,5,0.24) 74%, rgba(5,5,5,0.14) 100%)',
            }}
          />
          <div className="absolute inset-0 lg:hidden bg-[#050505]/35" />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{ background: 'linear-gradient(to bottom, transparent, #050505)' }}
          />
        </motion.div>

        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="section-container relative z-10 flex-1 flex flex-col justify-center py-12"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#A1A1AA] mb-7 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#52525B]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroLabel}</span>
            </motion.p>

            <h1
              className="font-display font-semibold text-white tracking-[-0.04em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.45rem, 6.2vw, 5.75rem)' }}
            >
              <MaskLineReveal immediate delay={0.12}>
                Your Vision.
              </MaskLineReveal>
              <MaskLineReveal immediate delay={0.24} className="text-[#A1A1AA] mt-1">
                Our Engineering.
              </MaskLineReveal>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-md text-base sm:text-lg text-[#D4D4D8] font-light leading-relaxed"
            >
              Custom digital products shaped around your requirements.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.56, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-xs sm:max-w-none"
            >
              <Link
                to="/start-project"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Explore Work</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <div className="section-container relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#A1A1AA]">
            {SITE_CONFIG.secondaryTagline}
          </span>
          <a
            href="#statement"
            aria-label="Scroll to introduction"
            className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-white transition-colors"
          >
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase">
              Scroll
            </span>
            <ArrowDown className="w-3.5 h-3.5 scroll-indicator-line" />
          </a>
        </div>
      </section>

      {/* 02 — PLATINUM OFF-WHITE STATEMENT */}
      <section id="statement" className="surface-light py-28 sm:py-36 lg:py-44">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#52525B] mb-7">
                Philosophy
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-[#080808]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
              >
                <MaskLineReveal>Technology,</MaskLineReveal>
                <MaskLineReveal delay={0.1} className="text-[#71717A]">
                  built around you.
                </MaskLineReveal>
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                Your requirements shape everything we design and engineer.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#080808] border-b border-[#080808] pb-1 hover:opacity-70 transition-opacity"
              >
                <span>About TRIVORA</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — EXCLUSIVE LIQUID CHROME VISUAL INTERLUDE */}
      <section className="relative bg-[#050505] overflow-hidden">
        <ScrollParallaxFrame distance={36} className="w-full aspect-[16/8] sm:aspect-[21/9]">
          <CurtainImage
            src="/images/home-chrome-ribbon.webp"
            alt="Mirror-polished liquid chrome ribbon reflecting studio light"
            containerClassName="w-full h-[116%] -mt-[4%]"
          />
        </ScrollParallaxFrame>
      </section>

      {/* 04 — TYPOGRAPHIC CAPABILITIES INDEX (zero duplicate images) */}
      <section className="py-24 sm:py-32 bg-[#050505]">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <h2
              className="font-display font-semibold tracking-[-0.032em] text-white"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.85rem)' }}
            >
              <MaskLineReveal>From possibility to reality.</MaskLineReveal>
            </h2>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white border-b border-[#3F3F46] hover:border-white pb-1 shrink-0 transition-colors"
            >
              <span>Interactive Services Explorer</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <SplitRule />

          <div className="divide-y divide-[#1A1A1A]">
            {capabilitiesIndex.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group py-6 sm:py-8 flex items-center justify-between gap-6 transition-colors hover:pl-3"
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-xs text-[#52525B] group-hover:text-white transition-colors">
                    {item.num}
                  </span>
                  <span className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-[#D4D4D8] group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#52525B] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
              </Link>
            ))}
          </div>

          <SplitRule />
        </div>
      </section>

      {/* 05 — MINIMAL FOUNDERS STRIP (LIGHT CONTRAST) */}
      <section className="surface-light py-24 sm:py-32">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <h2
              className="font-display font-semibold tracking-[-0.032em] text-[#080808]"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.85rem)' }}
            >
              <MaskLineReveal>Three minds. One vision.</MaskLineReveal>
            </h2>
            <Link
              to="/founders"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#080808] border-b border-[#080808] pb-1 shrink-0 hover:opacity-70 transition-opacity"
            >
              <span>Meet the founders</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#D4D4D8] divide-y md:divide-y-0 md:divide-x divide-[#D4D4D8]">
            {FOUNDERS.map((founder) => (
              <Link
                key={founder.id}
                to="/founders"
                className="group py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex items-baseline justify-between gap-4 hover:opacity-75 transition-opacity"
              >
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#71717A] mb-2">
                    {founder.index}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#080808]">
                    {founder.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#52525B]">
                    {founder.role}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#080808]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — FINAL CLOSING SCENE */}
      <section className="relative py-28 sm:py-36 bg-[#050505] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 44%, rgba(255,255,255,0.085), transparent 72%)',
          }}
        />
        <div className="section-container relative z-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
            {SITE_CONFIG.primaryTagline}
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.038em] leading-[0.98] text-white"
            style={{ fontSize: 'clamp(2.5rem, 6.4vw, 5.75rem)' }}
          >
            <MaskLineReveal>Let’s build</MaskLineReveal>
            <MaskLineReveal delay={0.1} className="text-[#71717A]">
              what’s next.
            </MaskLineReveal>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton variant="primary" href="#/start-project" className="px-8 py-4 text-sm">
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
            <Link
              to="/process"
              className="text-sm text-[#A1A1AA] hover:text-white border-b border-[#3F3F46] hover:border-white pb-1 px-2 transition-colors"
            >
              See how we work
            </Link>
          </div>
        </div>

        <div className="mt-20 px-3 sm:px-6 overflow-hidden">
          <div className="h-px w-full platinum-rule mb-6 opacity-50" aria-hidden="true" />
          <p
            aria-hidden="true"
            className="font-display font-bold uppercase text-center select-none whitespace-nowrap leading-[0.82] tracking-[0.14em] sm:tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#A1A1AA] to-[#1A1A1A]"
            style={{ fontSize: 'clamp(2.1rem, 13.8vw, 15.5rem)', paddingLeft: '0.14em' }}
          >
            {SITE_CONFIG.name}
          </p>
        </div>
      </section>
    </div>
  );
}
