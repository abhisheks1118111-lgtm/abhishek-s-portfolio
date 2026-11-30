import { Building2, Cpu, GraduationCap, MapPin, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  const specs = [
    { label: 'Name', value: PROFILE.displayName, icon: User },
    { label: 'Institution', value: PROFILE.institution, icon: Building2 },
    { label: 'Department', value: PROFILE.department, icon: Cpu },
    { label: 'Academic Year', value: PROFILE.academicYear, icon: GraduationCap },
    { label: 'Location', value: PROFILE.location, icon: MapPin },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#F4F7FB] blueprint-grid-light border-b border-[#DCE4F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="01"
          eyebrow="About Me"
          title="Engineering Foundation & Multidisciplinary Profile"
          subtitle="Bridging Electrical & Electronics Engineering study with CAD modeling, visual design, and student chapter leadership."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured Profile Specification Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded border border-[#DCE4F0] bg-white shadow-sm overflow-hidden"
          >
            <div className="border-b border-[#DCE4F0] bg-[#061A37] px-5 py-3.5 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                PROFILE SPECIFICATION
              </span>
              <span className="font-mono text-[11px] text-slate-400">ID // AS-EEE</span>
            </div>

            <dl className="divide-y divide-[#DCE4F0]">
              {specs.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-3.5 px-5 py-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[#F4F7FB] border border-[#DCE4F0] text-[#174A86]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#061A37]">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Biography & Education Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded border border-[#DCE4F0] bg-white p-6 sm:p-8 shadow-sm"
            >
              <h3 className="font-display text-xl font-bold text-[#061A37] mb-4">
                Professional Biography
              </h3>
              <div className="space-y-4 text-slate-700 leading-relaxed text-[15px]">
                {PROFILE.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="rounded border border-[#DCE4F0] bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-bold text-[#061A37]">
                  Education Timeline
                </h3>
                <span className="font-mono text-xs text-[#174A86] uppercase tracking-wider">
                  Academic Record
                </span>
              </div>

              <div className="relative pl-6 border-l-2 border-[#DCE4F0] space-y-7">
                {PROFILE.educationTimeline.map((entry) => (
                  <div key={entry.id} className="relative">
                    <span
                      className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                        entry.isPlaceholder
                          ? 'border-slate-400 bg-white'
                          : 'border-[#E8B64C] bg-[#061A37]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-0.5 rounded-sm ${
                          entry.isPlaceholder
                            ? 'bg-slate-100 text-slate-600 border border-slate-300'
                            : 'bg-[#061A37] text-[#E8B64C]'
                        }`}
                      >
                        {entry.status}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {entry.location}
                      </span>
                    </div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-[#061A37] mt-2">
                      {entry.program}
                    </h4>
                    <p className="text-sm font-medium text-[#174A86]">
                      {entry.institution}
                    </p>
                    {entry.department && (
                      <p className="text-xs text-slate-500 mt-0.5">{entry.department}</p>
                    )}
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        entry.isPlaceholder ? 'italic text-slate-500' : 'text-slate-600'
                      }`}
                    >
                      {entry.notes}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
