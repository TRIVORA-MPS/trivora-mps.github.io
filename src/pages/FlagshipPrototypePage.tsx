import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ResponsiveArrivalExperience } from '../components/flagship/ResponsiveArrivalExperience';
import { InteractiveLabDemo, type LabDemoId } from '../components/flagship/InteractiveLabDemos';
import { PROJECTS } from '../data/projects';
import { EDITORIAL_EASE, InteractiveTiltStage } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

const EXHIBITION_ITEMS: Array<{
  id: LabDemoId;
  num: string;
  label: string;
  copy: string;
  slug: string;
}> = [
  {
    id: 'website',
    num: '01',
    label: 'Website Development',
    copy: 'Responsive digital flagships crafted for clarity, speed and presence.',
    slug: 'website-development',
  },
  {
    id: 'mobile',
    num: '02',
    label: 'Mobile Applications',
    copy: 'Fluid Android and iOS experiences engineered around everyday ergonomics.',
    slug: 'mobile-application-development',
  },
  {
    id: 'software',
    num: '03',
    label: 'Custom Software',
    copy: 'Bespoke operational platforms built directly around your workflows.',
    slug: 'custom-software-development',
  },
  {
    id: 'ai',
    num: '04',
    label: 'AI & Automation',
    copy: 'Transparent, human-in-the-loop workflows that remove repetitive effort.',
    slug: 'ai-and-automation',
  },
  {
    id: 'ui-ux',
    num: '05',
    label: 'UI/UX Design',
    copy: 'Deliberate interfaces transforming complex requirements into effortless flows.',
    slug: 'ui-ux-design',
  },
  {
    id: 'management',
    num: '06',
    label: 'Business Systems',
    copy: 'Connected modules unifying records, approvals and team visibility.',
    slug: 'business-management-systems',
  },
];

/**
 * Complete TRIVORA 2050 Five-Scene Homepage:
 * 01 Arrival (Three.js monument + 3 converging beams)
 * 02 The Manifesto (physical portal fly-through into colonnade hall)
 * 03 The Capabilities (interactive live product exhibition)
 * 04 Selected Work (Digital Museum monumental installations)
 * 05 The Invitation (vast dark landscape with single illuminated icy horizon)
 */
export default function FlagshipPrototypePage() {
  usePageMeta({
    title: 'TRIVORA — The future isn’t found. It’s built.',
    description:
      'TRIVORA is a custom technology and software development studio transforming client requirements into personalized digital products.',
  });

  const [activeEx, setActiveEx] = useState(EXHIBITION_ITEMS[0]);

  return (
    <div className="bg-[#050505]">
      {/* SCENES 01 & 02 */}
      <ResponsiveArrivalExperience />

      {/* SCENE 03 — THE CAPABILITIES EXHIBITION */}
      <section className="relative py-28 sm:py-36 bg-[#07080A] border-t border-white/[0.07] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] pointer-events-none opacity-25"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(210,230,248,0.45), transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        <div className="section-container relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8FA1B5] mb-4">
                03 · The Capabilities
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.036em] leading-[1.02] text-white"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
              >
                Digital engineering.
                <br />
                <span className="text-[#8E98A6]">Live in miniature.</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-[#C4CBD4] hover:text-white border-b border-white/25 hover:border-white pb-1 shrink-0 transition-colors"
            >
              <span>Enter the Engineering Lab</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Minimal navigation rail */}
            <div className="lg:col-span-4 flex flex-col divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
              {EXHIBITION_ITEMS.map((item) => {
                const active = item.id === activeEx.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveEx(item)}
                    className={`group py-5 flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                      active ? 'pl-3 text-white' : 'text-[#7F8792] hover:text-[#D4DCE4]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px]">{item.num}</span>
                      <span className="font-display text-lg sm:text-xl font-medium">
                        {item.label}
                      </span>
                    </div>
                    <span
                      className={`h-px transition-all duration-300 ${
                        active ? 'w-7 bg-[#DCE9F7]' : 'w-2 bg-white/15'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Live interactive stage */}
            <div className="lg:col-span-8 flex flex-col border border-white/12 bg-[#0B0D10]">
              <div className="flex-1 min-h-[360px] sm:min-h-[410px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEx.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="w-full h-full"
                  >
                    <InteractiveLabDemo demoId={activeEx.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="px-6 py-5 border-t border-white/[0.08] bg-[#0D0F13] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#C4CBD4] max-w-lg">{activeEx.copy}</p>
                <Link
                  to={`/services/${activeEx.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.16em] uppercase text-white hover:text-[#DCE9F7] shrink-0"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 04 — SELECTED WORK (DIGITAL MUSEUM) */}
      <section className="relative py-28 sm:py-36 bg-[#050505] border-t border-white/[0.07]">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8FA1B5] mb-4">
                04 · Selected Work
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.036em] leading-[1.02] text-white"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
              >
                The digital museum.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-[#C4CBD4] hover:text-white border-b border-white/25 hover:border-white pb-1 shrink-0 transition-colors"
            >
              <span>View all installations</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-20">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group block"
              >
                <InteractiveTiltStage intensity={2.6} className="w-full">
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/12 bg-[#0C0D10] group-hover:border-[#DCE9F7]/45 transition-colors duration-500">
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt || project.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                    />
                    <span className="absolute top-5 left-5 px-3 py-1 bg-[#050505]/80 backdrop-blur border border-white/15 font-mono text-[10px] tracking-[0.18em] uppercase text-[#DCE9F7]">
                      {project.status}
                    </span>
                  </div>
                </InteractiveTiltStage>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-6 border-b border-white/[0.08]">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#85888E]">
                      {project.index} · {project.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-medium text-white group-hover:text-[#DCE9F7] transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] group-hover:text-white shrink-0">
                    <span>Enter case study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 05 — THE INVITATION (ILLUMINATED HORIZON) */}
      <section className="relative min-h-[82svh] flex flex-col items-center justify-center bg-[#050505] overflow-hidden border-t border-white/[0.06] py-28 px-6">
        {/* Peaceful horizon illumination */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 42% at 50% 100%, rgba(208,228,248,0.28), rgba(16,18,22,0.12) 55%, transparent 80%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DCE9F7]/75 to-transparent"
        />

        <div className="relative z-10 text-center max-w-3xl space-y-7">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8FA1B5]">
            05 · The Invitation
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.04em] leading-[0.98] text-white"
            style={{ fontSize: 'clamp(2.5rem, 6.8vw, 6rem)' }}
          >
            What’s next
            <br />
            <span className="text-[#A4B0BD]">starts with you.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A9B3] max-w-md mx-auto">
            Configure your project blueprint and start building with TRIVORA.
          </p>
          <div className="pt-3">
            <Link
              to="/start-project"
              className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] px-9 py-4 text-sm font-medium transition-colors"
            >
              <span>Let’s build it</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
