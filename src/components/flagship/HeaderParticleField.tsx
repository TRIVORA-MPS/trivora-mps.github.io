import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  depth: number;
}

interface HeaderParticleFieldProps {
  variant?: 'center' | 'left' | 'triad' | 'horizon';
  fixed?: boolean;
  className?: string;
}

/**
 * Ambient, continuously drifting monochromatic particle field with smooth
 * mouse-following halo, cursor repulsion/swirl physics, and delicate
 * icy-platinum constellation links connecting nearby motes.
 *
 * Uses zero pointer-events so headlines, links, and selection stay unobstructed,
 * pauses offscreen via IntersectionObserver, and falls back statically for
 * prefers-reduced-motion.
 */
export function HeaderParticleField({
  variant = 'left',
  fixed = false,
  className = '',
}: HeaderParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastFrameTime = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let particles: Particle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };

    const seedParticles = () => {
      const isMobile = width < 768;
      const density = isMobile ? 28 : Math.min(Math.floor((width * height) / 10500), 90);
      particles = Array.from({ length: density }, () => {
        const depth = 0.45 + Math.random() * 0.75;
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.14 + Math.random() * 0.28) * depth;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          baseVx: Math.cos(angle) * speed,
          baseVy: Math.sin(angle) * speed * 0.65 - 0.04,
          vx: 0,
          vy: 0,
          size: (0.75 + Math.random() * 1.45) * depth,
          alpha: 0.2 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          depth,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent && !fixed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5);
      width = fixed ? window.innerWidth : parent!.clientWidth;
      height = fixed ? window.innerHeight : parent!.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.fillStyle = `rgba(220, 233, 247, ${(p.alpha * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        if (!pointer.active) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        }
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(render);
      } else if (!isPageVisible && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();

    if (prefersReducedMotion || window.innerWidth < 768) {
      drawStaticFrame();
      const handleStaticResize = () => {
        resize();
        drawStaticFrame();
      };
      window.addEventListener('resize', handleStaticResize);
      return () => window.removeEventListener('resize', handleStaticResize);
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    let animationPhase = 0;
    const linkRadius = width < 768 ? 82 : variant === 'triad' ? 110 : 96;
    const mouseRadius = 180;

    const render = (timestamp: number) => {
      if (!isPageVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(render);
      if (!isVisible) return;
      if (timestamp - lastFrameTime < 1000 / 30) return;
      lastFrameTime = timestamp;

      animationPhase += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Smoothly follow pointer with weighted damping
      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.1;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.1;

        // Subtle icy-white cursor illumination halo
        const halo = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          mouseRadius * 1.15
        );
        halo.addColorStop(0, 'rgba(220, 235, 250, 0.13)');
        halo.addColorStop(0.45, 'rgba(180, 208, 235, 0.045)');
        halo.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Ambient static drift (always moving gently)
        p.x += p.baseVx + Math.sin(animationPhase * 0.8 + p.phase) * 0.08 * p.depth + p.vx;
        p.y += p.baseVy + Math.cos(animationPhase * 0.7 + p.phase) * 0.06 * p.depth + p.vy;

        // Friction damps impulse velocity smoothly back to ambient drift
        p.vx *= 0.92;
        p.vy *= 0.92;

        // Pointer influence: gentle magnetic swirl + radial ripple push
        let mouseEnergy = 0;
        if (pointer.active) {
          const dx = p.x - pointer.smoothX;
          const dy = p.y - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseRadius && dist > 0.01) {
            const strength = (1 - dist / mouseRadius);
            mouseEnergy = strength;
            const nx = dx / dist;
            const ny = dy / dist;
            // Subtle push + tangential orbital swirl
            const push = strength * strength * 0.85 * p.depth;
            p.vx += nx * push - ny * strength * 0.16;
            p.vy += ny * push + nx * strength * 0.16;
          }
        }

        // Seamless edge wrap
        const pad = 20;
        if (p.x < -pad) p.x = width + pad;
        else if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        else if (p.y > height + pad) p.y = -pad;

        // Subtle shimmer + cursor energize boost
        const twinkle = 0.78 + 0.22 * Math.sin(animationPhase * 1.4 + p.phase);
        const alpha = Math.min(0.95, p.alpha * twinkle + mouseEnergy * 0.55);
        const radius = p.size + mouseEnergy * 1.35;

        // Constellation lines between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkRadius) {
            const lineAlpha = (1 - dist / linkRadius) * (0.14 + mouseEnergy * 0.16);
            ctx.strokeStyle = `rgba(210, 228, 248, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Direct silky tether from nearby particles to mouse cursor
        if (pointer.active && mouseEnergy > 0.08) {
          ctx.strokeStyle = `rgba(232, 242, 255, ${(mouseEnergy * 0.34).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.smoothX, pointer.smoothY);
          ctx.stroke();
        }

        // Render particle mote
        ctx.fillStyle =
          mouseEnergy > 0.3
            ? `rgba(240, 247, 255, ${alpha.toFixed(3)})`
            : `rgba(205, 220, 238, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (isPageVisible) rafId = window.requestAnimationFrame(render);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [fixed, prefersReducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${fixed ? 'fixed' : 'absolute'} inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
