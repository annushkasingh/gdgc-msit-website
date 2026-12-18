import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import gdgcLogo from "../../assets/images/logos/gdgcmsitlogo.png";
import gdgcLogoLight from "../../assets/images/logos/gdgcmsitlogo-light.png";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHomeClick = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isTeamsPage = location.pathname === '/teams';

  const navLinkClass =
    'relative py-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 hover:after:scale-x-100 after:bg-gradient-to-r after:from-[#4285F4] after:via-[#EA4335] after:to-[#34A853] after:transition-transform after:duration-200';

  return (
    <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Floating Rounded Container with Subtle Google Multicolour Gradient Outline */}
        <div className="rounded-2xl p-[1px] gdgc-gradient-ring shadow-lg shadow-black/[0.06] dark:shadow-black/45">
          <div className="rounded-[15px] bg-white/92 dark:bg-[#181B20]/92 backdrop-blur-xl h-14 sm:h-[60px] px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
            {/* Left: Dedicated Official GDGC MSIT Logo + Name */}
            <button
  type="button"
  onClick={handleHomeClick}
  aria-label="GDGC MSIT Home"
  className="flex items-center shrink-0"
>
  <img
  src={theme === 'dark' ? gdgcLogo : gdgcLogoLight}
  alt="GDGC MSIT Logo"
  className="h-10 w-auto object-contain"
/>
</button>

            {/* Right: Navigation Links + Theme Switch + Highlighted Join GDGC CTA */}
            <div className="flex items-center gap-5 lg:gap-7 shrink-0">
              <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
                <button type="button" onClick={handleHomeClick} className={navLinkClass}>
                  Home
                </button>

                <button
                  type="button"
                  onClick={() => handleSectionClick('about')}
                  className={navLinkClass}
                >
                  About
                </button>

                <Link
                  to="/teams"
                  onClick={() => setMobileOpen(false)}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-gradient-to-r after:from-[#4285F4] after:via-[#EA4335] after:to-[#34A853] after:transition-transform after:duration-200 ${
                    isTeamsPage
                      ? 'text-neutral-950 dark:text-white after:scale-x-100'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  Teams
                </Link>

                <button
                  type="button"
                  onClick={() => handleSectionClick('events')}
                  className={navLinkClass}
                >
                  Events
                </button>

                <button
                  type="button"
                  onClick={() => handleSectionClick('faq')}
                  className={navLinkClass}
                >
                  FAQs
                </button>
              </nav>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="w-9 h-9 rounded-xl border border-neutral-200/90 dark:border-white/10 bg-neutral-50 dark:bg-[#20242C] text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#272C36] active:scale-95 flex items-center justify-center transition-all duration-150 shrink-0"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                
{user ? (
  <>
    <Link
      to={isAdmin ? '/admin' : '/dashboard'}
      className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
    >
      {isAdmin ? 'Admin Console' : 'Member Dashboard'}
    </Link>
    {!isAdmin && (
      <Link
        to="/admin/login"
        className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-700 dark:text-neutral-200 hover:border-[#4285F4] hover:text-[#4285F4] transition-all duration-150 whitespace-nowrap shrink-0"
      >
        Admin Login
      </Link>
    )}
  </>
) : (
  <>
    <Link
      to="/register"
      className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl bg-[#4285F4] text-white hover:bg-[#3367D6] shadow-sm shadow-[#4285F4]/25 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
    >
      Join GDGC
    </Link>
    <Link
      to="/admin/login"
      className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-700 dark:text-neutral-200 hover:border-[#4285F4] hover:text-[#4285F4] transition-all duration-150 whitespace-nowrap shrink-0"
    >
      Admin Login
    </Link>
  </>
)}


                {/* Mobile Drawer Trigger */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileOpen}
                  className="md:hidden w-9 h-9 rounded-xl border border-neutral-200/90 dark:border-white/10 bg-neutral-50 dark:bg-[#20242C] text-neutral-800 dark:text-neutral-100 active:scale-95 flex items-center justify-center transition-all duration-150"
                >
                  {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Mobile Floating Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-2xl p-[1px] gdgc-gradient-ring shadow-xl shadow-black/25">
            <div className="rounded-[15px] bg-white/96 dark:bg-[#181B20]/96 backdrop-blur-xl px-4 py-5 space-y-4">
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleHomeClick}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionClick('about')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  About
                </button>
                <Link
                  to="/teams"
                  onClick={() => setMobileOpen(false)}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  Teams
                </Link>
                <button
                  type="button"
                  onClick={() => handleSectionClick('events')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  Events
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionClick('faq')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  FAQs
                </button>
              </nav>

              <div className="pt-3 border-t border-neutral-200 dark:border-white/10 flex flex-col gap-2.5">
                {user ? (
                  <Link
                    to={isAdmin ? '/admin' : '/dashboard'}
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2.5 text-sm font-semibold rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900"
                  >
                    {isAdmin ? 'Admin Console' : 'Member Dashboard'}
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#4285F4] text-white"
                    >
                      Join GDGC
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center px-4 py-2.5 text-sm font-medium rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-800 dark:text-neutral-200"
                    >
                      Member Sign In
                    </Link>
                    <Link
  to="/admin/login"
  onClick={() => setMobileOpen(false)}
  className="w-full text-center px-4 py-2.5 text-sm font-medium rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-800 dark:text-neutral-200"
>
  Admin Login
</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
