import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { InquiryProjectType } from './data/services';
import type { ProjectItem } from './data/projects';
import type { LegalDocType } from './data/legal';
import { IntroSplash } from './components/IntroSplash';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { LegalModal } from './components/LegalModal';
import { HeroSection } from './sections/HeroSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { ServicesSection } from './sections/ServicesSection';
import { RequirementsSection } from './sections/RequirementsSection';
import { ProcessSection } from './sections/ProcessSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TechnologySection } from './sections/TechnologySection';
import { AboutSection } from './sections/AboutSection';
import { FoundersSection } from './sections/FoundersSection';
import { WhyTrivoraSection } from './sections/WhyTrivoraSection';
import { InquirySection, type InquiryPrefill } from './sections/InquirySection';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';

function scrollToContact() {
  const el = document.getElementById('contact');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.location.hash = '#contact';
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Support direct deep-linking to section anchors (e.g., /#services, /#founders, /#contact)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  const handleStartProject = useCallback(() => {
    scrollToContact();
  }, []);

  const handlePrefillInquiry = useCallback((projectType: InquiryProjectType, note: string) => {
    setInquiryPrefill({
      projectType,
      note,
      timestamp: Date.now(),
    });
    scrollToContact();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-white overflow-x-clip">
        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-white focus:text-[#080808] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        {/* Ultra-subtle matte grain texture */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Cinematic opening introduction (plays once per session, <2s) */}
        <IntroSplash onComplete={handleIntroComplete} />

        {/* Top hairline scroll progress */}
        <ScrollProgress />

        {/* Primary navigation */}
        <Navbar onStartProject={handleStartProject} />

        {/* Main page narrative */}
        <main id="main-content">
          <HeroSection ready={introDone} onStartProject={handleStartProject} />
          <PhilosophySection />
          <ServicesSection onSelectServiceInquiry={handlePrefillInquiry} />
          <RequirementsSection onConfigureInquiry={handlePrefillInquiry} />
          <ProcessSection />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            onStartProject={handleStartProject}
          />
          <TechnologySection />
          <AboutSection />
          <FoundersSection />
          <WhyTrivoraSection />
          <InquirySection prefill={inquiryPrefill} />
          <FaqSection />
          <FinalCtaSection onStartConversation={handleStartProject} />
        </main>

        <Footer onOpenLegal={setLegalDoc} />

        {/* Interactive detail modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onStartSimilar={handleStartProject}
        />
        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
