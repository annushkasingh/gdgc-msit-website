import { useState } from 'react';
import { Reveal } from '../components/common/Reveal';
import { ABOUT_STATS, COMMUNITY_COLLAGE_SLOTS } from '../data/communityData';
import { SITE_CONFIG } from '../data/siteConfig';
import type { CommunityMetric, GoogleAccent } from '../types';
import about3 from '../assets/images/community/about3.jpg';
import about10 from '../assets/images/community/about10.jpg';
// Highlights photographs
import highlight1 from '../assets/images/highlights/h1.jpg';
import highlight2 from '../assets/images/highlights/h2.jpg';
import highlight3 from '../assets/images/highlights/h3.jpg';
import highlight4 from '../assets/images/highlights/h4.jpg';
import highlight5 from '../assets/images/highlights/h5.jpg';
import highlight6 from '../assets/images/highlights/h6.jpg';
import highlight7 from '../assets/images/highlights/h7.jpg';
import highlight8 from '../assets/images/highlights/h8.jpg';

// Highlights videos
import portrait1 from '../assets/images/highlights/port1.mp4';
import portrait2 from '../assets/images/highlights/port2.mp4';
import landscape1 from '../assets/images/highlights/land1.mp4';

const ACCENT_HEX: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

interface AboutSectionProps {
  metrics?: CommunityMetric[];
}

const HIGHLIGHTS = [
  { type: 'image', src: highlight1, size: 'wide' },
  { type: 'video', src: portrait1, size: 'portrait' },
  { type: 'image', src: highlight2, size: 'wide' },
  { type: 'image', src: highlight3, size: 'wide' },
  { type: 'video', src: landscape1, size: 'landscape' },
  { type: 'image', src: highlight4, size: 'wide' },
  { type: 'video', src: portrait2, size: 'portrait' },
  { type: 'image', src: highlight5, size: 'wide' },
  { type: 'image', src: highlight6, size: 'wide' },
  { type: 'image', src: highlight7, size: 'wide' },
  { type: 'image', src: highlight8, size: 'wide' },
] as const;

