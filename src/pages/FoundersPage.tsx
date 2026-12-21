import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * TRIVORA 2050 Founders — The Minds:
 * Interactive expanding architectural monolith trio on click or tap.
 * Equal prominence by default; only supplied portraits and verified details are shown.
 */
export default function FoundersPage() {
  usePageMeta({
    title: 'Founders — TRIVORA | The Minds',
    description: 'Meet Shri Nithish, Pavinesh, and Murasoli — Co-Founders of TRIVORA.',
  });

  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow="Founders · The Minds"
        titleLine1="Three minds."
        titleLine2="One vision."
        variant="triad"
      />

      {/* Interactive Expanding Architectural Trio */}
      <section className="section-container py-16 sm:py-24">
        <div
          className="flex flex-col md:flex-row gap-4 lg:gap-6 md:min-h-[540px]"
        >
          {FOUNDERS.map((founder) => {
            const isExpanded = activeId === founder.id;
            const hasActive = activeId !== null;
            const hasLinks =
              Boolean(founder.linkedinUrl) ||
              Boolean(founder.githubUrl) ||
              Boolean(founder.portfolioUrl);

            return (
              <motion.article
                key={founder.id}
                layout
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className={`relative min-h-[420px] sm:min-h-[480px] md:min-h-[540px] border overflow-hidden flex flex-col justify-between transition-colors duration-500 ${
                  isExpanded
                    ? 'md:flex-[1.85] border-[#DCE9F7]/55 bg-[#0D1015]'
                    : hasActive
                      ? 'md:flex-[0.85] border-white/10 bg-[#08090C]'
                      : 'md:flex-1 border-white/15 bg-[#0A0C0F] hover:border-white/40'
                }`}
              >
                {/* Soft overhead icy spotlight beam inside each monolith */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                    isExpanded ? 'opacity-100' : 'opacity-45'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(212,230,248,0.22), transparent 68%)',
                  }}
                />

                {founder.photoUrl ? (
                  <button
                    type="button"
                    aria-label={`${isExpanded ? 'Hide' : 'Show'} ${founder.name}'s profile`}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setActiveId((prev) => (prev === founder.id ? null : founder.id))
                    }
                    className="absolute inset-0 z-[1] h-full w-full cursor-pointer p-0 text-left"
                  >
                    <img
                      src={founder.photoUrl}
                      alt={founder.photoAlt || `${founder.name}, Co-Founder, TRIVORA`}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                        isExpanded ? 'opacity-85 scale-[1.03]' : 'opacity-65'
                      }`}
                    />
                    <span className="pointer-events-none absolute left-6 top-6 font-mono text-[10px] tracking-[0.22em] text-white/75">
                      {founder.index}
                    </span>
                    <span className="pointer-events-none absolute right-6 top-6 font-mono text-[9px] tracking-[0.18em] uppercase text-white/75">
                      {isExpanded ? 'Close profile' : 'View profile'}
                    </span>
                  </button>
                ) : (
                  <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-20 md:py-0 min-h-[280px]">
                    <span className="absolute top-6 left-6 font-mono text-[10px] tracking-[0.22em] text-[#6E7785]">
                      {founder.index}
                    </span>
                    <span className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.22em] text-[#6E7785]">
                      {founder.company}
                    </span>

                    <motion.span
                      animate={{ scale: isExpanded ? 1.12 : 1 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="font-display font-semibold tracking-[0.14em] text-white select-none"
                      style={{ fontSize: 'clamp(3.25rem, 6vw, 5.25rem)', paddingLeft: '0.14em' }}
                    >
                      {founder.initials}
                    </motion.span>
                    <span
                      className={`mt-5 h-px bg-[#DCE9F7] transition-all duration-500 ${
                        isExpanded ? 'w-24 opacity-90' : 'w-12 opacity-35'
                      }`}
                    />
                  </div>
                )}

                {/* Bottom founder identity plate */}
                <div className="relative z-10 p-7 sm:p-8 border-t border-white/[0.08] bg-gradient-to-t from-[#050505]/95 via-[#07080B]/85 to-transparent">
                  <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                    {founder.name}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#9AA5B2]">
                    {founder.role}, {founder.company}
                  </p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
                          {founder.bio && (
                            <p className="text-sm text-[#C4CBD4] leading-relaxed">{founder.bio}</p>
                          )}
                          {founder.interests && founder.interests.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {founder.interests.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 border border-white/15 font-mono text-[10px] text-[#DCE9F7]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          {!founder.bio && !hasLinks && (
                            <p className="font-mono text-[10px] text-[#7A828E]">
                              Verified biography and links can be added in src/data/founders.ts.
                            </p>
                          )}
                          {hasLinks && (
                            <div className="flex flex-wrap gap-5 pt-1">
                              {founder.linkedinUrl && (
                                <a
                                  href={founder.linkedinUrl}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white hover:text-[#DCE9F7]"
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
                                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white hover:text-[#DCE9F7]"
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
                                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white hover:text-[#DCE9F7]"
                                >
                                  <span>Portfolio</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-[#07080B] border-t border-white/[0.07]">
        <div className="section-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8FA1B5] mb-2">
              Different perspectives. Shared ambition.
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Build directly with the founders.
            </h2>
          </div>
          <Link
            to="/start-project"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] px-7 py-3.5 text-sm font-medium shrink-0 transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
