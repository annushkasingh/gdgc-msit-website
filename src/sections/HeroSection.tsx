import { ArrowRight, Cloud, Code2, Cpu, Layers, Smartphone, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function HeroSection() {
  const { user, isAdmin } = useAuth();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200/80 dark:border-white/[0.08] bg-[#F7F8FA] dark:bg-[#121316]"
    >
      {/* Subtle layered charcoal / studio ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(66, 133, 244, 0.08), transparent 72%), radial-gradient(ellipse 46% 40% at 18% 78%, rgba(52, 168, 83, 0.05), transparent 70%), radial-gradient(ellipse 44% 38% at 84% 24%, rgba(234, 67, 53, 0.05), transparent 70%)',
        }}
      />

      {/* Subtle curved multicolour flowing vector ribbons framing the hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-80 dark:opacity-75"
      >
        {/* Google Blue sweeping upper-left to lower-right outer curve */}
        <path
          d="M -120 210 C 160 60, 420 50, 620 120 C 900 220, 1120 60, 1560 190"
          stroke="#4285F4"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Google Red sweeping bottom-left arc */}
        <path
          d="M -100 620 C 180 740, 440 700, 640 580 C 860 448, 1140 710, 1540 590"
          stroke="#EA4335"
          strokeOpacity="0.24"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Google Yellow delicate counter-curve */}
        <path
          d="M -80 430 C 140 280, 320 640, 560 660 C 850 684, 1110 210, 1520 380"
          stroke="#FBBC05"
          strokeOpacity="0.2"
          strokeWidth="1.25"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        {/* Google Green secondary framing line */}
        <path
          d="M 110 -40 C 260 220, 60 540, 320 790"
          stroke="#34A853"
          strokeOpacity="0.22"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M 1340 -20 C 1180 260, 1380 540, 1120 820"
          stroke="#4285F4"
          strokeOpacity="0.2"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating technology logo tiles framing the edges without obstructing central typography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto">
        {/* Top-left tile: Code */}
        <div className="hidden md:flex absolute left-6 lg:left-12 xl:left-16 top-16 lg:top-20 hero-float-a">
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#4285F4]/55 via-white/10 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-13 h-13 lg:w-15 lg:h-15 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#4285F4]">
              <Code2 className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>

        {/* Mid-left tile (XL+ only for generous text clearance): Cloud */}
        <div className="hidden xl:flex absolute left-[11%] top-[47%] hero-float-b">
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#EA4335]/50 via-white/10 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-14 h-14 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#EA4335]">
              <Cloud className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>

        {/* Bottom-left tile: Terminal */}
        <div className="hidden md:flex absolute left-8 lg:left-16 xl:left-24 bottom-16 lg:bottom-20 hero-float-b">
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#34A853]/55 via-white/10 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-13 h-13 lg:w-15 lg:h-15 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#34A853]">
              <Terminal className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>

        {/* Top-right tile: Layers / Architecture */}
        <div className="hidden md:flex absolute right-6 lg:right-12 xl:right-16 top-18 lg:top-24 hero-float-b">
          <div className="rounded-2xl p-[1px] bg-gradient-to-bl from-[#FBBC05]/55 via-white/10 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-13 h-13 lg:w-15 lg:h-15 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#FBBC05]">
              <Layers className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>

        {/* Mid-right tile (XL+ only for generous text clearance): AI / Compute */}
        <div className="hidden xl:flex absolute right-[11%] top-[46%] hero-float-a">
          <div className="rounded-2xl p-[1px] bg-gradient-to-bl from-[#4285F4]/50 via-[#34A853]/25 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-14 h-14 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#4285F4]">
              <Cpu className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>

        {/* Bottom-right tile: Mobile */}
        <div className="hidden md:flex absolute right-8 lg:right-16 xl:right-24 bottom-16 lg:bottom-20 hero-float-a">
          <div className="rounded-2xl p-[1px] bg-gradient-to-bl from-[#EA4335]/50 via-[#FBBC05]/25 to-transparent shadow-lg shadow-black/[0.06] dark:shadow-black/40">
            <div className="w-13 h-13 lg:w-15 lg:h-15 rounded-[15px] bg-white/92 dark:bg-[#191C22]/92 backdrop-blur-md flex items-center justify-center text-[#EA4335]">
              <Smartphone className="w-6 h-6" strokeWidth={1.8} />
            </div>
          </div>
        </div>
      </div>

      {/* Central Focal Typography & Primary Action */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-5.5rem)] flex flex-col items-center justify-center text-center py-24 lg:py-32">
        <div className="space-y-9 max-w-3xl mx-auto">
          {/* Signature 4-color architectural hairline detail */}
          <div
            aria-hidden="true"
            className="hero-spectrum-in w-28 h-[3px] grid grid-cols-4 mx-auto rounded-full overflow-hidden"
          >
            <span className="bg-[#4285F4]" />
            <span className="bg-[#EA4335]" />
            <span className="bg-[#FBBC05]" />
            <span className="bg-[#34A853]" />
          </div>

          <div className="space-y-6">
            <h1
  className="hero-rise-1 title-float-hover font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-balance"
  style={{ fontSize: 'clamp(3.6rem, 10.5vw, 7.6rem)' }}
>
  <span>
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">D</span>
    <span className="text-[#FBBC05]">G</span>
    <span className="text-[#34A853]">C</span>
  </span>
  {' '}
  <span className="text-white">MSIT</span>
</h1>

            <p className="hero-rise-2 text-lg sm:text-xl lg:text-2xl text-neutral-600 dark:text-[#A8B0BC] leading-relaxed max-w-xl mx-auto font-normal">
              Join a community of learners, coders and innovators.
            </p>
          </div>

          <div className="hero-rise-3 pt-2">
            <div className="inline-flex rounded-xl p-[1px] gdgc-gradient-ring shadow-lg shadow-[#4285F4]/15">
              <Link
                to={user ? (isAdmin ? '/admin' : '/dashboard') : '/register'}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-[11px] bg-[#4285F4] hover:bg-[#3367D6] text-white text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              >
                <span>Join GDGC</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
