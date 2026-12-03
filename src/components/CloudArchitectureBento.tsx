import React from 'react';
import {
  Briefcase,
  Cloud,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

interface CorePillar {
  id: string;
  title: string;
  summary: string;
  tags: [string, string, string, string];
  icon: React.ComponentType<{ className?: string }>;
  iconStyle: string;
  topAccent: string;
}

const CORE_PILLARS: CorePillar[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web UI',
    summary:
      'Responsive, fast-loading interfaces built on core web standards, clean component structure, and modern styling.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    icon: Globe,
    iconStyle: 'bg-violet-500/15 border-violet-400/35 text-violet-300',
    topAccent: 'from-violet-400/80 via-purple-400/70 to-indigo-400/70',
  },
  {
    id: 'backend',
    title: 'Backend & Systems',
    summary:
      'Modular server-side logic, authentication workflows, role-based access control, and reliable API architecture.',
    tags: ['Python', 'Node.js', 'Express.js', 'REST APIs'],
    icon: Code2,
    iconStyle: 'bg-sky-500/15 border-sky-400/35 text-sky-300',
    topAccent: 'from-sky-400/80 via-indigo-400/70 to-violet-400/70',
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    summary:
      'Scalable cloud hosting, object storage, identity & network security, and containerized web deployments.',
    tags: ['AWS', 'Google Cloud', 'Docker', 'Git & GitHub'],
    icon: Cloud,
    iconStyle: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    topAccent: 'from-emerald-400/80 via-teal-400/70 to-violet-400/70',
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    summary:
      'Structured relational schemas, cloud document stores, and clear visual dashboards for business decisions.',
    tags: ['SQL', 'MongoDB', 'Supabase', 'Power BI'],
    icon: Database,
    iconStyle: 'bg-amber-500/15 border-amber-400/35 text-amber-300',
    topAccent: 'from-amber-400/80 via-violet-400/70 to-indigo-400/70',
  },
];

