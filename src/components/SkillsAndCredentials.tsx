import React, { useState } from 'react';
import {
  Award,
  GraduationCap,
  LayoutGrid,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { TECH_ICON_URIS } from '../data/techIconsData';
import { SkillsGravityWell3D } from './SkillsGravityWell3D';
import { Tilt3DCard } from './Tilt3DCard';

type SkillCategory =
  | 'Cloud & DevOps'
  | 'Languages'
  | 'Frontend'
  | 'Backend & APIs'
  | 'Databases'
  | 'Developer Tools';

type FamiliarityTier = 'Actively Build With' | 'Hands-on · Labs & Projects' | 'Practiced & Explored';

interface TechSkillItem {
  id: string;
  name: string; // Short crisp keycap label (never truncates)
  fullName?: string; // Full display title in spotlight & detail cards
  iconKey: string;
  category: SkillCategory;
  tier: FamiliarityTier;
  barFill: number;
  realUsage: string;
  row: 1 | 2 | 3 | 4 | 5;
}

// All 27 real, resume- & GitHub-verified technologies arranged in proper architectural stack order
// across a symmetric 9 -> 7 -> 5 -> 4 -> 2 3D pyramid:
// Languages -> Frontend -> Backend & APIs -> Databases & BaaS -> Cloud & DevOps -> Developer Tools
const YASH_TECH_STACK: TechSkillItem[] = [
  // ROW 1 (9 tiles) — Programming Languages (6) & Core Web Markup/Styling (3)
  {
    id: 'c',
    name: 'C',
    iconKey: 'c',
    category: 'Languages',
    tier: 'Hands-on · Labs & Projects',
    barFill: 80,
    realUsage: 'Systems programming, memory & file handling across B.Tech CSE core labs.',
    row: 1,
  },
  {
    id: 'cpp',
    name: 'C++',
    iconKey: 'cpp',
    category: 'Languages',
    tier: 'Actively Build With',
    barFill: 85,
    realUsage: 'Primary language for Data Structures, Algorithms & structured problem solving.',
    row: 1,
  },
  {
    id: 'java',
    name: 'Java',
    iconKey: 'java',
    category: 'Languages',
    tier: 'Practiced & Explored',
    barFill: 64,
    realUsage: 'Object-Oriented Programming fundamentals & university coursework.',
    row: 1,
  },
  {
    id: 'python',
    name: 'Python',
    iconKey: 'python',
    category: 'Languages',
    tier: 'Actively Build With',
    barFill: 90,
    realUsage: 'Used in EduCloud AWS SaaS, Etherea backend scripts & Shantinath catalog pipelines.',
    row: 1,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    iconKey: 'javascript',
    category: 'Languages',
    tier: 'Actively Build With',
    barFill: 90,
    realUsage: 'Powers SKiL MATRiX (10.4K+ students), Raksha Sutra SOS PWA & interactive client web apps.',
    row: 1,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    iconKey: 'typescript',
    category: 'Languages',
    tier: 'Actively Build With',
    barFill: 82,
    realUsage: 'Used in ParyaKIM Sikkim SIH platform, Next.js client portals & modern React builds.',
    row: 1,
  },
  {
    id: 'html5',
    name: 'HTML5',
    iconKey: 'html5',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 94,
    realUsage: 'Semantic, SEO-structured & WCAG-accessible markup across all live deployments.',
    row: 1,
  },
  {
    id: 'css3',
    name: 'CSS3',
    iconKey: 'css3',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 90,
    realUsage: 'Responsive grid systems, 3D glassmorphic surfaces & fluid micro-interactions.',
    row: 1,
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    fullName: 'Tailwind CSS',
    iconKey: 'tailwind',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 92,
    realUsage: 'Go-to styling workflow for rapid, consistent UI delivery across production web apps.',
    row: 1,
  },

  // ROW 2 (7 tiles) — Frontend Frameworks/Tooling (3), Backend APIs (2) & SQL Databases (2)
  {
    id: 'react',
    name: 'React',
    fullName: 'React.js',
    iconKey: 'react',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 86,
    realUsage: 'Built BookNest LMS, Shantinath Traders, StaffSync HRM & ParyaKIM frontends.',
    row: 2,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    iconKey: 'nextjs',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 80,
    realUsage: 'Shipped Anteena Eximp (anteenaeximp.com) global B2B export catalog & RFQ funnel.',
    row: 2,
  },
  {
    id: 'vite',
    name: 'Vite',
    iconKey: 'vite',
    category: 'Frontend',
    tier: 'Actively Build With',
    barFill: 88,
    realUsage: 'Primary bundler & dev environment for fast React 19 and TypeScript builds.',
    row: 2,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    iconKey: 'nodejs',
    category: 'Backend & APIs',
    tier: 'Hands-on · Labs & Projects',
    barFill: 78,
    realUsage: 'Backend runtime for BookNest reservation APIs & StaffSync v20 services.',
    row: 2,
  },
  {
    id: 'express',
    name: 'Express',
    fullName: 'Express.js',
    iconKey: 'express',
    category: 'Backend & APIs',
    tier: 'Hands-on · Labs & Projects',
    barFill: 76,
    realUsage: 'REST API routing, JWT role middleware & automated lead notification endpoints.',
    row: 2,
  },
  {
    id: 'sql',
    name: 'SQL',
    iconKey: 'sql',
    category: 'Databases',
    tier: 'Actively Build With',
    barFill: 88,
    realUsage: 'Relational schema design, complex joins & Deloitte data analytics workflows.',
    row: 2,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    iconKey: 'postgresql',
    category: 'Databases',
    tier: 'Actively Build With',
    barFill: 84,
    realUsage: 'Wrote PL/pgSQL atomic row-locking functions & 48-hour FIFO waitlist triggers.',
    row: 2,
  },

  // ROW 3 (5 tiles) — Relational/NoSQL & Cloud BaaS Databases (4) + AWS Cloud (1)
  {
    id: 'mysql',
    name: 'MySQL',
    iconKey: 'mysql',
    category: 'Databases',
    tier: 'Hands-on · Labs & Projects',
    barFill: 80,
    realUsage: 'Normalized relational database design, indexing & academic DBMS projects.',
    row: 3,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    iconKey: 'mongodb',
    category: 'Databases',
    tier: 'Hands-on · Labs & Projects',
    barFill: 74,
    realUsage: 'Document schema & MongoDB Atlas cluster integration for StaffSync HRM.',
    row: 3,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    iconKey: 'supabase',
    category: 'Databases',
    tier: 'Actively Build With',
    barFill: 88,
    realUsage: 'Powers Anteena Eximp product CMS & BookNest concurrency-safe reservation backend.',
    row: 3,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    iconKey: 'firebase',
    category: 'Databases',
    tier: 'Actively Build With',
    barFill: 86,
    realUsage: 'Authentication & cloud storage backbone for SKiL MATRiX (33.3K+ views).',
    row: 3,
  },
  {
    id: 'aws',
    name: 'AWS',
    fullName: 'Amazon Web Services (AWS)',
    iconKey: 'aws',
    category: 'Cloud & DevOps',
    tier: 'Actively Build With',
    barFill: 88,
    realUsage: 'AWS Certified · Provisioned EC2, S3 policies, IAM & VPCs in AICTE Cloud Internship.',
    row: 3,
  },

  // ROW 4 (4 tiles) — Cloud, Edge Deployment & Containers (3) + Version Control (1)
  {
    id: 'gcp',
    name: 'GCP',
    fullName: 'Google Cloud Platform (GCP)',
    iconKey: 'gcp',
    category: 'Cloud & DevOps',
    tier: 'Hands-on · Labs & Projects',
    barFill: 76,
    realUsage: 'Configured Compute Engine VMs, Cloud Storage & VPCs during Codec cloud internship.',
    row: 4,
  },
  {
    id: 'vercel',
    name: 'Vercel',
    iconKey: 'vercel',
    category: 'Cloud & DevOps',
    tier: 'Actively Build With',
    barFill: 92,
    realUsage: 'Production CI/CD previews, custom domain DNS & SSL for client web platforms.',
    row: 4,
  },
  {
    id: 'docker',
    name: 'Docker',
    iconKey: 'docker',
    category: 'Cloud & DevOps',
    tier: 'Hands-on · Labs & Projects',
    barFill: 74,
    realUsage: 'Containerized Etherea e-commerce services & reproducible cloud lab environments.',
    row: 4,
  },
  {
    id: 'git',
    name: 'Git',
    iconKey: 'git',
    category: 'Developer Tools',
    tier: 'Actively Build With',
    barFill: 92,
    realUsage: 'Daily branching, rebasing & collaborative PR workflows across 33+ repositories.',
    row: 4,
  },

  // ROW 5 (2 tiles) — Open-Source Collaboration & Daily IDE
  {
    id: 'github',
    name: 'GitHub',
    iconKey: 'github',
    category: 'Developer Tools',
    tier: 'Actively Build With',
    barFill: 94,
    realUsage: '552+ annual contributions · GSSoC ’25 · Pull Shark ×2, Pair Extraordinaire & Quickdraw.',
    row: 5,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    iconKey: 'vscode',
    category: 'Developer Tools',
    tier: 'Actively Build With',
    barFill: 95,
    realUsage: 'Daily development environment with remote SSH, GitLens & cloud extensions.',
    row: 5,
  },
];

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend & APIs',
  'Databases',
  'Cloud & DevOps',
  'Developer Tools',
];

