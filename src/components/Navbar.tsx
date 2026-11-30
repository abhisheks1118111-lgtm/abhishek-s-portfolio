import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, PROFILE } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  isCaseStudyView: boolean;
  onNavigateHomeSection: (href: string) => void;
}

export function Navbar({
  activeSection,
  isCaseStudyView,
  onNavigateHomeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigateHomeSection(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#061A37]/95 backdrop-blur-md border-b border-[#174A86]/60 shadow-md'
          : 'bg-[#061A37] border-b border-[#174A86]/40'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('#home')}
          className="group flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#E8B64C]/60 bg-[#071B38] font-display text-xs font-bold tracking-wider text-white transition-colors group-hover:border-[#E8B64C]">
            A<span className="text-[#E8B64C]">S</span>
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-[0.12em] text-white">
            {PROFILE.logoMark}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = !isCaseStudyView && activeSection === id;
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className={`relative px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[#E8B64C]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#E8B64C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden items-center justify-center rounded border border-[#174A86] bg-[#071B38] p-2 text-white hover:border-[#E8B64C] hover:text-[#E8B64C]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-[#174A86]/50 bg-[#071B38]"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = !isCaseStudyView && activeSection === id;
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleLinkClick(link.href)}
                    className={`flex items-center justify-between rounded px-3 py-2.5 text-left text-sm font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'bg-[#174A86]/40 text-[#E8B64C] border-l-2 border-[#E8B64C]'
                        : 'text-slate-200 hover:bg-[#174A86]/20 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {link.href}
                    </span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
