import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  Eye,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenResume: () => void;
}

// Ordered strictly in exact top-to-bottom page scroll order:
// Home (#top) -> Projects (#projects) -> About (#architecture) -> Experience (#experience) -> Skills (#credentials) -> Certs (#certs) -> Contact (#contact)
const NAV_ITEMS = [
  { id: 'top', elId: 'top', label: 'Home', href: '#top' },
  { id: 'projects', elId: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', elId: 'architecture', label: 'About', href: '#architecture' },
  { id: 'experience', elId: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', elId: 'credentials', label: 'Skills', href: '#credentials' },
  { id: 'certs', elId: 'certs', label: 'Certs', href: '#certs' },
  { id: 'contact', elId: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
}) => {
  const [activeSection, setActiveSection] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const updateSlidingPill = useCallback((sectionId: string) => {
    const el = itemRefs.current[sectionId];
    if (!el || el.offsetWidth === 0) return;
    setPillStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      if (y < 120) {
        setActiveSection('top');
        return;
      }

      // Ensure Contact activates cleanly when scrolled near the bottom of the document
      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const triggerY = Math.min(280, Math.max(180, window.innerHeight * 0.34));
      let current = 'top';
      for (const s of NAV_ITEMS) {
        if (s.id === 'top') continue;
        const el = document.getElementById(s.elId);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = s.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    updateSlidingPill(activeSection);
    const onResize = () => {
      requestAnimationFrame(() => updateSlidingPill(activeSection));
    };
    window.addEventListener('resize', onResize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      ro = new ResizeObserver(() => updateSlidingPill(activeSection));
      ro.observe(navRef.current);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => updateSlidingPill(activeSection)).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [activeSection, updateSlidingPill]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, navId: string, elId: string) => {
      e.preventDefault();
      setActiveSection(navId);
      setMobileOpen(false);

      if (elId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const sectionEl = document.getElementById(elId);
      if (!sectionEl) return;

      const navH = 64;
      if (elId === 'contact') {
        // Measure the inner contact content block (excluding bottom padding) so the entire
        // Contact section — from the top "Available" badge to the bottom action row — fits cleanly in view
        const contentEl = (sectionEl.firstElementChild as HTMLElement | null) || sectionEl;
        const rect = contentEl.getBoundingClientRect();
        const availH = Math.max(320, window.innerHeight - navH);
        const topGap =
          rect.height < availH
            ? Math.max(18, Math.min(34, Math.round((availH - rect.height) / 2)))
            : 16;
        const targetY = Math.max(0, rect.top + window.scrollY - (navH + topGap));
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const targetY = Math.max(0, rect.top + window.scrollY - (navH + 14));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    []
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#060512]/92 backdrop-blur-2xl border-b border-violet-400/20 shadow-[0_12px_40px_rgba(0,0,0,0.82)] py-2.5'
          : 'bg-gradient-to-b from-[#05050c]/85 via-[#05050c]/45 to-transparent py-3.5'
      } px-4 sm:px-8 lg:px-5 xl:px-8`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5 xl:gap-4">
        {/* LEFT: Bespoke Geometric 'YJ' Prism Logo + Enhanced Signature Name */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top', 'top')}
          aria-label="Yash Jain — Home"
          className="focus:outline-none shrink-0"
        >
          <BrandLogo />
        </a>

        {/* CENTER: Floating Glassy Pill Navigation Dock with Smooth Sliding Active Indicator */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0d0a20]/88 border border-violet-400/25 backdrop-blur-2xl shadow-[0_10px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.09)]"
        >
          {/* Smoothly Sliding Glowing Violet Active Pill */}
          {pillStyle.ready && (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                width: `${pillStyle.width}px`,
                transition:
                  'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), width 300ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 rounded-full bg-violet-600/38 border border-violet-400/55 shadow-[0_0_18px_rgba(139,92,246,0.45)]"
            />
          )}

          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id, item.elId)}
                className={`relative z-10 px-4 lg:px-3 xl:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? !pillStyle.ready
                      ? 'bg-violet-600/35 text-white border border-violet-400/50 shadow-[0_0_18px_rgba(139,92,246,0.42)]'
                      : 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Glowing "Let's Connect ->" Pill */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact', 'contact')}
            className="shimmer-sweep group hidden sm:inline-flex items-center gap-2 px-5 lg:px-4 xl:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#140f2e]/95 hover:bg-violet-600/30 text-white border border-violet-400/50 shadow-[0_0_24px_rgba(139,92,246,0.4),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all hover:-translate-y-0.5"
          >
            <span>Let’s Connect</span>
            <ArrowRight className="w-3.5 h-3.5 text-violet-300 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full btn-glass-outline text-white cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-3 glass-card rounded-3xl p-4 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-violet-400/15">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold btn-glass-outline cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-violet-300 shrink-0" />
              <span>Preview Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact', 'contact')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold btn-violet-glow text-white"
            >
              <span>Let’s Connect</span>
              <ArrowRight className="w-3.5 h-3.5 text-violet-200 shrink-0" />
            </a>
          </div>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.id, item.elId)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-violet-500/15 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
