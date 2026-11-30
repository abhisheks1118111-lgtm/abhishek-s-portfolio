import { useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Target,
  UserCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS, ProjectItem } from '../data/projects';

interface ProjectCaseStudyPageProps {
  project: ProjectItem;
  onBackToProjects: () => void;
  onOpenProject: (slug: string) => void;
}

export function ProjectCaseStudyPage({
  project,
  onBackToProjects,
  onOpenProject,
}: ProjectCaseStudyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  const otherProject = PROJECTS.find((p) => p.slug !== project.slug);

  return (
    <main className="min-h-screen bg-[#F4F7FB] blueprint-grid-light">
      {/* Dark Navy Case-Study Banner */}
      <section className="bg-[#061A37] blueprint-grid-dark text-white border-b border-[#174A86]/70 py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex items-center gap-2 rounded border border-[#174A86] bg-[#071B38] px-3.5 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-[#E8B64C] hover:text-[#E8B64C] mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs font-semibold text-[#E8B64C] bg-[#E8B64C]/10 border border-[#E8B64C]/40 px-2.5 py-1 rounded-sm">
              {project.code} // CASE STUDY
            </span>
            <span className="font-mono text-xs text-slate-300 bg-[#174A86]/40 border border-[#174A86] px-2.5 py-1 rounded-sm">
              {project.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base text-slate-300 leading-relaxed">
            {project.shortSummary}
          </p>

          {project.hasPlaceholders && (
            <div className="mt-6 inline-flex items-start gap-2.5 rounded border border-[#E8B64C]/40 bg-[#071B38] px-4 py-3 text-xs text-amber-200">
              <AlertCircle className="h-4 w-4 text-[#E8B64C] shrink-0 mt-0.5" />
              <span>
                Note: Unverified specifications, features, and visual assets are marked as explicit placeholders in{' '}
                <code className="font-mono text-[#E8B64C]">src/data/projects.ts</code> so nothing is fabricated.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Visual Demonstration Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded border border-[#DCE4F0] bg-white p-5 sm:p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#174A86] font-semibold">
                Screenshots &amp; Visual Demonstrations
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                MEDIA SLOT // {project.code}
              </span>
            </div>

            <div className="rounded border border-dashed border-[#174A86] bg-[#061A37] blueprint-grid-dark p-10 sm:p-14 text-center text-white">
              <Layers className="h-10 w-10 text-[#E8B64C] mx-auto mb-3" />
              <p className="font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                {project.visualPlaceholderLabel}
              </p>
              <p className="mt-2 max-w-lg mx-auto text-sm text-slate-300">
                {project.visualPlaceholderHint}
              </p>
            </div>
          </motion.div>

          {/* Overview & Problem Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#061A37] mb-3">
                Overview
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {project.overview}
              </p>
            </div>

            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#061A37] mb-3">
                Problem Statement
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {project.problemStatement}
              </p>
            </div>
          </div>

          {/* Objectives & Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-[#174A86]" />
                <h2 className="font-display text-lg font-bold text-[#061A37]">
                  Objectives
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#174A86] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="italic">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <CheckSquare className="h-5 w-5 text-[#174A86]" />
                <h2 className="font-display text-lg font-bold text-[#061A37]">
                  Features
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E8B64C] shrink-0" />
                    <span className="italic">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies Used & My Contribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="h-5 w-5 text-[#174A86]" />
                <h2 className="font-display text-lg font-bold text-[#061A37]">
                  Technologies Used
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-[#DCE4F0] bg-[#F4F7FB] px-3 py-1.5 font-mono text-xs text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="h-5 w-5 text-[#174A86]" />
                <h2 className="font-display text-lg font-bold text-[#061A37]">
                  My Contribution
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {project.myContribution}
              </p>
            </div>
          </div>

          {/* Links Section */}
          <div className="rounded border border-[#DCE4F0] bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-[#061A37] mb-4">
              Repository &amp; Live Demo Links
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded border border-[#DCE4F0] bg-[#F4F7FB] p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#061A37] mb-1.5">
                  <FolderGit2 className="h-4 w-4 text-[#174A86]" />
                  <span>GitHub Repository Link</span>
                </div>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174A86] hover:underline"
                  >
                    <span>Open Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-600 italic">
                      {project.githubPlaceholderNote}
                    </p>
                    <a
                      href="https://github.com/abhisheks1118111-lgtm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#174A86] hover:underline"
                    >
                      <span>Visit GitHub Profile</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="rounded border border-[#DCE4F0] bg-[#F4F7FB] p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#061A37] mb-1.5">
                  <ExternalLink className="h-4 w-4 text-[#174A86]" />
                  <span>Live Demo Link</span>
                </div>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174A86] hover:underline"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="text-xs text-slate-600 italic">
                    {project.liveDemoPlaceholderNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Case-Study Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 rounded border border-[#DCE4F0] bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#061A37] hover:border-[#174A86] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Projects</span>
            </button>

            {otherProject && (
              <button
                type="button"
                onClick={() => onOpenProject(otherProject.slug)}
                className="inline-flex items-center gap-2 rounded bg-[#061A37] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[#174A86] transition-colors"
              >
                <span>Next: {otherProject.title}</span>
                <ArrowRight className="h-4 w-4 text-[#E8B64C]" />
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
