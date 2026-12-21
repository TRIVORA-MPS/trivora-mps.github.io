import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { PRIMARY_NAV_ROUTES } from '../../data/navigation';
import { TrivoraMark } from '../TrivoraMark';
import { EDITORIAL_EASE } from '../MotionPrimitives';

/**
 * Always-visible sleek top navigation bar integrated seamlessly into the
 * TRIVORA 2050 obsidian & icy-platinum architectural aesthetic.
 * Uses a full-screen mobile drawer only on compact (<lg) screens.
 */
export function FlagshipNav() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/78 backdrop-blur-lg border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#050505]/85 via-[#050505]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="section-container h-[76px] flex items-center justify-between gap-4">
          {/* Left: TRIVORA mark + wordmark */}
          <Link to="/" className="inline-flex items-center gap-3 shrink-0 group">
            <TrivoraMark
              size={21}
              className="transition-transform duration-500 group-hover:rotate-[60deg]"
            />
            <span className="font-display text-[13px] sm:text-[15px] font-bold tracking-[0.26em] uppercase text-white whitespace-nowrap">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Center: Always-visible desktop horizontal navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {PRIMARY_NAV_ROUTES.map((route) => {
              const isServicesGroup =
                route.id === 'services' && location.pathname.startsWith('/services');
              const isProjectsGroup =
                route.id === 'projects' && location.pathname.startsWith('/projects');

              return (
                <NavLink
                  key={route.id}
                  to={route.to}
                  end={route.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3 xl:px-3.5 py-2 text-[12.5px] xl:text-[13px] tracking-[0.02em] transition-colors duration-300 ${
                      isActive || isServicesGroup || isProjectsGroup
                        ? 'text-white'
                        : 'text-[#9DA5B0] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => {
                    const active = isActive || isServicesGroup || isProjectsGroup;
                    return (
                      <>
                        {route.label}
                        {active && (
                          <motion.span
                            layoutId="flagshipTopNavIndicator"
                            className="absolute left-3 right-3 bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#DCE9F7] to-transparent"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 360, damping: 34 }
                            }
                          />
                        )}
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Start a Project CTA + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/start-project"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#050505] hover:bg-[#DCE9F7] px-4 py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="flagship-mobile-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/15 bg-[#050505]/60 backdrop-blur text-white hover:border-white/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu only for small viewports */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="flagship-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[90] bg-[#050505]/98 backdrop-blur-xl flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
          >
            <div className="fixed top-0 inset-x-0 h-[76px] flex items-center justify-between px-5 sm:px-8 border-b border-white/[0.08] bg-[#050505]">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <TrivoraMark size={20} />
                <span className="font-display text-[13px] font-bold tracking-[0.26em] uppercase text-white">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="flex flex-col mt-2">
              {PRIMARY_NAV_ROUTES.map((route, idx) => (
                <motion.div
                  key={route.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.05 + idx * 0.035, ease: EDITORIAL_EASE }}
                >
                  <NavLink
                    to={route.to}
                    end={route.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-4 border-b border-white/[0.07] font-display text-3xl font-medium tracking-[-0.025em] transition-colors ${
                        isActive ? 'text-white' : 'text-[#85888E] hover:text-white'
                      }`
                    }
                  >
                    <span>{route.label}</span>
                    <span className="font-mono text-xs text-[#5A606A]">0{idx + 1}</span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-10 space-y-4">
              <Link
                to="/start-project"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#DCE9F7] py-4 text-sm font-medium transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#7A808A] text-center">
                The future isn’t found. It’s built.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
