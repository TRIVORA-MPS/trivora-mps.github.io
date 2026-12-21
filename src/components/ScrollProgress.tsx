import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#52525B] via-white to-[#A1A1AA] origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
