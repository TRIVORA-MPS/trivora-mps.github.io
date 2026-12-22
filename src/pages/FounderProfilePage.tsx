import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

export default function FounderProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const founderIndex = FOUNDERS.findIndex((founder) => founder.id === slug);
  const founder = FOUNDERS[founderIndex];

  usePageMeta({
    title: founder ? `${founder.name} — Co-Founder, TRIVORA` : 'Founder Not Found — TRIVORA',
    description:
      founder?.bio || 'Meet the people behind TRIVORA and explore their profiles.',
  });

  if (!founder) return <NotFoundPage />;

  const previousFounder = FOUNDERS[(founderIndex - 1 + FOUNDERS.length) % FOUNDERS.length];
  const nextFounder = FOUNDERS[(founderIndex + 1) % FOUNDERS.length];
  const profileLinks = [
    { label: 'LinkedIn', href: founder.linkedinUrl },
    { label: 'GitHub', href: founder.githubUrl },
    { label: 'Portfolio', href: founder.portfolioUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container py-10 sm:py-16">
        <Link
          to="/founders"
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#9AA5B2] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All founders</span>
        </Link>

        <article className="mt-8 grid grid-cols-1 overflow-hidden border border-white/[0.12] bg-[#08090C] lg:grid-cols-12">
          <div className="relative min-h-[460px] overflow-hidden bg-[#0A0C0F] sm:min-h-[600px] lg:col-span-6 lg:min-h-[680px]">
            {founder.photoUrl ? (
              <img
                src={founder.photoUrl}
                alt={founder.photoAlt || `${founder.name}, Co-Founder of TRIVORA`}
                decoding="async"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-8xl font-semibold tracking-[0.14em] text-white">
                  {founder.initials}
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-[#050505]/20"
            />
            <div className="absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-white/80 sm:inset-x-8 sm:top-8">
              <span>Founder / {founder.index}</span>
              <span>TRIVORA · The Minds</span>
            </div>
            <p className="absolute bottom-6 left-6 font-mono text-[10px] tracking-[0.2em] uppercase text-white/70 sm:bottom-8 sm:left-8">
              Three minds. One vision.
            </p>
          </div>

          <div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:col-span-6 lg:px-14">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8FA1B5]">
              Co-Founder · TRIVORA
            </p>
            <h1
              className="mt-5 font-display font-semibold leading-[0.98] tracking-[-0.04em] text-white"
              style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}
            >
              {founder.name}
            </h1>
            <p className="mt-8 max-w-xl border-t border-white/[0.12] pt-7 text-base leading-relaxed text-[#C4CBD4] sm:text-lg">
              {founder.bio || `${founder.name} is a Co-Founder of TRIVORA.`}
            </p>

            {founder.interests && founder.interests.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {founder.interests.map((interest) => (
                  <span
                    key={interest}
                    className="border border-white/15 px-2.5 py-1 font-mono text-[10px] text-[#DCE9F7]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10">
              <p className="mb-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A]">
                Connect
              </p>
              <div className="flex flex-wrap gap-3">
                {profileLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-mono text-[10px] tracking-[0.16em] uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>

        <nav
          aria-label="Founder profiles"
          className="mt-6 flex items-center justify-between gap-6 border-t border-white/[0.1] pt-5"
        >
          <Link
            to={`/founders/${previousFounder.id}`}
            className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA5B2] transition-colors hover:text-white"
          >
            ← {previousFounder.name}
          </Link>
          <Link
            to={`/founders/${nextFounder.id}`}
            className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA5B2] transition-colors hover:text-white"
          >
            <span>{nextFounder.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </section>
    </div>
  );
}
