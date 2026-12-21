import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Loader2, Minus, Plus } from 'lucide-react';
import { ACTIVE_SOCIAL_LINKS, SITE_CONFIG } from '../config/site';
import { FAQ_ITEMS } from '../data/faq';
import { submitGeneralContact } from '../lib/inquiryApi';
import { isSupabaseConfigured } from '../lib/supabase';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';
import { ContactVisual } from '../components/ContactVisual';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta({
    title: 'Contact — TRIVORA | Great things begin with a conversation.',
    description: 'Reach out to TRIVORA with a general inquiry or launch a structured project brief.',
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const configured = isSupabaseConfigured();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please enter your name, a valid email address and a brief message (10+ characters).');
      return;
    }

    setStatus('submitting');
    const result = await submitGeneralContact({
      fullName: fullName.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
      websiteHoneypot: honeypot,
    });
    setStatus(result.status);
    setFeedback(result.message);
  };

  const handleCopy = async () => {
    const text = `TRIVORA General Inquiry\nName: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputCls =
    'w-full bg-[#111111] border border-[#262626] focus:border-white px-4 py-3.5 text-sm text-white placeholder:text-[#52525B] outline-none transition-colors';

  return (
    <div className="bg-[#050505] pt-28">
      <section className="section-container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left column editorial info */}
          <div className="lg:col-span-5 space-y-10">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-6">
                Contact
              </p>
              <h1
                className="font-display font-semibold tracking-[-0.036em] leading-[1.02] text-white"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.5rem)' }}
              >
                Great things begin
                <br />
                <span className="text-[#71717A]">with a conversation.</span>
              </h1>
              <p className="mt-6 text-base text-[#A1A1AA] leading-relaxed">
                Start a conversation — or share full specs inside our 7-step project portal.
              </p>
              <div className="mt-8">
                <ContactVisual />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-6 pt-8 border-t border-[#1E1E1E]">
              <Link
                to="/start-project"
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Open Project Requirement Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              {(SITE_CONFIG.contact.email || SITE_CONFIG.contact.phone || SITE_CONFIG.contact.location) && (
                <div className="space-y-2 text-sm text-[#D4D4D8] pt-2">
                  {SITE_CONFIG.contact.email && (
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block hover:text-white">
                      {SITE_CONFIG.contact.email}
                    </a>
                  )}
                  {SITE_CONFIG.contact.phone && (
                    <a href={`tel:${SITE_CONFIG.contact.phone}`} className="block hover:text-white">
                      {SITE_CONFIG.contact.phone}
                    </a>
                  )}
                  {SITE_CONFIG.contact.location && (
                    <p className="text-[#71717A]">{SITE_CONFIG.contact.location}</p>
                  )}
                </div>
              )}

              {ACTIVE_SOCIAL_LINKS.length > 0 && (
                <div className="flex flex-wrap gap-5 pt-2">
                  {ACTIVE_SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </Reveal>
          </div>

          {/* Right column general inquiry form */}
          <Reveal className="lg:col-span-7" delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="border border-[#262626] bg-[#0B0B0B] p-7 sm:p-10 space-y-6"
              noValidate
            >
              <h2 className="font-display text-2xl font-medium text-white">General Inquiry</h2>

              {!configured && (
                <p className="text-xs text-[#A1A1AA] border-l-2 border-[#52525B] bg-[#141414] px-4 py-3 leading-relaxed">
                  Live backend delivery is not yet configured on this deployment. You can compose
                  your message and copy it directly, or configure Supabase to enable submission.
                </p>
              )}

              {/* Honeypot spam protection */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                    Full name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                    Email address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                  Subject
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="c-message" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your question or idea..."
                  className={`${inputCls} resize-y`}
                />
              </div>

              {status !== 'idle' && status !== 'submitting' && (
                <div className="border-l-2 border-white bg-[#141414] p-4 space-y-3 text-xs text-[#E4E4E7]">
                  <p>{feedback}</p>
                  {status === 'unconfigured' && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 border border-[#3F3F46] hover:border-white px-3.5 py-2 text-white cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Message'}</span>
                    </button>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] disabled:opacity-60 px-7 py-3.5 text-sm font-medium transition-colors cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FAQ band — unified dark obsidian 2050 chamber */}
      <section className="py-20 sm:py-28 bg-[#08090C] border-t border-white/[0.07]">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8FA1B5] mb-4">
              FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Common questions.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-white/10 divide-y divide-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq((prev) => (prev === item.id ? null : item.id))}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg font-medium text-white">
                      {item.question}
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 border border-white/20 text-[#DCE9F7] shrink-0">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm sm:text-[15px] text-[#A9B2BE] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
