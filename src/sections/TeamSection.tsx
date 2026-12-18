import { useMemo, useState } from 'react';
import { MediaPlaceholder } from '../components/common/MediaPlaceholder';
import type { GoogleAccent, TeamMemberSlot, TeamTier } from '../types';

const TEAM_TIERS: Array<'All' | TeamTier> = [
  'All',
  'Core Team',
  'Junior Team',
  'Faculty & Mentors',
];

const TIER_ACCENT: Record<TeamTier, GoogleAccent> = {
  'Core Team': 'blue',
  'Junior Team': 'green',
  'Faculty & Mentors': 'yellow',
};

interface TeamSectionProps {
  team: TeamMemberSlot[];
}

export function TeamSection({ team }: TeamSectionProps) {
  const [selectedTier, setSelectedTier] = useState<'All' | TeamTier>('All');

  const filteredTeam = useMemo(() => {
    if (selectedTier === 'All') return team;
    return team.filter((member) => member.tier === selectedTier);
  }, [team, selectedTier]);

  return (
    <section
      id="team"
      className="py-20 lg:py-28 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0D1015]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-medium text-[#EA4335] tracking-wide">
              06 · Chapter Leadership & Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              Core team, junior coordinators, and campus mentors.
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            Structured across Core Team, Junior Team, and Faculty &amp; Community Mentors. Replace placeholder cards with actual MSIT Kolkata member names, roles, and verified portraits.
          </p>
        </div>

        {/* Tier Segmented Controls */}
        <div
          role="tablist"
          aria-label="Filter team members by tier"
          className="flex flex-wrap items-center gap-1.5 pb-2 mb-10 border-b border-neutral-200 dark:border-neutral-800"
        >
          {TEAM_TIERS.map((tier) => {
            const active = selectedTier === tier;
            return (
              <button
                key={tier}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTier(tier)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeam.map((member) => (
            <article
              key={member.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <MediaPlaceholder
                  label={member.role}
                  sublabel="Profile photo placeholder"
                  aspect="4/3"
                  variant="avatar"
                  accent={TIER_ACCENT[member.tier]}
                />

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-neutral-800 dark:text-neutral-200">
                      {member.tier}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{member.domain}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#4285F4]">{member.role}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-neutral-100 dark:border-neutral-800 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                {member.isPlaceholder ? 'Editable member slot · src/data/communityData.ts' : 'Verified chapter member'}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
