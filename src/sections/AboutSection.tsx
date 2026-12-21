import { CORE_VALUES } from '../data/principles';
import { TriConvergence } from '../components/TriConvergence';
import { Reveal } from '../components/Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#080808] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial content */}
          <div className="lg:col-span-7 space-y-10">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
                About TRIVORA
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.35rem)' }}
              >
                Built with ambition.
                <br />
                <span className="text-[#71717A]">Driven by purpose.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 max-w-2xl text-base sm:text-[17px] text-[#A1A1AA] leading-relaxed">
              <p>
                TRIVORA was founded with a simple belief: meaningful technology begins with
                understanding people and their ideas.
              </p>
              <p>
                We bring together creativity, problem-solving and engineering to build digital
                solutions shaped by real requirements.
              </p>
              <p>
                Our approach combines thoughtful design with practical development, ensuring every
                project has a clear purpose and a strong foundation for the future.
              </p>
            </Reveal>

            {/* Vision & Mission */}
            <Reveal delay={0.14} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#1E1E1E]">
              <div className="border-l border-[#3A3A3A] pl-5">
                <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-2.5">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                  To create meaningful digital solutions that empower people and businesses to turn
                  their ideas into reality.
                </p>
              </div>
              <div className="border-l border-[#3A3A3A] pl-5">
                <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-2.5">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                  To understand every client’s unique requirements and deliver thoughtful, reliable
                  and purpose-built technology solutions.
                </p>
              </div>
            </Reveal>

            {/* Values */}
            <Reveal delay={0.2} className="pt-6 border-t border-[#1E1E1E]">
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-5">
                Our Values
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
                {CORE_VALUES.map((value, idx) => (
                  <li key={value} className="flex items-center gap-2.5 text-sm text-[#D4D4D8]">
                    <span className="font-mono text-[10px] text-[#52525B]">0{idx + 1}</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Original abstract three-into-one geometric visual */}
          <Reveal className="lg:col-span-5" delay={0.12}>
            <TriConvergence />
            <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-[#52525B]">
              Three independent perspectives. One unified engineering studio.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
