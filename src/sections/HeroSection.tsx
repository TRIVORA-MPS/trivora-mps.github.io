import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroCanvas } from '../components/HeroCanvas';
import { MagneticButton } from '../components/MagneticButton';
import { EDITORIAL_EASE } from '../components/Reveal';

interface HeroSectionProps {
  ready: boolean;
  onStartProject: () => void;
}

export function HeroSection({ ready, onStartProject }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 700], prefersReducedMotion ? [0, 0] : [0, 90]);
  const contentOpacity = useTransform(scrollY, [0, 520], prefersReducedMotion ? [1, 1] : [1, 0.25]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#080808]"
    >
      <HeroCanvas />

      {/* Subtle architectural vertical guide lines on large screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1380px] pointer-events-none"
      >
        <div className="absolute inset-y-0 left-[3.5rem] w-px bg-white/[0.03]" />
        <div className="absolute inset-y-0 right-[3.5rem] w-px bg-white/[0.03]" />
      </div>

      {/* Main centered editorial hero content */}
      <motion.div
        className="section-container relative z-10 flex-1 flex flex-col items-center justify-center text-center py-12"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.65, delay: 0.05, ease: EDITORIAL_EASE }}
          className="inline-flex items-center justify-center gap-3 mb-7 sm:mb-8 max-w-full px-2"
        >
          <span className="hidden sm:block h-px w-8 md:w-10 bg-[#52525B] shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.24em] uppercase text-[#A1A1AA] text-center leading-relaxed">
            {SITE_CONFIG.heroLabel}
          </span>
          <span className="hidden sm:block h-px w-8 md:w-10 bg-[#52525B] shrink-0" aria-hidden="true" />
        </motion.div>

        <h1
          className="font-display font-semibold text-white tracking-[-0.038em] leading-[0.99] max-w-5xl w-full"
          style={{ fontSize: 'clamp(2.25rem, 8.2vw, 7.25rem)' }}
        >
          <motion.span
            className="block"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
          >
            Your Vision.
          </motion.span>
          <motion.span
            className="block text-[#A1A1AA] mt-1"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
          >
            Our Engineering.
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.42, ease: EDITORIAL_EASE }}
          className="mt-7 sm:mt-8 max-w-2xl text-[15px] sm:text-lg md:text-[19px] text-[#A1A1AA] font-light leading-relaxed"
        >
          {SITE_CONFIG.heroDescription}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.56, ease: EDITORIAL_EASE }}
          className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none"
        >
          <MagneticButton
            variant="primary"
            onClick={onStartProject}
            wrapperClassName="block w-full sm:inline-block sm:w-auto"
            className="w-full sm:w-auto px-7 py-3.5"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
          <MagneticButton
            variant="secondary"
            href="#services"
            wrapperClassName="block w-full sm:inline-block sm:w-auto"
            className="w-full sm:w-auto px-7 py-3.5"
          >
            <span>Explore Our Services</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom meta & subtle scroll indicator */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="section-container relative z-10 flex items-center justify-between gap-4 pt-6 border-t border-white/[0.06]"
      >
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
          {SITE_CONFIG.secondaryTagline}
        </span>

        <a
          href="#philosophy"
          aria-label="Scroll to brand philosophy"
          className="inline-flex items-center gap-2.5 text-[#71717A] hover:text-white transition-colors"
        >
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.22em] uppercase">
            Scroll
          </span>
          <span className="scroll-indicator-line inline-flex items-center justify-center w-6 h-6">
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
          </span>
        </a>

        <span className="hidden md:inline font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#71717A]">
          {SITE_CONFIG.name}
        </span>
      </motion.div>
    </section>
  );
}
