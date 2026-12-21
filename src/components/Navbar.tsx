import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../data/navigation';
import { SITE_CONFIG } from '../config/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { EDITORIAL_EASE } from './Reveal';

const SECTION_IDS = PRIMARY_NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const activeSection = useActiveSection(SECTION_IDS);
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080808]/88 backdrop-blur-md border-b border-[#1E1E1E]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between h-[76px]">
          {/* Wordmark */}
          <a
            href="#home"
            aria-label={`${SITE_CONFIG.name} — Back to top`}
            className="font-display text-[13px] sm:text-[15px] font-bold tracking-[0.22em] sm:tracking-[0.28em] uppercase text-white whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
          >
            {SITE_CONFIG.name}
          </a>

          {/* Center navigation (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 text-[13px] tracking-[0.01em] transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute left-3.5 right-3.5 bottom-1 h-px bg-white"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 34 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact desktop nav for lg screens (1024-1279px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex xl:hidden items-center gap-0.5"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-2.5 py-2 text-[12px] transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicatorCompact"
                      className="absolute left-2.5 right-2.5 bottom-1 h-px bg-white"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 34 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCtaClick}
              className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#080808] hover:bg-[#E4E4E7] px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 cursor-pointer whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#262626] text-white hover:border-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[55] bg-[#080808] flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            {/* Top close bar */}
            <div className="fixed top-0 inset-x-0 h-[76px] flex items-center justify-between px-5 sm:px-8 border-b border-[#1E1E1E] bg-[#080808]">
              <span className="font-display text-sm font-bold tracking-[0.28em] uppercase text-white">
                {SITE_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#262626] text-white hover:border-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex flex-col mt-2">
              {PRIMARY_NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 + idx * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`group flex items-baseline justify-between py-4 border-b border-[#1C1C1C] font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#52525B] group-hover:text-white transition-colors">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              className="mt-10 pt-6 flex flex-col gap-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: EDITORIAL_EASE }}
            >
              <button
                type="button"
                onClick={handleCtaClick}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#080808] hover:bg-[#E4E4E7] py-4 px-6 text-sm font-medium tracking-[0.02em] transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] text-center">
                {SITE_CONFIG.primaryTagline}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
