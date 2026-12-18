
import { Link } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { TeamMemberCard } from '../components/common/TeamMemberCard';
import { INITIAL_TEAM_DATA } from '../data/communityData';

const DOMAINS = [
  { name: 'AI/ML', accent: 'blue' as const, description: 'Exploring artificial intelligence and machine learning.' },
  { name: 'UI/UX', accent: 'red' as const, description: 'Designing thoughtful and intuitive digital experiences.' },
  { name: 'Cloud', accent: 'yellow' as const, description: 'Building and learning with cloud technologies.' },
  { name: 'Web & App', accent: 'green' as const, description: 'Creating applications and experiences for the web and mobile.' },
  { name: 'Management', accent: 'blue' as const, description: 'Bringing people, plans and community initiatives together.' },
  { name: 'Creative Media & PR', accent: 'red' as const, description: 'Telling our stories through creativity and communication.' },
  { name: 'Competitive Programming', accent: 'green' as const, description: 'Sharpening problem-solving skills through code.' },
];

export function TeamsPage() {
  const organisers = INITIAL_TEAM_DATA.filter(
    (member) => member.tier === 'Organisers',
  );

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#121316] py-14 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

        {/* PAGE HEADER */}
        <Reveal className="space-y-6 pb-12 border-b border-neutral-200/80 dark:border-white/[0.08]" yOffset={16}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-[#A1A8B3] hover:text-[#4285F4] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="space-y-4 max-w-3xl">
            <div aria-hidden="true" className="w-16 h-[3px] grid grid-cols-4 rounded-full overflow-hidden">
              <span className="bg-[#4285F4]" />
              <span className="bg-[#EA4335]" />
              <span className="bg-[#FBBC05]" />
              <span className="bg-[#34A853]" />
            </div>

            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#4285F4]">
              The People Behind The Community
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Meet Our Team<span className="text-[#4285F4]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-[#B5BCC7] leading-relaxed max-w-2xl">
              A community of curious minds, creative thinkers and problem solvers building, learning and growing together at GDGC MSIT.
            </p>
          </div>
        </Reveal>

        {/* ORGANISERS */}
        <section aria-labelledby="organisers-heading" className="space-y-10">
          <Reveal className="space-y-3" yOffset={16}>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#4285F4]">
              Guiding The Chapter
            </p>
            <h2
              id="organisers-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white"
            >
              The Organisers
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3] max-w-2xl">
              Meet the people bringing the GDGC MSIT community together.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {organisers.map((member, index) => (
              <Reveal key={member.id} delay={index * 100} yOffset={20}>
                <TeamMemberCard
                  member={member}
                  accent={(['blue', 'red', 'yellow'] as const)[index % 3]}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* DOMAINS */}
        <section aria-labelledby="domains-heading" className="space-y-12 pt-16 border-t border-neutral-200/80 dark:border-white/[0.08]">
          <Reveal className="space-y-3" yOffset={16}>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#34A853]">
              Find Your Space
            </p>
            <h2
              id="domains-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white"
            >
              Explore Our Domains
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A1A8B3] max-w-2xl">
              Seven domains, different skill sets, and one community driven by curiosity and collaboration.
            </p>
          </Reveal>

          <div className="space-y-16">
            {DOMAINS.map((domain, domainIndex) => {
              const members = INITIAL_TEAM_DATA.filter(
                (member) =>
                  member.tier === 'Domain' &&
                  member.domain === domain.name,
              );

              return (
                <section
                  key={domain.name}
                  aria-labelledby={`domain-${domainIndex}`}
                  className="space-y-7"
                >
                  <Reveal yOffset={16} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: {
                              blue: '#4285F4',
                              red: '#EA4335',
                              yellow: '#FBBC05',
                              green: '#34A853',
                            }[domain.accent],
                          }}
                        />
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                          Domain {String(domainIndex + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3
                        id={`domain-${domainIndex}`}
                        className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
                      >
                        {domain.name}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-[#A1A8B3]">
                        {domain.description}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      <Users className="w-4 h-4" />
                      {members.length} member slots
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {members.map((member, index) => (
                      <Reveal
                        key={member.id}
                        delay={index * 70}
                        yOffset={18}
                        scaleFrom={0.985}
                      >
                        <TeamMemberCard
                          member={member}
                          accent={domain.accent}
                        />
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}
