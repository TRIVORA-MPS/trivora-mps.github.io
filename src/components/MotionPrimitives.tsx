import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MaskLineRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Typography motion family: clipped baseline rise.
 * Words emerge cleanly from beneath a hairline mask instead of generic fading.
 */
export function MaskLineReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: MaskLineRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '108%', opacity: 0.4 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 'some' as const },
            })}
        transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  delay?: number;
  loading?: 'lazy' | 'eager';
}

/**
 * Image motion family: cinematic curtain clip-path reveal + subtle scale settle.
 */
export function CurtainImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  delay = 0,
  loading = 'lazy',
}: CurtainImageProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`overflow-hidden ${containerClassName}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchPriority={loading === 'eager' ? 'high' : 'auto'}
          className={`w-full h-full object-cover ${className}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      className={`overflow-hidden ${containerClassName}`}
      initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.2 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        initial={{ scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.15, delay, ease: EDITORIAL_EASE }}
        className={`w-full h-full object-cover ${className}`}
      />
    </motion.div>
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

/**
 * Scroll motion family: continuous vertical depth parallax linked to natural scroll position.
 */
export function ScrollParallaxFrame({
  children,
  className = '',
  distance = 40,
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-distance, distance]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

interface InteractiveTiltStageProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Interactive 3D motion family: subtle pointer-responsive perspective tilt for showcase stages.
 */
export function InteractiveTiltStage({
  children,
  className = '',
  intensity = 5,
}: InteractiveTiltStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [rot, setRot] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({ rx: -ny * intensity, ry: nx * intensity });
  };

  return (
    <div
      style={{ perspective: 1200 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setRot({ rx: 0, ry: 0 })}
      className={className}
    >
      <motion.div
        animate={{ rotateX: rot.rx, rotateY: rot.ry }}
        transition={{ type: 'spring', stiffness: 180, damping: 24, mass: 0.5 }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SplitRuleProps {
  light?: boolean;
  className?: string;
}

/**
 * Structural divider drawing outward smoothly on scroll.
 */
export function SplitRule({ light = false, className = '' }: SplitRuleProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-center ${
        light ? 'bg-[#D4D4D8]' : 'bg-[#262626]'
      } ${className}`}
      initial={prefersReducedMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
    />
  );
}
