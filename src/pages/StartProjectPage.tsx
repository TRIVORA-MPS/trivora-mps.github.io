import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Edit3,
  Loader2,
  Paperclip,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  ANIMATION_PREFERENCES,
  BUDGET_OPTIONS_INR,
  DELIVERY_SUPPORT_OPTIONS,
  FEATURE_GROUPS,
  PROJECT_TYPE_OPTIONS,
  TIMELINE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  type ContactMethod,
} from '../data/portal';
import { getServiceBySlug } from '../data/services';
import { SITE_CONFIG } from '../config/site';
import { isSupabaseConfigured } from '../lib/supabase';
import { submitProjectInquiry, type ProjectInquiryPayload } from '../lib/inquiryApi';
import { buildBriefPlainText, openPrintableBriefPdf } from '../lib/pdfExport';
import { TrivoraMark } from '../components/TrivoraMark';
import { StyleMiniPreview } from '../components/StyleMiniPreview';
import { EDITORIAL_EASE } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

const DRAFT_KEY = 'trivora_portal_draft_v3';

const STEP_META = [
  { num: '01', title: 'Client Information', hint: 'Who should we reach out to once we review your requirements?' },
  { num: '02', title: 'What To Build', hint: 'Choose one or more categories — or pick “I’m not sure yet” and we will guide you.' },
  { num: '03', title: 'Project Overview', hint: 'Explain your idea in plain everyday language. No technical jargon needed.' },
  { num: '04', title: 'Features & Scope', hint: 'Mark features as Essential or Optional so we understand your core priorities.' },
  { num: '05', title: 'Design Preferences', hint: 'Select the visual direction that feels closest to the brand you envision.' },
  { num: '06', title: 'Budget & Timeline', hint: 'These preferences help us frame realistic scope options — never binding quotes.' },
  { num: '07', title: 'Review & Submit', hint: 'Double-check your brief. Edit any step directly before submitting.' },
];

