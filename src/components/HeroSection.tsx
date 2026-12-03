import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Eye,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Tilt3DCard } from './Tilt3DCard';

const HERO_VIDEO_SRC = '/assets/hero-workstation.mp4';
const HERO_POSTER_SRC = '/assets/hero-workstation-poster.webp';

interface HeroSectionProps {
  paused3D: boolean;
  onTogglePause3D: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  paused3D,
  onTogglePause3D,
  onOpenResume,
}) => {
  const [istTime, setIstTime] = useState('');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Convert base64 data:video/mp4 URI (in standalone HTML bundle) into a native Blob URL for smooth 60fps playback
  const resolvedHeroVideoUrl = useMemo(() => {
    if (!HERO_VIDEO_SRC.startsWith('data:video/')) {
      return HERO_VIDEO_SRC;
    }
    try {
      const commaIdx = HERO_VIDEO_SRC.indexOf(',');
      const b64 = HERO_VIDEO_SRC.slice(commaIdx + 1);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: 'video/mp4' });
      return URL.createObjectURL(blob);
    } catch {
      return HERO_VIDEO_SRC;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (resolvedHeroVideoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(resolvedHeroVideoUrl);
      }
    };
  }, [resolvedHeroVideoUrl]);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.playbackRate = 1.0;
    if (paused3D) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [paused3D, resolvedHeroVideoUrl]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`IST ${formatted.toLowerCase()}`);
      } catch {
        setIstTime('IST GMT+5:30');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 16;
    const ny = (e.clientY / window.innerHeight - 0.5) * 12;
    setParallax({ x: nx, y: ny });
  };

  const mindsetCard = (
    <Tilt3DCard
      maxTilt={9}
      glareColor="rgba(167, 139, 250, 0.22)"
      className="glass-card mindset-card rounded-2xl px-4 py-3.5 max-w-[17.5rem] w-full space-y-1.5"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent"
      />
      <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-violet-300/85">
        // MINDSET
      </p>
      <p className="font-display text-sm sm:text-base font-semibold text-white leading-relaxed">
        Architect · Build · Deploy · Scale
      </p>
      <div className="pt-2 border-t border-violet-400/15 flex items-center justify-between gap-2 text-[11px] font-mono-tech text-slate-400">
        <span>AWS · GCP · Web</span>
        <span className="inline-flex items-center gap-1.5 text-emerald-400 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          3 Live Domains
        </span>
      </div>
    </Tilt3DCard>
  );

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 px-4 sm:px-8 overflow-x-clip z-10"
    >
      {/* FULL-BLEED CINEMATIC DEVELOPER WORKSTATION & EARTH GLOBE VIDEO — Smooth Cosine-Eased Alpha Dissolve (Zero Horizontal Cutoff) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-16 -z-10 overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, #000000 0%, #000000 70%, rgba(0,0,0,0.9) 76%, rgba(0,0,0,0.7) 82%, rgba(0,0,0,0.46) 87%, rgba(0,0,0,0.22) 92%, rgba(0,0,0,0.07) 96%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to bottom, #000000 0%, #000000 70%, rgba(0,0,0,0.9) 76%, rgba(0,0,0,0.7) 82%, rgba(0,0,0,0.46) 87%, rgba(0,0,0,0.22) 92%, rgba(0,0,0,0.07) 96%, rgba(0,0,0,0) 100%)',
        }}
      >
        <div
          style={{
            transform: `translate3d(${(-parallax.x * 0.5).toFixed(1)}px, ${(
              -parallax.y * 0.45
            ).toFixed(1)}px, 0) scale(1.015)`,
            transition: 'transform 0.25s ease-out',
          }}
          className="absolute inset-0"
        >
          <video
            ref={heroVideoRef}
            src={resolvedHeroVideoUrl}
            poster={HERO_POSTER_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-[68%_center] sm:object-center opacity-100"
          />
        </div>

        {/* Balanced Vignette: Readable left typography while keeping quote sign, monitor, Yash, hoodie & globe 100% vibrant */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,5,19,0.70) 0%, rgba(6,5,19,0.42) 25%, rgba(6,5,19,0.04) 42%, rgba(6,5,19,0) 54%)',
          }}
        />
        <div className="absolute -left-24 top-1/4 w-[32rem] h-[32rem] rounded-full bg-violet-700/12 blur-[130px]" />
      </div>

      {/* SEAMLESS EXECUTIVE THEME-FLOW GRADIENT BRIDGE: Melts Home Cosmic-Earth Palette Continuously into Projects Constellation Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-44 h-[22rem] -z-10 overflow-visible"
      >
        {/* Full-Width Velvety Multi-Stop Theme Veil Eliminating Any Section Break */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,5,19,0) 0%, rgba(13,10,36,0.42) 28%, rgba(19,13,52,0.76) 50%, rgba(14,10,40,0.44) 74%, rgba(6,5,19,0) 100%)',
          }}
        />
        {/* Soft Horizontal Color-Harmony Mesh: Carries Royal Violet (Left/Center) + Sapphire-Indigo Earth Glow (Right) Across the Transition */}
        <div
          className="absolute inset-x-0 top-6 bottom-6 blur-[90px] opacity-85"
          style={{
            background:
              'radial-gradient(ellipse 46% 55% at 78% 44%, rgba(67, 56, 202, 0.36) 0%, rgba(56, 189, 248, 0.14) 46%, rgba(6, 5, 19, 0) 78%), radial-gradient(ellipse 48% 55% at 28% 52%, rgba(109, 40, 217, 0.30) 0%, rgba(76, 29, 149, 0.14) 50%, rgba(6, 5, 19, 0) 80%)',
          }}
        />
      </div>

      {/* MAIN HERO CONTENT GRID */}
      <div className="max-w-7xl w-full mx-auto my-auto pt-6 sm:pt-10 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
        {/* LEFT COLUMN: Clean Hero Typography & Dual Glassy CTA Layout */}
        <div className="lg:col-span-7 space-y-6">
          {/* Spaced Monospace Eyebrow */}
          <p className="font-mono-tech text-xs sm:text-sm tracking-[0.28em] uppercase text-slate-400">
            // HELLO, I’M
          </p>

          {/* Massive Display Name + Two-Line Statement */}
          <div className="space-y-2.5">
            <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.2rem] font-bold tracking-[-0.03em] leading-[1.02]">
              <span className="text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.14)]">
                Yash{' '}
              </span>
              <span className="bg-gradient-to-r from-violet-200 via-violet-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(139,92,246,0.35)]">
                Jain
              </span>
            </h1>

            <h2 className="font-display text-2xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-tight leading-[1.16] text-white pt-1">
              I build cloud &amp; web solutions
              <span className="block">
                for a better{' '}
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-purple-300 bg-clip-text text-transparent">
                  tomorrow.
                </span>
              </span>
            </h2>
          </div>

          {/* Clean Bio Paragraph Tailored for HRs & CEOs */}
          <p className="text-sm sm:text-base leading-relaxed text-slate-300/95 max-w-md xl:max-w-[31rem]">
            A Cloud Computing &amp; Full-Stack developer (AWS &amp; Oracle Certified) who turns
            ideas into live production applications — built for business impact, usability, and
            scalable infrastructure.
          </p>

          {/* Clean Dual Primary Buttons Row: View My Work + Preview Resume */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="shimmer-sweep group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold btn-violet-glow"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="shimmer-sweep inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-medium btn-glass-outline cursor-pointer"
            >
              <Eye className="w-4 h-4 text-violet-300" />
              <span>Preview Resume</span>
            </button>
          </div>

          {/* Clean Social Glass Icons + Open to Opportunities Status */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-11 h-11 rounded-xl btn-glass-outline flex items-center justify-center text-slate-200 hover:text-white"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-11 h-11 rounded-xl btn-glass-outline flex items-center justify-center text-slate-200 hover:text-white"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (< lg only): In-flow "// MINDSET" card. On lg+ the card is anchored to the video scene below. */}
        <div className="lg:hidden flex justify-start">{mindsetCard}</div>
      </div>

      {/* SCENE-ANCHORED "// MINDSET" CARD (lg+): Lives in the same object-cover coordinate space as the hero video,
          so it always sits on the chair back — below the hoodie print and clear of the book stack — at every viewport size. */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 -bottom-16 z-10 overflow-hidden"
        style={{ containerType: 'size' }}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: 'max(100cqw, calc(100cqh * 16 / 9))',
            height: 'max(100cqh, calc(100cqw * 9 / 16))',
            transform: `translate(-50%, -50%) translate3d(${(-parallax.x * 0.5).toFixed(1)}px, ${(
              -parallax.y * 0.45
            ).toFixed(1)}px, 0) scale(1.015)`,
            transition: 'transform 0.25s ease-out',
          }}
        >
          <div
            className="absolute pointer-events-auto w-[17.5rem]"
            style={{
              // Right edge at ~86% of the frame: books start at ~89%, so they and their spine labels stay fully visible.
              // Clamped so the card never leaves the viewport on narrow/tall screens where the frame is cropped.
              right: 'max(13.8%, calc((100% - 100cqw) / 2 + 2rem))',
              top: 'min(60.5%, calc(50% + 50cqh - 4rem - 14rem))',
            }}
          >
            {mindsetCard}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR: 3-Column Symmetric Grid Guaranteeing Exact 50% Dead-Center Alignment for "Scroll to explore" */}
      <div className="max-w-7xl w-full mx-auto pt-4 flex items-center justify-between md:grid md:grid-cols-3 gap-4 relative z-20">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 md:justify-self-start">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-violet-400" />
            <span>Currently in Indore, India</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-violet-400/20 font-mono-tech text-[11px] text-slate-300">
            {istTime || 'IST'}
          </span>
        </div>

        <a
          href="#projects"
          className="hidden md:flex md:justify-self-center flex-col items-center gap-1.5 text-[11px] text-slate-300/90 hover:text-violet-200 transition-colors group"
        >
          <span className="w-5 h-8 rounded-full border border-violet-400/45 bg-violet-950/30 backdrop-blur-sm shadow-[0_0_18px_rgba(139,92,246,0.22)] flex items-start justify-center p-1 group-hover:border-violet-300/75 transition-colors">
            <span className="w-1 h-2 rounded-full bg-violet-300 animate-scroll-wheel" />
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase">
            Scroll to explore
          </span>
        </a>

        <div className="flex items-center gap-2 md:justify-self-end">
          <button
            type="button"
            onClick={onTogglePause3D}
            className="w-9 h-9 rounded-full bg-white/[0.04] border border-violet-400/25 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer transition-colors"
            title={paused3D ? 'Resume Background Motion' : 'Pause Background Motion'}
            aria-label={paused3D ? 'Resume Background Motion' : 'Pause Background Motion'}
          >
            {paused3D ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </section>
  );
};
