import { Link } from 'react-router-dom';
import footerLogo from '../../assets/images/logos/footer.0.png';
import { SITE_CONFIG, SOCIAL_LINKS, type SocialLinkItem } from '../../data/siteConfig';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" className="fill-current stroke-none" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="border-t border-neutral-200/80 dark:border-white/[0.08] bg-[#F7F8FA] dark:bg-[#101216] text-neutral-700 dark:text-neutral-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <img
  src={footerLogo}
  alt="GDGC MSIT Logo"
  className="h-14 w-auto object-contain"
/>
            <p className="text-xs text-neutral-500 dark:text-[#9CA3AF]">
              {SITE_CONFIG.institutionName} · {SITE_CONFIG.locationLabel}
            </p>
          </div>

          <div className="flex items-center gap-3" aria-label="Official GDGC MSIT social media links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} — ${social.handle}`}
                title={social.handle}
                data-placeholder-link={!social.isConfigured ? 'true' : undefined}
                className="w-10 h-10 rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#191C22] text-neutral-600 dark:text-neutral-300 hover:text-[#4285F4] hover:border-[#4285F4] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-[#9CA3AF]">
          <p>
            © {new Date().getFullYear()} GDGC MSIT · Meghnad Saha Institute of Technology, Kolkata.
          </p>

          
<div className="flex flex-wrap items-center gap-5">
  <Link to="/teams" className="hover:text-[#4285F4] transition-colors">
    Teams
  </Link>
  <Link to="/register" className="hover:text-[#4285F4] transition-colors">
    Join GDGC
  </Link>
</div>

        </div>
      </div>
    </footer>
  );
}
