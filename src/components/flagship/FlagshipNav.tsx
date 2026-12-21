import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { TrivoraMark } from '../TrivoraMark';
import { EDITORIAL_EASE } from '../MotionPrimitives';

interface MenuRouteItem {
  num: string;
  label: string;
  to: string;
  subtitle: string;
  previewImage: string;
}

const MENU_ITEMS: MenuRouteItem[] = [
  {
    num: '01',
    label: 'Home',
    to: '/',
    subtitle: 'Arrival — The TRIVORA 2050 headquarters',
    previewImage: '/images/hero-sculpture.jpg',
  },
  {
    num: '02',
    label: 'About',
    to: '/about',
    subtitle: 'Origin — Three independent perspectives becoming one',
    previewImage: '/images/about-atrium.jpg',
  },
  {
    num: '03',
    label: 'Services',
    to: '/services',
    subtitle: 'Engineering Lab — Interactive discipline explorer',
    previewImage: '/images/svc-website-devices.jpg',
  },
  {
    num: '04',
    label: 'Projects',
    to: '/projects',
    subtitle: 'Digital Museum — Concept architecture & prototypes',
    previewImage: '/images/project-ops-laptop.jpg',
  },
  {
    num: '05',
    label: 'Our Process',
    to: '/process',
    subtitle: 'Six chapters from thought to reality',
    previewImage: '/images/process-define-titanium.jpg',
  },
  {
    num: '06',
    label: 'Founders',
    to: '/founders',
    subtitle: 'Shri Nithish · Pavinesh · Murasoli',
    previewImage: '/images/about-concrete-monolith.jpg',
  },
  {
    num: '07',
    label: 'Contact',
    to: '/contact',
    subtitle: 'Start a conversation with the team',
    previewImage: '/images/home-chrome-ribbon.jpg',
  },
];

/**
 * Minimal persistent header specified by TRIVORA 2050:
 * Left: TRIVORA wordmark
 * Right: Menu + Start a Project
 * Opens a full-screen editorial overlay with large numbered links and contextual visual preview.
 */
export function FlagshipNav() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const activePreview = MENU_ITEMS[hoveredIdx] ?? MENU_ITEMS[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/72 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="section-container h-[78px] flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <TrivoraMark
              size={21}
              className="transition-transform duration-500 group-hover:rotate-[60deg]"
            />
            <span className="font-display text-[13px] sm:text-[15px] font-bold tracking-[0.28em] uppercase text-white">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="flagship-menu-overlay"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[#DCE2E8] hover:text-white transition-colors px-2 py-2 cursor-pointer"
            >
              <span className="flex flex-col gap-1 w-4" aria-hidden="true">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3 bg-current ml-auto" />
              </span>
              <span>Menu</span>
            </button>

            <Link
              to="/start-project"
              className="inline-flex items-center gap-1.5 bg-white text-[#050505] hover:bg-[#E4E8EE] px-4 sm:px-5 py-2.5 text-[12px] sm:text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Full-screen editorial navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="flagship-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col justify-between overflow-y-auto"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
          >
            {/* Top overlay bar */}
            <div className="section-container h-[78px] flex items-center justify-between border-b border-[#1A1C20] shrink-0">
              <Link to="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-3">
                <TrivoraMark size={21} />
                <span className="font-display text-[13px] sm:text-[15px] font-bold tracking-[0.28em] uppercase text-white">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Split Editorial Body */}
            <div className="section-container flex-1 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <nav aria-label="Full screen menu" className="lg:col-span-6 space-y-1">
                {MENU_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.42, delay: 0.08 + idx * 0.04, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      to={item.to}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={() => setOpen(false)}
                      className={`group flex items-baseline gap-6 py-3 border-b border-[#15171A] transition-colors ${
                        hoveredIdx === idx ? 'text-white' : 'text-[#7A7E87] hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-xs tracking-[0.18em]">{item.num}</span>
                      <span
                        className="font-display font-medium tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2"
                        style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)' }}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Right contextual visual preview */}
              <div className="hidden lg:block lg:col-span-6 space-y-4">
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#222429] bg-[#0B0C0E] relative">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePreview.previewImage}
                      src={activePreview.previewImage}
                      alt={activePreview.subtitle}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[#85888E]">
                  <span>
                    {activePreview.num} · {activePreview.label}
                  </span>
                  <span className="text-[#C4CBD4] normal-case tracking-normal font-sans text-sm">
                    {activePreview.subtitle}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="section-container py-6 border-t border-[#1A1C20] flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A] shrink-0">
              <span>The future isn’t found. It’s built.</span>
              <Link
                to="/start-project"
                onClick={() => setOpen(false)}
                className="text-white inline-flex items-center gap-1 hover:opacity-80"
              >
                <span>Open Project Configurator</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
