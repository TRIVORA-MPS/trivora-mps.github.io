import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '../data/process';
import { Reveal } from '../components/Reveal';

export function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#0D0D0D] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Sticky heading column on desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
                How We Work
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)' }}
              >
                From concept
                <br />
                <span className="text-[#71717A]">to creation.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                A structured, transparent engineering rhythm designed to keep your vision clear from
                the very first discovery conversation through final delivery.
              </p>
            </Reveal>
          </div>

          {/* Scrolling timeline with animated platinum vertical progress beam */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* Static background line */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-[#262626]"
            />
            {/* Animated active line */}
            <motion.div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-white via-[#D4D4D8] to-[#52525B] origin-top"
              style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
            />

            <ol className="space-y-12 sm:space-y-16">
              {PROCESS_STAGES.map((stage, idx) => (
                <li key={stage.number} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[41px] top-2 flex items-center justify-center w-4 h-4 bg-[#0D0D0D] border border-[#52525B]"
                  >
                    <span className="w-1.5 h-1.5 bg-white" />
                  </span>

                  <Reveal delay={idx * 0.04} className="border-b border-[#1E1E1E] pb-10 sm:pb-12">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#71717A]">
                      {stage.number} —
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
                      {stage.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {stage.outputs.map((output) => (
                        <span
                          key={output}
                          className="px-2.5 py-1 border border-[#262626] bg-[#141414] font-mono text-[10px] tracking-[0.12em] uppercase text-[#A1A1AA]"
                        >
                          {output}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
