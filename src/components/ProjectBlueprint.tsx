import type { ProjectItem } from '../data/projects';

interface ProjectBlueprintProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Architectural monochromatic blueprint previews used when real screenshots
 * are not yet provided for concept explorations.
 */
export function ProjectBlueprint({ project, className = '' }: ProjectBlueprintProps) {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={project.screenshotAlt || project.name}
        loading="lazy"
        className={`w-full h-full object-cover grayscale contrast-[1.08] transition-transform duration-700 group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#0C0C0C] overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, #232323 1px, transparent 1px), linear-gradient(to bottom, #232323 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 45%, rgba(255,255,255,0.06), transparent 72%)',
        }}
      />

      {project.blueprintVariant === 'grid' && (
        <div className="relative z-10 w-[78%] max-w-[440px] border border-[#2C2C2C] bg-[#101010]/90 p-5 transition-transform duration-700 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#222222]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#3A3A3A]" />
              <span className="w-2 h-2 rounded-full bg-[#2A2A2A]" />
              <span className="w-2 h-2 rounded-full bg-[#202020]" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#52525B]">
              OPS / VIEW
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 mb-3">
            <div className="h-12 border border-[#262626] bg-[#141414] p-2">
              <div className="h-1 w-8 bg-[#3F3F46] mb-2" />
              <div className="h-2.5 w-12 bg-white/80" />
            </div>
            <div className="h-12 border border-[#262626] bg-[#141414] p-2">
              <div className="h-1 w-10 bg-[#3F3F46] mb-2" />
              <div className="h-2.5 w-9 bg-[#A1A1AA]" />
            </div>
            <div className="h-12 border border-[#262626] bg-[#141414] p-2">
              <div className="h-1 w-7 bg-[#3F3F46] mb-2" />
              <div className="h-2.5 w-11 bg-[#71717A]" />
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-[#1F1F1F]">
            {[86, 68, 94, 58].map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 border border-[#3F3F46]" />
                <div className="h-1.5 bg-[#222222] flex-1 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#52525B] to-white/75"
                    style={{ width: `${w}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.blueprintVariant === 'workflow' && (
        <div className="relative z-10 w-[78%] max-w-[440px] flex items-center justify-between gap-3 transition-transform duration-700 group-hover:scale-[1.03]">
          <div className="flex-1 border border-[#2C2C2C] bg-[#101010]/90 p-4 space-y-2.5">
            <span className="block font-mono text-[9px] tracking-[0.18em] text-[#52525B]">
              SOURCE
            </span>
            <div className="h-1.5 w-full bg-[#2B2B2B]" />
            <div className="h-1.5 w-4/5 bg-[#252525]" />
            <div className="h-1.5 w-11/12 bg-white/45" />
            <div className="h-1.5 w-2/3 bg-[#252525]" />
            <div className="h-1.5 w-5/6 bg-[#2B2B2B]" />
          </div>
          <div className="flex flex-col items-center gap-1.5 px-1">
            <div className="w-6 h-px bg-[#52525B]" />
            <div className="w-6 h-6 border border-white/60 bg-[#141414] flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white" />
            </div>
            <div className="w-6 h-px bg-[#52525B]" />
          </div>
          <div className="flex-1 border border-[#3A3A3A] bg-[#141414]/95 p-4 space-y-2.5">
            <span className="block font-mono text-[9px] tracking-[0.18em] text-[#A1A1AA]">
              STRUCTURED
            </span>
            <div className="border border-[#262626] p-2 space-y-1.5">
              <div className="h-1 w-10 bg-white/70" />
              <div className="h-1 w-16 bg-[#52525B]" />
            </div>
            <div className="border border-[#262626] p-2 space-y-1.5">
              <div className="h-1 w-12 bg-white/55" />
              <div className="h-1 w-14 bg-[#3F3F46]" />
            </div>
          </div>
        </div>
      )}

      {project.blueprintVariant === 'editorial' && (
        <div className="relative z-10 w-[78%] max-w-[440px] border border-[#2C2C2C] bg-[#101010]/90 p-6 transition-transform duration-700 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between mb-6">
            <span className="font-display text-[11px] font-semibold tracking-[0.3em] text-white/80">
              MONO
            </span>
            <div className="flex gap-3">
              <span className="h-1 w-6 bg-[#3F3F46]" />
              <span className="h-1 w-6 bg-[#3F3F46]" />
            </div>
          </div>
          <div className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.05] text-white/90 mb-4">
            Form follows
            <br />
            <span className="text-[#71717A]">clarity.</span>
          </div>
          <div className="flex items-end justify-between pt-4 border-t border-[#222222]">
            <div className="space-y-1.5 w-2/3">
              <div className="h-1 w-full bg-[#2C2C2C]" />
              <div className="h-1 w-4/5 bg-[#242424]" />
            </div>
            <div className="h-6 w-16 bg-white/90" />
          </div>
        </div>
      )}

      {/* Subtle corner label */}
      <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#52525B]">
        Architecture Preview
      </span>
    </div>
  );
}
