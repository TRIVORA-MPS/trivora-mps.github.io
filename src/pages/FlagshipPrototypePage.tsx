import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ArrivalManifestoExperience } from '../components/flagship/ArrivalManifestoExperience';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * TRIVORA 2050 — Quality Gate Homepage Prototype (Scenes 01 & 02 + quiet closing bridge).
 * Built on isolated branch `feat/trivora-2050-flagship` so production `main` stays untouched
 * until visual direction receives explicit approval.
 */
export default function FlagshipPrototypePage() {
  usePageMeta({
    title: 'TRIVORA — The future isn’t found. It’s built.',
    description: 'TRIVORA 2050 experimental digital flagship prototype — Arrival & Manifesto.',
  });

  return (
    <div className="bg-[#050505]">
      {/* Scene 01 (Arrival) -> physical portal fly-through -> Scene 02 (The Manifesto) */}
      <ArrivalManifestoExperience />

      {/* Quiet Prototype Review Bridge (leads into Scene 03+ after approval) */}
      <section className="relative py-28 sm:py-36 bg-[#050505] border-t border-[#16181C] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#9cc5f2]/60 to-transparent"
        />
        <div className="section-container text-center max-w-2xl space-y-7">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#85888E]">
            Prototype Checkpoint · Branch feat/trivora-2050-flagship
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-white"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}
          >
            What’s next
            <br />
            <span className="text-[#85888E]">starts with you.</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/start-project"
              className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E8EE] px-7 py-3.5 text-sm font-medium transition-colors"
            >
              <span>Let’s build it</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-[#2D3036] hover:border-white px-7 py-3.5 text-sm text-white transition-colors"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
