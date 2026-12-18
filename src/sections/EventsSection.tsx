
import { Calendar } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import type { CommunityEvent, GoogleAccent } from '../types';

const TIMELINE_COLORS: GoogleAccent[] = ['blue', 'red', 'yellow', 'green'];

const ACCENT_HEX: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

interface EventsSectionProps {
  events: CommunityEvent[];
  loading: boolean;
}

export function EventsSection({ events, loading }: EventsSectionProps) {
  const timelineEvents = events.slice(0, 4);

  return (
    <section
      id="events"
      className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-white/[0.08] bg-[#F3F5F8] dark:bg-[#121418]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="space-y-3 mb-16 lg:mb-20 max-w-2xl" yOffset={16}>
          <div aria-hidden="true" className="w-12 h-[3px] grid grid-cols-4 rounded-full overflow-hidden">
            <span className="bg-[#4285F4]" />
            <span className="bg-[#EA4335]" />
            <span className="bg-[#FBBC05]" />
            <span className="bg-[#34A853]" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Events
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3] leading-relaxed">
            A look back at the events, ideas and experiences that bring our GDGC MSIT community together.
          </p>
        </Reveal>

        {loading ? (
          <div className="space-y-12 pl-12">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-white/60 dark:bg-[#191C22] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="relative">

            {/* Central vertical timeline */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-1/2 top-3 bottom-3 w-[1.5px] opacity-65 sm:-translate-x-1/2"
              style={{
                background:
                  'linear-gradient(180deg, #4285F4 0%, #EA4335 34%, #FBBC05 68%, #34A853 100%)',
              }}
            />

            <ol className="space-y-20 lg:space-y-28">

              {timelineEvents.map((event, index) => {
                const colorKey = TIMELINE_COLORS[index % TIMELINE_COLORS.length];
                const markerColor = ACCENT_HEX[colorKey];
                const slotIndex = String(index + 1).padStart(2, '0');
                const isReversed = index % 2 !== 0;

                return (
                  <li key={event.id} className="group relative pl-12 sm:pl-0">

                    {/* Timeline marker */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[5.75px] sm:left-1/2 top-10 w-3.5 h-3.5 rounded-full ring-4 ring-[#F3F5F8] dark:ring-[#121418] z-10 sm:-translate-x-1/2 transition-transform duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: markerColor,
                        boxShadow: `0 0 0 1px ${markerColor}55`,
                      }}
                    />

                    {/* Timeline branch */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[20px] sm:left-1/2 top-[46.25px] w-5 h-[1.5px] sm:w-8 ${
                        isReversed
                          ? 'sm:-translate-x-full'
                          : 'sm:translate-x-0'
                      }`}
                      style={{ backgroundColor: markerColor }}
                    />

                    <Reveal delay={index * 100} yOffset={24} scaleFrom={0.985}>

                      <div
                        className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center ${
                          isReversed ? 'md:[&>*:first-child]:order-2' : ''
                        }`}
                      >

                        {/* Poster */}
                        <div className={`flex ${isReversed ? 'md:justify-start' : 'md:justify-end'}`}>
                          <div
                            className="w-52 sm:w-64 lg:w-72 aspect-[3/4] shrink-0 rounded-2xl p-[1px] transition-all duration-300 ease-out group-hover:-translate-y-1.5"
                            style={{
                              background: `linear-gradient(145deg, ${markerColor}55, rgba(255,255,255,0.08) 55%, rgba(255,255,255,0.04))`,
                            }}
                          >
                            <div className="w-full h-full rounded-[15px] overflow-hidden bg-white dark:bg-[#191C22]">

                              {event.imageUrl && !event.isPlaceholderAsset ? (
                                <img
                                  src={event.imageUrl}
                                  alt={event.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              ) : (
                                <div
                                  role="img"
                                  aria-label={`Event poster placeholder for ${event.title}`}
                                  className="w-full h-full p-6 flex flex-col justify-between text-left"
                                  style={{
                                    backgroundImage: `radial-gradient(circle at 85% 15%, ${markerColor}14, transparent 58%)`,
                                  }}
                                >
                                  <span
                                    className="font-mono text-xs font-semibold"
                                    style={{ color: markerColor }}
                                  >
                                    {slotIndex}
                                  </span>

                                  <div className="space-y-1.5">
                                    <p className="font-display text-base font-bold text-neutral-900 dark:text-neutral-100">
                                      Event Poster
                                    </p>
                                    <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                                      3:4 Poster Slot
                                    </p>
                                  </div>
                                </div>
                              )}

                            </div>
                          </div>
                        </div>

                        {/* Event information */}
                        <div className={`space-y-4 min-w-0 max-w-lg ${
                          isReversed ? 'md:text-right md:ml-auto' : 'md:text-left'
                        }`}>

                          <div className={`flex items-center gap-3 ${
                            isReversed ? 'md:justify-end' : ''
                          }`}>
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-[2px] shrink-0"
                              style={{ backgroundColor: markerColor }}
                            />

                            {event.dateLabel && (
                              <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-[#9CA3AF]">
                                <Calendar className="w-3.5 h-3.5 shrink-0" />
                                <span>{event.dateLabel}</span>
                              </div>
                            )}
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white leading-snug transition-colors duration-200 group-hover:text-[#4285F4]">
                            {event.title}
                          </h3>

                          <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3] leading-relaxed">
                            {event.description}
                          </p>

                        </div>
                      </div>

                    </Reveal>
                  </li>
                );
              })}

            </ol>
          </div>
        )}

      </div>
    </section>
  );
}