export function AboutSection({ metrics }: AboutSectionProps) {
  const [graphicFailed, setGraphicFailed] = useState(false);

  const stats = ABOUT_STATS.map((stat) => {
    const matched = metrics?.find(
      (m) => m.label.toLowerCase() === stat.label.toLowerCase()
    );
    return {
      ...stat,
      value: matched?.value?.trim() ? matched.value : stat.value,
    };
  });

  return (
    <section
      id="about"
      className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-white/[0.08] bg-white dark:bg-[#17191E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
        {/* 1. Asymmetric Editorial Statistics Band + Framed Community Photograph */}
        <div className="space-y-14 lg:space-y-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <Reveal className="lg:col-span-4 space-y-3" yOffset={16}>
              <div aria-hidden="true" className="w-12 h-[3px] grid grid-cols-4 rounded-full overflow-hidden">
                <span className="bg-[#4285F4]" />
                <span className="bg-[#EA4335]" />
                <span className="bg-[#FBBC05]" />
                <span className="bg-[#34A853]" />
              </div>
              <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug">
                A student-driven developer chapter growing on campus.
              </p>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-9 sm:gap-8">
              {stats.map((stat, index) => (
                <Reveal key={stat.id} delay={index * 110} yOffset={18}>
                  <div className="group flex flex-col items-start space-y-3 pt-4 border-t border-neutral-200 dark:border-white/10">
                    <div className="flex items-center justify-between w-full">
                      <span
                        aria-hidden="true"
                        className="w-7 h-[2px] rounded-full transition-all duration-300 group-hover:w-12"
                        style={{ backgroundColor: ACCENT_HEX[stat.accent] }}
                      />
                    </div>
                    <span className="font-display text-5xl sm:text-[3.5rem] lg:text-[4.25rem] font-extrabold tracking-tight tabular-nums text-neutral-950 dark:text-white leading-none">
                      {stat.value}
                    </span>
                    <p className="text-sm sm:text-base font-medium text-neutral-500 dark:text-[#A1A8B3]">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Large Community Photograph with subtle gradient outline */}
          <Reveal yOffset={26} scaleFrom={0.985} duration={760}>
            <div className="rounded-2xl p-[1px] gdgc-gradient-ring shadow-xl shadow-black/[0.06] dark:shadow-black/40">
              <figure className="group relative rounded-[15px] overflow-hidden bg-neutral-100 dark:bg-[#1D2027]">
                <img
                  src={SITE_CONFIG.aboutBannerPhotoUrl}
                  alt="University engineering students gathering and conversing at a GDGC MSIT campus developer meetup"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] lg:aspect-[21/10] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-85"
                />
                <figcaption className="absolute bottom-0 inset-x-0 px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                  <p className="font-display text-sm sm:text-base font-semibold tracking-tight">
                    Meghnad Saha Institute of Technology · Kolkata
                  </p>
                  <p className="text-xs text-white/80">
                    Student Developer Community
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        {/* 2. What is GDGC? — Open Editorial Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start pt-14 border-t border-neutral-200/80 dark:border-white/[0.08]">
          <Reveal className="lg:col-span-4 space-y-2.5" yOffset={16}>
            <span aria-hidden="true" className="block w-6 h-[2px] bg-[#4285F4] rounded-full" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
              What is GDGC?
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={100} yOffset={18}>
            <p className="text-xl sm:text-2xl text-neutral-800 dark:text-neutral-200 leading-[1.48] font-normal max-w-3xl">
              GDGC are campus-based groups specifically designed to support aspiring developers on university campuses to learn and build successfully with Google technologies.
            </p>
          </Reveal>
        </div>

        {/* 3. GDGC MSIT — Asymmetric Showcase with Official Graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1 space-y-5" yOffset={18}>
            <span aria-hidden="true" className="block w-6 h-[2px] bg-[#34A853] rounded-full" />
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
              GDGC MSIT
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-[#B5BCC7] leading-relaxed">
              GDGC MSIT is a community where you can find all types of talents, from developers and designers to writers.
            </p>
            <p className="text-sm font-medium text-neutral-500 dark:text-[#8E96A3] pt-1">
              Meghnad Saha Institute of Technology · Kolkata, West Bengal, India
            </p>
          </Reveal>

          
<Reveal className="lg:col-span-7 order-1 lg:order-2" delay={120} yOffset={22} scaleFrom={0.985}>
  <div className="grid grid-cols-2 gap-4">
    <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#4285F4]/50 via-[#EA4335]/30 to-[#34A853]/50">
      <img
        src={about3}
        alt="GDGC MSIT community event"
        className="w-full aspect-[4/5] object-cover rounded-[15px]"
      />
    </div>

    <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#34A853]/50 via-[#FBBC05]/30 to-[#4285F4]/50">
      <img
        src={about10}
        alt="GDGC MSIT student community"
        className="w-full aspect-[4/5] object-cover rounded-[15px]"
      />
    </div>
  </div>
</Reveal>

        </div>

        {/* 4. Asymmetric Community Photo Collage */}
        <div className="space-y-10 pt-14 border-t border-neutral-200/80 dark:border-white/[0.08]">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4" yOffset={16}>
            <div className="space-y-2.5 max-w-xl">
              <span aria-hidden="true" className="block w-6 h-[2px] bg-[#FBBC05] rounded-full" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
                Life at GDGC MSIT
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3]">
                Snapshots from workshops, peer study jams, architecture reviews, and campus build sprints.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-12 auto-rows-[170px] sm:auto-rows-[205px] lg:auto-rows-[235px] gap-3.5 sm:gap-4">
            {COMMUNITY_COLLAGE_SLOTS.map((slot, index) => (
              <Reveal
                key={slot.id}
                delay={index * 85}
                yOffset={24}
                scaleFrom={0.975}
                className={`${slot.gridClass} h-full`}
              >
                <figure className="group relative w-full h-full rounded-xl overflow-hidden border border-neutral-200/80 dark:border-white/[0.09] bg-neutral-100 dark:bg-[#1D2027]">
                  {slot.imageUrl ? (
                    <>
                      <img
                        src={slot.imageUrl}
                        alt={slot.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <figcaption className="pointer-events-none absolute bottom-0 inset-x-0 p-4 text-white opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            aria-hidden="true"
                            className="w-3 h-[2px] rounded-full"
                            style={{ backgroundColor: ACCENT_HEX[slot.accent] }}
                          />
                          <p className="font-display text-sm font-semibold leading-snug">
                            {slot.label}
                          </p>
                        </div>
                        <p className="text-xs text-white/80 line-clamp-1">
                          {slot.caption}
                        </p>
                      </figcaption>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center">
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {slot.label}
                      </p>
                    </div>
                  )}
                </figure>
              </Reveal>
                                ))}
          </div>
        </div>

        {/* 5. GDGC Highlights Reel */}
        <div className="space-y-6 overflow-hidden">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <span className="block w-6 h-[2px] bg-[#4285F4] rounded-full" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
                Highlights
              </h2>
              <p className="text-sm text-neutral-500 dark:text-[#A1A8B3]">
                Little moments. Big memories.
              </p>
            </div>
          </div>

          <div className="highlights-window">
  <div className="highlights-track">
    {[...HIGHLIGHTS, ...HIGHLIGHTS].map((item, index) => (
      <div
        key={index}
        className={`highlight-card highlight-${item.size}`}
        aria-hidden={index >= HIGHLIGHTS.length}
      >
        {item.type === 'image' ? (
          <img
            src={item.src}
            alt={index < HIGHLIGHTS.length ? 'GDGC MSIT community highlight' : ''}
            loading="lazy"
          />
        ) : (
          <video
            src={item.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="GDGC MSIT event video"
          />
        )}
      </div>
    ))}
  </div>
</div>
        </div>

      </div>
    </section>
  );
}
