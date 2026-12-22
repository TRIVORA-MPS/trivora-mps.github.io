import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface ProcessVisualStageProps {
  stageNumber: string;
}

/**
 * Six genuinely distinct visual states for the Process page sticky stage.
 * Zero repeated images: Stage 02 uses exclusive `process-define-titanium.webp`,
 * while the other five stages render custom animated engineering compositions.
 */
export function ProcessVisualStage({ stageNumber }: ProcessVisualStageProps) {
  if (stageNumber === '02') {
    return (
      <motion.img
        key="p-02"
        src="/images/process-define-titanium.webp"
        alt="Precision machined titanium blocks representing structured requirement definition"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
        className="w-full h-full object-cover"
      />
    );
  }

  if (stageNumber === '01') {
    return (
      <div className="w-full h-full bg-[#090909] flex items-center justify-center relative overflow-hidden">
        <svg viewBox="0 0 360 260" className="w-[82%] h-[82%]" fill="none">
          <motion.circle
            cx="180"
            cy="130"
            r="84"
            stroke="#2E2E2E"
            strokeWidth="1"
            strokeDasharray="4 6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
          />
          <motion.circle
            cx="180"
            cy="130"
            r="46"
            stroke="#71717A"
            strokeWidth="1"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          />
          {[
            [180, 46, 'GOALS'],
            [264, 130, 'USERS'],
            [180, 214, 'SCOPE'],
            [96, 130, 'IDEAS'],
          ].map(([cx, cy, label], i) => (
            <motion.g
              key={String(label)}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
            >
              <circle cx={Number(cx)} cy={Number(cy)} r="4" fill="#FFFFFF" />
              <text
                x={Number(cx)}
                y={Number(cy) - 12}
                textAnchor="middle"
                fill="#A1A1AA"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2"
              >
                {label}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>
    );
  }

  if (stageNumber === '03') {
    return (
      <div className="w-full h-full bg-[#F5F5F5] text-[#080808] p-10 flex flex-col justify-between">
        <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
          <span>GRID · 12 COL</span>
          <span>TYPE SCALE</span>
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <p className="font-display text-6xl font-semibold tracking-[-0.04em] leading-none">Aa</p>
          <div className="grid grid-cols-12 gap-2 mt-6">
            {[4, 5, 3].map((span, i) => (
              <div
                key={i}
                style={{ gridColumn: `span ${span} / span ${span}` }}
                className={`h-14 ${i === 0 ? 'bg-[#080808]' : i === 1 ? 'bg-[#D4D4D8]' : 'border border-[#080808]'}`}
              />
            ))}
          </div>
        </motion.div>
        <div className="h-px bg-[#D4D4D8]" />
      </div>
    );
  }

  if (stageNumber === '04') {
    return (
      <div className="w-full h-full bg-[#080808] flex items-center justify-center p-10">
        <div className="w-full max-w-sm space-y-3">
          {['UI / INTERACTION', 'STATE / LOGIC', 'SECURE API', 'DATABASE / RLS'].map((layer, i) => (
            <motion.div
              key={layer}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.09, duration: 0.5, ease: EDITORIAL_EASE }}
              className="border border-[#2E2E2E] bg-[#111111] px-5 py-3.5 flex items-center justify-between"
            >
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#E4E4E7]">{layer}</span>
              <span className="font-mono text-[10px] text-[#71717A]">MOD 0{i + 1}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (stageNumber === '05') {
    return (
      <div className="w-full h-full bg-[#070707] flex items-center justify-center relative overflow-hidden">
        <div className="w-64 h-44 border border-[#3F3F46] relative overflow-hidden p-5 flex flex-col justify-between">
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 h-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]"
            animate={{ y: [0, 174, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#A1A1AA]">QA INSPECTION</span>
          <div className="space-y-2">
            {['Responsive 320px–4K', 'Keyboard & Contrast', 'Edge Cases'].map((c) => (
              <div key={c} className="flex items-center justify-between text-[11px] text-[#D4D4D8]">
                <span>{c}</span>
                <span className="w-1.5 h-1.5 bg-white" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 06 Deliver
  return (
    <div className="w-full h-full bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.16), transparent 58%)',
        }}
      />
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="relative z-10 w-56 h-36 border border-white/80 bg-[#0D0D0D] flex flex-col items-center justify-center gap-2 shadow-2xl"
      >
        <span className="font-display text-lg font-bold tracking-[0.28em] text-white">TRIVORA</span>
        <span className="font-mono text-[9px] tracking-[0.22em] text-[#A1A1AA] uppercase">
          Deployed &amp; Documented
        </span>
      </motion.div>
    </div>
  );
}
