import type { ReactNode } from 'react';
import { HeaderParticleField } from './HeaderParticleField';

interface ArchitecturalHeaderProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2?: string;
  subtitle?: string;
  variant?: 'center' | 'left' | 'triad' | 'horizon';
  children?: ReactNode;
}

/**
 * Shared TRIVORA 2050 architectural environment header for every inner page.
 * Recreates the obsidian concrete, brushed-titanium floor perspective, and
 * soft icy-white volumetric lighting DNA of the Three.js Arrival homepage
 * with zero heavy extra WebGL contexts and distinct beam choreography per page.
 */
export function ArchitecturalHeader({
  eyebrow,
  titleLine1,
  titleLine2,
  subtitle,
  variant = 'left',
  children,
}: ArchitecturalHeaderProps) {
  const isCentered = variant === 'center' || variant === 'triad' || variant === 'horizon';

  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden bg-[#050505] border-b border-white/[0.08]">
      {/* Architectural vertical perspective monolith walls */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft volumetric overhead icy-white shafts */}
        {variant === 'triad' ? (
          <>
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[180px] h-[135%] opacity-25"
              style={{
                background: 'linear-gradient(180deg, rgba(220,235,250,0.48), transparent 72%)',
                filter: 'blur(26px)',
              }}
            />
            <div
              className="absolute -top-24 left-[32%] -translate-x-1/2 w-[130px] h-[140%] opacity-20 rotate-[18deg] origin-top"
              style={{
                background: 'linear-gradient(180deg, rgba(200,222,245,0.42), transparent 68%)',
                filter: 'blur(28px)',
              }}
            />
            <div
              className="absolute -top-24 left-[68%] -translate-x-1/2 w-[130px] h-[140%] opacity-20 -rotate-[18deg] origin-top"
              style={{
                background: 'linear-gradient(180deg, rgba(200,222,245,0.42), transparent 68%)',
                filter: 'blur(28px)',
              }}
            />
          </>
        ) : variant === 'horizon' ? (
          <div
            className="absolute inset-x-0 bottom-0 h-[55%] opacity-40"
            style={{
              background:
                'radial-gradient(ellipse 68% 45% at 50% 100%, rgba(210,230,248,0.28), transparent 72%)',
            }}
          />
        ) : (
          <div
            className={`absolute -top-32 w-[560px] h-[130%] opacity-25 ${
              variant === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-[6%] -rotate-[12deg]'
            }`}
            style={{
              background: 'linear-gradient(180deg, rgba(216,232,248,0.45), transparent 70%)',
              filter: 'blur(42px)',
            }}
          />
        )}

        {/* Flanking dark concrete architectural fins */}
        <div className="hidden md:block absolute inset-y-0 left-[6%] w-px bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent" />
        <div className="hidden md:block absolute inset-y-0 right-[6%] w-px bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent" />

        {/* Living ambient + mouse-reactive icy-platinum particle universe */}
        <HeaderParticleField variant={variant} />

        {/* Subtle reflective obsidian ground line */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(to top, rgba(220,233,247,0.06), rgba(16,17,20,0.25) 45%, transparent)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DCE9F7]/30 to-transparent" />
      </div>

      <div className={`section-container relative z-10 ${isCentered ? 'text-center' : ''}`}>
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8FA1B5] mb-6">
          {eyebrow}
        </p>

        <h1
          className={`font-display font-semibold tracking-[-0.04em] leading-[0.99] text-white ${
            isCentered ? 'max-w-5xl mx-auto' : 'max-w-5xl'
          }`}
          style={{ fontSize: 'clamp(2.45rem, 6.4vw, 5.75rem)' }}
        >
          <span className="block">{titleLine1}</span>
          {titleLine2 && <span className="block text-[#9AA4B0] mt-1">{titleLine2}</span>}
        </h1>

        {subtitle && (
          <p
            className={`mt-6 text-base sm:text-lg text-[#C4CBD4] font-light leading-relaxed max-w-xl ${
              isCentered ? 'mx-auto' : ''
            }`}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
