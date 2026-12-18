import type { CommunityMetric, GoogleAccent } from '../types';

const ACCENT_MAP: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

interface ImpactSectionProps {
  metrics: CommunityMetric[];
}

export function ImpactSection({ metrics }: ImpactSectionProps) {
  return (
    <section
      aria-label="Community Impact and Achievements"
      className="py-16 lg:py-20 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#11151C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-mono font-medium text-[#4285F4] tracking-wide">
              05 · Community Impact
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Measuring chapter growth with verified figures.
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
            Editable placeholders shown where chapter figures await verification
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#151A22] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div
                  aria-hidden="true"
                  className="w-10 h-1 rounded-xs"
                  style={{ backgroundColor: ACCENT_MAP[metric.accentColor] }}
                />
                <div className="space-y-1">
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {metric.label}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800 space-y-1">
                <p className="text-xs font-mono text-neutral-600 dark:text-neutral-300">
                  {metric.unit}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {metric.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
