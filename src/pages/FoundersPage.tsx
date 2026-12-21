import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

export default function FoundersPage() {
  usePageMeta({
    title: 'Founders — TRIVORA | Three minds. One extraordinary vision.',
    description:
      'Meet Shri Nithish, Pavinesh, and Murasoli — the three co-founders of TRIVORA.',
  });

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container py-16 sm:py-24 border-b border-[#1A1A1A]">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
            The People Behind TRIVORA
          </p>
          <h1
            className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 6.4vw, 5.75rem)' }}
          >
            Three minds.
            <br />
            <span className="text-[#71717A]">One extraordinary vision.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            United by curiosity, creativity and a shared ambition to build meaningful technology —
            giving every client direct attention and equal commitment from the founding team.
          </p>
        </Reveal>
      </section>

      {/* Equal-prominence editorial team presentation */}
      <section className="section-container py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {FOUNDERS.map((founder, idx) => {
            const hasLinks =
              Boolean(founder.linkedinUrl) ||
              Boolean(founder.githubUrl) ||
              Boolean(founder.portfolioUrl);

            return (
              <Reveal key={founder.id} delay={idx * 0.08} className="h-full">
                <article className="group h-full flex flex-col border border-[#222222] bg-[#0B0B0B] hover:border-[#52525B] transition-colors duration-500">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#080808] border-b border-[#222222] flex items-center justify-center">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={founder.photoAlt || `${founder.name}, Co-Founder, TRIVORA`}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale contrast-[1.05] transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.09), transparent 60%)',
                          }}
                        />
                        <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.22em] text-[#52525B]">
                          {founder.index}
                        </span>
                        <span className="absolute top-5 right-5 font-mono text-[10px] tracking-[0.22em] text-[#52525B]">
                          {founder.company}
                        </span>

                        <div className="relative z-10 flex flex-col items-center">
                          <span
                            className="font-display font-semibold tracking-[0.14em] text-white select-none transition-transform duration-700 group-hover:scale-105"
                            style={{ fontSize: 'clamp(3rem, 5.5vw, 4.75rem)', paddingLeft: '0.14em' }}
                          >
                            {founder.initials}
                          </span>
                          <span className="mt-5 h-px w-14 bg-[#3F3F46] group-hover:w-24 group-hover:bg-white transition-all duration-500" />
                        </div>

                        <span className="absolute bottom-5 inset-x-0 text-center font-mono text-[10px] tracking-[0.22em] uppercase text-[#52525B]">
                          Portrait Placeholder
                        </span>
                      </>
                    )}
                  </div>

                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                        {founder.name}
                      </h2>
                      <p className="mt-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#A1A1AA]">
                        {founder.role}, {founder.company}
                      </p>

                      {founder.bio && (
                        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">{founder.bio}</p>
                      )}

                      {founder.interests && founder.interests.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {founder.interests.map((interest) => (
                            <span
                              key={interest}
                              className="px-2.5 py-1 border border-[#262626] bg-[#141414] font-mono text-[10px] text-[#A1A1AA]"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {hasLinks && (
                      <div className="pt-4 border-t border-[#1E1E1E] flex flex-wrap gap-5">
                        {founder.linkedinUrl && (
                          <a
                            href={founder.linkedinUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                          >
                            <span>LinkedIn</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                        {founder.githubUrl && (
                          <a
                            href={founder.githubUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                        {founder.portfolioUrl && (
                          <a
                            href={founder.portfolioUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                          >
                            <span>Portfolio</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="surface-light py-20 sm:py-24">
        <div className="section-container flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#080808] tracking-[-0.025em]">
              Work directly with the founders.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52525B]">
              Bring your project requirements and let’s shape a clear plan together.
            </p>
          </div>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-[#080808] text-white hover:bg-[#27272A] px-7 py-4 text-sm font-medium shrink-0 transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
