import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Monitor, Play, Smartphone, Tablet } from 'lucide-react';
import { EDITORIAL_EASE } from '../MotionPrimitives';

export type LabDemoId =
  | 'website'
  | 'mobile'
  | 'ui-ux'
  | 'ai'
  | 'software'
  | 'management'
  | 'mvp';

interface InteractiveLabDemoProps {
  demoId: LabDemoId;
}

/**
 * Genuine interactive engineering demonstrations embedded inside Scene 03
 * and the /services Engineering Lab — zero passive filler illustrations.
 */
export function InteractiveLabDemo({ demoId }: InteractiveLabDemoProps) {
  if (demoId === 'website') return <WebsiteViewportDemo />;
  if (demoId === 'mobile') return <MobileAppSwipeDemo />;
  if (demoId === 'ui-ux') return <UiUxCompareSlider />;
  if (demoId === 'ai') return <AiPipelineDemo />;
  if (demoId === 'software') return <DashboardSampleDemo />;
  if (demoId === 'mvp') return <MvpEvolutionDemo />;
  return <BusinessModulesDemo />;
}

/* 1. Responsive Website Switcher (Desktop / Tablet / Mobile) */
function WebsiteViewportDemo() {
  const [view, setView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const widthMap = { desktop: '100%', tablet: '70%', mobile: '40%' };

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
          Live Viewport Demo
        </span>
        <div className="flex gap-1.5">
          {[
            { id: 'desktop', icon: Monitor, label: 'Desktop' },
            { id: 'tablet', icon: Tablet, label: 'Tablet' },
            { id: 'mobile', icon: Smartphone, label: 'Mobile' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id as typeof view)}
              aria-pressed={view === id}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-[10px] font-mono uppercase cursor-pointer transition-colors ${
                view === id
                  ? 'bg-white text-[#050505] border-white font-medium'
                  : 'border-white/15 text-[#9DA5B0] hover:text-white'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <motion.div
          animate={{ width: widthMap[view] }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="border border-white/20 bg-[#101216] overflow-hidden shadow-2xl min-w-[180px]"
        >
          <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between">
            <span className="font-display text-[10px] font-bold tracking-[0.22em] text-white">
              STUDIO
            </span>
            <div className="flex gap-2">
              {view === 'desktop' && (
                <>
                  <span className="h-1 w-5 bg-white/30" />
                  <span className="h-1 w-5 bg-white/30" />
                </>
              )}
              <span className="h-3 w-7 bg-white" />
            </div>
          </div>
          <div className={`p-4 sm:p-5 grid gap-4 ${view === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'}`}>
            <div className={view === 'desktop' ? 'col-span-6 space-y-2.5' : 'space-y-2'}>
              <span className="font-mono text-[8px] tracking-[0.18em] text-[#8FA1B5]">
                {view.toUpperCase()} LAYOUT
              </span>
              <p className="font-display text-lg sm:text-xl font-semibold text-white leading-tight">
                Clarity scales seamlessly.
              </p>
              <div className="h-1 w-3/4 bg-white/20" />
            </div>
            <div
              className={`${
                view === 'desktop' ? 'col-span-6 h-28' : 'h-20'
              } bg-gradient-to-br from-[#232730] via-[#15181E] to-[#0A0B0E] border border-white/10`}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* 2. Interactive Mobile App Mini Demo */
function MobileAppSwipeDemo() {
  const [tab, setTab] = useState<'Overview' | 'Tasks' | 'Status'>('Overview');

  return (
    <div className="w-full h-full flex items-center justify-center p-6 sm:p-8 bg-[#090A0D]">
      <div className="w-[248px] rounded-[28px] border border-white/25 bg-[#0D0F13] p-3 shadow-2xl">
        <div className="w-16 h-1.5 rounded-full bg-white/15 mx-auto mb-3" />
        <div className="rounded-[20px] bg-[#07080A] border border-white/10 p-4 min-h-[290px] flex flex-col justify-between">
          <div>
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#8FA1B5]">
              Mini Prototype · {tab}
            </p>
            {tab === 'Overview' && (
              <div className="mt-4 space-y-3">
                <p className="font-display text-lg text-white font-medium">Project Pulse</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 border border-white/10 bg-[#12151B]">
                    <span className="font-mono text-[8px] text-[#7A828E]">STAGE</span>
                    <span className="block text-sm font-display text-white mt-1">Build</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#12151B]">
                    <span className="font-mono text-[8px] text-[#7A828E]">SAMPLE</span>
                    <span className="block text-sm font-display text-white mt-1">Demo</span>
                  </div>
                </div>
                <div className="h-16 border border-white/10 bg-[#101218] flex items-end gap-1.5 p-2">
                  {[40, 62, 50, 82, 74, 92].map((h, i) => (
                    <div key={i} className="flex-1 bg-[#DCE9F7]/80" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            )}
            {tab === 'Tasks' && (
              <div className="mt-4 space-y-2">
                {['Define requirements', 'Wireframe UI screens', 'Build API layer', 'QA review pass'].map((t, i) => (
                  <div key={t} className="flex items-center gap-2 p-2 border border-white/10 bg-[#111318] text-[11px] text-[#D4DCE4]">
                    <Check className={`w-3 h-3 ${i < 2 ? 'text-white' : 'text-white/25'}`} />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === 'Status' && (
              <div className="mt-4 space-y-3 text-xs text-[#9DA5B0]">
                <p className="text-white font-display text-base">Interactive preview only.</p>
                <p className="leading-relaxed">Tap tabs below to explore screen transitions across our mobile builds.</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1 pt-3 border-t border-white/10">
            {(['Overview', 'Tasks', 'Status'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`py-1.5 text-[9px] font-mono uppercase cursor-pointer transition-colors ${
                  tab === t ? 'bg-white text-[#050505] font-medium' : 'text-[#85888E] hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. UI/UX Draggable Comparison Slider (Wireframe vs Finished Interface) */
function UiUxCompareSlider() {
  const [split, setSplit] = useState(50);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#8FA1B5] pb-3 border-b border-white/[0.08]">
        <span>Wireframe</span>
        <span>Drag to Compare</span>
        <span>Final UI</span>
      </div>

      <div className="relative my-5 flex-1 min-h-[220px] border border-white/15 overflow-hidden select-none">
        {/* Finished UI Layer */}
        <div className="absolute inset-0 bg-[#0F1217] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="font-display text-xs tracking-[0.26em] text-white font-bold">MONO</span>
            <span className="px-3 py-1 bg-white text-[#050505] text-[10px] font-medium">Launch</span>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-[-0.03em]">
              Refined craft.
            </p>
            <p className="text-xs text-[#9DA5B0] mt-1.5 max-w-xs">
              Balanced typography, calm spacing and deliberate contrast.
            </p>
          </div>
        </div>

        {/* Wireframe Layer clipped to slider */}
        <div
          className="absolute inset-0 bg-[#17191E] p-6 sm:p-8 flex flex-col justify-between"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="flex justify-between items-center">
            <div className="h-3 w-12 border border-dashed border-white/45" />
            <div className="h-6 w-14 border border-dashed border-white/45" />
          </div>
          <div className="space-y-2.5">
            <div className="h-8 w-52 border border-dashed border-white/55 flex items-center px-2 font-mono text-[9px] text-white/55">
              H1 · DISPLAY
            </div>
            <div className="h-3 w-64 border border-dashed border-white/35" />
            <div className="h-3 w-44 border border-dashed border-white/35" />
          </div>
        </div>

        {/* Divider line */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-[#DCE9F7] shadow-[0_0_12px_rgba(220,233,247,0.85)] pointer-events-none"
          style={{ left: `${split}%` }}
        />

        <input
          type="range"
          min={8}
          max={92}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare wireframe and finished UI"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <span className="font-mono text-[10px] text-[#7A828E] text-center">
        Slider: {split}% Wireframe / {100 - split}% Finished UI
      </span>
    </div>
  );
}

/* 4. Triggerable AI & Automation Simulation */
function AiPipelineDemo() {
  const [phase, setPhase] = useState(0);
  const [running, setRunning] = useState(false);

  const runDemo = () => {
    if (running) return;
    setRunning(true);
    setPhase(1);
    setTimeout(() => setPhase(2), 550);
    setTimeout(() => setPhase(3), 1150);
    setTimeout(() => {
      setPhase(4);
      setRunning(false);
    }, 1750);
  };

  const steps = [
    { label: '01 · Raw Input', detail: '“Need a portal for booking & tracking...”' },
    { label: '02 · Extract', detail: 'Type: Web App · Core: Booking, Auth' },
    { label: '03 · Verify', detail: 'Human review prompt flagged cleanly' },
    { label: '04 · Structured', detail: 'Ready brief stored securely' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
          Sample Workflow Simulation
        </span>
        <button
          type="button"
          onClick={runDemo}
          disabled={running}
          className="inline-flex items-center gap-1.5 bg-white text-[#050505] hover:bg-[#DCE9F7] disabled:opacity-60 px-3.5 py-1.5 text-[11px] font-medium cursor-pointer"
        >
          <Play className="w-3 h-3" />
          <span>{running ? 'Running…' : 'Trigger Flow'}</span>
        </button>
      </div>

      <div className="space-y-2.5 my-auto py-4">
        {steps.map((s, idx) => {
          const active = phase >= idx + 1;
          return (
            <motion.div
              key={s.label}
              animate={{ borderColor: active ? 'rgba(220,233,247,0.8)' : 'rgba(255,255,255,0.1)' }}
              className={`border px-4 py-3 flex items-center justify-between gap-4 transition-colors ${
                active ? 'bg-[#141920]' : 'bg-[#0C0E12]'
              }`}
            >
              <div>
                <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#8FA1B5] block">
                  {s.label}
                </span>
                <span className={`text-xs ${active ? 'text-white' : 'text-[#666C76]'}`}>
                  {s.detail}
                </span>
              </div>
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  active ? 'bg-[#DCE9F7] shadow-[0_0_8px_rgba(220,233,247,0.9)]' : 'bg-white/15'
                }`}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. Interactive Custom Software Dashboard (clearly labeled sample data) */
function DashboardSampleDemo() {
  const [filter, setFilter] = useState<'All' | 'Active' | 'Review'>('All');
  const rows = [
    { id: 'MOD-01', name: 'Sample Intake Record', state: 'Active' },
    { id: 'MOD-02', name: 'Sample Approval Flow', state: 'Review' },
    { id: 'MOD-03', name: 'Sample Export Pipeline', state: 'Active' },
  ].filter((r) => filter === 'All' || r.state === filter);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
          Sample Data Preview
        </span>
        <div className="flex gap-1.5">
          {(['All', 'Active', 'Review'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 border font-mono text-[10px] uppercase cursor-pointer ${
                filter === f ? 'bg-white text-[#050505] border-white' : 'border-white/15 text-[#85888E]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto py-4 space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="border border-white/10 bg-[#101318] px-4 py-3.5 flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-[#7A828E]">{row.id}</span>
              <span className="text-white">{row.name}</span>
            </div>
            <span className="px-2 py-0.5 border border-white/20 font-mono text-[9px] uppercase text-[#DCE9F7]">
              {row.state}
            </span>
          </div>
        ))}
      </div>

      <p className="font-mono text-[10px] text-[#666C76]">
        Illustrative sample records — not live client data.
      </p>
    </div>
  );
}

/* 6. Interactive Business Management Modules Connector */
function BusinessModulesDemo() {
  const allModules = ['CRM', 'Records', 'Approvals', 'Scheduling', 'Billing', 'Reports'];
  const [enabled, setEnabled] = useState<string[]>(['Records', 'Approvals', 'Reports']);

  const toggle = (m: string) =>
    setEnabled((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
          Modular System Builder
        </span>
        <span className="font-mono text-[10px] text-white">{enabled.length} connected</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-auto py-4">
        {allModules.map((mod) => {
          const on = enabled.includes(mod);
          return (
            <button
              key={mod}
              type="button"
              onClick={() => toggle(mod)}
              className={`border p-4 text-left cursor-pointer transition-all ${
                on
                  ? 'border-[#DCE9F7] bg-[#141921] text-white'
                  : 'border-white/10 bg-[#0B0D10] text-[#6E7480] hover:text-white'
              }`}
            >
              <span className={`block w-1.5 h-1.5 mb-3 ${on ? 'bg-[#DCE9F7]' : 'bg-white/20'}`} />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">{mod}</span>
            </button>
          );
        })}
      </div>

      <p className="font-mono text-[10px] text-[#7A828E]">
        Toggle modules to assemble one unified operational platform.
      </p>
    </div>
  );
}

/* 7. Interactive MVP Evolution (Concept -> Prototype -> Final Product) */
function MvpEvolutionDemo() {
  const [stage, setStage] = useState<'concept' | 'prototype' | 'final'>('concept');
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#090A0D]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8FA1B5]">
          MVP Evolution Stage
        </span>
        <div className="flex gap-1.5">
          {(['concept', 'prototype', 'final'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={`px-3 py-1 border font-mono text-[10px] uppercase cursor-pointer transition-colors ${
                stage === s ? 'bg-white text-[#050505] border-white font-medium' : 'border-white/15 text-[#85888E] hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <motion.div
          key={stage}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className={`w-full max-w-md p-6 min-h-[190px] flex flex-col justify-between ${
            stage === 'concept'
              ? 'border border-dashed border-white/35 bg-transparent'
              : stage === 'prototype'
                ? 'border border-white/25 bg-[#111318]'
                : 'border border-[#DCE9F7]/70 bg-[#0F131A] shadow-[0_0_40px_rgba(200,224,248,0.12)]'
          }`}
        >
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#8FA1B5]">
            {stage === 'concept' ? '01 · Rough Sketch' : stage === 'prototype' ? '02 · Clickable Build' : '03 · Launch-Ready Product'}
          </span>
          {stage === 'concept' && (
            <div className="space-y-2.5 my-3">
              <div className="h-5 w-44 border border-dashed border-white/40" />
              <div className="h-3 w-full border border-dashed border-white/25" />
              <div className="h-3 w-2/3 border border-dashed border-white/25" />
            </div>
          )}
          {stage === 'prototype' && (
            <div className="space-y-3 my-3">
              <p className="font-display text-lg text-[#D4DCE4]">Core booking flow active</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 bg-white/10 border border-white/15" />
                <div className="h-10 bg-white/10 border border-white/15" />
              </div>
            </div>
          )}
          {stage === 'final' && (
            <div className="space-y-3 my-3">
              <p className="font-display text-2xl font-semibold text-white">Ready for real users.</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-xs text-[#A9B2BE]">Responsive · Tested · Documented</span>
                <span className="px-3 py-1 bg-white text-[#050505] text-[10px] font-medium">Live v1</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
