import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectBlueprint } from './ProjectBlueprint';
import { EDITORIAL_EASE } from './Reveal';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: () => void;
}

export function ProjectModal({ project, onClose, onStartSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#080808]/90 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#101010] border border-[#262626]"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            {/* Header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#101010]/95 backdrop-blur border-b border-[#262626]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#71717A]">{project.index}</span>
                <span className="h-3 w-px bg-[#262626]" />
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA] truncate">
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#262626] text-[#A1A1AA] hover:text-white hover:border-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual preview */}
            <div className="aspect-[16/9] w-full border-b border-[#262626]">
              <ProjectBlueprint project={project} />
            </div>

            {/* Case study body */}
            <div className="p-6 sm:p-10 space-y-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-3">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white"
                >
                  {project.name}
                </h3>
                <p className="mt-3 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              {project.isConcept && (
                <div className="border-l-2 border-[#52525B] bg-[#151515] px-5 py-3.5 text-sm text-[#A1A1AA]">
                  <strong className="text-white font-medium">Concept Exploration:</strong>{' '}
                  This entry illustrates TRIVORA’s architectural and interface thinking. It is not
                  a delivered client engagement and contains no fabricated metrics.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-[#262626]">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A] mb-2.5">
                    Requirement Context
                  </h4>
                  <p className="text-sm text-[#D4D4D8] leading-relaxed">{project.requirement}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A] mb-2.5">
                    Problem Statement
                  </h4>
                  <p className="text-sm text-[#D4D4D8] leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A] mb-2.5">
                    Proposed Solution
                  </h4>
                  <p className="text-sm text-[#D4D4D8] leading-relaxed">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#262626] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A] mb-3">
                    Representative Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 border border-[#262626] bg-[#151515] font-mono text-[11px] text-[#D4D4D8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 border border-[#3A3A3A] hover:border-white px-5 py-2.5 text-sm text-white transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartSimilar();
                    }}
                    className="inline-flex items-center gap-1.5 bg-white text-[#080808] hover:bg-[#E4E4E7] px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
