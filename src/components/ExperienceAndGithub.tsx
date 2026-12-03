import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowUpRight,
  Calendar,
  Cloud,
  GitPullRequest,
  Layers,
  LayoutGrid,
  RefreshCw,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { EXPERIENCES, GITHUB_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import {
  INITIAL_GITHUB_CONTRIBUTIONS,
  INITIAL_GITHUB_PUBLIC_REPOS,
  INITIAL_GITHUB_TOTAL_LAST_YEAR,
  type GithubContributionDay,
} from '../data/githubContributions';
import { GithubIcon } from './BrandIcons';
import { Tilt3DCard } from './Tilt3DCard';

const GITHUB_CACHE_KEY = 'yj_github_live_telemetry_v2';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

type ExpFilter = 'All' | 'Cloud Engineering' | 'Open Source';

const FILTER_TABS: {
  id: ExpFilter;
  label: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'All', label: 'All Experience', count: EXPERIENCES.length, icon: LayoutGrid },
  {
    id: 'Cloud Engineering',
    label: 'Cloud Infrastructure',
    count: EXPERIENCES.filter((e) => e.category === 'Cloud Engineering').length,
    icon: Cloud,
  },
  {
    id: 'Open Source',
    label: 'Open Source',
    count: EXPERIENCES.filter((e) => e.category === 'Open Source').length,
    icon: GitPullRequest,
  },
];

const EXP_VISUAL_META: Record<
  string,
  {
    topBarGradient: string;
    iconBg: string;
    orgPillStyle: string;
    glowColor: string;
    renderIcon: () => React.ReactNode;
  }
> = {
  'aws-eduskills': {
    topBarGradient: 'from-amber-400/85 via-violet-500/80 to-indigo-500/80',
    iconBg:
      'bg-gradient-to-br from-amber-500/20 via-violet-600/20 to-indigo-600/20 border-amber-400/40 text-amber-300',
    orgPillStyle: 'bg-amber-500/10 border-amber-400/30 text-amber-200',
    glowColor: 'rgba(245, 158, 11, 0.16)',
    renderIcon: () => <Cloud className="w-4 h-4" />,
  },
  smarted: {
    topBarGradient: 'from-violet-400/85 via-indigo-500/80 to-purple-500/80',
    iconBg:
      'bg-gradient-to-br from-violet-500/25 to-indigo-600/20 border-violet-400/45 text-violet-200',
    orgPillStyle: 'bg-violet-500/12 border-violet-400/30 text-violet-200',
    glowColor: 'rgba(139, 92, 246, 0.2)',
    renderIcon: () => <Layers className="w-4 h-4" />,
  },
  gssoc: {
    topBarGradient: 'from-fuchsia-400/85 via-violet-500/80 to-indigo-400/80',
    iconBg:
      'bg-gradient-to-br from-fuchsia-500/20 via-violet-600/25 to-indigo-600/20 border-fuchsia-400/40 text-fuchsia-200',
    orgPillStyle: 'bg-fuchsia-500/12 border-fuchsia-400/30 text-fuchsia-200',
    glowColor: 'rgba(192, 132, 252, 0.2)',
    renderIcon: () => <GitPullRequest className="w-4 h-4" />,
  },
  'codec-gcp': {
    topBarGradient: 'from-sky-400/85 via-indigo-500/80 to-violet-500/80',
    iconBg:
      'bg-gradient-to-br from-sky-500/20 via-indigo-600/20 to-violet-600/20 border-sky-400/40 text-sky-300',
    orgPillStyle: 'bg-sky-500/12 border-sky-400/30 text-sky-200',
    glowColor: 'rgba(56, 189, 248, 0.18)',
    renderIcon: () => <Server className="w-4 h-4" />,
  },
};

