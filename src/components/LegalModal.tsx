import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocType } from '../data/legal';
import { EDITORIAL_EASE } from './Reveal';

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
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
  }, [docType, onClose]);

  const doc = docType ? LEGAL_DOCUMENTS[docType] : null;

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-[#080808]/90 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#101010] border border-[#262626]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-[#101010] border-b border-[#262626]">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A]">
                Legal Notice
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#262626] text-[#A1A1AA] hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="legal-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white"
                >
                  {doc.title}
                </h3>
                <p className="mt-2 text-sm text-[#A1A1AA]">{doc.subtitle}</p>
              </div>

              <div className="space-y-5 pt-2 border-t border-[#262626]">
                {doc.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="font-display text-base font-medium text-white mb-1.5">
                      {section.heading}
                    </h4>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
