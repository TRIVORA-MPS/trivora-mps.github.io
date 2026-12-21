import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { Reveal } from '../components/Reveal';

export function FoundersSection() {
  return (
    <section
      id="founders"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#0D0D0D] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
              The People Behind TRIVORA
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
            >
              Three minds. One vision.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              United by curiosity, creativity and a shared ambition to build meaningful technology.
            </p>
          </Reveal>
        </div>

        {/* Equal-prominence 3-column editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FOUNDERS.map((founder, idx) => {
            const hasSocials = Boolean(founder.linkedinUrl) || Boolean(founder.githubUrl);

            return (
              <Reveal key={founder.id} delay={idx * 0.08} className="h-full">
                <article className="group h-full flex flex-col border border-[#262626] bg-[#101010] hover:border-[#52525B] transition-colors duration-500">
                  {/* Large monochrome portrait / initials frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0A0A] border-b border-[#262626] flex items-center justify-center">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={founder.photoAlt || `${founder.name}, ${founder.role}, ${founder.company}`}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        {/* Subtle architectural background */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage:
                              'linear-gradient(to right, #1F1F1F 1px, transparent 1px), linear-gradient(to bottom, #1F1F1F 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 transition-opacity duration-500 opacity-70 group-hover:opacity-100"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08), transparent 62%)',
                          }}
                        />

                        {/* Registration corners */}
                        <span
                          aria-hidden="true"
                          className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-[#52525B]"
                        >
                          {founder.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] text-[#52525B]"
                        >
                          {founder.company}
                        </span>

                        {/* Refined initials monogram */}
                        <div className="relative z-10 flex flex-col items-center">
                          <span
                            className="font-display font-semibold tracking-[0.14em] text-white/90 transition-transform duration-700 group-hover:scale-105 select-none"
                            style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)', paddingLeft: '0.14em' }}
                          >
                            {founder.initials}
                          </span>
                          <span className="mt-4 h-px w-12 bg-[#3A3A3A] group-hover:w-20 group-hover:bg-white/70 transition-all duration-500" />
                        </div>

                        <span
                          aria-hidden="true"
                          className="absolute bottom-4 inset-x-0 text-center font-mono text-[10px] tracking-[0.22em] uppercase text-[#52525B]"
                        >
                          Portrait Coming Soon
                        </span>
                      </>
                    )}
                  </div>

                  {/* Editorial meta block */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl sm:text-[26px] font-medium tracking-[-0.02em] text-white">
                        {founder.name}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                        {founder.role}, {founder.company}
                      </p>
                      {founder.bio && (
                        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">{founder.bio}</p>
                      )}
                    </div>

                    {hasSocials && (
                      <div className="pt-4 border-t border-[#1E1E1E] flex items-center gap-5">
                        {founder.linkedinUrl && (
                          <a
                            href={founder.linkedinUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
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
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                          >
                            <span>GitHub</span>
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
      </div>
    </section>
  );
}
