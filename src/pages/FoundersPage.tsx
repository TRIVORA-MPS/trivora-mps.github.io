import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { ArchitecturalHeader } from '../components/flagship/ArchitecturalBackdrop';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * TRIVORA 2050 Founders — The Minds:
 * Three equal-prominence founder portraits linking to dedicated profile pages.
 * Equal prominence by default; only supplied portraits and verified details are shown.
 */
export default function FoundersPage() {
  usePageMeta({
    title: 'Founders — TRIVORA | The Minds',
    description: 'Meet Shri Nithish, Pavinesh, and Murasoli — Co-Founders of TRIVORA.',
  });

  return (
    <div className="bg-[#050505]">
      <ArchitecturalHeader
        eyebrow="Founders · The Minds"
        titleLine1="Three minds."
        titleLine2="One vision."
        variant="triad"
      />

      {/* Founder profile cards */}
      <section className="section-container py-16 sm:py-24">
        <div className="flex flex-col gap-4 md:min-h-[540px] md:flex-row lg:gap-6">
          {FOUNDERS.map((founder) => (
            <motion.article
              key={founder.id}
              layout
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative min-h-[420px] overflow-hidden border border-white/15 bg-[#0A0C0F] transition-colors duration-500 hover:border-[#DCE9F7]/55 sm:min-h-[480px] md:min-h-0 md:flex-1"
            >
              <Link
                to={`/founders/${founder.id}`}
                className="group absolute inset-0 flex flex-col justify-end"
                aria-label={`View ${founder.name}'s founder profile`}
              >
                {founder.photoUrl ? (
                  <img
                    src={founder.photoUrl}
                    alt={founder.photoAlt || `${founder.name}, Co-Founder, TRIVORA`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover opacity-65 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-85"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl font-semibold tracking-[0.14em] text-white">
                      {founder.initials}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(212,230,248,0.22), transparent 68%)',
                  }}
                />
                <span className="absolute left-6 top-6 font-mono text-[10px] tracking-[0.22em] text-white/75">
                  {founder.index}
                </span>
                <div className="relative z-10 border-t border-white/[0.12] p-7 sm:p-8">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                    {founder.name}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#C4CBD4]">
                    {founder.role}, {founder.company}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-white">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
                      View founder profile
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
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
