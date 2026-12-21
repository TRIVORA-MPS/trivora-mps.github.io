import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Lightweight, cursor-responsive monochromatic architectural wireframe & particle field.
 * Renders a restrained flowing silver lattice that enhances the hero without distracting
 * from the editorial typography. Falls back gracefully for reduced-motion preferences.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const pointer = {
      x: 0.5,
      y: 0.45,
      targetX: 0.5,
      targetY: 0.45,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = event.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const rows = 26;
    const cols = 42;

    const render = () => {
      time += 0.0045;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural metallic wireframe ribbon
      const centerX = width * (0.5 + (pointer.x - 0.5) * 0.08);
      const centerY = height * (0.52 + (pointer.y - 0.5) * 0.06);
      const spanX = Math.max(width * 1.18, 900);
      const spanY = Math.max(height * 0.62, 420);

      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1);
        const depthFactor = 0.48 + v * 0.72;
        const rowAlpha = Math.sin(v * Math.PI) * 0.28;

        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const nx = (u - 0.5) * 2;
          const ny = (v - 0.5) * 2;

          // Layered harmonic wave distortion evoking precision machined surfaces
          const wave =
            Math.sin(nx * 2.8 + time * 1.7 + v * 2.2) * 30 +
            Math.cos(ny * 3.1 - time * 1.2 + u * 2.0) * 20;

          const distToCursor = Math.hypot(u - pointer.x, v - pointer.y);
          const cursorLift = Math.exp(-distToCursor * distToCursor * 9.5) * -36;

          const x = centerX + (u - 0.5) * spanX * depthFactor;
          const y = centerY + (v - 0.5) * spanY * depthFactor + wave + cursorLift;

          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = `rgba(228, 228, 231, ${rowAlpha.toFixed(3)})`;
        ctx.lineWidth = r % 5 === 0 ? 1.0 : 0.55;
        ctx.stroke();
      }

      // Sparse floating precision vertices along major intersections
      for (let r = 2; r < rows - 2; r += 4) {
        const v = r / (rows - 1);
        const depthFactor = 0.48 + v * 0.72;
        for (let c = 3; c < cols - 3; c += 5) {
          const u = c / (cols - 1);
          const nx = (u - 0.5) * 2;
          const ny = (v - 0.5) * 2;
          const wave =
            Math.sin(nx * 2.8 + time * 1.7 + v * 2.2) * 30 +
            Math.cos(ny * 3.1 - time * 1.2 + u * 2.0) * 20;
          const distToCursor = Math.hypot(u - pointer.x, v - pointer.y);
          const cursorLift = Math.exp(-distToCursor * distToCursor * 9.5) * -36;

          const x = centerX + (u - 0.5) * spanX * depthFactor;
          const y = centerY + (v - 0.5) * spanY * depthFactor + wave + cursorLift;

          const highlight = Math.exp(-distToCursor * distToCursor * 10);
          const alpha = Math.min(0.18 + highlight * 0.56, 0.78);

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, highlight > 0.35 ? 1.7 : 1.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Static ambient illumination fallback */}
      <div className="absolute inset-0 silver-glow" />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.065), transparent 52%)',
        }}
      />

      {!prefersReducedMotion && <canvas ref={canvasRef} className="w-full h-full opacity-90" />}

      {/* Edge vignettes so typography stays razor crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 25%, #080808 92%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background: 'linear-gradient(to bottom, transparent, #080808)',
        }}
      />
    </div>
  );
}
