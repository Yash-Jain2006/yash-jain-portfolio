import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Cloud,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, type FlagshipProject } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { GithubIcon } from './BrandIcons';

interface ProjectsShowcaseProps {
  onSelectCaseStudy: (project: FlagshipProject) => void;
}

type ProjectTrack = 'Client & Live' | 'Cloud & SaaS' | 'Hackathons';
type FilterId = 'Featured' | 'All Projects' | ProjectTrack;

interface SyntheticPreview {
  eyebrow: string;
  headline: string;
  accentIcon: 'db' | 'users' | 'cloud' | 'edu' | 'ai' | 'gamified';
  stats: { k: string; v: string }[];
}

interface UnifiedShowcaseCard {
  id: string;
  title: string;
  categoryPill: string;
  dateBadge: string;
  /** ISO date string (YYYY-MM-DD) for deterministic latest-to-oldest release sorting */
  releaseSortDate: string;
  /** 1..4 explicit display order when the "Featured" tab is active */
  featuredOrder?: 1 | 2 | 3 | 4;
  track: ProjectTrack;
  browserUrl: string;
  image?: string;
  syntheticPreview?: SyntheticPreview;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyProject?: FlagshipProject;
  hoverCtaLabel: string;
}

const ALL_CARDS: UnifiedShowcaseCard[] = [
  /* 1. Latest Release: Nov 2026 — Featured #2 */
  {
    id: 'shantinath',
    title: 'Shantinath Traders',
    categoryPill: 'Retail Commerce',
    dateBadge: 'NOV 2026',
    releaseSortDate: '2026-11-08',
    featuredOrder: 2,
    track: 'Client & Live',
    browserUrl: 'https://shop-omega-ecru.vercel.app',
    image: '/assets/shantinath.webp',
    description:
      'Digital tools, paints & hardware storefront built for a 70-year Jhansi retail client (500+ genuine branded items) with an Admin portal, mobile-first UX, and direct WhatsApp quote conversion.',
    tags: ['React 19', 'Vite', 'WhatsApp CTA', 'Vercel CDN'],
    liveUrl: 'https://shop-omega-ecru.vercel.app',
    githubUrl: 'https://github.com/Yash-Jain2006/Shantinath-Traders',
    caseStudyProject: FLAGSHIP_PROJECTS.find((p) => p.id === 'shantinath'),
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 2. Release: Oct 29, 2026 */
  {
    id: 'booknest',
    title: 'BookNest',
    categoryPill: 'Full-Stack Web',
    dateBadge: 'OCT 2026',
    releaseSortDate: '2026-10-29',
    track: 'Cloud & SaaS',
    browserUrl: 'https://booknestlms.netlify.app',
    syntheticPreview: {
      eyebrow: 'ATOMIC LIBRARY ENGINE · PL/PGSQL',
      headline: 'Zero-Race-Condition Book Reservations & 48h FIFO Waitlist',
      accentIcon: 'db',
      stats: [
        { k: 'Concurrency', v: 'Atomic Lock' },
        { k: 'Queue Engine', v: '48h FIFO' },
        { k: 'Database', v: 'Supabase SQL' },
      ],
    },
    description:
      'Institutional library platform in React.js, Node/Express, and Supabase PL/pgSQL featuring ISBN multi-search, shelf-level copy tracking, atomic reservation locks, and automated FIFO queues.',
    tags: ['React.js', 'Node.js', 'Express', 'Supabase', 'PL/pgSQL'],
    liveUrl: 'https://booknestlms.netlify.app/',
    githubUrl: 'https://github.com/Yash-Jain2006/BookNest',
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 3. Release: Oct 25, 2026 */
  {
    id: 'staffsync',
    title: 'StaffSync',
    categoryPill: 'Enterprise MERN',
    dateBadge: 'OCT 2026',
    releaseSortDate: '2026-10-25',
    track: 'Cloud & SaaS',
    browserUrl: 'github.com/Yash-Jain2006/StaffSync',
    syntheticPreview: {
      eyebrow: 'WORKFORCE SAAS · MONGODB ATLAS',
      headline: 'Role-Scoped Attendance, Leave & Payroll Operations Suite',
      accentIcon: 'users',
      stats: [
        { k: 'Auth Layer', v: 'JWT RBAC' },
        { k: 'Stack', v: 'MERN + Vite 5' },
        { k: 'Analytics', v: 'Live KPIs' },
      ],
    },
    description:
      'Full-stack MERN human-resource platform featuring JWT role-based access control, employee lifecycle records, attendance tracking, leave approval workflows, and live HR dashboards.',
    tags: ['MongoDB Atlas', 'Express', 'React 18', 'Node.js', 'JWT'],
    githubUrl: 'https://github.com/Yash-Jain2006/StaffSync',
    hoverCtaLabel: 'EXPLORE REPOSITORY',
  },

  /* 4. Release: Aug – Sep 2026 — Featured #4 */
  {
    id: 'rakshasutra',
    title: 'Raksha Sutra',
    categoryPill: 'Civic Safety PWA',
    dateBadge: 'SEP 2026',
    releaseSortDate: '2026-09-15',
    featuredOrder: 4,
    track: 'Client & Live',
    browserUrl: 'https://rakshasutra.in',
    image: '/assets/rakshasutra-card.webp',
    description:
      'Installable personal-safety Progressive Web App with 1-tap emergency SOS alerts, live GPS journey sharing, safe-zone discovery, and hyperlocal community Rakshak responder dispatch.',
    tags: ['Mobile PWA', '1-Tap SOS', 'Live GPS', 'WCAG A11y'],
    liveUrl: 'https://rakshasutra.in',
    caseStudyProject: FLAGSHIP_PROJECTS.find((p) => p.id === 'rakshasutra'),
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 5. Release: Jul 2026 — Featured #3 */
  {
    id: 'anteena',
    title: 'Anteena Eximp',
    categoryPill: 'Client B2B Web',
    dateBadge: 'JUL 2026',
    releaseSortDate: '2026-07-25',
    featuredOrder: 3,
    track: 'Client & Live',
    browserUrl: 'https://anteenaeximp.com',
    image: '/assets/anteena.webp',
    description:
      'Commercial B2B export showcase delivered end-to-end for an Indian agro-commodity exporter, converting international bulk buyers into verified WhatsApp & RFQ trade inquiries.',
    tags: ['Client Delivery', 'B2B RFQ', 'Technical SEO', 'SSL Edge'],
    liveUrl: 'https://anteenaeximp.com',
    caseStudyProject: FLAGSHIP_PROJECTS.find((p) => p.id === 'anteena'),
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 6. Release: May 12, 2026 */
  {
    id: 'etherea',
    title: 'Etherea E-Commerce',
    categoryPill: 'Cloud & DevOps',
    dateBadge: 'MAY 2026',
    releaseSortDate: '2026-05-12',
    track: 'Cloud & SaaS',
    browserUrl: 'github.com/Yash-Jain2006/Etherea-Scalable-E-Commerce-Platform',
    syntheticPreview: {
      eyebrow: 'AWS CLOUD · DOCKER MICROSERVICES',
      headline: 'Auto-Scaling Cloud Storefront Built for Flash-Sale Spikes',
      accentIcon: 'cloud',
      stats: [
        { k: 'Infra', v: 'AWS Cloud' },
        { k: 'Runtime', v: 'Dockerized' },
        { k: 'Scaling', v: 'Elastic ASG' },
      ],
    },
    description:
      'Cloud-native e-commerce architecture engineered on AWS with Dockerized services, real-time caching, elastic auto-scaling groups, cart/checkout pipelines, and admin inventory controls.',
    tags: ['AWS Cloud', 'Docker', 'Python', 'Auto-Scaling', 'CI/CD'],
    githubUrl: 'https://github.com/Yash-Jain2006/Etherea-Scalable-E-Commerce-Platform',
    hoverCtaLabel: 'EXPLORE REPOSITORY',
  },

  /* 7. Release: May 10, 2026 */
  {
    id: 'educloud',
    title: 'EduCloud LMS',
    categoryPill: 'AWS Cloud SaaS',
    dateBadge: 'MAY 2026',
    releaseSortDate: '2026-05-10',
    track: 'Cloud & SaaS',
    browserUrl: 'github.com/Yash-Jain2006/cloud-student-management-system',
    syntheticPreview: {
      eyebrow: 'CLOUD STUDENT MANAGEMENT · AWS S3',
      headline: 'Multi-Role Academic Portal with Automated Cloud Storage',
      accentIcon: 'edu',
      stats: [
        { k: 'Roles', v: 'Admin · Faculty' },
        { k: 'Storage', v: 'AWS S3 Cloud' },
        { k: 'Backend', v: 'Python Web' },
      ],
    },
    description:
      'Cloud-hosted institutional academic SaaS unifying student enrollment, attendance analytics, grading workflows, role-based dashboards, and AWS S3 document management.',
    tags: ['AWS Cloud', 'Python', 'RBAC', 'S3 Storage', 'REST API'],
    githubUrl: 'https://github.com/Yash-Jain2006/cloud-student-management-system',
    hoverCtaLabel: 'EXPLORE REPOSITORY',
  },

  /* 8. Initial Release: Jan 2026 (Jan 2026 – Present) — Featured #1 */
  {
    id: 'skilmatrix',
    title: 'SKiL MATRiX',
    categoryPill: 'Cloud EdTech',
    dateBadge: 'JAN 2026',
    releaseSortDate: '2026-01-15',
    featuredOrder: 1,
    track: 'Client & Live',
    browserUrl: 'https://skilmatrix.site',
    image: '/assets/skilmatrix.jpg',
    description:
      'Production multi-university academic cloud ecosystem (Jan 2026 – Present) serving PYQs, notes, an interactive Coding Practice Arena, AI study assistant, and automated AWS S3 delivery.',
    tags: ['AWS EC2 & S3', 'Full-Stack', 'AI Study Hub', 'CDN + SSL'],
    liveUrl: 'https://skilmatrix.site',
    caseStudyProject: FLAGSHIP_PROJECTS.find((p) => p.id === 'skilmatrix'),
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 9. Release: Sep 2025 (Smart India Hackathon) */
  {
    id: 'paryakim',
    title: 'ParyaKIM',
    categoryPill: 'SIH Hackathon',
    dateBadge: 'SEP 2025',
    releaseSortDate: '2025-09-20',
    track: 'Hackathons',
    browserUrl: 'https://paryakim.vercel.app',
    image: '/assets/paryakim.webp',
    description:
      'Smart India Hackathon cultural-tourism platform digitizing 200+ Sikkim monasteries with interactive 3D/AR heritage discovery, multilingual storytelling, and AI-guided spiritual itineraries.',
    tags: ['SIH Build', '360° AR Tours', 'AI Guide', 'Vercel'],
    liveUrl: 'https://paryakim.vercel.app',
    githubUrl: 'https://github.com/Yash-Jain2006/ParyaKIM-Sikkim-Monastery-Tourism-SIH',
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 10. Release: Sep 19, 2025 */
  {
    id: 'artisyn',
    title: 'Artisyn',
    categoryPill: 'Gen AI Hackathon',
    dateBadge: 'SEP 2025',
    releaseSortDate: '2025-09-19',
    track: 'Hackathons',
    browserUrl: 'https://yash-jain2006.github.io/Artisyn',
    syntheticPreview: {
      eyebrow: 'GEN AI EXCHANGE · ARTISAN COMMERCE',
      headline: 'AI Product Photo Enhancer & Geo-Mapped Local Craft Discovery',
      accentIcon: 'ai',
      stats: [
        { k: 'AI Studio', v: '1-Click Enhance' },
        { k: 'Discovery', v: 'Maps Locator' },
        { k: 'Backend', v: 'Python + JS' },
      ],
    },
    description:
      'Built for the Gen AI Exchange Hackathon to connect local artisans with buyers via one-click AI product photo enhancement, interactive Google Maps craft locator, and artisan stories.',
    tags: ['Gen AI', 'Python', 'Google Maps API', 'JavaScript'],
    liveUrl: 'https://yash-jain2006.github.io/Artisyn/',
    githubUrl: 'https://github.com/Yash-Jain2006/Artisyn',
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },

  /* 11. Oldest Release: Feb 16, 2025 */
  {
    id: 'skillvalley',
    title: 'SkillValley',
    categoryPill: 'EdTech Hackathon',
    dateBadge: 'FEB 2025',
    releaseSortDate: '2025-02-16',
    track: 'Hackathons',
    browserUrl: 'https://yash-jain2006.github.io/SkillValley',
    syntheticPreview: {
      eyebrow: 'GAMIFIED CAREER ROADMAP · TIERS 0–8',
      headline: '9-Tier Coding, DSA & Soft-Skills Progression with ANAY AI Mentor',
      accentIcon: 'gamified',
      stats: [
        { k: 'Curriculum', v: 'Tiers 0 → 8' },
        { k: 'Assistant', v: 'ANAY AI Chat' },
        { k: 'Rewards', v: 'Badges & Certs' },
      ],
    },
    description:
      'Gamified 9-tier learning platform guiding students from Python fundamentals and DSA to industry internships with interactive ANAY AI chat mentoring, level badges, and completion certificates.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'AI Chatbot', 'Gamified UX'],
    liveUrl: 'https://yash-jain2006.github.io/SkillValley/',
    githubUrl: 'https://github.com/Yash-Jain2006/SkillValley',
    hoverCtaLabel: 'VIEW LIVE PROJECT',
  },
];

interface FilterTabMeta {
  id: FilterId;
  label: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}

const FILTER_TABS: FilterTabMeta[] = [
  {
    id: 'Featured',
    label: 'Featured',
    count: ALL_CARDS.filter((c) => c.featuredOrder !== undefined).length,
    icon: Sparkles,
  },
  {
    id: 'All Projects',
    label: 'All Projects',
    count: ALL_CARDS.length,
    icon: LayoutGrid,
  },
  {
    id: 'Client & Live',
    label: 'Client & Live',
    count: ALL_CARDS.filter((c) => c.track === 'Client & Live').length,
    icon: Globe,
  },
  {
    id: 'Cloud & SaaS',
    label: 'Cloud & SaaS',
    count: ALL_CARDS.filter((c) => c.track === 'Cloud & SaaS').length,
    icon: Cloud,
  },
  {
    id: 'Hackathons',
    label: 'Hackathons',
    count: ALL_CARDS.filter((c) => c.track === 'Hackathons').length,
    icon: Cpu,
  },
];

const renderSyntheticIcon = (kind?: SyntheticPreview['accentIcon']) => {
  switch (kind) {
    case 'db':
      return <Database className="w-3.5 h-3.5 text-violet-300" />;
    case 'users':
      return <Layers className="w-3.5 h-3.5 text-violet-300" />;
    case 'edu':
      return <GraduationCap className="w-3.5 h-3.5 text-violet-300" />;
    case 'ai':
      return <Sparkles className="w-3.5 h-3.5 text-violet-300" />;
    case 'gamified':
      return <Cpu className="w-3.5 h-3.5 text-violet-300" />;
    default:
      return <Cloud className="w-3.5 h-3.5 text-violet-300" />;
  }
};

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onSelectCaseStudy }) => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('Featured');

  const dockRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillRect, setPillRect] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const syncActivePill = useCallback(() => {
    const btn = tabRefs.current[activeFilter];
    if (!btn || btn.offsetWidth === 0) return;
    setPillRect({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: true,
    });
  }, [activeFilter]);

  useLayoutEffect(() => {
    syncActivePill();
  }, [syncActivePill]);

  useEffect(() => {
    window.addEventListener('resize', syncActivePill);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && dockRef.current) {
      ro = new ResizeObserver(() => syncActivePill());
      ro.observe(dockRef.current);
    }
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => syncActivePill()).catch(() => {});
    }
    return () => {
      window.removeEventListener('resize', syncActivePill);
      ro?.disconnect();
    };
  }, [syncActivePill]);

  const visibleCards = useMemo(() => {
    if (activeFilter === 'Featured') {
      return ALL_CARDS.filter((c) => c.featuredOrder !== undefined).sort(
        (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
      );
    }
    const pool =
      activeFilter === 'All Projects'
        ? ALL_CARDS
        : ALL_CARDS.filter((c) => c.track === activeFilter);
    // Strict Latest -> Oldest chronological release order
    return [...pool].sort((a, b) => b.releaseSortDate.localeCompare(a.releaseSortDate));
  }, [activeFilter]);

  // Use a balanced 2x2 executive layout when showing exactly 4 cards (Featured, Client & Live, Cloud & SaaS)
  const isFourCardGrid = visibleCards.length === 4;

  return (
    <section
      id="projects"
      className="relative pt-16 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        {/* CENTERED SINGLE-LINE EXECUTIVE SECTION HEADING + SEGMENTED FILTER DOCK */}
        <div className="text-center space-y-3 max-w-6xl mx-auto">
          <h2 className="font-display text-2xl sm:text-[2.15rem] md:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12] lg:whitespace-nowrap">
            Featured Work &amp;{' '}
            <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Production Builds.
            </span>
          </h2>

          <p className="text-xs sm:text-[13.5px] lg:text-[15px] text-slate-300/90 leading-relaxed lg:whitespace-nowrap">
            Full-stack web applications, cloud-deployed SaaS platforms, and live client storefronts
            built from scratch.
          </p>

          {/* EXECUTIVE SINGLE-LINE SEGMENTED GLASS FILTER DOCK */}
          <div className="pt-3 flex justify-center">
            <div className="max-w-full overflow-x-auto no-scrollbar py-0.5 px-1">
              <div
                ref={dockRef}
                role="tablist"
                aria-label="Project showcase categories"
                className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-[#0a081c]/88 border border-violet-400/22 backdrop-blur-2xl shadow-[0_14px_38px_rgba(3,2,14,0.62),inset_0_1px_0_rgba(255,255,255,0.07)] whitespace-nowrap"
              >
                {/* Smooth Hardware-Accelerated Sliding Active Capsule */}
                <span
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(${pillRect.left}px, 0, 0)`,
                    width: `${pillRect.width}px`,
                    opacity: pillRect.ready ? 1 : 0,
                  }}
                  className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-gradient-to-r from-violet-600/90 via-purple-600/85 to-indigo-600/90 border border-violet-300/45 shadow-[0_0_22px_rgba(139,92,246,0.48),inset_0_1px_0_rgba(255,255,255,0.22)] transition-[transform,width,opacity] duration-300 ease-out"
                />

                {FILTER_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setActiveFilter(tab.id)}
                      className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                        active ? 'text-white' : 'text-slate-300/90 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 transition-colors ${
                          active ? 'text-violet-100' : 'text-violet-400/80'
                        }`}
                      />
                      <span>{tab.label}</span>
                      <span
                        className={`ml-0.5 px-1.5 py-0.2 rounded-full font-mono-tech text-[10px] leading-tight transition-colors ${
                          active
                            ? 'bg-white/20 text-white border border-white/25'
                            : 'bg-violet-500/12 text-violet-300/90 border border-violet-400/20'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* GLASSY BROWSER-FRAMED PROJECT CARDS GRID */}
        <div
          className={
            isFourCardGrid
              ? 'grid grid-cols-1 md:grid-cols-2 gap-5 xl:gap-6 max-w-5xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6'
          }
        >
          {visibleCards.map((card) => {
            const primaryHref = card.liveUrl || card.githubUrl || PROFILE.github;
            return (
              <Tilt3DCard
                key={card.id}
                maxTilt={5}
                glareColor="rgba(167, 139, 250, 0.2)"
                className="glass-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 group"
              >
                <div className="space-y-3 relative z-20">
                  {/* TOP BADGES ROW: Category Dot Pill + Monospace Release Date Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/[0.04] border border-violet-400/25 text-slate-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
                      <span>{card.categoryPill}</span>
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full font-mono-tech text-[10.5px] tracking-wider uppercase bg-violet-950/45 border border-violet-400/30 text-violet-300">
                      {card.dateBadge}
                    </span>
                  </div>

                  {/* MACOS BROWSER WINDOW MOCKUP + HOVER NEON OVERLAY */}
                  <div className="rounded-xl overflow-hidden border border-violet-400/20 bg-[#0b091a] shadow-xl">
                    {/* Traffic Lights + Truncated URL */}
                    <div className="px-3 py-1.5 bg-[#14112a] border-b border-white/[0.07] flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                        <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                        <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                      </div>
                      <span className="font-mono-tech text-[10.5px] text-slate-400 truncate">
                        {card.browserUrl}
                      </span>
                    </div>

                    {/* Sleek 16:9 Viewport with Hover CTA Pill */}
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative aspect-[16/9] overflow-hidden bg-[#0d0b1e]"
                    >
                      {card.image ? (
                        <img
                          src={card.image}
                          alt={`${card.title} preview mockup`}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        /* Architectural Preview Canvas for Cloud / DB / AI Repos */
                        <div className="w-full h-full p-3.5 bg-gradient-to-br from-[#171236] via-[#0e0b22] to-[#090816] flex flex-col justify-between relative overflow-hidden">
                          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-violet-600/25 blur-2xl" />
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-tech text-[8.5px] tracking-widest uppercase text-violet-300 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-400/25 truncate">
                              {card.syntheticPreview?.eyebrow}
                            </span>
                            {renderSyntheticIcon(card.syntheticPreview?.accentIcon)}
                          </div>
                          <div className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                            {card.syntheticPreview?.headline}
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {card.syntheticPreview?.stats.map((st) => (
                              <div
                                key={st.k}
                                className="p-1.5 rounded-lg bg-white/[0.04] border border-violet-400/20"
                              >
                                <div className="text-[10.5px] font-bold text-violet-200 truncate">
                                  {st.v}
                                </div>
                                <div className="font-mono-tech text-[8.5px] text-slate-400 truncate">
                                  {st.k}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* HOVER BLUR OVERLAY + GLOWING PURPLE PILL */}
                      <div className="absolute inset-0 bg-[#080614]/78 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-3">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-[11px] font-bold tracking-wider uppercase text-white bg-[#140f2d]/90 border border-violet-400/75 shadow-[0_0_24px_rgba(139,92,246,0.75)]">
                          <span>{card.hoverCtaLabel}</span>
                          <ExternalLink className="w-3 h-3 text-violet-300" />
                        </span>
                      </div>
                    </a>
                  </div>

                  {/* COMPACT TITLE & 3-LINE EXECUTIVE SUMMARY */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg sm:text-[1.2rem] font-bold text-white leading-tight group-hover:text-violet-200 transition-colors">
                        {card.title}
                      </h3>
                      {card.liveUrl && (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-mono-tech text-emerald-400 shrink-0"
                          title="Verified Live Deployment"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          LIVE
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* TECH TAG PILLS + ACTION BUTTONS */}
                <div className="space-y-3 pt-1 relative z-20">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-violet-950/35 border border-violet-400/20 text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="pt-0.5 flex items-center gap-2">
                    {card.liveUrl && (
                      <a
                        href={card.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold btn-violet-glow"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>View Live</span>
                      </a>
                    )}

                    {card.caseStudyProject ? (
                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(card.caseStudyProject!)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold btn-glass-outline cursor-pointer"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-violet-300" />
                        <span>Case Study</span>
                      </button>
                    ) : (
                      card.githubUrl && (
                        <a
                          href={card.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${
                            card.liveUrl ? 'flex-1' : 'w-full'
                          } inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold ${
                            card.liveUrl ? 'btn-glass-outline' : 'btn-violet-glow'
                          }`}
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )
                    )}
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
