import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 group select-none">
      {/* Bespoke 3D Cosmic Prism 'YJ' Architectural Monogram */}
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center shrink-0">
        {/* Ambient outer violet-indigo aura */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-violet-600/45 via-fuchsia-500/25 to-indigo-400/40 blur-md opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />

        {/* Multi-stop gradient border shell */}
        <div className="relative w-full h-full rounded-[14px] p-[1.2px] bg-gradient-to-br from-violet-300/90 via-violet-600/70 to-indigo-500/80 shadow-[0_6px_24px_rgba(124,58,237,0.45)] group-hover:scale-[1.04] transition-transform duration-300">
          {/* Deep obsidian glass core */}
          <div className="relative w-full h-full rounded-[12.8px] bg-[#080614] overflow-hidden flex items-center justify-center">
            {/* Top glass specular highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-violet-300/18 to-transparent pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-violet-500/30 blur-md pointer-events-none" />

            {/* Custom Interlocking Geometric YJ Vector Mark */}
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 sm:w-[30px] sm:h-[30px] relative z-10"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="yj-y-grad" x1="6" y1="7" x2="24" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#EDE9FE" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <linearGradient id="yj-j-grad" x1="20" y1="8" x2="33" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#C4B5FD" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>

              {/* Subtle tech corner brackets */}
              <path
                d="M7.5 11V7.5H11M32.5 29V32.5H29"
                stroke="rgba(167,139,250,0.42)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Sculpted 'Y' Left & Right Upper Wings + Stem */}
              <path
                d="M8.5 10.5L16.2 20.2V29.5"
                stroke="url(#yj-y-grad)"
                strokeWidth="3.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23.5 10.5L16.2 20.2"
                stroke="url(#yj-y-grad)"
                strokeWidth="3.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interlocking Sweeping 'J' Hook */}
              <path
                d="M24.5 10.5H30.2M27.8 10.5V24.2C27.8 28.4 25.1 31 21.2 31C19.3 31 17.8 30.3 16.8 29.2"
                stroke="url(#yj-j-grad)"
                strokeWidth="3.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Glowing Cloud/Node Apex Spark */}
              <circle cx="32.2" cy="10.5" r="1.9" fill="#C4B5FD" />
            </svg>
          </div>
        </div>
      </div>

      {/* Enhanced Executive Developer Wordmark */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display font-bold text-lg sm:text-[1.3rem] tracking-[-0.025em] text-white drop-shadow-[0_0_14px_rgba(255,255,255,0.18)]">
            Yash
          </span>
          <span className="font-display font-bold text-lg sm:text-[1.3rem] tracking-[-0.025em] bg-gradient-to-r from-violet-200 via-violet-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(139,92,246,0.42)]">
            Jain
          </span>
        </div>

        {!compact && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]" />
            <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.22em] text-slate-400 group-hover:text-violet-200/90 transition-colors">
              Cloud · Full-Stack
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
