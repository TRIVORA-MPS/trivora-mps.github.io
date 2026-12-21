import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './Reveal';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Refined architectural page transition (300ms exit / 380ms entrance).
 * Locks min-height to full viewport so the footer never jumps into frame
 * during route transitions.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className="min-h-[100svh] bg-[#050505]">{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.24, ease: 'easeIn' } }}
      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
      className="min-h-[100svh] bg-[#050505]"
    >
      {children}
    </motion.div>
  );
}