export const SkillsAndCredentials: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [viewMode, setViewMode] = useState<'pyramid' | 'cards'>('pyramid');
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0 });

  const filteredSkills =
    activeCategory === 'All'
      ? YASH_TECH_STACK
      : YASH_TECH_STACK.filter((s) => s.category === activeCategory);

  const pyramidRows: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({
      rx: Number((-ny * 6.5).toFixed(2)),
      ry: Number((nx * 8).toFixed(2)),
    });
  };

  const handleStageMouseLeave = () => {
    setStageTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="credentials"
      className="scroll-mt-24 relative z-10 overflow-x-clip"
    >
      {/* =====================================================================
          PART 1: DEDICATED FULL-BLEED 3D CONICAL SPACE-TIME VORTEX SKILLS STAGE
          Full-viewport-width #060513 cosmic stage cleanly isolates this section from
          the global Constellation Plexus background so the two themes NEVER collide!
         ===================================================================== */}
      <div className="relative w-full pt-20 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8">
        {/* Multi-stop eased #060513 stage isolation extending smoothly across section boundaries */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -bottom-36 inset-x-0 -z-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 5, 19, 0) 0%, rgba(6, 5, 19, 0.52) 6%, rgba(6, 5, 19, 0.90) 12%, #060513 18%, #060513 72%, rgba(6, 5, 19, 0.88) 81%, rgba(6, 5, 19, 0.44) 90%, rgba(6, 5, 19, 0) 100%)',
          }}
        />

        {/* Seamless Cosmic-Violet & Indigo Gradient Theme Bridge into Certifications (#certs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 inset-x-0 h-72 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 74% 58% at 50% 48%, rgba(109, 40, 217, 0.22) 0%, rgba(79, 70, 229, 0.11) 46%, rgba(6, 5, 19, 0) 84%), linear-gradient(180deg, rgba(88, 28, 135, 0) 0%, rgba(76, 29, 149, 0.15) 48%, rgba(6, 5, 19, 0) 100%)',
          }}
        />

        <div className="max-w-7xl mx-auto space-y-7 relative">
          {/* Centered Header + Single-Line Typography & Candid Natural Framing */}
          <div className="text-center space-y-3 max-w-6xl mx-auto relative z-20">
            <h2 className="font-display text-2xl sm:text-[2.1rem] md:text-[2.45rem] lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12] lg:whitespace-nowrap">
              Skills that turn ideas into{' '}
              <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                real builds.
              </span>
            </h2>

            <p className="text-xs sm:text-[13.5px] lg:text-[15px] text-slate-300/85 leading-relaxed lg:whitespace-nowrap">
              The cloud platforms, languages, and web tools I rely on to take ideas from a blank
              repository to live production domains.
            </p>

            {/* Candid, Grounded Engineer Note */}
            <div className="pt-1 max-w-4xl mx-auto">
              <div className="px-5 py-3 rounded-2xl bg-[#0b091e]/68 border border-violet-400/20 backdrop-blur-xl text-xs sm:text-[13px] text-slate-300/90 leading-relaxed shadow-[0_12px_36px_rgba(3,2,12,0.45)]">
                A transparent overview: while many are core tools I{' '}
                <span className="px-2 py-0.5 rounded-md bg-violet-500/20 text-violet-200 border border-violet-400/30 font-medium">
                  actively build with
                </span>
                , others represent technologies I’ve{' '}
                <span className="px-2 py-0.5 rounded-md bg-amber-500/14 text-amber-200 border border-amber-400/25 font-medium">
                  explored, practiced, or worked with
                </span>{' '}
                across cloud internships, labs, and coursework — not a claim of complete mastery
                across all.
              </div>
            </div>
          </div>

          {/* Single-Line Category Filter Pills + Seamless Pyramid / Cards View Switcher */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3 xl:gap-2.5 max-w-6xl mx-auto xl:overflow-x-auto no-scrollbar py-1 relative z-20">
            <div className="flex items-center justify-start lg:justify-center xl:justify-start flex-nowrap gap-1.5 w-full xl:w-auto overflow-x-auto xl:overflow-visible no-scrollbar py-0.5 xl:py-0 xl:shrink-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                const count =
                  cat === 'All'
                    ? YASH_TECH_STACK.length
                    : YASH_TECH_STACK.filter((s) => s.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'btn-violet-glow text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]'
                        : 'bg-[#0c0a20]/70 border border-violet-400/20 text-slate-300 hover:text-white hover:border-violet-400/45 backdrop-blur-md'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono-tech text-[10px] px-1.5 py-0.2 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-white/[0.05] text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact View Mode Toggle */}
            <div className="inline-flex items-center self-center xl:self-auto p-1 rounded-full bg-[#0b091d]/80 border border-violet-400/25 backdrop-blur-md shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('pyramid')}
                className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                  viewMode === 'pyramid'
                    ? 'bg-violet-600/45 text-white border border-violet-400/50 shadow-[0_0_14px_rgba(139,92,246,0.35)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3D Pyramid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-violet-600/45 text-white border border-violet-400/50 shadow-[0_0_14px_rgba(139,92,246,0.35)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Detail Cards</span>
              </button>
            </div>
          </div>

          {/* ===============================================================
              VIEW 1 (DEFAULT): NATURALISTIC 3D SPACE-TIME HORIZON / HOLE / MAT + PYRAMID
              Single smoky nebula globe + wide 3D curved horizon mat + zero bottom card clutter!
             =============================================================== */}
          {viewMode === 'pyramid' ? (
            <div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative pt-6 pb-16"
            >
              {/* Subtle Upper Cosmic Ambient Backlight so Rows 1 & 2 Catch Natural Rim Light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-4 h-64 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 56% 52% at 50% 42%, rgba(109, 40, 217, 0.20) 0%, rgba(79, 70, 229, 0.09) 55%, rgba(6, 5, 19, 0) 100%)',
                }}
              />

              {/* REAL-TIME 3D SPACE-TIME HORIZON / GRAVITY HOLE / MAT + SINGLE NEBULA GLOBE */}
              <SkillsGravityWell3D tiltX={stageTilt.rx} tiltY={stageTilt.ry} />

              {/* INTERACTIVE 3D PERSPECTIVE CONSTELLATION PYRAMID */}
              <div className="perspective-1200 relative z-10">
                {/* Desktop / Laptop Exact Symmetric Inverted 3D Pyramid (10 -> 8 -> 6 -> 4 -> 2) */}
                <div
                  style={{
                    transform: `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
                    transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="hidden lg:flex flex-col items-center gap-3.5 preserve-3d py-2"
                >
                  {pyramidRows.map((rowNum) => {
                    const rowItems = YASH_TECH_STACK.filter((item) => item.row === rowNum);
                    const midIdx = (rowItems.length - 1) / 2;

                    return (
                      <div
                        key={rowNum}
                        className="flex items-center justify-center gap-3.5 preserve-3d"
                      >
                        {rowItems.map((skill, colIdx) => {
                          const matchesFilter =
                            activeCategory === 'All' || skill.category === activeCategory;
                          // Subtle parabolic 3D elevation over the space-time gravity core
                          const normDist =
                            midIdx > 0 ? Math.abs(colIdx - midIdx) / midIdx : 0;
                          const zLift = Math.round(
                            (1 - normDist * normDist) * 10 + rowNum * 2.5
                          );
                          const nearGravityMouth = rowNum >= 3 && normDist < 0.72;

                          return (
                            <div
                              key={skill.id}
                              title={`${skill.fullName || skill.name} — ${skill.realUsage}`}
                              style={
                                {
                                  '--keycap-z': `${zLift}px`,
                                } as React.CSSProperties
                              }
                              className={`group relative w-[5.35rem] h-[5.45rem] rounded-2xl flex flex-col items-center justify-center gap-2 p-2 cursor-pointer select-none skill-keycap-3d ${
                                !matchesFilter ? 'skill-keycap-3d-dim' : ''
                              }`}
                            >
                              {/* Top Specular Crystal Rim Glint */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-3 top-0 h-[1px] rounded-full bg-gradient-to-r from-transparent via-violet-200/55 to-transparent"
                              />

                              {/* Upward Space-Time Horizon Light Reflection on Lower Bevel */}
                              {nearGravityMouth && matchesFilter && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-fuchsia-300/55 to-transparent"
                                />
                              )}

                              {/* Soft 3D Ambient Icon Backlight */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-2.5 w-8 h-8 rounded-full blur-md bg-violet-400/20 group-hover:bg-violet-300/35 transition-colors duration-200"
                              />

                              <img
                                src={TECH_ICON_URIS[skill.iconKey]}
                                alt={skill.fullName || skill.name}
                                className="relative z-10 w-[30px] h-[30px] object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] group-hover:scale-110 transition-transform duration-200"
                              />
                              <span className="relative z-10 text-[11.5px] font-semibold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(2,1,12,0.92)] leading-none whitespace-nowrap">
                                {skill.name}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* Tablet / Mobile Responsive 3D Keycap Grid */}
                <div className="flex lg:hidden flex-wrap items-center justify-center gap-3 py-1">
                  {(activeCategory === 'All' ? YASH_TECH_STACK : filteredSkills).map((skill) => (
                    <div
                      key={skill.id}
                      title={`${skill.fullName || skill.name} — ${skill.realUsage}`}
                      className="relative w-[4.85rem] h-[5.05rem] rounded-2xl flex flex-col items-center justify-center gap-1.5 p-2 skill-keycap-3d"
                    >
                      <img
                        src={TECH_ICON_URIS[skill.iconKey]}
                        alt={skill.fullName || skill.name}
                        className="w-6 h-6 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)]"
                      />
                      <span className="text-[11px] font-semibold text-white drop-shadow-[0_1px_3px_rgba(2,1,12,0.9)] leading-none whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* ===============================================================
               VIEW 2: COMPACT, EXECUTIVE 4-COLUMN SKILL DETAIL CARDS
               =============================================================== */
            <div className="max-w-6xl mx-auto pt-1 relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 items-stretch">
                {filteredSkills.map((skill) => (
                  <Tilt3DCard
                    key={skill.id}
                    maxTilt={4}
                    glareColor="rgba(167, 139, 250, 0.16)"
                    className="glass-card rounded-xl px-3.5 py-3 flex flex-col justify-between gap-2 bg-[#0a081d]/82 border border-violet-400/20 h-full"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-violet-400/25 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                          <img
                            src={TECH_ICON_URIS[skill.iconKey]}
                            alt={skill.fullName || skill.name}
                            className="w-[18px] h-[18px] object-contain"
                          />
                        </div>
                        <h3 className="font-display text-[14px] font-bold text-white leading-tight truncate">
                          {skill.fullName || skill.name}
                        </h3>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-violet-500/10 border border-violet-400/20 font-mono-tech text-[9.5px] text-violet-200/90 shrink-0 whitespace-nowrap">
                        {skill.category}
                      </span>
                    </div>

                    <p className="text-[11.5px] text-slate-300/88 leading-snug line-clamp-2">
                      {skill.realUsage}
                    </p>
                  </Tilt3DCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================================
          PART 2: COMPACT, EXECUTIVE CERTIFICATIONS & ACADEMIC FOUNDATION (#certs)
         ===================================================================== */}
      <div className="px-4 sm:px-8 pt-4 pb-16 sm:pb-22">
        <div
          id="certs"
          className="max-w-7xl mx-auto scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* LEFT: Compact 2×2 Verified Certifications Vault */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 min-h-[2.1rem]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <h3 className="font-display text-base sm:text-xl font-bold text-white tracking-tight">
                  Certifications &amp; Industry Simulations
                </h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-violet-500/12 border border-violet-400/25 font-mono-tech text-[10.5px] text-violet-200 shrink-0">
                4 Verified Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {CERTIFICATIONS.map((cert) => {
                const topAccent =
                  cert.accent === 'amber'
                    ? 'from-amber-400/80 via-violet-400/75 to-indigo-400/75'
                    : cert.accent === 'cyan'
                    ? 'from-sky-400/80 via-violet-400/75 to-indigo-400/75'
                    : cert.accent === 'emerald'
                    ? 'from-emerald-400/80 via-violet-400/75 to-indigo-400/75'
                    : 'from-violet-400/85 via-fuchsia-400/75 to-indigo-400/75';

                return (
                  <Tilt3DCard
                    key={cert.id}
                    maxTilt={3.5}
                    glareColor="rgba(167, 139, 250, 0.16)"
                    className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between bg-[#0a081d]/82 border border-violet-400/22"
                  >
                    <div className={`h-[1.5px] w-full bg-gradient-to-r ${topAccent}`} />

                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono-tech bg-emerald-500/12 text-emerald-300 border border-emerald-400/25">
                            <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span className="truncate">{cert.verification}</span>
                          </span>
                          <span className="font-mono-tech text-[10.5px] text-slate-400 shrink-0">
                            {cert.date}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-display text-[14px] sm:text-[14.5px] font-bold text-white leading-snug line-clamp-2">
                            {cert.title}
                          </h4>
                          <p className="text-[11.5px] font-medium text-violet-300/95 mt-0.5 truncate">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-2 border-t border-violet-400/14">
                        {cert.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="px-1.5 py-0.5 rounded-md text-[10px] font-mono-tech tech-chip-violet"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Compact, Height-Aligned Executive Academic Foundation */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-3 min-h-[2.1rem]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  Academic Foundation
                </h3>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-2.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className={`glass-card rounded-2xl px-4 py-3 sm:px-4 sm:py-3.5 flex flex-col justify-between gap-1.5 bg-[#0a081d]/82 ${
                    edu.primary
                      ? 'border border-violet-400/42 shadow-[0_0_24px_rgba(139,92,246,0.12)]'
                      : 'border border-violet-400/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <h4 className="font-display text-[13.5px] sm:text-[14px] font-bold text-white leading-snug">
                        {edu.degree}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px]">
                        <span className="font-semibold text-violet-300">{edu.institution}</span>
                        <span className="text-slate-500">•</span>
                        <span className="font-mono-tech text-[10.5px] text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                    </div>

                    <div className="px-2.5 py-1.5 rounded-xl bg-[#070515]/90 border border-emerald-400/25 text-right shrink-0">
                      <div className="font-mono-tech text-[9px] uppercase tracking-wider text-slate-400 leading-none">
                        {edu.metricLabel}
                      </div>
                      <div className="font-display text-xs sm:text-[13px] font-bold text-emerald-400 mt-1 leading-none whitespace-nowrap">
                        {edu.metricValue}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400/95 leading-snug pt-1 border-t border-violet-400/12">
                    {edu.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