export const ExperienceAndGithub: React.FC = () => {
  const [filter, setFilter] = useState<ExpFilter>('All');

  /* Sliding filter capsule refs & state */
  const filterDockRef = useRef<HTMLDivElement | null>(null);
  const filterTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillRect, setPillRect] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  /* Scroll-animated vertical laser beam & milestone node ignition state */
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [beamState, setBeamState] = useState<{
    beamPx: number;
    trackPx: number;
    reached: Record<string, boolean>;
  }>({
    beamPx: 0,
    trackPx: 0,
    reached: {},
  });

  /* Live GitHub telemetry state */
  const [contribDays, setContribDays] = useState<GithubContributionDay[]>(() => {
    try {
      const raw = localStorage.getItem(GITHUB_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.contribDays) && parsed.contribDays.length > 300) {
          return parsed.contribDays;
        }
      }
    } catch {
      // Ignore localStorage restrictions in private/sandboxed frames
    }
    return INITIAL_GITHUB_CONTRIBUTIONS;
  });
  const [totalContributions, setTotalContributions] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(GITHUB_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.totalContributions === 'number' && parsed.totalContributions > 0) {
          return parsed.totalContributions;
        }
      }
    } catch {
      // Ignore localStorage restrictions
    }
    return INITIAL_GITHUB_TOTAL_LAST_YEAR;
  });
  const [publicRepos, setPublicRepos] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(GITHUB_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.publicRepos === 'number' && parsed.publicRepos > 0) {
          return parsed.publicRepos;
        }
      }
    } catch {
      // Ignore localStorage restrictions
    }
    return INITIAL_GITHUB_PUBLIC_REPOS;
  });
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [liveSynced, setLiveSynced] = useState<boolean>(false);
  const [hoveredDay, setHoveredDay] = useState<GithubContributionDay | null>(null);

  const filteredExperiences = useMemo(
    () =>
      filter === 'All'
        ? EXPERIENCES
        : EXPERIENCES.filter((exp) => exp.category === filter),
    [filter]
  );

  /* Measure active sliding capsule in filter dock */
  const syncFilterPill = useCallback(() => {
    const btn = filterTabRefs.current[filter];
    if (!btn || btn.offsetWidth === 0) return;
    setPillRect({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: true,
    });
  }, [filter]);

  useLayoutEffect(() => {
    syncFilterPill();
  }, [syncFilterPill]);

  useEffect(() => {
    window.addEventListener('resize', syncFilterPill);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && filterDockRef.current) {
      ro = new ResizeObserver(() => syncFilterPill());
      ro.observe(filterDockRef.current);
    }
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => syncFilterPill()).catch(() => {});
    }
    return () => {
      window.removeEventListener('resize', syncFilterPill);
      ro?.disconnect();
    };
  }, [syncFilterPill]);

  /* 60fps Scroll-Linked Timeline Beam + Exact Node Ignition */
  const measureTimelineBeam = useCallback(() => {
    const container = timelineRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const trackPx = Math.max(0, rect.height);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const allReached: Record<string, boolean> = {};
      for (const exp of filteredExperiences) {
        allReached[exp.id] = true;
      }
      setBeamState({ beamPx: trackPx, trackPx, reached: allReached });
      return;
    }

    // Eye-level viewport trigger (62% from top of viewport) drives the leading beam tip
    const viewportTriggerY = window.innerHeight * 0.62;
    const rawBeamPx = viewportTriggerY - rect.top;
    const beamPx = Math.max(0, Math.min(trackPx, rawBeamPx));

    const nextReached: Record<string, boolean> = {};
    filteredExperiences.forEach((exp, index) => {
      const nodeEl = nodeRefs.current[exp.id];
      if (!nodeEl) {
        nextReached[exp.id] = index === 0 && beamPx > 16;
        return;
      }
      const nodeBox = nodeEl.getBoundingClientRect();
      const nodeCenterOffset = nodeBox.top + nodeBox.height / 2 - rect.top;
      nextReached[exp.id] = beamPx >= nodeCenterOffset - 10;
    });

    setBeamState((prev) => {
      const sameBeam = Math.abs(prev.beamPx - beamPx) < 0.5 && Math.abs(prev.trackPx - trackPx) < 0.5;
      const sameReached = filteredExperiences.every(
        (exp) => Boolean(prev.reached[exp.id]) === Boolean(nextReached[exp.id])
      );
      if (sameBeam && sameReached) return prev;
      return { beamPx, trackPx, reached: nextReached };
    });
  }, [filteredExperiences]);

  useLayoutEffect(() => {
    measureTimelineBeam();
  }, [measureTimelineBeam]);

  useEffect(() => {
    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measureTimelineBeam();
      });
    };

    measureTimelineBeam();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [measureTimelineBeam]);

  /* Live-synchronize Public Repos, Total Contributions & Rolling 12-Month Calendar directly from GitHub */
  const syncLiveGithub = useCallback(async () => {
    setIsSyncing(true);
    let nextRepos: number | null = null;
    let nextTotal: number | null = null;
    let nextDays: GithubContributionDay[] | null = null;

    try {
      const [userRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${GITHUB_HIGHLIGHTS.username}`, {
          cache: 'no-store',
        }),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_HIGHLIGHTS.username}?y=last`,
          { cache: 'no-store' }
        ),
      ]);

      if (userRes.status === 'fulfilled' && userRes.value.ok) {
        const userJson = await userRes.value.json();
        if (userJson && typeof userJson.public_repos === 'number') {
          nextRepos = userJson.public_repos;
        }
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        const contribJson = await contribRes.value.json();
        if (contribJson && Array.isArray(contribJson.contributions)) {
          const mapped: GithubContributionDay[] = contribJson.contributions.map(
            (d: { date: string; count: number; level: number }) => {
              const [, mStr, dStr] = d.date.split('-');
              const monthLabel = MONTH_NAMES[Number(mStr) - 1] || mStr;
              const dayNum = Number(dStr);
              const suffix =
                dayNum % 10 === 1 && dayNum !== 11
                  ? 'st'
                  : dayNum % 10 === 2 && dayNum !== 12
                  ? 'nd'
                  : dayNum % 10 === 3 && dayNum !== 13
                  ? 'rd'
                  : 'th';
              const tooltip =
                d.count === 0
                  ? `No contributions on ${monthLabel} ${dayNum}${suffix}.`
                  : `${d.count} contribution${d.count === 1 ? '' : 's'} on ${monthLabel} ${dayNum}${suffix}.`;
              return {
                date: d.date,
                level: Math.min(4, Math.max(0, Number(d.level) || 0)) as 0 | 1 | 2 | 3 | 4,
                tooltip,
              };
            }
          );

          if (mapped.length > 300) {
            nextDays = mapped;
            const apiTotal = contribJson.total?.lastYear;
            nextTotal =
              typeof apiTotal === 'number'
                ? apiTotal
                : contribJson.contributions.reduce(
                    (acc: number, item: { count?: number }) => acc + (Number(item.count) || 0),
                    0
                  );
          }
        }
      }

      if (nextRepos !== null) setPublicRepos(nextRepos);
      if (nextTotal !== null) setTotalContributions(nextTotal);
      if (nextDays !== null) setContribDays(nextDays);

      if (nextRepos !== null || nextTotal !== null || nextDays !== null) {
        setLiveSynced(true);
        try {
          localStorage.setItem(
            GITHUB_CACHE_KEY,
            JSON.stringify({
              publicRepos: nextRepos ?? INITIAL_GITHUB_PUBLIC_REPOS,
              totalContributions: nextTotal ?? INITIAL_GITHUB_TOTAL_LAST_YEAR,
              contribDays: nextDays ?? INITIAL_GITHUB_CONTRIBUTIONS,
              updatedAt: Date.now(),
            })
          );
        } catch {
          // Ignore storage quota/sandbox errors
        }
      }
    } catch {
      // Keep embedded verified baseline when offline
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncLiveGithub();

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncLiveGithub();
      }
    };
    const onOnline = () => syncLiveGithub();
    const intervalId = window.setInterval(syncLiveGithub, 180_000);

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', onOnline);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', onOnline);
    };
  }, [syncLiveGithub]);

  /* Build authentic 53-week × 7-day Sunday-start GitHub calendar + month header positions */
  const { weeks, monthLabels } = useMemo(() => {
    const builtWeeks: (GithubContributionDay | null)[][] = [];
    let currentWeek: (GithubContributionDay | null)[] = new Array(7).fill(null);

    for (const day of contribDays) {
      const [y, m, d] = day.date.split('-').map(Number);
      const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
      if (dow === 0 && currentWeek.some((slot) => slot !== null)) {
        builtWeeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
      currentWeek[dow] = day;
    }
    if (currentWeek.some((slot) => slot !== null)) {
      builtWeeks.push(currentWeek);
    }

    const labels: { col: number; text: string }[] = [];
    let lastMonth = -1;
    builtWeeks.forEach((wk, colIdx) => {
      const firstInWeek = wk.find((slot) => slot !== null);
      if (!firstInWeek) return;
      const monthIdx = Number(firstInWeek.date.split('-')[1]) - 1;
      if (monthIdx !== lastMonth) {
        if (labels.length > 0 && colIdx - labels[labels.length - 1].col < 3) {
          labels[labels.length - 1] = { col: colIdx, text: MONTH_NAMES[monthIdx] };
        } else {
          labels.push({ col: colIdx, text: MONTH_NAMES[monthIdx] });
        }
        lastMonth = monthIdx;
      }
    });

    return { weeks: builtWeeks, monthLabels: labels };
  }, [contribDays]);

  const getGithubGreenFill = (lvl: number) => {
    switch (lvl) {
      case 4:
        return '#39d353';
      case 3:
        return '#2ea043';
      case 2:
        return '#1f883d';
      case 1:
        return '#155d34';
      default:
        return '#1c2430';
    }
  };

  const getGithubGreenStyle = (lvl: number) => {
    switch (lvl) {
      case 4:
        return 'bg-[#39d353]';
      case 3:
        return 'bg-[#2ea043]';
      case 2:
        return 'bg-[#1f883d]';
      case 1:
        return 'bg-[#155d34]';
      default:
        return 'bg-[#1c2430] ring-1 ring-inset ring-white/[0.12]';
    }
  };

  return (
    <section id="experience" className="scroll-mt-24 py-20 px-4 sm:px-8 relative z-10 overflow-hidden">
      {/* Subtle Ambient Cosmic Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/4 w-[42rem] h-[42rem] rounded-full bg-violet-700/10 blur-[160px] -z-10"
      />

      <div className="max-w-6xl mx-auto space-y-12">
        {/* ===================================================================
            SECTION HEADER + SINGLE-LINE SLIDING SEGMENTED FILTER DOCK
           =================================================================== */}
        <div className="text-center space-y-3 max-w-5xl mx-auto">
          <h2 className="font-display text-2xl sm:text-[2.15rem] md:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12] lg:whitespace-nowrap">
            Professional Experience &amp;{' '}
            <span className="whitespace-nowrap bg-gradient-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Cloud Impact.
            </span>
          </h2>

          <p className="text-xs sm:text-[13.5px] lg:text-[15px] text-slate-300/90 leading-relaxed max-w-3xl mx-auto lg:whitespace-nowrap">
            Hands-on cloud internships, infrastructure training, and open-source collaboration
            across AWS, Google Cloud, and GitHub.
          </p>

          {/* Segmented Glass Filter Dock with Sliding Violet Capsule */}
          <div className="pt-3 flex justify-center">
            <div className="max-w-full overflow-x-auto no-scrollbar py-0.5 px-1">
              <div
                ref={filterDockRef}
                role="tablist"
                aria-label="Experience tracks"
                className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-[#0a081c]/88 border border-violet-400/22 backdrop-blur-2xl shadow-[0_14px_38px_rgba(3,2,14,0.62),inset_0_1px_0_rgba(255,255,255,0.07)] whitespace-nowrap"
              >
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
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        filterTabRefs.current[tab.id] = el;
                      }}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setFilter(tab.id)}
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

        {/* ===================================================================
            SCROLL-ANIMATED CENTERED ALTERNATING BEAM TIMELINE
           =================================================================== */}
        <div ref={timelineRef} className="relative py-2">
          {/* Unlit Vertical Spine Track (Left on Mobile, Exact Center on Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-5 md:left-1/2 -translate-x-1/2 w-[2px] rounded-full bg-gradient-to-b from-violet-400/15 via-slate-600/35 to-violet-400/10"
          />

          {/* Scroll-Drawn Glowing Cosmic-Violet Laser Beam + Locked Comet Tip */}
          <div
            aria-hidden="true"
            style={{ height: `${beamState.beamPx}px` }}
            className="pointer-events-none absolute top-0 left-5 md:left-1/2 -translate-x-1/2 w-[2.5px] rounded-full bg-gradient-to-b from-indigo-400 via-violet-400 to-fuchsia-300 shadow-[0_0_18px_rgba(167,139,250,0.85),0_0_34px_rgba(139,92,246,0.5)] z-20 transition-[height] duration-75 ease-out"
          >
            {beamState.beamPx > 2 && beamState.beamPx < beamState.trackPx - 2 && (
              <span className="block absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                <span className="block w-7 h-7 rounded-full bg-violet-400/35 blur-md" />
                <span className="block absolute inset-0 m-auto w-3 h-3 rounded-full bg-white border-2 border-violet-300 shadow-[0_0_16px_4px_rgba(167,139,250,0.95)]" />
              </span>
            )}
          </div>

          {/* Alternating Milestone Rows */}
          <div className="space-y-9 md:space-y-12 relative z-10">
            {filteredExperiences.map((exp, idx) => {
              const meta = EXP_VISUAL_META[exp.id] || EXP_VISUAL_META.smarted;
              const isCardLeft = idx % 2 === 0;
              const isReached = Boolean(beamState.reached[exp.id]);
              const displayIndex =
                filter === 'All' ? exp.index : String(idx + 1).padStart(2, '0');

              /* Reusable Executive Experience Card */
              const experienceCard = (
                <div
                  className={`transition-all duration-500 ease-out will-change-transform ${
                    isReached
                      ? 'opacity-100 translate-x-0 translate-y-0'
                      : isCardLeft
                      ? 'opacity-65 md:-translate-x-3 translate-y-2'
                      : 'opacity-65 md:translate-x-3 translate-y-2'
                  }`}
                >
                  <Tilt3DCard
                    maxTilt={4}
                    glareColor={meta.glowColor}
                    className={`glass-card rounded-2xl overflow-hidden relative border transition-all duration-500 ${
                      isReached
                        ? 'border-violet-400/42 bg-[#0b0920]/92 shadow-[0_22px_55px_-14px_rgba(88,28,135,0.42)]'
                        : 'border-violet-400/18 bg-[#09071a]/82'
                    }`}
                  >
                    {/* Luminous Top Edge Gradient Rim */}
                    <div
                      className={`h-[2.5px] w-full bg-gradient-to-r ${meta.topBarGradient} transition-opacity duration-500 ${
                        isReached ? 'opacity-100' : 'opacity-55'
                      }`}
                    />

                    <div className="p-5 sm:p-6 space-y-3.5 relative z-10">
                      {/* Top Row: Organization Pill + Verified Credential Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${meta.orgPillStyle}`}
                        >
                          <span>
                            {exp.organization}
                            {exp.subOrganization ? ` · ${exp.subOrganization}` : ''}
                          </span>
                        </span>

                        {exp.verifiedBadge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-emerald-500/14 text-emerald-300 border border-emerald-400/35">
                            <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span>{exp.verifiedBadge}</span>
                          </span>
                        )}
                      </div>

                      {/* Role Title + Brand Icon (+ Mobile Date Pill) */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.42)] ${meta.iconBg}`}
                          >
                            {meta.renderIcon()}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-display text-lg sm:text-[1.18rem] font-bold text-white tracking-tight leading-snug">
                              {exp.role}
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5 md:hidden font-mono-tech">
                              {exp.period} · {exp.mode}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Concise Resume-Grounded Impact Bullets */}
                      <ul className="border-t border-violet-400/15 pt-3 space-y-2">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200/92 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 transition-all duration-500 ${
                                isReached
                                  ? 'bg-violet-300 shadow-[0_0_8px_rgba(167,139,250,0.95)]'
                                  : 'bg-violet-400/55'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Compact Violet Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {exp.skills.map((sk) => (
                          <span
                            key={sk}
                            className="px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-violet-950/50 border border-violet-400/22 text-violet-100/95"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );

              /* Reusable Opposite-Side Architectural Numeral + Date Lockup */
              const milestoneMetaBlock = (align: 'left' | 'right') => (
                <div
                  className={`hidden md:flex flex-col justify-center gap-1.5 transition-all duration-500 select-none ${
                    align === 'right'
                      ? 'items-end text-right pr-2 lg:pr-4'
                      : 'items-start text-left pl-2 lg:pl-4'
                  } ${isReached ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-1.5'}`}
                >
                  {/* Clean Geometric Stroked Numeral (01..04) */}
                  <span
                    aria-hidden="true"
                    style={{
                      WebkitTextStroke: isReached
                        ? '1.6px rgba(196, 181, 253, 0.78)'
                        : '1.4px rgba(148, 163, 184, 0.28)',
                      color: isReached ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                      filter: isReached
                        ? 'drop-shadow(0 0 18px rgba(139, 92, 246, 0.38))'
                        : 'none',
                    }}
                    className="font-display text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-none transition-all duration-500"
                  >
                    {displayIndex}
                  </span>

                  {/* Crisp Monospace Date Pill */}
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase border transition-all duration-500 ${
                      isReached
                        ? 'bg-violet-500/14 border-violet-400/45 text-violet-200 shadow-[0_0_18px_rgba(139,92,246,0.22)]'
                        : 'bg-[#0b091c]/70 border-white/10 text-slate-400'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                    <span>{exp.period}</span>
                  </div>

                  {/* Subtle Mode Sub-Label */}
                  <span className="text-xs font-medium text-slate-400 px-1">
                    {exp.mode}
                  </span>
                </div>
              );

              return (
                <div
                  key={exp.id}
                  className="relative pl-12 md:pl-0 grid grid-cols-1 md:grid-cols-[1fr_4.5rem_1fr] items-center"
                >
                  {/* LEFT COLUMN (Card on Even Rows | Stroked Numeral + Date on Odd Rows) */}
                  <div>
                    {isCardLeft ? experienceCard : milestoneMetaBlock('right')}
                  </div>

                  {/* CENTER SPINE NODE + HORIZONTAL CONNECTOR ARM */}
                  <div className="absolute left-5 top-7 -translate-x-1/2 md:static md:translate-x-0 flex items-center justify-center h-full">
                    {/* Desktop Horizontal Glowing Connector Arm */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1.5px] w-8 transition-all duration-500 ${
                        isCardLeft
                          ? 'left-0 bg-gradient-to-l'
                          : 'right-0 bg-gradient-to-r'
                      } ${
                        isReached
                          ? 'from-violet-300/85 to-violet-400/15 shadow-[0_0_10px_rgba(167,139,250,0.7)]'
                          : 'from-slate-600/35 to-transparent'
                      }`}
                    />

                    {/* Igniting Milestone Ring Node */}
                    <div
                      ref={(el) => {
                        nodeRefs.current[exp.id] = el;
                      }}
                      aria-hidden="true"
                      className="relative flex items-center justify-center z-20"
                    >
                      {/* Outer Aura Ring when Reached */}
                      <span
                        className={`absolute w-9 h-9 rounded-full transition-all duration-500 ${
                          isReached
                            ? 'bg-violet-500/25 scale-100 opacity-100'
                            : 'bg-transparent scale-50 opacity-0'
                        }`}
                      />
                      <span
                        className={`relative w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                          isReached
                            ? 'bg-[#120d2e] border-violet-200 shadow-[0_0_20px_rgba(167,139,250,0.95)] scale-110'
                            : 'bg-[#080616] border-slate-500/45 scale-100'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full transition-all duration-500 ${
                            isReached ? 'bg-violet-200 scale-100' : 'bg-slate-600/60 scale-75'
                          }`}
                        />
                      </span>
                    </div>
                  </div>

                  {/* RIGHT COLUMN (Stroked Numeral + Date on Even Rows | Card on Odd Rows) */}
                  <div>
                    {isCardLeft ? milestoneMetaBlock('left') : experienceCard}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================================================================
            FULL-WIDTH EXECUTIVE @YASH-JAIN2006 LIVE GITHUB TELEMETRY BENTO
           =================================================================== */}
        <Tilt3DCard
          maxTilt={3}
          glareColor="rgba(167, 139, 250, 0.18)"
          className="glass-card rounded-3xl overflow-hidden border border-violet-400/28 bg-[#09071b]/88"
        >
          <div className="h-[2.5px] w-full bg-gradient-to-r from-violet-400 via-indigo-400 to-emerald-400" />

          <div className="p-6 sm:p-7 space-y-5 relative z-10">
            {/* Top Bar: Identity + Live KPI Pills + Single GitHub Profile CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-violet-400/15">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/35 flex items-center justify-center text-white shadow-[0_0_18px_rgba(139,92,246,0.28)] shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-white leading-tight">
                    @{GITHUB_HIGHLIGHTS.username}
                  </div>
                  <div className="font-mono-tech text-[11px] text-violet-300/90">
                    Live GitHub Commit &amp; Open-Source Telemetry
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3.5 py-1.5 rounded-xl bg-[#0d0a22]/90 border border-violet-400/22 flex items-baseline gap-2">
                  <span className="font-display text-base sm:text-lg font-extrabold text-[#39d353] tabular-nums">
                    {totalContributions}
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-slate-300">
                    Contributions
                  </span>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-[#0d0a22]/90 border border-violet-400/22 flex items-baseline gap-2">
                  <span className="font-display text-base sm:text-lg font-extrabold text-white tabular-nums">
                    {publicRepos}
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-slate-300">
                    Public Repos
                  </span>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-[#0d0a22]/90 border border-violet-400/22 flex items-baseline gap-2">
                  <span className="font-display text-base sm:text-lg font-extrabold text-violet-300">
                    GSSoC ’25
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-slate-300">
                    Contributor
                  </span>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-violet-glow"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom 12-Col Split: 53-Week Green Contribution Matrix (Left) + 3 Earned Achievements (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT (8 cols): Authentic High-Visibility GitHub Green Contribution Calendar */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#f0f6fc] tabular-nums">
                    {totalContributions} contributions in the last year
                  </span>
                  <button
                    type="button"
                    onClick={syncLiveGithub}
                    title="Click to force live refresh from GitHub"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#b1bac4] hover:text-white transition-colors cursor-pointer"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        liveSynced ? 'bg-[#39d353]' : 'bg-violet-400'
                      }`}
                    />
                    <span>{liveSynced ? 'Live GitHub' : 'Last 12 Months'}</span>
                    <RefreshCw
                      className={`w-3 h-3 text-[#8b949e] ${
                        isSyncing ? 'animate-spin text-[#39d353]' : ''
                      }`}
                    />
                  </button>
                </div>

                <div
                  className="px-3.5 py-3.5 rounded-xl bg-[#0d1117] border border-[#3d444d] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] flex-1 flex flex-col justify-between"
                  aria-label="Original GitHub contribution calendar for Yash-Jain2006"
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {(() => {
                    const CELL = 10.5;
                    const GAP = 2.4;
                    const STEP = CELL + GAP;
                    const LEFT_W = 30;
                    const TOP_H = 18;
                    const svgW = LEFT_W + Math.max(weeks.length, 53) * STEP - GAP + 2;
                    const svgH = TOP_H + 7 * STEP - GAP + 2;

                    return (
                      <svg
                        viewBox={`0 0 ${svgW} ${svgH}`}
                        className="w-full h-auto block select-none"
                        role="img"
                        aria-label={`${totalContributions} GitHub contributions in the last year`}
                      >
                        {monthLabels.map((m) => (
                          <text
                            key={`${m.text}-${m.col}`}
                            x={LEFT_W + m.col * STEP}
                            y={12}
                            fill="#d0d7de"
                            fontSize="10.5"
                            fontWeight="600"
                            fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
                          >
                            {m.text}
                          </text>
                        ))}

                        {[
                          { row: 1, label: 'Mon' },
                          { row: 3, label: 'Wed' },
                          { row: 5, label: 'Fri' },
                        ].map((wd) => (
                          <text
                            key={wd.label}
                            x={0}
                            y={TOP_H + wd.row * STEP + CELL / 2}
                            dominantBaseline="central"
                            fill="#c9d1d9"
                            fontSize="10"
                            fontWeight="500"
                            fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
                          >
                            {wd.label}
                          </text>
                        ))}

                        {weeks.map((wk, cIdx) =>
                          wk.map((day, rIdx) => {
                            if (!day) return null;
                            const isHovered = hoveredDay?.date === day.date;
                            return (
                              <rect
                                key={day.date}
                                x={LEFT_W + cIdx * STEP}
                                y={TOP_H + rIdx * STEP}
                                width={CELL}
                                height={CELL}
                                rx={2.3}
                                ry={2.3}
                                fill={getGithubGreenFill(day.level)}
                                stroke={
                                  isHovered
                                    ? '#ffffff'
                                    : day.level === 0
                                    ? 'rgba(240,246,252,0.12)'
                                    : 'rgba(255,255,255,0.08)'
                                }
                                strokeWidth={isHovered ? 1.6 : 0.85}
                                className="cursor-pointer transition-opacity"
                                onMouseEnter={() => setHoveredDay(day)}
                                onClick={() => setHoveredDay(day)}
                              >
                                <title>{day.tooltip}</title>
                              </rect>
                            );
                          })
                        )}
                      </svg>
                    );
                  })()}

                  <div className="flex items-center justify-between gap-2 pt-2.5 mt-2 border-t border-[#30363d] text-[11px] text-[#c9d1d9]">
                    <span
                      className={`truncate ${
                        hoveredDay ? 'text-[#f0f6fc] font-semibold' : 'text-[#b1bac4]'
                      }`}
                    >
                      {hoveredDay ? (
                        hoveredDay.tooltip
                      ) : (
                        <>
                          <span className="sm:hidden">Tap any square for daily commits</span>
                          <span className="hidden sm:inline">
                            Hover any square to inspect daily commits
                          </span>
                        </>
                      )}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0 select-none font-medium text-[#c9d1d9]">
                      <span>Less</span>
                      {[0, 1, 2, 3, 4].map((lvl) => (
                        <span
                          key={lvl}
                          className={`w-3 h-3 rounded-[2.5px] ${getGithubGreenStyle(lvl)}`}
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT (4 cols): Official 3-Badge GitHub Earned Achievements Showcase */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#f0f6fc]">Earned achievements</span>
                  <span className="font-mono-tech text-[10.5px] text-[#8b949e]">
                    3 Verified Badges
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 flex-1">
                  {GITHUB_HIGHLIGHTS.badges.map((badge) => (
                    <a
                      key={badge.name}
                      href={`${PROFILE.github}?tab=achievements`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${badge.name}${badge.tierLabel ? ` (${badge.tierLabel})` : ''} — ${badge.detail}`}
                      className="group relative p-3 rounded-xl bg-[#0d1117] border border-[#30363d] hover:border-[#58a6ff]/65 transition-all flex flex-col items-center justify-center text-center gap-2.5 shadow-inner"
                    >
                      {badge.isNew && (
                        <span className="absolute top-2 right-2 text-[9.5px] font-semibold text-[#58a6ff] leading-none">
                          New
                        </span>
                      )}

                      <div className="pt-1 flex items-center justify-center">
                        <img
                          src={badge.logo}
                          alt={`GitHub Achievement: ${badge.name}`}
                          className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-1 leading-tight">
                        <span className="text-[11px] sm:text-xs font-semibold text-[#e6edf3] group-hover:text-white">
                          {badge.name}
                        </span>
                        {badge.tierLabel && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#f8c5a2] text-[#3d2419] font-mono-tech text-[9.5px] font-bold leading-none">
                            {badge.tierLabel}
                          </span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};
