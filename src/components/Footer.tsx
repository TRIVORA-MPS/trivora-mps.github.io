import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ACTIVE_SOCIAL_LINKS, SITE_CONFIG } from '../config/site';
import { FOOTER_COMPANY_ROUTES, FOOTER_LEGAL_ROUTES } from '../data/navigation';
import { SERVICES } from '../data/services';
import { TrivoraMark } from './TrivoraMark';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContactDetails =
    Boolean(SITE_CONFIG.contact.email) ||
    Boolean(SITE_CONFIG.contact.phone) ||
    Boolean(SITE_CONFIG.contact.location);

  return (
    <footer className="border-t border-[#1C1C1C] bg-[#050505] pt-20 pb-10">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#1A1A1A]">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <TrivoraMark size={24} />
              <span className="font-display text-lg font-bold tracking-[0.26em] uppercase text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="font-display text-lg text-[#E4E4E7]">{SITE_CONFIG.primaryTagline}</p>
            <p className="text-sm text-[#71717A] max-w-sm leading-relaxed">
              {SITE_CONFIG.brandStatement}
            </p>
            <Link
              to="/start-project"
              className="inline-flex items-center gap-1.5 border border-[#2E2E2E] hover:border-white px-4 py-2 text-xs font-mono tracking-[0.14em] uppercase text-white transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A] mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {FOOTER_COMPANY_ROUTES.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A] mb-5">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & optional contact details */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A] mb-5">
                Connect
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/start-project"
                    className="inline-flex items-center gap-1 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    <span>Client Requirement Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
                {ACTIVE_SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin"
                    className="text-xs font-mono tracking-[0.1em] text-[#52525B] hover:text-[#A1A1AA] transition-colors"
                  >
                    Founder Portal
                  </Link>
                </li>
              </ul>
            </div>

            {hasContactDetails && (
              <div className="pt-2 space-y-1.5 text-sm text-[#A1A1AA]">
                {SITE_CONFIG.contact.email && (
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block hover:text-white">
                    {SITE_CONFIG.contact.email}
                  </a>
                )}
                {SITE_CONFIG.contact.phone && (
                  <a href={`tel:${SITE_CONFIG.contact.phone}`} className="block hover:text-white">
                    {SITE_CONFIG.contact.phone}
                  </a>
                )}
                {SITE_CONFIG.contact.location && (
                  <p className="text-[#71717A]">{SITE_CONFIG.contact.location}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </span>
            {FOOTER_LEGAL_ROUTES.map((item) => (
              <Link key={item.id} to={item.to} className="hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </div>

          <p className="font-mono text-[11px] tracking-[0.06em]">{SITE_CONFIG.footerStatement}</p>
        </div>
      </div>
    </footer>
  );
}
