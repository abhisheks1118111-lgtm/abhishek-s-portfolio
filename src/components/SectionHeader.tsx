import { motion } from 'framer-motion';

interface SectionHeaderProps {
  indexCode: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionHeader({
  indexCode,
  eyebrow,
  title,
  subtitle,
  dark = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`font-mono text-xs font-semibold tracking-widest px-2 py-0.5 rounded-sm border ${
            dark
              ? 'border-[#E8B64C]/40 bg-[#E8B64C]/10 text-[#E8B64C]'
              : 'border-[#174A86]/30 bg-[#174A86]/10 text-[#174A86]'
          }`}
        >
          {indexCode}
        </span>
        <span
          className={`font-mono text-xs uppercase tracking-[0.2em] ${
            dark ? 'text-[#E8B64C]' : 'text-[#174A86]'
          }`}
        >
          {eyebrow}
        </span>
        <div
          className={`h-px flex-1 max-w-[120px] ${
            dark ? 'bg-[#174A86]' : 'bg-[#DCE4F0]'
          }`}
        />
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
          dark ? 'text-white' : 'text-[#061A37]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-base leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
