import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

interface ArrivalManifestoFallbackProps {
  onEnable3D?: () => void;
}

export function ArrivalManifestoFallback({ onEnable3D }: ArrivalManifestoFallbackProps) {
  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-28 pb-8">
        <img
          src="/images/hero-sculpture.webp"
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_48%,transparent_15%,#050505_88%)]"
        />

        <div className="section-container relative z-10 flex flex-1 flex-col items-center justify-center py-16 text-center">
          <p className="mb-8 font-mono text-[10px] tracking-[0.34em] uppercase text-[#DCE5EE]/85">
            TRIVORA
          </p>
          <h1 className="max-w-6xl font-display text-[clamp(2.2rem,6.2vw,5.75rem)] font-semibold leading-none tracking-[-0.04em] text-white">
            The future isn’t found.
            <span className="mt-1.5 block text-[#A7B0BA]">It’s built.</span>
          </h1>
          <p className="mt-7 max-w-md text-sm font-light tracking-[0.01em] text-[#D2D9E2] sm:text-base">
            Custom technology. Built around your ambition.
          </p>
          <div className="mt-10 flex w-full max-w-xs flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <Link
              to="/start-project"
              className="inline-flex items-center justify-center gap-2 bg-white px-7 py-3.5 text-sm font-medium text-[#050505] transition-colors hover:bg-[#E4E8EE]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                document.getElementById('manifesto-static')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center justify-center gap-2 border border-white/30 bg-[#050505]/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white"
            >
              Explore TRIVORA
            </button>
          </div>
          {onEnable3D && (
            <button
              type="button"
              onClick={onEnable3D}
              className="relative z-10 mt-6 font-mono text-[9px] tracking-[0.18em] uppercase text-[#85888E] transition-colors hover:text-white"
            >
              Load cinematic 3D
            </button>
          )}
        </div>

        <div className="section-container relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#85888E]">
            01 · ARRIVAL
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
            <span className="hidden sm:inline">Scroll to enter</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </div>
      </section>

      <section
        id="manifesto-static"
        className="relative flex min-h-[75svh] flex-col items-center justify-center border-t border-[#1E2024] bg-[#0B0C0E] px-6 text-center"
      >
        <p className="mb-8 font-mono text-[10px] tracking-[0.28em] uppercase text-[#8F9AA6] sm:text-[11px]">
          02 · The Manifesto
        </p>
        <h2 className="font-display text-[clamp(2.75rem,8vw,7.25rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-white">
          Your Vision.
          <br />
          <span className="text-[#9AA3AE]">Our Engineering.</span>
        </h2>
        <p className="mt-8 max-w-lg text-base font-light leading-relaxed text-[#D4DCE4] sm:text-xl">
          We turn complex ideas into meaningful digital products.
        </p>
      </section>
    </>
  );
}
