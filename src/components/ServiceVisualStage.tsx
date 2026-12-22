import { motion } from 'framer-motion';
import type { ServiceItem } from '../data/services';
import { EDITORIAL_EASE, InteractiveTiltStage } from './MotionPrimitives';

interface ServiceVisualStageProps {
  service: ServiceItem;
}

/**
 * Unique visual stage per service for the interactive Services Explorer.
 * Zero duplicate raster images across services: Website & Mobile own exclusive
 * studio photographs, while the other 6 services feature bespoke animated
 * interactive compositions crafted specifically for each discipline.
 */
export function ServiceVisualStage({ service }: ServiceVisualStageProps) {
  if (service.previewVariant === 'website') {
    return (
      <InteractiveTiltStage className="w-full h-full" intensity={4}>
        <img
          src="/images/svc-website-devices.webp"
          alt="Responsive website displayed across desktop, tablet and smartphone"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </InteractiveTiltStage>
    );
  }

  if (service.previewVariant === 'mobile') {
    return (
      <InteractiveTiltStage className="w-full h-full" intensity={5}>
        <img
          src="/images/svc-mobile-trio.webp"
          alt="Floating matte-titanium smartphones showcasing mobile application design"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </InteractiveTiltStage>
    );
  }

  if (service.previewVariant === 'software') {
    return (
      <div className="relative w-full h-full bg-[#090909] flex items-center justify-center p-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08), transparent 62%)',
          }}
        />
        <div className="relative z-10 w-full max-w-md space-y-3">
          {[
            { label: 'CORE ENGINE', w: '100%', delay: 0.05, accent: true },
            { label: 'BUSINESS RULES', w: '82%', delay: 0.14, accent: false },
            { label: 'API GATEWAY', w: '92%', delay: 0.22, accent: false },
            { label: 'DATA LAYER', w: '76%', delay: 0.3, accent: false },
          ].map((mod) => (
            <motion.div
              key={mod.label}
              initial={{ x: -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: mod.delay, ease: EDITORIAL_EASE }}
              style={{ width: mod.w }}
              className={`border px-5 py-4 flex items-center justify-between ${
                mod.accent
                  ? 'border-white/80 bg-[#181818] text-white'
                  : 'border-[#2B2B2B] bg-[#111111] text-[#A1A1AA]'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em]">{mod.label}</span>
              <span className="h-1.5 w-1.5 bg-white/80" />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (service.previewVariant === 'webapp') {
    return (
      <div className="relative w-full h-full bg-[#090909] flex items-center justify-center p-8 overflow-hidden">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="w-full max-w-lg border border-[#2C2C2C] bg-[#101010] shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#222222] bg-[#141414]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#52525B]" />
              <span className="w-2 h-2 rounded-full bg-[#3A3A3A]" />
              <span className="w-2 h-2 rounded-full bg-[#2A2A2A]" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#71717A]">WORKSPACE</span>
          </div>
          <div className="grid grid-cols-12 min-h-[210px]">
            <div className="col-span-3 border-r border-[#1F1F1F] p-3 space-y-2">
              {[0.9, 0.65, 0.8, 0.55].map((w, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: w }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                  className={`h-2 origin-left ${i === 0 ? 'bg-white' : 'bg-[#2C2C2C]'}`}
                />
              ))}
            </div>
            <div className="col-span-9 p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {['ACTIVE', 'QUEUE', 'SYNC'].map((k, i) => (
                  <motion.div
                    key={k}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.18 + i * 0.08 }}
                    className="border border-[#262626] bg-[#151515] p-2.5"
                  >
                    <span className="font-mono text-[8px] text-[#71717A] block">{k}</span>
                    <div className="h-2.5 w-8 bg-white/80 mt-2" />
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="h-24 border border-[#222222] bg-[#0C0C0C] flex items-end gap-2 p-3"
              >
                {[35, 58, 42, 74, 62, 88, 70, 94].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.04, ease: EDITORIAL_EASE }}
                    className="flex-1 bg-gradient-to-t from-[#3F3F46] to-white/90"
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (service.previewVariant === 'ai') {
    const nodes = ['INGEST', 'EXTRACT', 'VERIFY', 'ROUTE'];
    return (
      <div className="relative w-full h-full bg-[#070707] flex flex-col items-center justify-center p-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 50%, rgba(255,255,255,0.09), transparent 70%)',
          }}
        />
        <div className="relative z-10 w-full max-w-lg flex items-center justify-between gap-2">
          {nodes.map((node, i) => (
            <div key={node} className="flex items-center flex-1 last:flex-none">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: EDITORIAL_EASE }}
                className="w-16 h-16 sm:w-20 sm:h-20 border border-[#3F3F46] bg-[#111111] flex flex-col items-center justify-center shrink-0"
              >
                <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.14em] text-white">
                  {node}
                </span>
                <motion.span
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-white"
                />
              </motion.div>
              {i < nodes.length - 1 && (
                <div className="h-px flex-1 bg-[#262626] relative overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25, ease: 'linear' }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <span className="relative z-10 mt-8 font-mono text-[10px] tracking-[0.24em] uppercase text-[#71717A]">
          Human-in-the-loop Automation
        </span>
      </div>
    );
  }

  if (service.previewVariant === 'uiux') {
    return (
      <div className="relative w-full h-full bg-[#F2F2F2] text-[#080808] flex items-center justify-center p-8 overflow-hidden">
        <div className="relative w-72 h-56" style={{ perspective: 900 }}>
          {/* Layer 1: Grid */}
          <motion.div
            initial={{ y: 0, rotateX: 0, rotateZ: 0 }}
            animate={{ y: 34, rotateX: 48, rotateZ: -26 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="absolute inset-0 border border-[#080808]/25 bg-white/80 grid grid-cols-4 gap-2 p-3 shadow-lg"
          >
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-[#E4E4E7]/80" />
            ))}
          </motion.div>
          {/* Layer 2: Typography */}
          <motion.div
            initial={{ y: 0, rotateX: 0, rotateZ: 0 }}
            animate={{ y: -2, rotateX: 48, rotateZ: -26 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
            className="absolute inset-0 border border-[#080808]/50 bg-white/90 p-5 flex flex-col justify-center shadow-xl"
          >
            <span className="font-display text-3xl font-semibold tracking-[-0.04em]">Aa</span>
            <div className="h-1.5 w-2/3 bg-[#080808] mt-2" />
            <div className="h-1 w-1/2 bg-[#71717A] mt-1.5" />
          </motion.div>
          {/* Layer 3: Interactive component */}
          <motion.div
            initial={{ y: 0, rotateX: 0, rotateZ: 0 }}
            animate={{ y: -42, rotateX: 48, rotateZ: -26 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
            className="absolute inset-0 border border-[#080808] bg-[#080808]/95 text-white p-4 flex items-end justify-between shadow-2xl"
          >
            <span className="font-mono text-[9px] tracking-[0.2em]">COMPONENT</span>
            <span className="px-3 py-1 bg-white text-[#080808] text-[9px] font-medium">CTA</span>
          </motion.div>
        </div>
      </div>
    );
  }

  if (service.previewVariant === 'management') {
    const tiles = ['RECORDS', 'TEAMS', 'APPROVALS', 'REPORTS', 'ROLES', 'AUDIT'];
    return (
      <div className="relative w-full h-full bg-[#090909] flex items-center justify-center p-8 overflow-hidden">
        <div className="grid grid-cols-3 gap-3 w-full max-w-md">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EDITORIAL_EASE }}
              className={`aspect-square border p-4 flex flex-col justify-between ${
                i === 0 ? 'border-white bg-[#171717] text-white' : 'border-[#262626] bg-[#101010] text-[#A1A1AA]'
              }`}
            >
              <span className="font-mono text-[9px] text-[#52525B]">0{i + 1}</span>
              <span className="font-mono text-[10px] tracking-[0.14em]">{tile}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // MVP: Sketch evolving into polished product
  return (
    <div className="relative w-full h-full bg-[#090909] flex items-center justify-center p-8 overflow-hidden">
      <div className="w-full max-w-lg grid grid-cols-2 gap-5 items-center">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="border border-dashed border-[#52525B] p-5 aspect-[4/3] flex flex-col justify-between"
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#71717A]">01 · CONCEPT</span>
          <div className="space-y-2">
            <div className="h-2 w-2/3 border border-dashed border-[#52525B]" />
            <div className="h-10 border border-dashed border-[#3F3F46]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
          className="border border-white bg-[#141414] p-5 aspect-[4/3] flex flex-col justify-between shadow-2xl"
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-white">02 · PRODUCT</span>
          <div className="space-y-2">
            <div className="h-2 w-3/4 bg-white" />
            <div className="h-10 bg-gradient-to-r from-[#27272A] to-[#52525B]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
