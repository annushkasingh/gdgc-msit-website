import { Brain, Cloud, GitBranch, Globe, Layers, Smartphone } from 'lucide-react';
import { DOMAINS_DATA } from '../data/communityData';
import type { DomainArea, GoogleAccent } from '../types';

const ACCENT_HEX: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

function DomainIcon({ iconKey, accent }: { iconKey: DomainArea['iconKey']; accent: GoogleAccent }) {
  const style = { color: ACCENT_HEX[accent] };
  switch (iconKey) {
    case 'brain':
      return <Brain className="w-5 h-5" style={style} />;
    case 'globe':
      return <Globe className="w-5 h-5" style={style} />;
    case 'cloud':
      return <Cloud className="w-5 h-5" style={style} />;
    case 'smartphone':
      return <Smartphone className="w-5 h-5" style={style} />;
    case 'layers':
      return <Layers className="w-5 h-5" style={style} />;
    case 'git-branch':
      return <GitBranch className="w-5 h-5" style={style} />;
  }
}

export function DomainsSection() {
  return (
    <section
      id="domains"
      className="py-20 lg:py-28 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0D1015]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-medium text-[#EA4335] tracking-wide">
              02 · Areas of Exploration
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              Technical domains students explore together.
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            Learning themes reflect active areas of student curiosity across sessions and study jams rather than rigid official departments.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {DOMAINS_DATA.map((domain, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-4'
                    : idx === 3
                      ? 'md:col-span-4'
                      : idx === 4
                        ? 'md:col-span-4'
                        : 'md:col-span-12';

            return (
              <article
                key={domain.id}
                className={`${colSpan} group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {domain.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#11151C] flex items-center justify-center">
                      <DomainIcon iconKey={domain.iconKey} accent={domain.accent} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-neutral-950 dark:text-white group-hover:text-[#4285F4] transition-colors">
                      {domain.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                      {domain.summary}
                    </p>
                  </div>
                </div>

                {/* Unboxed metadata per zero-pill discipline */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {domain.focusAreas.map((area, areaIdx) => (
                    <span key={area} className="inline-flex items-center gap-2.5">
                      {areaIdx > 0 && <span aria-hidden="true">·</span>}
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
