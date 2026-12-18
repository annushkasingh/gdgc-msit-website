import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { FAQ_DATA } from '../data/communityData';

const FAQ_ACCENT_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-24 lg:py-32 border-b border-neutral-200/80 dark:border-white/[0.08] bg-white dark:bg-[#17191E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Large Editorial Heading + Subtitle */}
          <Reveal className="lg:col-span-5 space-y-5 lg:sticky lg:top-28" yOffset={18}>
            <div aria-hidden="true" className="w-14 h-[3px] grid grid-cols-4 rounded-full overflow-hidden">
              <span className="bg-[#4285F4]" />
              <span className="bg-[#EA4335]" />
              <span className="bg-[#FBBC05]" />
              <span className="bg-[#34A853]" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-neutral-950 dark:text-white leading-[1.08] text-balance">
              Frequently Asked Questions
            </h2>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3] leading-relaxed max-w-md">
              Everything you need to know about joining, building, and growing with GDGC MSIT at Meghnad Saha Institute of Technology, Kolkata.
            </p>
          </Reveal>

          {/* Right Column: Editorial Accordion with Thin Separators & Small Coloured Accent Indicators */}
          <div className="lg:col-span-7 divide-y divide-neutral-200/80 dark:divide-white/[0.09] border-y border-neutral-200/80 dark:border-white/[0.09]">
            {FAQ_DATA.map((item, index) => {
              const isOpen = openId === item.id;
              const accentHex = FAQ_ACCENT_COLORS[index % FAQ_ACCENT_COLORS.length];

              return (
                <Reveal key={item.id} delay={index * 80} yOffset={14}>
                  <div>
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] rounded-md"
                      >
                        <span className="flex items-center gap-3.5 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-[2px] shrink-0 transition-transform duration-300 ${
                              isOpen ? 'scale-125' : 'opacity-70 group-hover:opacity-100'
                            }`}
                            style={{ backgroundColor: accentHex }}
                          />
                          <span className="font-display text-base sm:text-lg font-semibold text-neutral-950 dark:text-white group-hover:text-[#4285F4] transition-colors duration-200">
                            {item.question}
                          </span>
                        </span>

                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-300 ease-out ${
                            isOpen
                              ? 'rotate-180 text-[#4285F4]'
                              : 'text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-700 dark:group-hover:text-neutral-300'
                          }`}
                        />
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-5.5 pr-8 text-sm sm:text-base text-neutral-600 dark:text-[#B5BCC7] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
