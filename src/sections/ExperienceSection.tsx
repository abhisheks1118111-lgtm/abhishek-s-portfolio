import { Briefcase, Calendar, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { EXPERIENCES } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[#061A37] blueprint-grid-dark text-white border-b border-[#174A86]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="04"
          eyebrow="Leadership & Experience"
          title="Organizational Roles & Student Governance"
          subtitle="Leadership, media direction, public relations, and convention coordination across engineering and campus organizations."
          dark
        />

        <div className="relative max-w-4xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-[#174A86]"
          />

          <div className="space-y-7">
            {EXPERIENCES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <span className="absolute left-[9px] sm:left-[17px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#E8B64C] bg-[#061A37]" />

                <div className="rounded border border-[#174A86]/80 bg-[#071B38]/95 p-5 sm:p-6 transition-colors hover:border-[#E8B64C]/70">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#E8B64C] bg-[#E8B64C]/10 border border-[#E8B64C]/30 px-2 py-0.5 rounded-sm">
                        {item.code}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300 bg-[#174A86]/40 px-2 py-0.5 rounded-sm">
                        {item.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-[#E8B64C]" />
                      {item.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {item.role}
                    </h3>
                    <span className="text-[#E8B64C] font-medium">—</span>
                    <span className="font-display text-base sm:text-lg font-semibold text-blue-200">
                      {item.organization}
                    </span>
                  </div>

                  {item.eventContext && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-sm border border-[#E8B64C]/30 bg-[#061A37] px-3 py-1.5 text-xs text-[#E8B64C]">
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.eventContext}</span>
                    </div>
                  )}

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#174A86]/50 flex flex-wrap items-center gap-2">
                    <Briefcase className="h-3.5 w-3.5 text-slate-400 mr-1" />
                    {item.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-sm border border-[#174A86] bg-[#061A37] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
