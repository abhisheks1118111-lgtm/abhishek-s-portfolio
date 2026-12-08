import { ArrowRight, Download, Mail, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { HeroBlueprintGraphic } from '../components/HeroBlueprintGraphic';
import MicroSlats from '../components/MicroSlats';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden blueprint-grid-dark text-white border-b border-[#174A86]/60"
    >
      {/* Interactive WebGL2 MicroSlats Field Background (Home Section Only) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-75"
      >
        <MicroSlats
          preset="swell"
          color="#1E5EA8"
          glintColor="#E8B64C"
          backgroundColor="transparent"
          slatWidth={8}
          slatHeight={20}
          gap={4}
          roundness={0.4}
          speed={0.5}
          glint={0.75}
          contrast={1.25}
          fog={0.55}
          interactive
          cursorStrength={1}
          cursorSize={44}
          swirl={0.35}
          trail={1.4}
          lean={0.25}
          intro
        />
        {/* Gentle readability scrim preserving high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A37]/65 via-[#061A37]/30 to-[#061A37]/20" />
      </div>

      {/* Subtle Architectural Accent Line */}
      <div className="relative z-10 inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8B64C]/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Identity, Headline, Leadership Highlights, CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-sm border border-[#174A86] bg-[#071B38] px-3.5 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#E8B64C]" />
              <span className="font-mono text-xs tracking-wider text-slate-200 uppercase">
                {PROFILE.title}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#E8B64C] mb-2">
                {PROFILE.name}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                {PROFILE.headline}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Leadership Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="pt-1"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                Leadership Positions
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PROFILE.heroHighlights.map((item) => (
                  <div
                    key={item.role + item.organization}
                    className="rounded border border-[#174A86]/80 bg-[#071B38]/90 px-3.5 py-3 transition-colors hover:border-[#E8B64C]/70"
                  >
                    <div className="flex items-center gap-1.5 text-[#E8B64C] mb-1">
                      <Award className="h-3.5 w-3.5 shrink-0" />
                      <span className="font-display text-xs font-semibold tracking-wide">
                        {item.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-snug">
                      {item.organization}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded bg-[#E8B64C] px-5 py-3 font-display text-sm font-semibold text-[#061A37] transition-all hover:bg-[#f0c566]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={PROFILE.resumePath}
                download="Abhishek_S_Resume.pdf"
                className="inline-flex items-center gap-2 rounded border border-[#174A86] bg-[#071B38] px-5 py-3 font-display text-sm font-semibold text-white transition-all hover:border-[#E8B64C] hover:text-[#E8B64C]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded border border-white/25 bg-transparent px-5 py-3 font-display text-sm font-semibold text-slate-200 transition-all hover:border-white hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Brand Pillar Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4 border-t border-[#174A86]/50 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.18em] text-slate-400"
            >
              {PROFILE.pillars.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-3">
                  <span className="text-slate-300">{pillar}</span>
                  {idx < PROFILE.pillars.length - 1 && (
                    <span className="text-[#E8B64C]">|</span>
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Electrical Engineering Blueprint Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <HeroBlueprintGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
