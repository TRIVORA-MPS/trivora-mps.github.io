import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 — Page Not Found | TRIVORA',
    description: 'The requested page could not be found on TRIVORA.',
  });

  return (
    <div className="min-h-[82svh] flex items-center justify-center bg-[#050505] pt-24 pb-16 px-6">
      <div className="text-center max-w-xl">
        <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#71717A] mb-6">
          Error 404
        </p>
        <h1
          className="font-display font-semibold tracking-[-0.04em] leading-none text-white"
          style={{ fontSize: 'clamp(3.25rem, 10vw, 7rem)' }}
        >
          Lost frame.
        </h1>
        <p className="mt-6 text-base text-[#A1A1AA] leading-relaxed">
          The page you’re looking for doesn’t exist or has moved. Return home or start a new project
          conversation.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-6 py-3 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/start-project"
            className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-white px-6 py-3 text-sm text-white transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
