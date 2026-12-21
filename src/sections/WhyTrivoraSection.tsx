import {
  Target,
  MessageSquare,
  Layers,
  Sparkles,
  FileText,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { WHY_TRIVORA_ITEMS, type WhyTrivoraItem } from '../data/principles';
import { Reveal } from '../components/Reveal';

function PrincipleIcon({ id }: { id: WhyTrivoraItem['icon'] }) {
  const cls = 'w-4 h-4';
  switch (id) {
    case 'target':
      return <Target className={cls} strokeWidth={1.5} />;
    case 'message':
      return <MessageSquare className={cls} strokeWidth={1.5} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.5} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.5} />;
    case 'file':
      return <FileText className={cls} strokeWidth={1.5} />;
    case 'git':
      return <GitBranch className={cls} strokeWidth={1.5} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.5} />;
  }
}

export function WhyTrivoraSection() {
  return (
    <section
      id="why-trivora"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#080808] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
                Why Choose TRIVORA
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4rem)' }}
              >
                Not just development.
                <br />
                <span className="text-[#71717A]">Dedicated problem-solving.</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-md">
                Trust is earned through clarity, disciplined craft and honest communication — never
                through inflated numbers or generic promises.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 border-t border-[#1E1E1E] divide-y divide-[#1E1E1E]">
            {WHY_TRIVORA_ITEMS.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.04}>
                <div className="group py-7 sm:py-9 flex items-start gap-5 sm:gap-7">
                  <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 border border-[#262626] bg-[#101010] text-[#A1A1AA] group-hover:border-white/70 group-hover:text-white transition-colors shrink-0">
                    <PrincipleIcon id={item.icon} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[#52525B]">{item.index}</span>
                      <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
