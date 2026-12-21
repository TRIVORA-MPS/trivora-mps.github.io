import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Original abstract geometric visual representing three independent elements
 * (echoing TRIVORA's three co-founders and unified engineering discipline)
 * converging smoothly into one balanced form as the user scrolls.
 */
export function TriConvergence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-48, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [48, 0]);
  const topY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-38, 0]);
  const ringScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [0.88, 1]);
  const coreOpacity = useTransform(scrollYProgress, [0.25, 1], prefersReducedMotion ? [1, 1] : [0.2, 1]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center aspect-square w-full max-w-[440px] mx-auto border border-[#1E1E1E] bg-[#0D0D0D]"
      aria-hidden="true"
    >
      {/* Subtle architectural crosshair grid */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Corner registration ticks */}
      <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
        03 → 01
      </span>
      <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
        CONVERGENCE
      </span>

      <svg
        viewBox="0 0 360 360"
        className="relative z-10 w-[78%] h-[78%] overflow-visible"
        fill="none"
      >
        <defs>
          <radialGradient id="trivora-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer calibration circle */}
        <motion.circle
          cx="180"
          cy="180"
          r="134"
          stroke="#262626"
          strokeWidth="1"
          style={{ scale: ringScale, transformOrigin: '180px 180px' }}
        />
        <motion.circle
          cx="180"
          cy="180"
          r="112"
          stroke="#3A3A3A"
          strokeWidth="0.75"
          strokeDasharray="3 6"
          style={{ scale: ringScale, transformOrigin: '180px 180px' }}
        />

        {/* Ambient center glow */}
        <motion.circle cx="180" cy="180" r="88" fill="url(#trivora-core-glow)" style={{ opacity: coreOpacity }} />

        {/* Element 1 — Top apex */}
        <motion.g style={{ y: topY }}>
          <circle cx="180" cy="138" r="56" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.25" />
          <circle cx="180" cy="138" r="4" fill="#FFFFFF" />
        </motion.g>

        {/* Element 2 — Lower left */}
        <motion.g style={{ x: leftX }}>
          <circle cx="143" cy="202" r="56" stroke="#D4D4D8" strokeOpacity="0.62" strokeWidth="1.25" />
          <circle cx="143" cy="202" r="4" fill="#D4D4D8" />
        </motion.g>

        {/* Element 3 — Lower right */}
        <motion.g style={{ x: rightX }}>
          <circle cx="217" cy="202" r="56" stroke="#A1A1AA" strokeOpacity="0.58" strokeWidth="1.25" />
          <circle cx="217" cy="202" r="4" fill="#A1A1AA" />
        </motion.g>

        {/* Unified center prism */}
        <motion.path
          d="M180 156L201 193H159L180 156Z"
          fill="#FFFFFF"
          fillOpacity="0.08"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          style={{ opacity: coreOpacity }}
        />
        <motion.circle cx="180" cy="181" r="2.5" fill="#FFFFFF" style={{ opacity: coreOpacity }} />
      </svg>
    </div>
  );
}
