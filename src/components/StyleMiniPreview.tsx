/**
 * Genuinely distinct miniature website layout compositions for Step 5 of the
 * Client Requirement Portal — zero color-filtered duplicate images.
 */
export function StyleMiniPreview({ styleId }: { styleId: string }) {
  switch (styleId) {
    case 'minimalist':
      return (
        <div className="h-16 w-full bg-[#FAFAFA] p-2.5 flex flex-col justify-between border border-black/10">
          <div className="h-1 w-6 bg-[#111111]" />
          <div className="space-y-1">
            <div className="h-2 w-10 bg-[#111111]" />
            <div className="h-1 w-14 bg-[#A1A1AA]" />
          </div>
          <div className="h-px w-full bg-[#E4E4E7]" />
        </div>
      );
    case 'corporate':
      return (
        <div className="h-16 w-full bg-[#0F172A] p-2 flex flex-col gap-1.5 border border-white/10">
          <div className="flex justify-between items-center border-b border-white/15 pb-1">
            <div className="h-1 w-6 bg-white" />
            <div className="flex gap-1">
              <span className="h-0.5 w-2 bg-white/50" />
              <span className="h-0.5 w-2 bg-white/50" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 flex-1">
            <div className="bg-white/15" />
            <div className="bg-white/10" />
            <div className="bg-white/15" />
          </div>
        </div>
      );
    case 'modern':
      return (
        <div className="h-16 w-full bg-[#18181B] p-2 grid grid-cols-12 gap-1.5 border border-white/10">
          <div className="col-span-5 flex flex-col justify-center gap-1">
            <div className="h-2 w-full bg-white" />
            <div className="h-1 w-3/4 bg-[#71717A]" />
          </div>
          <div className="col-span-7 bg-[#27272A] border border-white/10" />
        </div>
      );
    case 'luxury':
      return (
        <div className="h-16 w-full bg-[#050505] p-2.5 flex flex-col items-center justify-center gap-1.5 border border-white/15">
          <div className="h-px w-6 bg-[#A3A3A3]" />
          <div className="font-display text-[9px] tracking-[0.28em] text-[#F5F5F5]">MAISON</div>
          <div className="h-px w-10 bg-[#52525B]" />
        </div>
      );
    case 'cinematic':
      return (
        <div className="h-16 w-full bg-[#09090B] relative overflow-hidden p-2 flex items-end border border-white/15">
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 75% 35%, rgba(255,255,255,0.28), transparent 60%)' }}
          />
          <div className="relative z-10 h-2.5 w-14 bg-white" />
        </div>
      );
    case 'colourful':
      return (
        <div className="h-16 w-full bg-[#1E1B4B] p-2 flex items-center justify-between border border-white/15">
          <div className="space-y-1">
            <div className="h-2 w-9 bg-[#FDE68A]" />
            <div className="h-1 w-6 bg-white/70" />
          </div>
          <div className="w-6 h-6 rounded-full bg-[#FB7185]" />
        </div>
      );
    case 'futuristic':
      return (
        <div className="h-16 w-full bg-[#09090B] p-2 flex flex-col justify-between border border-white/20">
          <div className="flex justify-between">
            <span className="h-1 w-1 bg-white" />
            <span className="h-1 w-4 bg-[#71717A]" />
          </div>
          <div className="h-5 border border-white/25 bg-white/[0.04] flex items-center px-1.5">
            <div className="h-px w-full bg-gradient-to-r from-white/80 to-transparent" />
          </div>
        </div>
      );
    default:
      return (
        <div className="h-16 w-full bg-[#141414] border border-dashed border-[#52525B] flex items-center justify-center">
          <span className="font-mono text-[8px] tracking-[0.2em] text-[#A1A1AA]">AUTO</span>
        </div>
      );
  }
}
