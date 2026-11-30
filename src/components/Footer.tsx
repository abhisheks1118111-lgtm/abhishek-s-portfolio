import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profile';

interface FooterProps {
  onNavigateHomeSection: (href: string) => void;
}

export function Footer({ onNavigateHomeSection }: FooterProps) {
  return (
    <footer className="bg-[#041227] border-t border-[#174A86]/60 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#174A86]/40">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#E8B64C]/60 bg-[#061A37] font-display text-xs font-bold text-white">
                A<span className="text-[#E8B64C]">S</span>
              </span>
              <span className="font-display text-lg font-bold tracking-[0.12em] text-white">
                {PROFILE.logoMark}
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {PROFILE.title} at {PROFILE.institution} ({PROFILE.institutionShort}),{' '}
              {PROFILE.location}.
            </p>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8B64C]">
              {PROFILE.pillars.join(' | ')}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-white mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection(link.href)}
                    className="text-slate-400 hover:text-[#E8B64C] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-white mb-3">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Abhishek S"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#174A86] bg-[#061A37] text-slate-300 hover:border-[#E8B64C] hover:text-[#E8B64C] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#174A86] bg-[#061A37] text-slate-300 hover:border-[#E8B64C] hover:text-[#E8B64C] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#174A86] bg-[#061A37] text-slate-300 hover:border-[#E8B64C] hover:text-[#E8B64C] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 pb-8 sm:pb-4 sm:pr-14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            MBCET // Department of Electrical &amp; Electronics Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
