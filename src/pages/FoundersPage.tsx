import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { EDITORIAL_EASE, MaskLineReveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * V3 Founders Page:
 * Equal prominence, minimalist default, interactive click/tap reveal.
 * Zero invented portraits, biographies or executive titles.
 */
export default function FoundersPage() {
  usePageMeta({
    title: 'Founders — TRIVORA | Three minds. One vision.',
    description: 'Meet Shri Nithish, Pavinesh, and Murasoli — Co-Founders of TRIVORA.',
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container py-14 sm:py-20 border-b border-[#1A1A1A]">
        <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
          Founders
        </p>
        <h1
          className="font-display font-semibold tracking-[-0.038em] leading-[1.0] text-white max-w-4xl"
          style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.5rem)' }}
        >
          <MaskLineReveal immediate>Three minds.</MaskLineReveal>
          <MaskLineReveal immediate delay={0.1} className="text-[#71717A]">
            One vision.
          </MaskLineReveal>
        </h1>
      </section>

      <section className="section-container py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {FOUNDERS.map((founder) => {
            const expanded = selectedId === founder.id;
            const hasLinks =
              Boolean(founder.linkedinUrl) ||
              Boolean(founder.githubUrl) ||
              Boolean(founder.portfolioUrl);

            return (
              <motion.article
                key={founder.id}
                layout
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className={`border transition-colors duration-300 ${
                  expanded ? 'border-white bg-[#101010]' : 'border-[#222222] bg-[#0A0A0A] hover:border-[#52525B]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setSelectedId((prev) => (prev === founder.id ? null : founder.id))}
                  className="w-full text-left cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden bg-[#070707] border-b border-[#1E1E1E] flex items-center justify-center transition-all duration-500 ${
                      expanded ? 'aspect-[4/4.3]' : 'aspect-[4/5]'
                    }`}
                  >
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={founder.photoAlt || `${founder.name}, Co-Founder, TRIVORA`}
                        loading="lazy"
                        className={`w-full h-full object-cover grayscale transition-transform duration-700 ${
                          expanded ? 'scale-[1.04]' : ''
                        }`}
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.09), transparent 62%)',
                          }}
                        />
                        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
                          {founder.index}
                        </span>
                        <span
                          className="font-display font-semibold tracking-[0.14em] text-white select-none transition-transform duration-500"
                          style={{
                            fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                            paddingLeft: '0.14em',
                            transform: expanded ? 'scale(1.08)' : 'scale(1)',
                          }}
                        >
                          {founder.initials}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex items-baseline justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
                        {founder.name}
                      </h2>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
                        {founder.role}, {founder.company}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
                      {expanded ? 'Close' : 'View'}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-[#1E1E1E] space-y-4">
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          {founder.bio || 'Profile details and portrait can be added directly in src/data/founders.ts.'}
                        </p>
                        {founder.interests && founder.interests.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {founder.interests.map((item) => (
                              <span
                                key={item}
                                className="px-2.5 py-1 border border-[#262626] font-mono text-[10px] text-[#D4D4D8]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        )}
                        {hasLinks && (
                          <div className="flex flex-wrap gap-4 pt-1">
                            {founder.linkedinUrl && (
                              <a
                                href={founder.linkedinUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white"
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
                                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white"
                              >
                                <span>GitHub</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="surface-light py-20">
        <div className="section-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#080808] tracking-[-0.025em]">
            Build directly with the founders.
          </h2>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-[#080808] text-white hover:bg-[#27272A] px-7 py-3.5 text-sm font-medium transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
