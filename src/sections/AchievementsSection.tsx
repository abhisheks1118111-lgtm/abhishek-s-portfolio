import { Award, Calendar, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { ACHIEVEMENTS } from '../data/achievements';

export function AchievementsSection() {
  const sportsAchievements = ACHIEVEMENTS.filter(
    (a) => a.type === 'Sports Achievement'
  );
  const quizAchievements = ACHIEVEMENTS.filter(
    (a) => a.type === 'Quiz Achievement'
  );

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-white border-b border-[#DCE4F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="05"
          eyebrow="Achievements"
          title="Sports & National Quiz Recognition"
          subtitle="University-level athletic representation alongside verified national awareness quiz recognitions across governance, healthcare innovation, and cybersecurity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sports Achievement Highlight */}
          <div className="lg:col-span-5">
            {sportsAchievements.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="h-full rounded border border-[#174A86] bg-[#061A37] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Gold Corner Accent */}
                <span className="absolute top-0 right-0 h-16 w-16 border-t-2 border-r-2 border-[#E8B64C] pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                      SPORTS ACHIEVEMENT
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#E8B64C]/15 border border-[#E8B64C]/40 text-[#E8B64C]">
                      <Trophy className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-sm bg-[#E8B64C] px-3 py-1 font-display text-sm font-bold text-[#061A37] mb-4">
                    <Medal className="h-4 w-4" />
                    <span>{item.badge}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-blue-200">
                    {item.issuer}
                  </p>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {item.eventOrContext}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#174A86]/70 flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Calendar className="h-4 w-4 text-[#E8B64C]" />
                  <span>Date: {item.date}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quiz Achievements */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#174A86] font-semibold">
                QUIZ ACHIEVEMENTS
              </span>
              <span className="font-mono text-xs text-slate-500">
                MyGov India &amp; National Initiatives
              </span>
            </div>

            {quizAchievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded border border-[#DCE4F0] bg-[#F4F7FB]/70 p-5 sm:p-6 transition-colors hover:border-[#174A86] hover:bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#DCE4F0] bg-[#061A37] text-[#E8B64C]">
                    {item.id.includes('cyber') ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <Award className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#174A86]/10 text-[#174A86] font-semibold">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#061A37]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#174A86]">
                      {item.issuer}
                    </p>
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
