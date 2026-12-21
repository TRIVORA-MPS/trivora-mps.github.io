import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocType } from '../data/legal';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  docType: LegalDocType;
}

export default function LegalPage({ docType }: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[docType];

  usePageMeta({
    title: `${doc.title} — TRIVORA`,
    description: doc.subtitle,
  });

  return (
    <div className="bg-[#050505] pt-28 pb-24">
      <section className="section-container max-w-4xl py-14 sm:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#71717A] mb-4">
            Legal Notice
          </p>
          <h1
            className="font-display font-semibold tracking-[-0.035em] text-white"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}
          >
            {doc.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A1A1AA]">{doc.subtitle}</p>
        </Reveal>

        <div className="mt-14 border-t border-[#1E1E1E] divide-y divide-[#1E1E1E]">
          {doc.sections.map((section, idx) => (
            <Reveal key={section.heading} delay={idx * 0.04} className="py-8">
              <h2 className="font-display text-xl sm:text-2xl font-medium text-white mb-3">
                <span className="font-mono text-xs text-[#52525B] mr-3">0{idx + 1}</span>
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                {section.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
