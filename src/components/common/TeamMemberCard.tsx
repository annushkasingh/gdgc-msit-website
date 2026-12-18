import { ArrowUpRight, User } from 'lucide-react';
import type { GoogleAccent, TeamMemberSlot } from '../../types';

const ACCENT_HEX: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

interface TeamMemberCardProps {
  member: TeamMemberSlot;
  accent?: GoogleAccent;
}

export function TeamMemberCard({ member, accent = 'blue' }: TeamMemberCardProps) {
  const accentColor = ACCENT_HEX[accent];

  return (
    <article className="group flex flex-col">
      {/* Editorial Portrait Frame with subtle charcoal depth */}
      <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-neutral-100 dark:bg-[#191C22] border border-neutral-200/80 dark:border-white/[0.09] transition-colors duration-300 group-hover:border-neutral-300 dark:group-hover:border-white/20">
        {member.imageUrl ? (
          <img
            src={member.imageUrl}
            alt={`${member.name} — ${member.role}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            role="img"
            aria-label={`Photograph placeholder for ${member.name}`}
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none transition-colors duration-300 group-hover:bg-neutral-200/40 dark:group-hover:bg-[#1E2229]"
          >
            <div
              className="w-12 h-12 rounded-full border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#121418] flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105"
              style={{ color: accentColor }}
            >
              <User className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-neutral-500 dark:text-[#9CA3AF]">
              Portrait Placeholder
            </span>
          </div>
        )}
      </div>

      {/* Open Editorial Member Metadata */}
      <div className="pt-4 flex items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white leading-snug">
            {member.name}
          </h3>
          <p className="text-sm font-medium" style={{ color: accentColor }}>
            {member.role}
          </p>
        </div>

        {member.profileUrl ? (
          <a
            href={member.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Profile link for ${member.name}`}
            className="w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-[#4285F4] hover:border-[#4285F4] transition-colors shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : (
          <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 shrink-0 pt-1">
            Profile slot
          </span>
        )}
      </div>
    </article>
  );
}
