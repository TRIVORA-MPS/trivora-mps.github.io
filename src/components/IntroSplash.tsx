import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_EASE } from './Reveal';

const SESSION_KEY = 'trivora_v2_intro_seen';
const LETTERS = SITE_CONFIG.name.split('');

interface IntroSplashProps {
  onComplete: () => void;
}

/**
 * V2 Cinematic Opening Sequence (~1.9s, once per browser session):
 * 1. Pure obsidian screen
 * 2. Three small points of light appear representing the three founders
 * 3. Points converge into the TRIVORA geometric symbol
 * 4. Subtle metallic sheen sweeps across the symbol
 * 5. TRIVORA wordmark reveals letter-by-letter
 * 6. "Innovation Begins Here." fades in
 * 7. Seamless exit into the main experience
 */
export function IntroSplash({ onComplete }: IntroSplashProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      onComplete();
    }, 1950);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion, onComplete]);

  const skipIntro = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="TRIVORA brand introduction"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050505] px-6 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EDITORIAL_EASE } }}
        >
          {/* Ambient radial silver falloff */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.085), transparent 52%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Converging three lights -> TRIVORA symbol */}
            <div className="relative w-24 h-24 flex items-center justify-center mb-7 overflow-hidden">
              {/* Three points of light converging */}
              <motion.span
                aria-hidden="true"
                className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]"
                initial={{ x: 0, y: -56, opacity: 0, scale: 0.5 }}
                animate={{ x: 0, y: 0, opacity: [0, 1, 1, 0], scale: [0.5, 1.15, 0.7, 0] }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute w-2 h-2 rounded-full bg-[#E4E4E7] shadow-[0_0_16px_rgba(255,255,255,0.75)]"
                initial={{ x: -50, y: 30, opacity: 0, scale: 0.5 }}
                animate={{ x: 0, y: 0, opacity: [0, 1, 1, 0], scale: [0.5, 1.15, 0.7, 0] }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute w-2 h-2 rounded-full bg-[#A1A1AA] shadow-[0_0_16px_rgba(255,255,255,0.65)]"
                initial={{ x: 50, y: 30, opacity: 0, scale: 0.5 }}
                animate={{ x: 0, y: 0, opacity: [0, 1, 1, 0], scale: [0.5, 1.15, 0.7, 0] }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              />

              {/* Geometric TRIVORA mark emerging */}
              <motion.svg
                width="68"
                height="68"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.52, ease: EDITORIAL_EASE }}
              >
                <path d="M32 8L51 19L43.5 23.3L32 16.6L20.5 23.3L13 19L32 8Z" fill="#FFFFFF" />
                <path d="M11 22.8L18.5 27.1V40.4L30 47V55.6L11 44.6V22.8Z" fill="#A1A1AA" />
                <path d="M53 22.8V44.6L34 55.6V47L45.5 40.4V27.1L53 22.8Z" fill="#E4E4E7" />
                <polygon
                  points="32,25.5 37.8,28.85 37.8,35.55 32,38.9 26.2,35.55 26.2,28.85"
                  fill="#FFFFFF"
                />
              </motion.svg>

              {/* Brief metallic sheen sweep */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg]"
                initial={{ x: '-120%', opacity: 0 }}
                animate={{ x: '340%', opacity: [0, 1, 0] }}
                transition={{ duration: 0.65, delay: 0.78, ease: 'easeInOut' }}
              />
            </div>

            {/* Letter-by-letter TRIVORA wordmark */}
            <div
              className="flex items-center justify-center font-display font-bold text-white uppercase select-none"
              style={{
                fontSize: 'clamp(1.85rem, 6.8vw, 4.75rem)',
                letterSpacing: '0.24em',
                paddingLeft: '0.24em',
              }}
              aria-label={SITE_CONFIG.name}
            >
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.78 + idx * 0.045,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Platinum divider */}
            <motion.div
              className="h-px w-full max-w-[280px] mt-5 platinum-rule"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.05, ease: EDITORIAL_EASE }}
            />

            <motion.p
              className="mt-4 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#A1A1AA]"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.22, ease: EDITORIAL_EASE }}
            >
              {SITE_CONFIG.secondaryTagline}
            </motion.p>
          </div>

          <button
            type="button"
            onClick={skipIntro}
            className="absolute bottom-8 right-8 font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A] hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
