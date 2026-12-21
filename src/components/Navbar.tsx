import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ROUTES } from '../data/navigation';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../config/site';
import { TrivoraMark } from './TrivoraMark';
import { EDITORIAL_EASE } from './Reveal';

export function Navbar() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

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

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/92 backdrop-blur-md border-b border-[#1E1E1E]'
            : 'bg-gradient-to-b from-[#050505]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between h-[76px]">
          {/* Brand mark + wordmark */}
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.name} — Home`}
            className="inline-flex items-center gap-3 shrink-0 group"
          >
            <TrivoraMark
              size={22}
              className="transition-transform duration-500 group-hover:rotate-[60deg]"
            />
            <span className="font-display text-[13px] sm:text-[15px] font-bold tracking-[0.26em] uppercase text-white whitespace-nowrap">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {PRIMARY_NAV_ROUTES.map((route) => {
              if (route.id === 'services') {
                return (
                  <div
                    key={route.id}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      to={route.to}
                      aria-expanded={servicesOpen}
                      className={`relative inline-flex items-center gap-1 px-3 xl:px-3.5 py-2 text-[13px] transition-colors ${
                        isServicesActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      <span>{route.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                      {isServicesActive && (
                        <motion.span
                          layoutId="navActiveBar"
                          className="absolute left-3 right-3 bottom-1 h-px bg-white"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 36 }
                          }
                        />
                      )}
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px]"
                        >
                          <div className="bg-[#0B0B0B]/98 backdrop-blur-xl border border-[#262626] p-3 grid grid-cols-2 gap-1 shadow-2xl">
                            {SERVICES.map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${svc.slug}`}
                                className="group flex items-start justify-between gap-2 px-3.5 py-2.5 hover:bg-[#161616] transition-colors"
                              >
                                <div>
                                  <span className="block font-display text-[13px] font-medium text-[#E4E4E7] group-hover:text-white">
                                    {svc.shortTitle}
                                  </span>
                                  <span className="block text-[11px] text-[#71717A] line-clamp-1 mt-0.5">
                                    {svc.tagline}
                                  </span>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B] group-hover:text-white shrink-0 mt-0.5" />
                              </Link>
                            ))}
                            <div className="col-span-2 mt-1 pt-2 border-t border-[#1E1E1E] px-3.5 pb-1 flex items-center justify-between">
                              <Link
                                to="/services"
                                className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
                              >
                                Explore All Services
                              </Link>
                              <Link
                                to="/start-project"
                                className="font-mono text-[10px] tracking-[0.18em] uppercase text-white hover:opacity-75 transition-opacity inline-flex items-center gap-1"
                              >
                                <span>Start a Project</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={route.id}
                  to={route.to}
                  end={route.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3 xl:px-3.5 py-2 text-[13px] transition-colors ${
                      isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {route.label}
                      {isActive && (
                        <motion.span
                          layoutId="navActiveBar"
                          className="absolute left-3 right-3 bottom-1 h-px bg-white"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 36 }
                          }
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right CTA & Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/start-project"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#050505] hover:bg-[#E4E4E7] px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#262626] text-white hover:border-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[60] bg-[#050505] flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          >
            <div className="fixed top-0 inset-x-0 h-[76px] flex items-center justify-between px-5 sm:px-8 border-b border-[#1E1E1E] bg-[#050505]">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <TrivoraMark size={20} />
                <span className="font-display text-[13px] font-bold tracking-[0.26em] uppercase text-white">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#262626] text-white hover:border-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="flex flex-col mt-2">
              {PRIMARY_NAV_ROUTES.map((route, idx) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.38, delay: 0.06 + idx * 0.04, ease: EDITORIAL_EASE }}
                >
                  <NavLink
                    to={route.to}
                    end={route.to === '/'}
                    className={({ isActive }) =>
                      `group flex items-baseline justify-between py-4 border-b border-[#1A1A1A] font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] transition-colors ${
                        isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`
                    }
                  >
                    <span>{route.label}</span>
                    <span className="font-mono text-xs text-[#52525B] group-hover:text-white transition-colors">
                      0{idx + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="mt-10 space-y-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.26, ease: EDITORIAL_EASE }}
            >
              <Link
                to="/start-project"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] py-4 px-6 text-sm font-medium transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A] text-center">
                {SITE_CONFIG.primaryTagline}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
