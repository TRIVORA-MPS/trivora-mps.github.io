import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { IntroSplash } from './components/IntroSplash';
import { ScrollProgress } from './components/ScrollProgress';
import { FlagshipNav } from './components/flagship/FlagshipNav';
import { HeaderParticleField } from './components/flagship/HeaderParticleField';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';

// Route-level code splitting for fast initial load
const HomePage = lazy(() => import('./pages/FlagshipPrototypePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const FoundersPage = lazy(() => import('./pages/FoundersPage'));
const FounderProfilePage = lazy(() => import('./pages/FounderProfilePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const StartProjectPage = lazy(() => import('./pages/StartProjectPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Full-viewport loader prevents the Footer from flashing upward during lazy route loads. */
function RouteLoader() {
  return (
    <div className="min-h-[100svh] flex items-center justify-center bg-[#050505]">
      <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#DCE9F7] to-transparent animate-pulse" />
    </div>
  );
}

const scrollPositions = new Map<string, number>();

function AnimatedRoutes() {
  const location = useLocation();
  const navType = useNavigationType();

  // Save current scroll position continuously for browser Back/Forward (POP) restoration
  useEffect(() => {
    const key = location.key || location.pathname;
    const handleScroll = () => {
      scrollPositions.set(key, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.key, location.pathname]);

  const handleExitComplete = () => {
    if (navType === 'POP') {
      const saved = scrollPositions.get(location.key || location.pathname) ?? 0;
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/services"
          element={
            <PageTransition>
              <ServicesPage />
            </PageTransition>
          }
        />
        <Route
          path="/services/:slug"
          element={
            <PageTransition>
              <ServiceDetailPage />
            </PageTransition>
          }
        />
        <Route
          path="/process"
          element={
            <PageTransition>
              <ProcessPage />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition>
              <ProjectsPage />
            </PageTransition>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <PageTransition>
              <ProjectDetailPage />
            </PageTransition>
          }
        />
        <Route
          path="/founders"
          element={
            <PageTransition>
              <FoundersPage />
            </PageTransition>
          }
        />
        <Route
          path="/founders/:slug"
          element={
            <PageTransition>
              <FounderProfilePage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="/start-project"
          element={
            <PageTransition>
              <StartProjectPage />
            </PageTransition>
          }
        />
        <Route
          path="/privacy"
          element={
            <PageTransition>
              <LegalPage docType="privacy" />
            </PageTransition>
          }
        />
        <Route
          path="/terms"
          element={
            <PageTransition>
              <LegalPage docType="terms" />
            </PageTransition>
          }
        />
        <Route
          path="/admin"
          element={
            <PageTransition>
              <AdminDashboardPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <div className="relative min-h-screen bg-[#050505] text-white overflow-x-clip flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[130] focus:bg-white focus:text-[#050505] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>

          <div className="grain-overlay" aria-hidden="true" />
          <IntroSplash onComplete={handleIntroComplete} />
          <ScrollProgress />
          <FlagshipNav />

          <main id="main-content" className="flex-1 min-h-[100svh]">
            <Suspense fallback={<RouteLoader />}>
              <AnimatedRoutes />
            </Suspense>
          </main>

          <Footer />
          <HeaderParticleField
            fixed
            variant="horizon"
            className="z-[41] opacity-55 mix-blend-screen"
          />
        </div>
      </HashRouter>
    </MotionConfig>
  );
}
