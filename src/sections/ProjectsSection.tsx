import { ArrowUpRight, Code2 } from 'lucide-react';
import { MediaPlaceholder } from '../components/common/MediaPlaceholder';
import type { CommunityProject } from '../types';

interface ProjectsSectionProps {
  projects: CommunityProject[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const secondary = projects.filter((p) => p.id !== featured?.id);

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0D1015]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-medium text-[#FBBC05] dark:text-[#FCD34D] tracking-wide">
              04 · Projects & Innovation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              Showcase architecture ready for verified student builds.
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            No fictional projects are claimed as GDGC MSIT work. These slots are structured to feature verified chapter builds, repositories, and live demos once added.
          </p>
        </div>

        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <MediaPlaceholder
                  label="Featured Project Showcase Placeholder"
                  sublabel="Upload verified project screenshot or architecture preview"
                  aspect="4/3"
                  variant="project"
                  accent="blue"
                />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono text-[#4285F4]">Featured Slot</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.domain}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white leading-tight">
                  {featured.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {featured.description}
                </p>
              </div>

              <div className="space-y-5 pt-5 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-600 dark:text-neutral-400">
                  {featured.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-3">
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  {featured.githubUrl ? (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-neutral-100 hover:text-[#4285F4]"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                      GitHub & Live Demo URLs configurable in data/Firestore
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Structured Showcase List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                  <span>{project.domain}</span>
                  {project.isPlaceholder && <span className="font-mono">Editable Slot</span>}
                </div>
                <h3 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  {project.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4285F4] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
