import { Activity, Box, Cpu, Figma, Terminal, Wrench, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { SKILL_CATEGORIES, SkillItem } from '../data/skills';

const ICON_MAP: Record<SkillItem['iconName'], React.ComponentType<{ className?: string }>> = {
  box: Box,
  figma: Figma,
  terminal: Terminal,
  cpu: Cpu,
  zap: Zap,
  activity: Activity,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-white border-b border-[#DCE4F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="02"
          eyebrow="Technical Skills"
          title="Engineering, Design & Programming Stack"
          subtitle="Core tools and technical disciplines applied across electrical systems analysis, CAD modeling, visual design, and structured programming."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIdx * 0.08 }}
              className="flex flex-col rounded border border-[#DCE4F0] bg-[#F4F7FB]/60 overflow-hidden"
            >
              {/* Category Header */}
              <div className="border-b border-[#DCE4F0] bg-[#061A37] px-5 py-4 text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[11px] tracking-widest text-[#E8B64C]">
                    {category.code}
                  </span>
                  <span className="h-1.5 w-8 bg-[#174A86] rounded-sm" />
                </div>
                <h3 className="font-display text-lg font-bold">{category.title}</h3>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {category.subtitle}
                </p>
              </div>

              {/* Skills List */}
              <div className="p-5 space-y-4 flex-1">
                {category.skills.map((skill) => {
                  const Icon = ICON_MAP[skill.iconName];
                  return (
                    <div
                      key={skill.id}
                      className="group rounded border border-[#DCE4F0] bg-white p-4 transition-all hover:border-[#174A86] hover:shadow-sm"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#DCE4F0] bg-[#F4F7FB] text-[#174A86] transition-colors group-hover:bg-[#061A37] group-hover:text-[#E8B64C] group-hover:border-[#061A37]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-[#061A37]">
                              {skill.name}
                            </h4>
                          </div>
                          {/* Understated Focus Indicator (No fabricated percentages) */}
                          <div className="mt-1.5 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#174A86] bg-[#174A86]/10 px-2 py-0.5 rounded-sm">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#E8B64C]" />
                              {skill.focusTag}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                            {skill.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
