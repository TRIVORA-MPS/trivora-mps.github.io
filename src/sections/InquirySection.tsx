import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  AlertCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { InquiryProjectType } from '../data/services';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';

const PROJECT_TYPES: InquiryProjectType[] = [
  'Website',
  'Web application',
  'Mobile application',
  'Custom software',
  'AI and automation',
  'Other',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Starter / Small scope',
  'Mid-size project',
  'Comprehensive platform',
];

const TIMELINE_OPTIONS = [
  'Flexible / Exploring',
  'Within 1 month',
  '1 – 3 months',
  '3 – 6 months',
  '6+ months',
];

const COMMUNICATION_OPTIONS = ['Email', 'Video call', 'Phone call', 'Written chat'];

const STEP_LABELS = [
  'About You',
  'Project Type',
  'Requirements',
  'Planning',
  'Review',
];

export interface InquiryFormData {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  projectType: InquiryProjectType | '';
  projectTitle: string;
  description: string;
  requiredFeatures: string;
  targetAudience: string;
  references: string;
  budget: string;
  timeline: string;
  communication: string;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  projectType: '',
  projectTitle: '',
  description: '',
  requiredFeatures: '',
  targetAudience: '',
  references: '',
  budget: 'Prefer to discuss',
  timeline: '',
  communication: '',
};

export interface InquiryPrefill {
  projectType: InquiryProjectType;
  note?: string;
  timestamp: number;
}

