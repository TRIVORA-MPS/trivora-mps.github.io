import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { FOUNDERS } from '../data/founders';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';
import { ServiceIcon } from '../components/ServiceIcon';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'TRIVORA — Your Vision. Our Engineering.',
    description:
      'TRIVORA is an independent technology and software development studio transforming client requirements into thoughtfully designed, precisely engineered digital products.',
  });

  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sculptureScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.09]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 60]);

  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 7,
      ry: nx * 9,
      tx: nx * 18,
      ty: ny * 14,
    });
  };

  const handleHeroLeave = () => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const featuredServices = [
    { service: SERVICES[0], image: '/images/project-ops-laptop.jpg' },
    { service: SERVICES[1], image: '/images/project-editorial-desktop.jpg' },
    { service: SERVICES[4], image: '/images/project-ai-mobile.jpg' },
  ];

  return (
    <div className="bg-[#050505]">
      {/* 1. CINEMATIC HERO WITH BRUSHED-TITANIUM SCULPTURE */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMove}
        onMouseLeave={handleHeroLeave}
        className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#050505]"
      >
        {/* Full-bleed metallic sculpture backdrop with cursor-responsive 3D perspective */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none flex items-center justify-end"
          style={{
            scale: sculptureScale,
            y: sculptureY,
            perspective: 1400,
          }}
        >
          <motion.img
            src="/images/hero-sculpture.jpg"
            alt=""
            className="w-full h-full object-cover object-[72%_center] md:object-center opacity-45 md:opacity-65 lg:opacity-95 select-none"
            animate={{
              rotateX: tilt.rx,
              rotateY: tilt.ry,
              x: tilt.tx,
              y: tilt.ty,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 0.6 }}
          />
          {/* Left editorial legibility fade + mobile readability scrim */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.88) 42%, rgba(5,5,5,0.28) 72%, rgba(5,5,5,0.16) 100%)',
            }}
          />
          <div
            className="absolute inset-0 lg:hidden bg-[#050505]/35"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background: 'linear-gradient(to bottom, transparent, #050505)',
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-28"
            style={{
              background: 'linear-gradient(to top, transparent, rgba(5,5,5,0.7))',
            }}
          />
        </motion.div>

        {/* Left-aligned flagship hero copy */}
        <motion.div
          style={{ y: textY }}
          className="section-container relative z-10 flex-1 flex flex-col justify-center py-12"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#A1A1AA] mb-7 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#52525B]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroLabel}</span>
            </motion.p>

            <h1
              className="font-display font-semibold text-white tracking-[-0.04em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.45rem, 6.2vw, 5.75rem)' }}
            >
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
              >
                Your Vision.
              </motion.span>
              <motion.span
                className="block text-[#A1A1AA] mt-1"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
              >
                Our Engineering.
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-lg text-base sm:text-lg text-[#D4D4D8] font-light leading-relaxed"
            >
              {SITE_CONFIG.brandStatement}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-xs sm:max-w-none"
            >
              <Link
                to="/start-project"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 border border-white/30 bg-[#050505]/40 backdrop-blur-sm hover:border-white text-white px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Discover Our Work</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="section-container relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#A1A1AA]">
            {SITE_CONFIG.secondaryTagline}
          </span>
          <a
            href="#intro-band"
            aria-label="Scroll down"
            className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-white transition-colors"
          >
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase">
              Scroll
            </span>
            <ArrowDown className="w-3.5 h-3.5 scroll-indicator-line" />
          </a>
        </div>
      </section>

      {/* 2. PLATINUM OFF-WHITE EDITORIAL CONTRAST BAND */}
      <section id="intro-band" className="surface-light py-24 sm:py-32 lg:py-40">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#52525B] mb-6">
                About TRIVORA
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[#080808]"
                style={{ fontSize: 'clamp(2.35rem, 5.4vw, 4.85rem)' }}
              >
                Technology built
                <br />
                <span className="text-[#71717A]">around you.</span>
              </h2>
            </Reveal>

            <Reveal className="lg:col-span-5 space-y-6" delay={0.1}>
              <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                Generic software forces compromises. At TRIVORA, every project begins by deeply
                understanding your goals, workflows and users — then designing and engineering a
                bespoke solution built precisely for what you need.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#080808] border-b border-[#080808] pb-1 hover:opacity-70 transition-opacity"
              >
                <span>About TRIVORA</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW — DISTINCTIVE VISUAL COMPOSITIONS */}
      <section className="py-24 sm:py-32 bg-[#080808] border-t border-[#1A1A1A]">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-4">
                Capabilities
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.1rem, 4.6vw, 4rem)' }}
              >
                What we engineer.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#E4E4E7] hover:text-white border-b border-[#3F3F46] hover:border-white pb-1 transition-colors"
              >
                <span>Explore all 8 services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-8">
            {featuredServices.map(({ service, image }, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 bg-[#0E0E0E] border border-[#1E1E1E] hover:border-[#3F3F46] transition-colors overflow-hidden"
                >
                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between gap-8 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-[#71717A]">{service.index}</span>
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-[#262626] text-[#D4D4D8] group-hover:border-white group-hover:text-white transition-colors">
                        <ServiceIcon id={service.icon} className="w-4 h-4" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.025em] text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] max-w-lg leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-sm text-white font-medium">
                      <span>View service details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#050505] ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${service.title} visual showcase`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK — REALISTIC FULL-WIDTH PRODUCT MOCKUPS */}
      <section className="py-24 sm:py-32 bg-[#050505] border-t border-[#1A1A1A]">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-4">
                Selected Work &amp; Concepts
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.1rem, 4.6vw, 4rem)' }}
              >
                Ideas shaped into products.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#E4E4E7] hover:text-white border-b border-[#3F3F46] hover:border-white pb-1 transition-colors"
              >
                <span>View all concepts</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-14">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111] border border-[#1E1E1E] group-hover:border-[#3F3F46] transition-colors">
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt || project.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-5 left-5 px-3 py-1 bg-[#050505]/85 backdrop-blur border border-white/15 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E4E4E7]">
                      {project.status}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-6 border-b border-[#1A1A1A]">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] mr-4">
                        {project.index} · {project.category}
                      </span>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-white group-hover:text-[#D4D4D8] transition-colors">
                        {project.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] group-hover:text-white transition-colors shrink-0">
                      <span>Open case study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDERS PREVIEW — EQUAL PROMINENCE ON LIGHT BAND */}
      <section className="surface-light py-24 sm:py-32">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#52525B] mb-4">
                Leadership
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-[#080808]"
                style={{ fontSize: 'clamp(2.1rem, 4.6vw, 4rem)' }}
              >
                Three minds. One vision.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                to="/founders"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#080808] border-b border-[#080808] pb-1 hover:opacity-70 transition-opacity"
              >
                <span>Meet the founders</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {FOUNDERS.map((founder, idx) => (
              <Reveal key={founder.id} delay={idx * 0.08}>
                <Link
                  to="/founders"
                  className="group block border border-[#D4D4D8] bg-white hover:border-[#080808] transition-colors"
                >
                  <div className="aspect-[4/4] relative flex items-center justify-center bg-[#0B0B0B] overflow-hidden">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={founder.photoAlt || founder.name}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
                          {founder.index}
                        </span>
                        <span
                          className="font-display font-semibold tracking-[0.14em] text-white/90 select-none transition-transform duration-500 group-hover:scale-105"
                          style={{ fontSize: 'clamp(2.75rem, 4.5vw, 4rem)', paddingLeft: '0.14em' }}
                        >
                          {founder.initials}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="p-6 flex items-baseline justify-between">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-[#080808]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#52525B]">
                        {founder.role}, {founder.company}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#080808] transition-colors" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DRAMATIC FINAL CTA */}
      <section className="relative py-28 sm:py-36 bg-[#050505] overflow-hidden border-t border-[#1A1A1A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 45%, rgba(255,255,255,0.08), transparent 70%)',
          }}
        />
        <div className="section-container relative z-10 text-center">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#71717A] mb-7">
              {SITE_CONFIG.secondaryTagline}
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.038em] leading-[0.98] text-white max-w-4xl mx-auto"
              style={{ fontSize: 'clamp(2.4rem, 6.4vw, 5.75rem)' }}
            >
              Your next idea
              <br />
              <span className="text-[#71717A]">starts here.</span>
            </h2>
            <p className="mt-7 text-base sm:text-lg text-[#A1A1AA] max-w-lg mx-auto leading-relaxed">
              Share your requirements through our guided project portal and take the first clear
              step toward building something lasting.
            </p>
            <div className="mt-10">
              <MagneticButton variant="primary" href="#/start-project" className="px-8 py-4 text-sm">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        {/* Edge-to-edge brand closing frame */}
        <div className="mt-20 px-3 sm:px-6 overflow-hidden">
          <div className="h-px w-full platinum-rule mb-6 opacity-50" aria-hidden="true" />
          <p
            aria-hidden="true"
            className="font-display font-bold uppercase text-center select-none whitespace-nowrap leading-[0.82] tracking-[0.14em] sm:tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#A1A1AA] to-[#1F1F1F]"
            style={{
              fontSize: 'clamp(2.1rem, 13.8vw, 15.5rem)',
              paddingLeft: '0.14em',
            }}
          >
            {SITE_CONFIG.name}
          </p>
        </div>
      </section>
    </div>
  );
}
