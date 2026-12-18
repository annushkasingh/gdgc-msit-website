import { ImageIcon, User } from 'lucide-react';
import type { GoogleAccent } from '../../types';

interface MediaPlaceholderProps {
  label: string;
  sublabel?: string;
  aspect?: '16/9' | '4/3' | '1/1';
  variant?: 'event' | 'project' | 'avatar';
  accent?: GoogleAccent;
}

const ACCENT_LINES: Record<GoogleAccent, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

export function MediaPlaceholder({
  label,
  sublabel = 'Replace with verified asset',
  aspect = '16/9',
  variant = 'event',
  accent = 'blue',
}: MediaPlaceholderProps) {
  const aspectClass =
    aspect === '16/9'
      ? 'aspect-video'
      : aspect === '4/3'
        ? 'aspect-[4/3]'
        : 'aspect-square';

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} w-full bg-neutral-100 dark:bg-[#181E27] border border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center p-5 text-center select-none`}
      role="img"
      aria-label={label}
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 dark:opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Minimal 4-color top architectural rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] grid grid-cols-4"
      >
        <span style={{ backgroundColor: '#4285F4' }} />
        <span style={{ backgroundColor: '#EA4335' }} />
        <span style={{ backgroundColor: '#FBBC05' }} />
        <span style={{ backgroundColor: '#34A853' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-2 max-w-[260px]">
        <div
          className="w-10 h-10 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#12161D] flex items-center justify-center"
          style={{ color: ACCENT_LINES[accent] }}
        >
          {variant === 'avatar' ? (
            <User className="w-5 h-5" />
          ) : (
            <ImageIcon className="w-5 h-5" />
          )}
        </div>
        <p className="text-xs font-medium text-neutral-700 dark:text-neutral-200">
          {label}
        </p>
        <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          {sublabel}
        </p>
      </div>
    </div>
  );
}
