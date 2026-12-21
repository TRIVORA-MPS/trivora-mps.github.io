import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_EASE } from './Reveal';

const SESSION_KEY = 'trivora_intro_seen_v1';
const LETTERS = SITE_CONFIG.name.split('');

interface IntroSplashProps {
  onComplete: () => void;
}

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
    }, 1850);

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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: EDITORIAL_EASE } }}
        >
          {/* Ambient radial glow */}
          <div className="absolute inset-0 silver-glow pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Wordmark letter-by-letter reveal */}
            <div
              className="flex items-center justify-center font-display font-bold text-white uppercase select-none"
              style={{
                fontSize: 'clamp(1.85rem, 8.5vw, 6.25rem)',
                letterSpacing: '0.22em',
                paddingLeft: '0.22em',
              }}
              aria-label={SITE_CONFIG.name}
            >
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ opacity: 0, filter: 'blur(12px)', y: 8 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.065,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Thin platinum silver rule */}
            <motion.div
              className="h-px w-full max-w-[340px] mt-6 platinum-rule"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
            />

            {/* Secondary tagline */}
            <motion.p
              className="mt-5 font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#A1A1AA]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.85, ease: EDITORIAL_EASE }}
            >
              {SITE_CONFIG.secondaryTagline}
            </motion.p>
          </div>

          {/* Non-blocking skip trigger */}
          <button
            type="button"
            onClick={skipIntro}
            className="absolute bottom-8 right-8 font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
