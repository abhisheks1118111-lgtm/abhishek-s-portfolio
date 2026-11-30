import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { PROJECTS, ProjectItem } from '../data/projects';

interface ProjectsSectionProps {
  onOpenProject: (slug: string) => void;
}

type ProjectFilter = 'All' | ProjectItem['category'];

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const categories: ProjectFilter[] = [
    'All',
    'Software & Planning',
    'Engineering & Systems',
  ];

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#F4F7FB] blueprint-grid-light border-b border-[#DCE4F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              indexCode="03"
              eyebrow="Projects"
              title="Engineering & System Projects"
              subtitle="Dedicated project case studies structured for full technical transparency. Placeholder markers indicate sections ready for finalized documentation and media."
            />
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded border border-[#DCE4F0] bg-white p-1.5 self-start md:self-auto"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-sm px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-[#061A37] text-[#E8B64C] font-semibold'
                      : 'text-slate-600 hover:bg-[#F4F7FB] hover:text-[#061A37]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col rounded border border-[#DCE4F0] bg-white shadow-sm overflow-hidden transition-all hover:border-[#174A86] hover:shadow-md"
            >
              {/* Visual Blueprint Placeholder Frame */}
              <div className="relative h-56 bg-[#061A37] blueprint-grid-dark border-b border-[#174A86]/50 p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#E8B64C] bg-[#071B38] border border-[#E8B64C]/40 px-2.5 py-1 rounded-sm">
                    {project.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-300 bg-[#174A86]/40 border border-[#174A86] px-2.5 py-1 rounded-sm">
                    {project.category}
                  </span>
                </div>

                {/* Schematic Placeholder Center */}
                <div className="my-auto text-center px-4 py-3 rounded border border-dashed border-[#174A86] bg-[#071B38]/80">
                  <Layers className="h-6 w-6 text-[#E8B64C] mx-auto mb-1.5" />
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-200">
                    {project.visualPlaceholderLabel}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {project.visualPlaceholderHint}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-amber-300/90">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Placeholder Fields Active
                  </span>
                  <span>CASE STUDY READY</span>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#061A37]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {project.shortSummary}
                    </p>
                  </div>

                  {/* Structured Specification Preview */}
                  <div className="space-y-3 rounded border border-[#DCE4F0] bg-[#F4F7FB]/80 p-4 text-xs">
                    <div>
                      <span className="font-mono uppercase tracking-wider text-[#174A86] font-semibold">
                        Overview
                      </span>
                      <p className="mt-1 text-slate-600 italic">{project.overview}</p>
                    </div>
                    <div className="border-t border-[#DCE4F0] pt-2.5">
                      <span className="font-mono uppercase tracking-wider text-[#174A86] font-semibold">
                        Problem Statement
                      </span>
                      <p className="mt-1 text-slate-600 italic">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="border-t border-[#DCE4F0] pt-2.5">
                      <span className="font-mono uppercase tracking-wider text-[#174A86] font-semibold">
                        My Contribution
                      </span>
                      <p className="mt-1 text-slate-600 italic">
                        {project.myContribution}
                      </p>
                    </div>
                  </div>

                  {/* Technology Placeholders */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mb-2">
                      Technologies &amp; Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded-sm border border-[#DCE4F0] bg-[#F4F7FB] px-2.5 py-1 font-mono text-[11px] text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-[#DCE4F0] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    className="inline-flex items-center gap-2 rounded bg-[#061A37] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#174A86]"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8B64C]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#174A86] hover:text-[#061A37] underline-offset-4 hover:underline"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>Repo &amp; Demo Links</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
