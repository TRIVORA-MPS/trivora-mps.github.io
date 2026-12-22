import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_EASE } from './Reveal';

const SESSION_KEY = 'trivora_v3_intro_seen';
const LETTERS = SITE_CONFIG.name.split('');

interface IntroSplashProps {
  onComplete: () => void;
}

/**
 * V3 Signature Opening Sequence (under 1s, once per desktop session):
 * Three metallic geometric fragments enter from distinct directions,
 * converge into the TRIVORA symbol, a beam of light reveals the surface,
 * the wordmark appears, followed by "Three Minds. One Vision."
 */
export function IntroSplash({ onComplete }: IntroSplashProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return (
        sessionStorage.getItem(SESSION_KEY) !== '1' &&
        !window.matchMedia('(max-width: 767px)').matches
      );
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
    }, 900);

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
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Three metallic fragments converging into the TRIVORA symbol */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-7 overflow-hidden">
              <svg width="78" height="78" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="introMetalA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#A1A1AA" />
                  </linearGradient>
                  <linearGradient id="introMetalB" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D4D4D8" />
                    <stop offset="100%" stopColor="#52525B" />
                  </linearGradient>
                  <linearGradient id="introMetalC" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#71717A" />
                  </linearGradient>
                </defs>

                {/* Fragment 1 — enters from top */}
                <motion.path
                  d="M32 8L51 19L43.5 23.3L32 16.6L20.5 23.3L13 19L32 8Z"
                  fill="url(#introMetalA)"
                  initial={{ y: -34, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                />
                {/* Fragment 2 — enters from bottom-left */}
                <motion.path
                  d="M11 22.8L18.5 27.1V40.4L30 47V55.6L11 44.6V22.8Z"
                  fill="url(#introMetalB)"
                  initial={{ x: -30, y: 22, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.38, delay: 0.04, ease: EDITORIAL_EASE }}
                />
                {/* Fragment 3 — enters from bottom-right */}
                <motion.path
                  d="M53 22.8V44.6L34 55.6V47L45.5 40.4V27.1L53 22.8Z"
                  fill="url(#introMetalC)"
                  initial={{ x: 30, y: 22, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.38, delay: 0.08, ease: EDITORIAL_EASE }}
                />
                {/* Core locks in */}
                <motion.polygon
                  points="32,25.5 37.8,28.85 37.8,35.55 32,38.9 26.2,35.55 26.2,28.85"
                  fill="#FFFFFF"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ transformOrigin: '32px 32px' }}
                  transition={{ duration: 0.22, delay: 0.18, ease: EDITORIAL_EASE }}
                />
              </svg>

              {/* Controlled beam of light across the metal */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent skew-x-[-22deg]"
                initial={{ x: '-140%', opacity: 0 }}
                animate={{ x: '360%', opacity: [0, 1, 0] }}
                transition={{ duration: 0.3, delay: 0.22, ease: 'easeInOut' }}
              />
            </div>

            {/* Wordmark baseline reveal */}
            <div className="overflow-hidden">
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
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.3 + idx * 0.025,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.div
              className="h-px w-full max-w-[260px] mt-5 platinum-rule"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.22, delay: 0.45, ease: EDITORIAL_EASE }}
            />

            <motion.p
              className="mt-4 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#A1A1AA]"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.5, ease: EDITORIAL_EASE }}
            >
              Three Minds. One Vision.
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