function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `trv-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const INITIAL_DATA: ProjectInquiryPayload = {
  websiteHoneypot: '',
  clientName: '',
  email: '',
  phone: '',
  company: '',
  existingWebsite: '',
  country: '',
  preferredContact: 'Email',
  projectTypes: [],
  projectTypeOther: '',
  projectName: '',
  projectDescription: '',
  mainProblem: '',
  targetAudience: '',
  projectGoals: '',
  existingSolution: '',
  referenceWebsites: '',
  additionalRequirements: '',
  essentialFeatures: [],
  optionalFeatures: [],
  otherFeatures: '',
  visualStyles: ['minimalist'],
  colorPalette: '',
  hasLogo: 'Not yet',
  hasBrandGuidelines: 'Not yet',
  designReferences: '',
  animationPreference: 'Balanced editorial motion',
  designInstructions: '',
  budgetRange: 'Need a quotation',
  timeline: 'Flexible timeline',
  preferredLaunchDate: '',
  deliverySupport: ['Deployment', 'Source code handover'],
  privacyConsent: false,
  idempotencyKey: createIdempotencyKey(),
};

export default function StartProjectPage() {
  usePageMeta({
    title: 'Start a Project — TRIVORA Client Requirement Portal',
    description:
      'Share your project requirements through TRIVORA’s guided 7-step client onboarding portal.',
  });

  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ProjectInquiryPayload>(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProjectInquiryPayload>;
        return { ...INITIAL_DATA, ...parsed, idempotencyKey: createIdempotencyKey() };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_DATA;
  });

  // Session-based draft preservation (cleared automatically on confirmed submit)
  useEffect(() => {
    try {
      const { privacyConsent: _p, websiteHoneypot: _h, ...safeDraft } = form;
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(safeDraft));
    } catch {
      // Ignore storage errors
    }
  }, [form]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [referenceId, setReferenceId] = useState<string | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  // Preselect project type when arriving from a dedicated Service page
  useEffect(() => {
    const slug = searchParams.get('service');
    if (!slug) return;
    const svc = getServiceBySlug(slug);
    if (!svc) return;
    setForm((prev) => ({
      ...prev,
      projectTypes: Array.from(new Set([...prev.projectTypes, ...svc.portalTypeIds])),
      projectName: prev.projectName || `${svc.shortTitle} Project`,
    }));
  }, [searchParams]);

  const update = <K extends keyof ProjectInquiryPayload>(key: K, value: ProjectInquiryPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrorMsg('');
  };

  const toggleType = (id: string) => {
    setForm((prev) => {
      const exists = prev.projectTypes.includes(id);
      return {
        ...prev,
        projectTypes: exists
          ? prev.projectTypes.filter((t) => t !== id)
          : [...prev.projectTypes, id],
      };
    });
    setErrorMsg('');
  };

  const setFeaturePriority = (feature: string, priority: 'essential' | 'optional' | 'none') => {
    setForm((prev) => {
      const ess = prev.essentialFeatures.filter((f) => f !== feature);
      const opt = prev.optionalFeatures.filter((f) => f !== feature);
      if (priority === 'essential') ess.push(feature);
      if (priority === 'optional') opt.push(feature);
      return { ...prev, essentialFeatures: ess, optionalFeatures: opt };
    });
  };

  const toggleMulti = (field: 'visualStyles' | 'deliverySupport', value: string) => {
    setForm((prev) => {
      const list = prev[field];
      return {
        ...prev,
        [field]: list.includes(value) ? list.filter((x) => x !== value) : [...list, value],
      };
    });
  };

  // Dynamic Step 4 feature groups based on Step 2 selection
  const activeFeatureGroups = useMemo(() => {
    const selectedCats = new Set(
      form.projectTypes
        .map((id) => PROJECT_TYPE_OPTIONS.find((o) => o.id === id)?.category)
        .filter(Boolean)
    );
    const groups: Array<{ label: string; items: readonly string[] }> = [];
    if (selectedCats.size === 0 || selectedCats.has('website') || selectedCats.has('unsure')) {
      groups.push({ label: 'Website Capabilities', items: FEATURE_GROUPS.website });
    }
    if (selectedCats.has('app') || selectedCats.has('custom') || selectedCats.has('unsure')) {
      groups.push({ label: 'Application & Platform Features', items: FEATURE_GROUPS.app });
    }
    if (selectedCats.has('ai') || selectedCats.has('unsure')) {
      groups.push({ label: 'AI & Automation Features', items: FEATURE_GROUPS.ai });
    }
    return groups;
  }, [form.projectTypes]);

  const validateCurrent = (s: number): boolean => {
    if (s === 0) {
      if (!form.clientName.trim()) {
        setErrorMsg('Please enter your full name.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return false;
      }
      if (form.phone.trim() && !/^[+\d\s\-()]{7,22}$/.test(form.phone.trim())) {
        setErrorMsg('Please enter a valid phone number including country code if needed.');
        return false;
      }
    }
    if (s === 1) {
      if (form.projectTypes.length === 0) {
        setErrorMsg('Please select at least one option (or “I’m not sure yet”).');
        return false;
      }
      if (form.projectTypes.includes('other') && !form.projectTypeOther.trim()) {
        setErrorMsg('Please briefly describe what “Other” refers to.');
        return false;
      }
    }
    if (s === 2) {
      if (!form.projectName.trim()) {
        setErrorMsg('Please give your project a working name.');
        return false;
      }
      if (form.projectDescription.trim().length < 20) {
        setErrorMsg('Please describe your project in at least a sentence (20+ characters).');
        return false;
      }
    }
    if (s === 6 && !form.privacyConsent) {
      setErrorMsg('Please confirm the privacy consent checkbox before submitting.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleNext = () => {
    if (!validateCurrent(step)) return;
    setStep((prev) => Math.min(prev + 1, STEP_META.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrorMsg('');
    setSubmitState('idle');
    setStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (files: FileList | null) => {
    if (!files) return;
    const allowed = new Set([
      'application/pdf',
      'image/png',
      'image/jpeg',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]);
    const valid: File[] = [];
    for (const file of Array.from(files)) {
      if (!allowed.has(file.type)) {
        setErrorMsg(`"${file.name}" is unsupported. Use PDF, PNG, JPG or DOCX.`);
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds the 10 MB size limit.`);
        continue;
      }
      valid.push(file);
    }
    setAttachments((prev) => [...prev, ...valid].slice(0, 5));
  };

  const handleSubmit = async () => {
    if (submitState === 'submitting') return;
    for (let i = 0; i <= 6; i++) {
      if (!validateCurrent(i)) {
        setStep(i);
        return;
      }
    }

    setSubmitState('submitting');
    const result = await submitProjectInquiry(
      {
        ...form,
        projectTypes: form.projectTypes.map(
          (id) => PROJECT_TYPE_OPTIONS.find((o) => o.id === id)?.label ?? id
        ),
        attachmentNames: attachments.map((f) => f.name),
      },
      attachments
    );

    setSubmitState(result.status);
    setSubmitFeedback(result.message);
    if (result.referenceId) setReferenceId(result.referenceId);
    if (result.status === 'success') {
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const handleCopyBrief = async () => {
    const labeledPayload = {
      ...form,
      projectTypes: form.projectTypes.map(
        (id) => PROJECT_TYPE_OPTIONS.find((o) => o.id === id)?.label ?? id
      ),
    };
    await navigator.clipboard.writeText(buildBriefPlainText(labeledPayload, referenceId));
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPdf = () => {
    const labeledPayload = {
      ...form,
      projectTypes: form.projectTypes.map(
        (id) => PROJECT_TYPE_OPTIONS.find((o) => o.id === id)?.label ?? id
      ),
    };
    openPrintableBriefPdf(labeledPayload, referenceId);
  };

  const progressPct = ((step + 1) / STEP_META.length) * 100;
  const inputCls =
    'w-full bg-[#111111] border border-[#262626] focus:border-white px-4 py-3 text-sm text-white placeholder:text-[#52525B] outline-none transition-colors';
  const labelCls = 'block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2';

  // Confirmation screen (only shown when real backend confirms delivery!)
  if (submitState === 'success' && referenceId) {
    return (
      <div className="min-h-screen bg-[#050505] pt-28 pb-24 flex items-center">
        <div className="section-container max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="border border-[#262626] bg-[#0B0B0B] p-10 sm:p-16 space-y-7"
          >
            <span className="mx-auto inline-flex items-center justify-center w-14 h-14 border border-white text-white">
              <Check className="w-6 h-6" />
            </span>
            <div>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-3">
                Inquiry Reference · {referenceId}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
                Your vision starts here.
              </h1>
              <p className="mt-4 text-base text-[#A1A1AA] max-w-lg mx-auto leading-relaxed">
                {submitFeedback}
              </p>
            </div>

            <div className="border border-[#1E1E1E] bg-[#111111] p-5 text-left text-sm space-y-1.5">
              <p className="text-white font-medium">{form.projectName}</p>
              <p className="text-[#A1A1AA] text-xs">
                {form.clientName} · {form.email}
              </p>
              <p className="text-[#71717A] text-xs">
                Budget preference: {form.budgetRange} · Timeline: {form.timeline}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3 text-sm font-medium cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Brief PDF</span>
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-6 py-3 text-sm text-white transition-colors"
              >
                <span>Return to Homepage</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-[76px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-76px)]">
        {/* LEFT SPLIT PANEL — Brand context, step progress, visual */}
        <aside className="lg:col-span-4 xl:col-span-4 bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#1E1E1E] p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <TrivoraMark size={24} />
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#A1A1AA]">
                Client Onboarding Portal
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A]">
                Step {STEP_META[step].num} of 07
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-tight">
                {STEP_META[step].title}
              </h1>
              <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                {STEP_META[step].hint}
              </p>
            </div>

            {/* Live Blueprint Architecture Preview (TRIVORA 2050 Configurator) */}
            <div className="border border-white/15 bg-[#0A0D12] p-4 space-y-3.5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full pointer-events-none opacity-25"
                style={{
                  background: 'radial-gradient(circle, rgba(210,230,248,0.55), transparent 70%)',
                }}
              />
              <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase text-[#8FA1B5] relative z-10">
                <span>Live Blueprint</span>
                <span>{form.projectTypes.length + form.essentialFeatures.length} nodes</span>
              </div>
              <p className="font-display text-base font-medium text-white truncate relative z-10">
                {form.projectName || 'Untitled Digital Product'}
              </p>

              {/* Live visual node architecture diagram */}
              <div className="relative z-10 space-y-2">
                <div className="border border-[#DCE9F7]/40 bg-[#121720] px-3 py-2 flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.16em] uppercase text-[#DCE9F7]">
                    {form.projectTypes[0]
                      ? PROJECT_TYPE_OPTIONS.find((o) => o.id === form.projectTypes[0])?.label
                      : 'Select Product Type'}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DCE9F7]" />
                </div>
                {form.essentialFeatures.length > 0 && (
                  <div className="pl-3 border-l border-white/20 flex flex-wrap gap-1.5">
                    {form.essentialFeatures.slice(0, 5).map((f) => (
                      <span
                        key={f}
                        className="px-2 py-0.5 border border-white/15 bg-[#101318] font-mono text-[9px] text-[#C4CBD4]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative z-10">
                <StyleMiniPreview styleId={form.visualStyles[0] || 'minimalist'} />
              </div>

              <div className="pt-2 border-t border-white/[0.07] flex justify-between font-mono text-[9px] text-[#7F8792] relative z-10">
                <span>{form.timeline || 'Flexible'}</span>
                <span>{form.budgetRange}</span>
              </div>
            </div>

            {/* Linear progress */}
            <div>
              <div className="flex justify-between font-mono text-[10px] text-[#71717A] mb-2">
                <span>PROGRESS</span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <div className="h-[2px] w-full bg-[#1E1E1E] overflow-hidden">
                <motion.div
                  className="h-full bg-white"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                />
              </div>
            </div>

            {/* Desktop step list */}
            <ol className="hidden lg:block space-y-2.5 pt-2">
              {STEP_META.map((s, idx) => {
                const isCurrent = idx === step;
                const done = idx < step;
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      onClick={() => {
                        if (idx <= step) setStep(idx);
                      }}
                      disabled={idx > step}
                      className={`w-full text-left flex items-center gap-3 text-xs transition-colors ${
                        isCurrent
                          ? 'text-white'
                          : done
                            ? 'text-[#A1A1AA] hover:text-white cursor-pointer'
                            : 'text-[#52525B] cursor-default'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 border font-mono text-[10px] ${
                          isCurrent
                            ? 'border-white text-white bg-white/[0.08]'
                            : done
                              ? 'border-[#52525B] text-[#E4E4E7]'
                              : 'border-[#1E1E1E]'
                        }`}
                      >
                        {done ? <Check className="w-3 h-3" /> : s.num}
                      </span>
                      <span>{s.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {!supabaseReady && (
            <div className="border border-[#262626] bg-[#111111] p-4 text-[11px] text-[#A1A1AA] leading-relaxed">
              <div className="flex items-center gap-2 text-white font-mono uppercase tracking-[0.14em] mb-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Backend Setup Pending</span>
              </div>
              Supabase environment variables are not set on this deployment. You can complete all 7
              steps and download or copy your full project brief as PDF/text.
            </div>
          )}
        </aside>

        {/* RIGHT SPLIT PANEL — Active form */}
        <div className="lg:col-span-8 xl:col-span-8 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-between bg-[#050505]">
          <div className="max-w-3xl w-full mx-auto">
            {/* Honeypot */}
            <input
              type="text"
              value={form.websiteHoneypot}
              onChange={(e) => update('websiteHoneypot', e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`portal-step-${step}`}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                {/* STEP 1 */}
                {step === 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="sp-name" className={labelCls}>Full name *</label>
                      <input id="sp-name" className={inputCls} value={form.clientName} onChange={(e) => update('clientName', e.target.value)} placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="sp-email" className={labelCls}>Email address *</label>
                      <input id="sp-email" type="email" className={inputCls} value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@domain.com" />
                    </div>
                    <div>
                      <label htmlFor="sp-phone" className={labelCls}>Phone number (with country code)</label>
                      <input id="sp-phone" type="tel" className={inputCls} value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 ..." />
                    </div>
                    <div>
                      <label htmlFor="sp-company" className={labelCls}>Company / Organization</label>
                      <input id="sp-company" className={inputCls} value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Optional" />
                    </div>
                    <div>
                      <label htmlFor="sp-web" className={labelCls}>Existing website URL</label>
                      <input id="sp-web" className={inputCls} value={form.existingWebsite} onChange={(e) => update('existingWebsite', e.target.value)} placeholder="https:// (optional)" />
                    </div>
                    <div>
                      <label htmlFor="sp-country" className={labelCls}>Country</label>
                      <input id="sp-country" className={inputCls} value={form.country} onChange={(e) => update('country', e.target.value)} placeholder="e.g., India" />
                    </div>
                    <div className="sm:col-span-2 pt-2">
                      <span className={labelCls}>Preferred contact method</span>
                      <div className="flex flex-wrap gap-2.5">
                        {(['Email', 'Phone', 'WhatsApp'] as ContactMethod[]).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => update('preferredContact', method)}
                            className={`px-5 py-2.5 border text-sm transition-colors cursor-pointer ${
                              form.preferredContact === method
                                ? 'bg-white text-[#050505] border-white font-medium'
                                : 'bg-[#111111] text-[#D4D4D8] border-[#262626] hover:border-[#52525B]'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {PROJECT_TYPE_OPTIONS.map((opt) => {
                        const selected = form.projectTypes.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleType(opt.id)}
                            className={`p-4 border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                              selected
                                ? 'bg-white text-[#050505] border-white'
                                : 'bg-[#0E0E0E] text-white border-[#222222] hover:border-[#52525B]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-display text-sm font-medium">{opt.label}</span>
                              {selected && <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />}
                            </div>
                            <span
                              className={`text-[11px] ${
                                selected ? 'text-[#3F3F46]' : 'text-[#71717A]'
                              }`}
                            >
                              {opt.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {form.projectTypes.includes('other') && (
                      <div>
                        <label htmlFor="sp-other" className={labelCls}>Describe your custom project type *</label>
                        <input
                          id="sp-other"
                          className={inputCls}
                          value={form.projectTypeOther}
                          onChange={(e) => update('projectTypeOther', e.target.value)}
                          placeholder="Briefly tell us what you have in mind..."
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 3 */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="sp-pname" className={labelCls}>Project name *</label>
                      <input id="sp-pname" className={inputCls} value={form.projectName} onChange={(e) => update('projectName', e.target.value)} placeholder="A short title or working name" />
                    </div>
                    <div>
                      <label htmlFor="sp-desc" className={labelCls}>Detailed project description *</label>
                      <textarea id="sp-desc" rows={4} className={`${inputCls} resize-y`} value={form.projectDescription} onChange={(e) => update('projectDescription', e.target.value)} placeholder="Example: We want a simple online platform where customers can browse services, book slots and receive updates..." />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="sp-prob" className={labelCls}>Main problem to solve</label>
                        <textarea id="sp-prob" rows={3} className={`${inputCls} resize-y`} value={form.mainProblem} onChange={(e) => update('mainProblem', e.target.value)} placeholder="What feels slow, messy or missing today?" />
                      </div>
                      <div>
                        <label htmlFor="sp-goals" className={labelCls}>Expected project goals</label>
                        <textarea id="sp-goals" rows={3} className={`${inputCls} resize-y`} value={form.projectGoals} onChange={(e) => update('projectGoals', e.target.value)} placeholder="What does success look like after launch?" />
                      </div>
                      <div>
                        <label htmlFor="sp-aud" className={labelCls}>Target audience</label>
                        <input id="sp-aud" className={inputCls} value={form.targetAudience} onChange={(e) => update('targetAudience', e.target.value)} placeholder="Who will use this product?" />
                      </div>
                      <div>
                        <label htmlFor="sp-exist" className={labelCls}>Existing solution (if any)</label>
                        <input id="sp-exist" className={inputCls} value={form.existingSolution} onChange={(e) => update('existingSolution', e.target.value)} placeholder="Spreadsheets, current site, manual notes..." />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="sp-refs" className={labelCls}>Competitor or reference websites</label>
                      <input id="sp-refs" className={inputCls} value={form.referenceWebsites} onChange={(e) => update('referenceWebsites', e.target.value)} placeholder="Optional URLs you admire or want to improve upon" />
                    </div>
                    <div>
                      <label htmlFor="sp-add" className={labelCls}>Additional requirements</label>
                      <textarea id="sp-add" rows={2} className={`${inputCls} resize-y`} value={form.additionalRequirements} onChange={(e) => update('additionalRequirements', e.target.value)} placeholder="Anything else helpful for us to know" />
                    </div>
                  </div>
                )}

                {/* STEP 4 */}
                {step === 3 && (
                  <div className="space-y-8">
                    {activeFeatureGroups.map((group) => (
                      <div key={group.label}>
                        <h3 className={labelCls}>{group.label}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {group.items.map((feat) => {
                            const isEss = form.essentialFeatures.includes(feat);
                            const isOpt = form.optionalFeatures.includes(feat);
                            return (
                              <div
                                key={feat}
                                className={`flex items-center justify-between gap-3 px-4 py-3 border ${
                                  isEss
                                    ? 'border-white bg-[#151515]'
                                    : isOpt
                                      ? 'border-[#52525B] bg-[#111111]'
                                      : 'border-[#1E1E1E] bg-[#0B0B0B]'
                                }`}
                              >
                                <span className="text-xs sm:text-sm text-[#E4E4E7]">{feat}</span>
                                <div className="flex gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setFeaturePriority(feat, isEss ? 'none' : 'essential')
                                    }
                                    className={`px-2 py-1 text-[10px] font-mono uppercase border cursor-pointer ${
                                      isEss
                                        ? 'bg-white text-[#050505] border-white font-medium'
                                        : 'border-[#2E2E2E] text-[#71717A] hover:text-white'
                                    }`}
                                  >
                                    Core
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setFeaturePriority(feat, isOpt ? 'none' : 'optional')
                                    }
                                    className={`px-2 py-1 text-[10px] font-mono uppercase border cursor-pointer ${
                                      isOpt
                                        ? 'bg-[#3F3F46] text-white border-[#52525B]'
                                        : 'border-[#2E2E2E] text-[#71717A] hover:text-white'
                                    }`}
                                  >
                                    Nice
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFeaturePriority(
                            'Not sure — need consultation',
                            form.essentialFeatures.includes('Not sure — need consultation')
                              ? 'none'
                              : 'essential'
                          )
                        }
                        className={`px-4 py-2 border text-xs cursor-pointer ${
                          form.essentialFeatures.includes('Not sure — need consultation')
                            ? 'bg-white text-[#050505] border-white font-medium'
                            : 'border-[#262626] text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        Not sure — need consultation
                      </button>
                    </div>

                    <div>
                      <label htmlFor="sp-ofeat" className={labelCls}>Other features</label>
                      <textarea id="sp-ofeat" rows={3} className={`${inputCls} resize-y`} value={form.otherFeatures} onChange={(e) => update('otherFeatures', e.target.value)} placeholder="List any custom integrations, flows or ideas not covered above..." />
                    </div>
                  </div>
                )}

                {/* STEP 5 */}
                {step === 4 && (
                  <div className="space-y-7">
                    <div>
                      <span className={labelCls}>Preferred visual style</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {VISUAL_STYLE_OPTIONS.map((style) => {
                          const selected = form.visualStyles.includes(style.id);
                          return (
                            <button
                              key={style.id}
                              type="button"
                              onClick={() => toggleMulti('visualStyles', style.id)}
                              className={`p-2.5 border text-left transition-all cursor-pointer ${
                                selected ? 'border-white bg-[#141414]' : 'border-[#222222] bg-[#0B0B0B] hover:border-[#52525B]'
                              }`}
                            >
                              {/* Distinct miniature website layout composition */}
                              <div className="mb-2.5">
                                <StyleMiniPreview styleId={style.id} />
                              </div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-display text-xs font-medium text-white">{style.label}</span>
                                {selected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                              </div>
                              <span className="block text-[10px] text-[#71717A] mt-0.5 leading-snug">
                                {style.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="sp-pal" className={labelCls}>Preferred colour palette</label>
                        <input id="sp-pal" className={inputCls} value={form.colorPalette} onChange={(e) => update('colorPalette', e.target.value)} placeholder="e.g., Black & white, warm earth tones..." />
                      </div>
                      <div>
                        <label htmlFor="sp-anim" className={labelCls}>Animation preference</label>
                        <select id="sp-anim" className={inputCls} value={form.animationPreference} onChange={(e) => update('animationPreference', e.target.value)}>
                          {ANIMATION_PREFERENCES.map((a) => (
                            <option key={a} value={a} className="bg-[#111111]">{a}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="sp-logo" className={labelCls}>Existing logo availability</label>
                        <select id="sp-logo" className={inputCls} value={form.hasLogo} onChange={(e) => update('hasLogo', e.target.value)}>
                          <option value="Yes" className="bg-[#111111]">Yes, we have a logo</option>
                          <option value="Not yet" className="bg-[#111111]">Not yet — need one or placeholder</option>
                          <option value="In progress" className="bg-[#111111]">Currently being designed</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="sp-guide" className={labelCls}>Brand guidelines</label>
                        <select id="sp-guide" className={inputCls} value={form.hasBrandGuidelines} onChange={(e) => update('hasBrandGuidelines', e.target.value)}>
                          <option value="Yes" className="bg-[#111111]">Yes</option>
                          <option value="Not yet" className="bg-[#111111]">Not yet</option>
                          <option value="Partial" className="bg-[#111111]">Partial (colors/fonts only)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="sp-dref" className={labelCls}>Reference website links</label>
                      <input id="sp-dref" className={inputCls} value={form.designReferences} onChange={(e) => update('designReferences', e.target.value)} placeholder="URLs or design notes" />
                    </div>
                    <div>
                      <label htmlFor="sp-dnotes" className={labelCls}>Additional design instructions</label>
                      <textarea id="sp-dnotes" rows={3} className={`${inputCls} resize-y`} value={form.designInstructions} onChange={(e) => update('designInstructions', e.target.value)} placeholder="Any must-haves or styles to avoid?" />
                    </div>

                    {/* Secure optional attachments — only enabled when backend bucket is live */}
                    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#A1A1AA]">
                          <Paperclip className="w-3.5 h-3.5" />
                          <span>Reference Attachments (PDF, PNG, JPG, DOCX · max 10 MB)</span>
                        </div>
                      </div>
                      {SITE_CONFIG.supabase.enableAttachments && supabaseReady ? (
                        <div className="mt-4 space-y-3">
                          <input
                            type="file"
                            multiple
                            accept=".pdf,.png,.jpg,.jpeg,.docx"
                            onChange={(e) => handleFileChange(e.target.files)}
                            className="text-xs text-[#A1A1AA] file:mr-4 file:py-2 file:px-4 file:border file:border-[#3F3F46] file:bg-[#141414] file:text-white file:cursor-pointer"
                          />
                          {attachments.length > 0 && (
                            <ul className="space-y-1.5">
                              {attachments.map((file, i) => (
                                <li key={`${file.name}-${i}`} className="flex items-center justify-between text-xs text-[#E4E4E7] bg-[#141414] px-3 py-2">
                                  <span className="truncate">{file.name}</span>
                                  <button
                                    type="button"
                                    onClick={() => setAttachments((prev) => prev.filter((_, idx) => idx !== i))}
                                    aria-label={`Remove ${file.name}`}
                                    className="text-[#71717A] hover:text-white ml-2 cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-[#71717A] leading-relaxed">
                          File uploads activate once a private Supabase storage bucket is configured.
                          For now, include links to Google Drive/Figma/Dropbox in the reference field above.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 6 */}
                {step === 5 && (
                  <div className="space-y-7">
                    <div>
                      <span className={labelCls}>Preferred budget range (INR — preference, not fixed pricing)</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {BUDGET_OPTIONS_INR.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => update('budgetRange', b)}
                            className={`px-3.5 py-3 border text-xs sm:text-sm transition-colors cursor-pointer ${
                              form.budgetRange === b
                                ? 'bg-white text-[#050505] border-white font-medium'
                                : 'bg-[#0E0E0E] text-[#D4D4D8] border-[#262626] hover:border-[#52525B]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls}>Expected timeline</span>
                      <div className="flex flex-wrap gap-2.5">
                        {TIMELINE_OPTIONS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => update('timeline', t)}
                            className={`px-4 py-2.5 border text-xs sm:text-sm transition-colors cursor-pointer ${
                              form.timeline === t
                                ? 'bg-white text-[#050505] border-white font-medium'
                                : 'bg-[#0E0E0E] text-[#D4D4D8] border-[#262626] hover:border-[#52525B]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="max-w-xs">
                      <label htmlFor="sp-date" className={labelCls}>Preferred launch date (optional)</label>
                      <input id="sp-date" type="date" className={inputCls} value={form.preferredLaunchDate} onChange={(e) => update('preferredLaunchDate', e.target.value)} />
                    </div>

                    <div>
                      <span className={labelCls}>Additional support needed</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                        {DELIVERY_SUPPORT_OPTIONS.map((opt) => {
                          const selected = form.deliverySupport.includes(opt);
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => toggleMulti('deliverySupport', opt)}
                              className={`px-4 py-3 border text-xs sm:text-sm text-left flex items-center justify-between gap-2 cursor-pointer ${
                                selected
                                  ? 'bg-[#181818] text-white border-white'
                                  : 'bg-[#0B0B0B] text-[#A1A1AA] border-[#222222] hover:border-[#52525B]'
                              }`}
                            >
                              <span>{opt}</span>
                              {selected && <Check className="w-3.5 h-3.5" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 7 — REVIEW */}
                {step === 6 && (
                  <div className="space-y-6">
                    <div className="border border-[#262626] bg-[#0B0B0B] divide-y divide-[#1E1E1E] text-sm">
                      {[
                        {
                          label: '01 · Client',
                          stepIndex: 0,
                          content: `${form.clientName} · ${form.email}${form.phone ? ` · ${form.phone}` : ''}${form.company ? ` (${form.company})` : ''} — Prefer ${form.preferredContact}`,
                        },
                        {
                          label: '02 · Project Type',
                          stepIndex: 1,
                          content:
                            form.projectTypes
                              .map((id) => PROJECT_TYPE_OPTIONS.find((o) => o.id === id)?.label ?? id)
                              .join(', ') + (form.projectTypeOther ? ` (${form.projectTypeOther})` : ''),
                        },
                        {
                          label: '03 · Project Brief',
                          stepIndex: 2,
                          content: `${form.projectName} — ${form.projectDescription}`,
                        },
                        {
                          label: '04 · Features',
                          stepIndex: 3,
                          content: `Core: ${form.essentialFeatures.join(', ') || 'None'} | Optional: ${form.optionalFeatures.join(', ') || 'None'}${form.otherFeatures ? ` | Notes: ${form.otherFeatures}` : ''}`,
                        },
                        {
                          label: '05 · Design',
                          stepIndex: 4,
                          content: `Styles: ${form.visualStyles.join(', ')} · Animation: ${form.animationPreference} · Logo: ${form.hasLogo}`,
                        },
                        {
                          label: '06 · Planning',
                          stepIndex: 5,
                          content: `Budget: ${form.budgetRange} · Timeline: ${form.timeline}${form.preferredLaunchDate ? ` · Launch: ${form.preferredLaunchDate}` : ''} · Support: ${form.deliverySupport.join(', ') || 'None'}`,
                        },
                      ].map((sec) => (
                        <div key={sec.label} className="p-5 flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#71717A]">
                              {sec.label}
                            </span>
                            <p className="text-[#E4E4E7] text-xs sm:text-sm leading-relaxed break-words">
                              {sec.content}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setStep(sec.stepIndex)}
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#A1A1AA] hover:text-white shrink-0 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      ))}
                    </div>

                    <label className="flex items-start gap-3 text-xs sm:text-sm text-[#A1A1AA] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) => update('privacyConsent', e.target.checked)}
                        className="mt-1 accent-white"
                      />
                      <span>
                        I consent to TRIVORA reviewing these project requirements solely to respond
                        to this inquiry, in accordance with the{' '}
                        <Link to="/privacy" target="_blank" className="text-white underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    {(submitState === 'unconfigured' || submitState === 'error') && (
                      <div className="border-l-2 border-white bg-[#141414] p-5 space-y-3 text-xs text-[#E4E4E7]">
                        <p className="leading-relaxed">{submitFeedback}</p>
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={handleDownloadPdf}
                            className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-4 py-2 text-xs font-medium cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download / Print PDF Brief</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleCopyBrief}
                            className="inline-flex items-center gap-2 border border-[#3F3F46] hover:border-white px-4 py-2 text-xs text-white cursor-pointer"
                          >
                            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? 'Copied Brief' : 'Copy Text Summary'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {errorMsg && (
              <p role="alert" className="mt-5 text-xs text-white border-l-2 border-white bg-[#141414] px-4 py-2.5">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Bottom step controls */}
          <div className="max-w-3xl w-full mx-auto mt-10 pt-6 border-t border-[#1E1E1E] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 0 || submitState === 'submitting'}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#A1A1AA] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {step < STEP_META.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-7 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitState === 'submitting'}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] disabled:opacity-60 px-7 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                {submitState === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting…</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Requirements</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
