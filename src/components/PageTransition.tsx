import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './Reveal';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Shared cinematic page transition wrapper (350–500ms opacity + subtle vertical mask).
 * Provides unified agency-grade continuity across every route.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}
