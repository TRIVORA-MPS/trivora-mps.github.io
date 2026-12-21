import { TECHNOLOGY_CATEGORIES } from '../data/technologies';
import { Reveal } from '../components/Reveal';

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="relative py-24 sm:py-32 bg-[#0D0D0D] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-18">
          <Reveal className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
              Technology Landscape
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
              style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)' }}
            >
              Modern tools.
              <br />
              <span className="text-[#71717A]">Thoughtful engineering.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              We are not tied to one rigid stack. Technologies below are selected according to
              each project’s practical requirements, maintainability and long-term goals.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-[#262626] divide-y divide-[#262626]">
          {TECHNOLOGY_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.05}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-medium text-white">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#71717A]">{category.description}</p>
                </div>

                <div className="lg:col-span-8 flex flex-wrap gap-3">
                  {category.items.map((tech) => (
                    <div
                      key={tech}
                      className="group relative px-5 py-3 border border-[#262626] bg-[#121212] hover:border-white/50 hover:bg-[#171717] transition-all duration-300"
                    >
                      <span className="font-display text-sm sm:text-[15px] font-medium tracking-[0.01em] text-[#D4D4D8] group-hover:text-white transition-colors">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 font-mono text-[11px] tracking-[0.08em] text-[#71717A]">
            Technology names listed represent representative tools and languages selected on a
            project-by-project basis and do not imply official partnerships or endorsements.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
