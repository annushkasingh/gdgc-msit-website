import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'navbar' | 'footer';
  className?: string;
}

/**
 * Dedicated GDGC MSIT Logo Component.
 * Kept isolated from the rest of the UI so you can swap the placeholder
 * block below with your official SVG or transparent PNG (<img src="/logo.png" ... />).
 */
export function Logo({ variant = 'navbar', className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] rounded-md ${className}`}
      aria-label="GDGC MSIT Home"
    >
      {/* REPLACEABLE OFFICIAL LOGO SLOT: Replace this span with your official <img /> or <svg /> */}
      <span
        data-logo-placeholder="true"
        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dashed border-neutral-400 dark:border-neutral-600 bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono font-semibold text-neutral-600 dark:text-neutral-300 tracking-tight shrink-0"
        title="Replace with official GDGC MSIT SVG or PNG logo"
      >
        LOGO
      </span>

      <span className="font-display font-bold tracking-tight text-neutral-900 dark:text-neutral-100 text-base sm:text-lg leading-none">
        GDGC MSIT
      </span>

      {variant === 'footer' && (
        <span className="sr-only">Google Developer Groups on Campus — MSIT</span>
      )}
    </Link>
  );
}
