import { PHILOSOPHY_PRINCIPLES } from '../data/principles';
import { Reveal } from '../components/Reveal';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#080808] border-t border-[#1A1A1A]"
    >
      <div className="section-container">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-8">
            Brand Philosophy
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-16 sm:pb-24 border-b border-[#1E1E1E]">
          <Reveal className="lg:col-span-8" delay={0.05}>
            <h2
              className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
              style={{ fontSize: 'clamp(2.25rem, 5.2vw, 4.75rem)' }}
            >
              Great ideas deserve{' '}
              <span className="text-[#71717A]">exceptional execution.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.14}>
            <p className="text-base sm:text-[17px] text-[#A1A1AA] leading-relaxed">
              At TRIVORA, we believe technology should adapt to your vision — not the other way
              around. We listen, understand, design and engineer solutions around your unique
              requirements, transforming ideas into digital experiences built with purpose.
            </p>
          </Reveal>
        </div>

        {/* Progressive typographic principles */}
        <div className="divide-y divide-[#1E1E1E]">
          {PHILOSOPHY_PRINCIPLES.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 0.08}>
              <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 sm:py-14 items-baseline transition-colors">
                <span className="md:col-span-2 font-mono text-xs sm:text-sm tracking-[0.2em] text-[#71717A] group-hover:text-white transition-colors duration-300">
                  {principle.number} —
                </span>
                <h3
                  className="md:col-span-5 font-display font-medium tracking-[-0.025em] text-white transition-transform duration-500 group-hover:translate-x-1.5"
                  style={{ fontSize: 'clamp(1.65rem, 3vw, 2.75rem)' }}
                >
                  {principle.title}
                </h3>
                <p className="md:col-span-5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