export const CloudArchitectureBento: React.FC = () => {
  return (
    <section id="architecture" className="scroll-mt-24 pt-18 pb-20 px-4 sm:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Centered Single-Line Executive Heading */}
        <div className="text-center space-y-2.5 max-w-5xl mx-auto">
          <h2 className="font-display text-2xl sm:text-[2.15rem] md:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12] lg:whitespace-nowrap">
            More Than{' '}
            <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Just a Developer.
            </span>
          </h2>
          <p className="text-xs sm:text-[13.5px] lg:text-[15px] text-slate-300/90 max-w-3xl mx-auto leading-relaxed lg:whitespace-nowrap">
            Combining cloud engineering discipline with full-stack product craft to ship dependable
            software for businesses and students.
          </p>
        </div>

        {/* ABOUT ME — EXECUTIVE GLASS PROFILE CARD */}
        <Tilt3DCard
          maxTilt={3}
          glareColor="rgba(167, 139, 250, 0.16)"
          className="glass-card rounded-3xl overflow-hidden border border-violet-400/28 bg-[#09071b]/88"
        >
          {/* Top Luminous Violet-Emerald Rim */}
          <div className="h-[2px] w-full bg-gradient-to-r from-violet-400/85 via-indigo-400/75 to-emerald-400/75" />

          <div className="p-6 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.16fr_1fr] gap-6 lg:gap-7 items-center relative z-10">
            {/* LEFT: Identity, Track Headline, Natural Bio & Working Principles (Zero Tech-Tag Duplication) */}
            <div className="space-y-4 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="relative shrink-0 self-start sm:self-center">
                  <div className="w-20 h-20 sm:w-[5.25rem] sm:h-[5.25rem] rounded-2xl overflow-hidden border-2 border-violet-400/55 shadow-[0_0_26px_rgba(139,92,246,0.38)]">
                    <img
                      src={PROFILE.avatar}
                      alt="Yash Jain — Cloud & Full-Stack Software Engineer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="font-display text-2xl sm:text-[1.6rem] font-bold text-white tracking-tight">
                      {PROFILE.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/14 border border-emerald-400/35 text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Seeking Internships</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-violet-400" />
                      <span>Indore, MP, India</span>
                    </span>
                  </div>

                  {/* 3-Pillar Resume Headline */}
                  <p className="text-xs sm:text-[13px] font-semibold text-violet-300 tracking-wide">
                    Cloud Computing &nbsp;·&nbsp; Web Development &nbsp;·&nbsp; Software Engineering
                  </p>
                </div>
              </div>

              {/* Crisp, Natural Bio Summary */}
              <div className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-200/92 pr-1">
                <p>
                  B.Tech Computer Science student (2024–2028) at{' '}
                  <strong className="text-white">Medicaps University, Indore</strong>, with
                  hands-on training in cloud infrastructure, full-stack web engineering, and
                  open-source contributions across <strong className="text-white">5+ repositories</strong>{' '}
                  during <strong className="text-violet-200">GSSoC 2025</strong>.
                </p>
                <p>
                  I enjoy turning real-world problems into clean, dependable web products — from
                  commercial client storefronts to cloud-hosted academic platforms built for
                  everyday student and business use.
                </p>
              </div>

              {/* Core Soft & Collaboration Strengths */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {['Problem Solving', 'Teamwork & Communication'].map((trait) => (
                  <span
                    key={trait}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-500/12 border border-violet-400/25 font-mono-tech text-[11px] text-violet-100"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-violet-300 shrink-0" />
                    <span>{trait}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT: High-Contrast, Single-Line 2×2 Profile Snapshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-2xl bg-[#0e0b24]/95 border border-violet-400/30 shadow-[0_10px_28px_rgba(3,2,14,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] flex flex-col justify-between gap-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold tracking-wider text-violet-300">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>EDUCATION</span>
                </div>
                <div className="font-display text-lg sm:text-[1.12rem] font-bold text-white leading-snug whitespace-nowrap">
                  8.09 / 10 CGPA
                </div>
                <div className="pt-1.5 border-t border-violet-400/15 text-[11.5px] font-medium tracking-[-0.01em] text-slate-200 leading-snug whitespace-nowrap">
                  B.Tech CSE ’28 · Medicaps
                </div>
              </div>

              <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-2xl bg-[#0e0b24]/95 border border-violet-400/30 shadow-[0_10px_28px_rgba(3,2,14,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] flex flex-col justify-between gap-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold tracking-wider text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>CERTIFICATIONS</span>
                </div>
                <div className="font-display text-lg sm:text-[1.12rem] font-bold text-white leading-snug whitespace-nowrap">
                  AWS &amp; Oracle
                </div>
                <div className="pt-1.5 border-t border-violet-400/15 text-[11.5px] font-medium tracking-[-0.01em] text-slate-200 leading-snug whitespace-nowrap">
                  Cloud Foundations Certified
                </div>
              </div>

              <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-2xl bg-[#0e0b24]/95 border border-violet-400/30 shadow-[0_10px_28px_rgba(3,2,14,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] flex flex-col justify-between gap-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold tracking-wider text-sky-300">
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>EXPERIENCE</span>
                </div>
                <div className="font-display text-lg sm:text-[1.12rem] font-bold text-white leading-snug whitespace-nowrap">
                  Cloud &amp; Open Source
                </div>
                <div className="pt-1.5 border-t border-violet-400/15 text-[11.5px] font-medium tracking-[-0.01em] text-slate-200 leading-snug whitespace-nowrap">
                  AWS Academy · GCP · GSSoC ’25
                </div>
              </div>

              <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-2xl bg-[#0e0b24]/95 border border-violet-400/30 shadow-[0_10px_28px_rgba(3,2,14,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] flex flex-col justify-between gap-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold tracking-wider text-amber-300">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span>OPEN TO ROLES</span>
                </div>
                <div className="font-display text-lg sm:text-[1.12rem] font-bold text-white leading-snug whitespace-nowrap">
                  Cloud &amp; Full-Stack
                </div>
                <div className="pt-1.5 border-t border-violet-400/15 text-[11.5px] font-medium tracking-[-0.01em] text-slate-200 leading-snug whitespace-nowrap">
                  Internships &amp; Freelance
                </div>
              </div>
            </div>
          </div>
        </Tilt3DCard>

        {/* 4-COLUMN CORE CAPABILITIES ROW — SYMMETRICAL 2×2 CHIPS, ZERO REPETITIONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Tilt3DCard
                key={pillar.id}
                maxTilt={4}
                glareColor="rgba(167, 139, 250, 0.16)"
                className="glass-card rounded-2xl overflow-hidden border border-violet-400/24 bg-[#0a081d]/88 flex flex-col justify-between"
              >
                <div className={`h-[2px] w-full bg-gradient-to-r ${pillar.topAccent}`} />

                <div className="p-5 flex flex-col justify-between gap-4 flex-1 relative z-10">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${pillar.iconStyle}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-base font-bold text-white tracking-tight leading-snug">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07]">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1.5 rounded-lg bg-[#130f2e]/90 border border-violet-400/24 text-[11.5px] font-medium text-violet-100/95 text-center whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