interface InquirySectionProps {
  prefill: InquiryPrefill | null;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function InquirySection({ prefill }: InquirySectionProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const isEndpointConfigured = Boolean(SITE_CONFIG.inquiry.endpoint);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      projectType: prefill.projectType,
      projectTitle: prev.projectTitle || (prefill.note ? `${prefill.note} Inquiry` : ''),
    }));
    setSubmitState('idle');
    setErrors((prev) => ({ ...prev, projectType: undefined }));
  }, [prefill]);

  const updateField = <K extends keyof InquiryFormData>(key: K, value: InquiryFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (targetStep === 0) {
      if (!form.fullName.trim()) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (!form.email.trim()) {
        nextErrors.email = 'Please enter your email address.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (targetStep === 1) {
      if (!form.projectType) {
        nextErrors.projectType = 'Please choose what you would like to build.';
      }
    }

    if (targetStep === 2) {
      if (!form.projectTitle.trim()) {
        nextErrors.projectTitle = 'Please give your project a working title.';
      }
      if (form.description.trim().length < 20) {
        nextErrors.description = 'Please provide a brief description (at least 20 characters).';
      }
    }

    if (targetStep === 3) {
      if (!form.timeline) {
        nextErrors.timeline = 'Please select an expected timeline.';
      }
      if (!form.communication) {
        nextErrors.communication = 'Please choose a preferred communication method.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(prev + 1, STEP_LABELS.length - 1));
  };

  const goPrev = () => {
    setSubmitState('idle');
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const buildSummaryText = () => {
    return [
      `TRIVORA — Project Inquiry Brief`,
      `--------------------------------`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      form.company ? `Company: ${form.company}` : null,
      form.phone ? `Phone: ${form.phone}` : null,
      `Project Type: ${form.projectType}`,
      `Project Title: ${form.projectTitle}`,
      `Description: ${form.description}`,
      form.requiredFeatures ? `Required Features: ${form.requiredFeatures}` : null,
      form.targetAudience ? `Target Audience: ${form.targetAudience}` : null,
      form.references ? `References: ${form.references}` : null,
      `Budget Range: ${form.budget || 'Not specified'}`,
      `Expected Timeline: ${form.timeline}`,
      `Preferred Communication: ${form.communication}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async () => {
    // Re-validate all prior steps before sending
    for (let s = 0; s < 4; s++) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }

    // Truthfulness rule: never simulate success when no backend endpoint is configured
    if (!isEndpointConfigured) {
      setSubmitState('unconfigured');
      setSubmitMessage(
        'Live inquiry submission is not yet enabled on this static deployment. No data was transmitted.'
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitMessage('');

    try {
      const payload = SITE_CONFIG.inquiry.web3FormsAccessKey
        ? {
            access_key: SITE_CONFIG.inquiry.web3FormsAccessKey,
            subject: `TRIVORA Project Inquiry: ${form.projectTitle}`,
            ...form,
          }
        : form;

      const response = await fetch(SITE_CONFIG.inquiry.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission returned HTTP ${response.status}`);
      }

      setSubmitState('success');
      setSubmitMessage(
        'Your project inquiry has been delivered. Thank you for sharing your vision with TRIVORA.'
      );
    } catch (error) {
      setSubmitState('error');
      setSubmitMessage(
        error instanceof Error
          ? `We could not deliver your inquiry right now (${error.message}). Please try again later or copy your brief below.`
          : 'We could not deliver your inquiry right now. Please try again later or copy your brief below.'
      );
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStep(0);
    setSubmitState('idle');
    setSubmitMessage('');
  };

  const inputBase =
    'w-full bg-[#121212] border border-[#2A2A2A] focus:border-white px-4 py-3 text-sm text-white placeholder:text-[#52525B] transition-colors outline-none';
  const labelBase = 'block font-mono text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA] mb-2';
  const progressPercent = ((step + 1) / STEP_LABELS.length) * 100;

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#0D0D0D] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column context */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
                Start a Conversation
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4rem)' }}
              >
                Let’s build something{' '}
                <span className="text-[#71717A]">extraordinary.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-md">
                Walk us through your idea, goals and timeline in five concise steps. Clear details
                help us respond thoughtfully from the very first reply.
              </p>
            </Reveal>

            {/* Step index list */}
            <Reveal delay={0.1}>
              <ol className="hidden lg:block space-y-3 border-t border-[#1E1E1E] pt-7">
                {STEP_LABELS.map((label, idx) => {
                  const isCurrent = idx === step;
                  const isCompleted = idx < step;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-4 text-sm transition-colors ${
                        isCurrent
                          ? 'text-white'
                          : isCompleted
                            ? 'text-[#A1A1AA]'
                            : 'text-[#52525B]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 border font-mono text-[10px] ${
                          isCurrent
                            ? 'border-white text-white bg-white/[0.08]'
                            : isCompleted
                              ? 'border-[#52525B] text-[#E4E4E7]'
                              : 'border-[#262626] text-[#52525B]'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3 h-3" /> : `0${idx + 1}`}
                      </span>
                      <span className="font-display tracking-[0.01em]">{label}</span>
                    </li>
                  );
                })}
              </ol>
            </Reveal>

            {!isEndpointConfigured && (
              <Reveal delay={0.15}>
                <div className="border border-[#2A2A2A] bg-[#121212] p-5 text-xs text-[#A1A1AA] leading-relaxed">
                  <div className="flex items-center gap-2 text-white font-mono text-[10px] tracking-[0.18em] uppercase mb-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Submission Endpoint Not Yet Configured</span>
                  </div>
                  <p>
                    You can complete all five steps to prepare and copy a structured project brief.
                    To enable live delivery on GitHub Pages, set{' '}
                    <code className="text-[#E4E4E7]">inquiry.endpoint</code> in{' '}
                    <code className="text-[#E4E4E7]">src/config/site.ts</code> (or{' '}
                    <code className="text-[#E4E4E7]">VITE_INQUIRY_ENDPOINT</code>).
                  </p>
                </div>
              </Reveal>
            )}
          </div>

          {/* Right column interactive 5-step form */}
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="border border-[#262626] bg-[#101010]">
              {/* Top progress bar */}
              <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#1E1E1E]">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#A1A1AA]">
                    Step 0{step + 1} / 0{STEP_LABELS.length} — {STEP_LABELS[step]}
                  </span>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    {Math.round(progressPercent)}%
                  </span>
                </div>
                <div className="h-[2px] w-full bg-[#222222] overflow-hidden">
                  <motion.div
                    className="h-full bg-white"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 min-h-[380px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {submitState === 'success' ? (
                    <motion.div
                      key="success-state"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="my-auto py-8 text-center space-y-5"
                    >
                      <span className="mx-auto inline-flex items-center justify-center w-12 h-12 border border-white text-white">
                        <Check className="w-5 h-5" />
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                        Inquiry delivered.
                      </h3>
                      <p className="text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                        {submitMessage}
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-5 py-2.5 text-sm text-white transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Start Another Inquiry</span>
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`step-${step}`}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="space-y-5"
                    >
                      {step === 0 && (
                        <>
                          <div>
                            <h3 className="font-display text-2xl font-medium text-white">
                              Tell us about yourself
                            </h3>
                            <p className="mt-1 text-sm text-[#71717A]">
                              Required fields are marked with an asterisk (*).
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                            <div>
                              <label htmlFor="inq-name" className={labelBase}>
                                Full name *
                              </label>
                              <input
                                id="inq-name"
                                type="text"
                                autoComplete="name"
                                value={form.fullName}
                                onChange={(e) => updateField('fullName', e.target.value)}
                                placeholder="Your full name"
                                className={inputBase}
                                aria-invalid={Boolean(errors.fullName)}
                              />
                              {errors.fullName && (
                                <p className="mt-1.5 text-xs text-white/90">{errors.fullName}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="inq-email" className={labelBase}>
                                Email address *
                              </label>
                              <input
                                id="inq-email"
                                type="email"
                                autoComplete="email"
                                value={form.email}
                                onChange={(e) => updateField('email', e.target.value)}
                                placeholder="you@domain.com"
                                className={inputBase}
                                aria-invalid={Boolean(errors.email)}
                              />
                              {errors.email && (
                                <p className="mt-1.5 text-xs text-white/90">{errors.email}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="inq-company" className={labelBase}>
                                Company / Organization
                              </label>
                              <input
                                id="inq-company"
                                type="text"
                                autoComplete="organization"
                                value={form.company}
                                onChange={(e) => updateField('company', e.target.value)}
                                placeholder="Optional"
                                className={inputBase}
                              />
                            </div>

                            <div>
                              <label htmlFor="inq-phone" className={labelBase}>
                                Phone number
                              </label>
                              <input
                                id="inq-phone"
                                type="tel"
                                autoComplete="tel"
                                value={form.phone}
                                onChange={(e) => updateField('phone', e.target.value)}
                                placeholder="Optional"
                                className={inputBase}
                              />
                            </div>
                          </div>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <div>
                            <h3 className="font-display text-2xl font-medium text-white">
                              What would you like to build?
                            </h3>
                            <p className="mt-1 text-sm text-[#71717A]">
                              Select the category closest to your requirements.
                            </p>
                          </div>

                          <div
                            role="radiogroup"
                            aria-label="What would you like to build"
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
                          >
                            {PROJECT_TYPES.map((type) => {
                              const selected = form.projectType === type;
                              return (
                                <button
                                  key={type}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() => updateField('projectType', type)}
                                  className={`px-5 py-4 border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                                    selected
                                      ? 'bg-white text-[#080808] border-white font-medium'
                                      : 'bg-[#121212] text-[#D4D4D8] border-[#262626] hover:border-[#52525B] hover:text-white'
                                  }`}
                                >
                                  <span className="text-sm">{type}</span>
                                  {selected ? (
                                    <Check className="w-4 h-4" strokeWidth={2.5} />
                                  ) : (
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-40" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {errors.projectType && (
                            <p className="text-xs text-white/90">{errors.projectType}</p>
                          )}
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <div>
                            <h3 className="font-display text-2xl font-medium text-white">
                              Project requirements
                            </h3>
                            <p className="mt-1 text-sm text-[#71717A]">
                              Share enough detail to understand your vision and priorities.
                            </p>
                          </div>

                          <div className="space-y-4 pt-2">
                            <div>
                              <label htmlFor="inq-title" className={labelBase}>
                                Project title *
                              </label>
                              <input
                                id="inq-title"
                                type="text"
                                value={form.projectTitle}
                                onChange={(e) => updateField('projectTitle', e.target.value)}
                                placeholder="e.g., Customer Portal Redesign"
                                className={inputBase}
                                aria-invalid={Boolean(errors.projectTitle)}
                              />
                              {errors.projectTitle && (
                                <p className="mt-1.5 text-xs text-white/90">{errors.projectTitle}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="inq-description" className={labelBase}>
                                Detailed description *
                              </label>
                              <textarea
                                id="inq-description"
                                rows={4}
                                value={form.description}
                                onChange={(e) => updateField('description', e.target.value)}
                                placeholder="What problem are you solving, and what outcome do you envision?"
                                className={`${inputBase} resize-y`}
                                aria-invalid={Boolean(errors.description)}
                              />
                              {errors.description && (
                                <p className="mt-1.5 text-xs text-white/90">{errors.description}</p>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label htmlFor="inq-features" className={labelBase}>
                                  Required features
                                </label>
                                <input
                                  id="inq-features"
                                  type="text"
                                  value={form.requiredFeatures}
                                  onChange={(e) => updateField('requiredFeatures', e.target.value)}
                                  placeholder="Key flows or integrations"
                                  className={inputBase}
                                />
                              </div>

                              <div>
                                <label htmlFor="inq-audience" className={labelBase}>
                                  Target audience
                                </label>
                                <input
                                  id="inq-audience"
                                  type="text"
                                  value={form.targetAudience}
                                  onChange={(e) => updateField('targetAudience', e.target.value)}
                                  placeholder="Who will use this?"
                                  className={inputBase}
                                />
                              </div>
                            </div>

                            <div>
                              <label htmlFor="inq-refs" className={labelBase}>
                                Reference websites
                              </label>
                              <input
                                id="inq-refs"
                                type="text"
                                value={form.references}
                                onChange={(e) => updateField('references', e.target.value)}
                                placeholder="Optional URLs or inspiration notes"
                                className={inputBase}
                              />
                            </div>
                          </div>
                        </>
                      )}

                      {step === 3 && (
                        <>
                          <div>
                            <h3 className="font-display text-2xl font-medium text-white">
                              Project planning
                            </h3>
                            <p className="mt-1 text-sm text-[#71717A]">
                              Help us frame the right pacing and way to collaborate.
                            </p>
                          </div>

                          <div className="space-y-5 pt-2">
                            <div>
                              <label htmlFor="inq-budget" className={labelBase}>
                                Estimated budget range (optional)
                              </label>
                              <select
                                id="inq-budget"
                                value={form.budget}
                                onChange={(e) => updateField('budget', e.target.value)}
                                className={inputBase}
                              >
                                {BUDGET_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt} className="bg-[#121212]">
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <span className={labelBase}>Expected timeline *</span>
                              <div className="flex flex-wrap gap-2">
                                {TIMELINE_OPTIONS.map((opt) => {
                                  const selected = form.timeline === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => updateField('timeline', opt)}
                                      className={`px-3.5 py-2 border text-xs sm:text-sm transition-colors cursor-pointer ${
                                        selected
                                          ? 'bg-white text-[#080808] border-white font-medium'
                                          : 'bg-[#121212] text-[#A1A1AA] border-[#262626] hover:border-[#52525B] hover:text-white'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {errors.timeline && (
                                <p className="mt-1.5 text-xs text-white/90">{errors.timeline}</p>
                              )}
                            </div>

                            <div>
                              <span className={labelBase}>Preferred communication method *</span>
                              <div className="flex flex-wrap gap-2">
                                {COMMUNICATION_OPTIONS.map((opt) => {
                                  const selected = form.communication === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => updateField('communication', opt)}
                                      className={`px-3.5 py-2 border text-xs sm:text-sm transition-colors cursor-pointer ${
                                        selected
                                          ? 'bg-white text-[#080808] border-white font-medium'
                                          : 'bg-[#121212] text-[#A1A1AA] border-[#262626] hover:border-[#52525B] hover:text-white'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {errors.communication && (
                                <p className="mt-1.5 text-xs text-white/90">
                                  {errors.communication}
                                </p>
                              )}
                            </div>
                          </div>
                        </>
                      )}

                      {step === 4 && (
                        <>
                          <div>
                            <h3 className="font-display text-2xl font-medium text-white">
                              Review your brief
                            </h3>
                            <p className="mt-1 text-sm text-[#71717A]">
                              Verify your details before submitting.
                            </p>
                          </div>

                          <div className="border border-[#262626] bg-[#141414] divide-y divide-[#222222] text-sm">
                            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                                  Contact
                                </span>
                                <span className="text-white">{form.fullName}</span>
                                <span className="block text-[#A1A1AA] text-xs">{form.email}</span>
                                {form.company && (
                                  <span className="block text-[#71717A] text-xs">
                                    {form.company}
                                  </span>
                                )}
                              </div>
                              <div>
                                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                                  Project Category
                                </span>
                                <span className="text-white">{form.projectType}</span>
                                <span className="block text-[#A1A1AA] text-xs mt-1">
                                  {form.timeline} · {form.communication}
                                </span>
                                <span className="block text-[#71717A] text-xs">
                                  Budget: {form.budget}
                                </span>
                              </div>
                            </div>

                            <div className="p-4 space-y-2">
                              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                                {form.projectTitle}
                              </span>
                              <p className="text-[#D4D4D8] leading-relaxed">{form.description}</p>
                              {(form.requiredFeatures || form.targetAudience || form.references) && (
                                <div className="pt-2 space-y-1 text-xs text-[#A1A1AA]">
                                  {form.requiredFeatures && (
                                    <p>
                                      <strong className="text-[#D4D4D8] font-medium">
                                        Features:
                                      </strong>{' '}
                                      {form.requiredFeatures}
                                    </p>
                                  )}
                                  {form.targetAudience && (
                                    <p>
                                      <strong className="text-[#D4D4D8] font-medium">
                                        Audience:
                                      </strong>{' '}
                                      {form.targetAudience}
                                    </p>
                                  )}
                                  {form.references && (
                                    <p>
                                      <strong className="text-[#D4D4D8] font-medium">
                                        References:
                                      </strong>{' '}
                                      {form.references}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {(submitState === 'unconfigured' || submitState === 'error') && (
                            <div className="border-l-2 border-white bg-[#171717] p-4 space-y-3 text-xs text-[#D4D4D8]">
                              <p className="leading-relaxed">{submitMessage}</p>
                              <button
                                type="button"
                                onClick={handleCopyBrief}
                                className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-3.5 py-2 text-xs text-white transition-colors cursor-pointer"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Brief Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy Structured Brief</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form controls */}
                {submitState !== 'success' && (
                  <div className="mt-8 pt-6 border-t border-[#1E1E1E] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={step === 0 || submitState === 'submitting'}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#A1A1AA] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    {step < STEP_LABELS.length - 1 ? (
                      <button
                        type="button"
                        onClick={goNext}
                        className="inline-flex items-center gap-2 bg-white text-[#080808] hover:bg-[#E4E4E7] px-6 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={submitState === 'submitting'}
                        className="inline-flex items-center gap-2 bg-white text-[#080808] hover:bg-[#E4E4E7] disabled:opacity-60 px-6 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting…</span>
                          </>
                        ) : (
                          <>
                            <span>
                              {isEndpointConfigured ? 'Submit Inquiry' : 'Verify & Prepare Brief'}
                            </span>
                            <ArrowUpRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
