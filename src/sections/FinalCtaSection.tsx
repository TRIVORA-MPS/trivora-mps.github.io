import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../components/Reveal';

interface FinalCtaSectionProps {
  onStartConversation: () => void;
}

export function FinalCtaSection({ onStartConversation }: FinalCtaSectionProps) {
  return (
    <section
      id="closing"
      className="relative min-h-[92svh] flex flex-col justify-between bg-[#080808] border-t border-[#1E1E1E] pt-28 pb-8 overflow-hidden"
    >
      {/* Subtle monochromatic atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 50% at 50% 42%, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.015) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)',
        }}
      />

      {/* Centered closing frame headline */}
      <div className="section-container relative z-10 flex-1 flex flex-col items-center justify-center text-center py-10">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#71717A] mb-7">
            {SITE_CONFIG.secondaryTagline}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            className="font-display font-semibold tracking-[-0.035em] leading-[1.0] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 6.8vw, 6.25rem)' }}
          >
            The next great idea
            <br />
            <span className="text-[#71717A]">could be yours.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 text-base sm:text-xl text-[#A1A1AA] font-light max-w-xl leading-relaxed">
            Tell us what you envision. Let’s turn it into reality.
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-10">
          <MagneticButton variant="primary" onClick={onStartConversation} className="px-8 py-4 text-sm sm:text-base">
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </Reveal>
      </div>

      {/* Edge-to-edge oversized TRIVORA wordmark */}
      <div className="relative z-10 w-full px-3 sm:px-6 pt-12 overflow-hidden">
        <div className="h-px w-full platinum-rule mb-6 opacity-60" aria-hidden="true" />
        <p
          aria-hidden="true"
          className="font-display font-bold uppercase text-center select-none whitespace-nowrap leading-[0.82] tracking-[0.14em] sm:tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#A1A1AA] to-[#262626]"
          style={{
            fontSize: 'clamp(2.1rem, 13.8vw, 15.5rem)',
            paddingLeft: '0.14em',
          }}
        >
          {SITE_CONFIG.name}
        </p>
      </div>
    </section>
  );
}
