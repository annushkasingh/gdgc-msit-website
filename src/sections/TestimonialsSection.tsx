import { TESTIMONIALS_DATA } from '../data/communityData';

export function TestimonialsSection() {
  return (
    <section
      aria-label="Community Stories and Testimonials"
      className="py-20 lg:py-24 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#11151C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-mono font-medium text-[#34A853] tracking-wide">
            07 · Student Perspectives
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
            Community stories in their own words.
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Marked placeholder templates below are ready for genuine student testimonials once collected from MSIT members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <figure
              key={item.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#151A22] p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-5 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                    {item.attribution}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {item.context}
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 tabular-nums">
                  0{idx + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
