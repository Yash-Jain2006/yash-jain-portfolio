import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  TrendingUp,
  X,
} from 'lucide-react';
import type { FlagshipProject } from '../data/portfolioData';

interface ProjectCaseStudyModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Architecture and Case Study`}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain bento-card rounded-3xl p-6 sm:p-8 space-y-6 bg-[var(--bg-card-solid)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="space-y-1">
            <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
              CASE STUDY {project.number} // {project.domainLabel}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {project.subtitle} · {project.timeline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]"
            >
              <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                {m.value}
              </div>
              <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Flow */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-cyan)]">
            <Cpu className="w-4 h-4" />
            <span>System Request &amp; Data Flow</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            {project.architectureFlow.map((node, i) => (
              <div
                key={node}
                className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    STAGE 0{i + 1}
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                    {node}
                  </div>
                </div>
                {i < project.architectureFlow.length - 1 && (
                  <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-[var(--accent-cyan)] shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Execution */}
        <div className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            Engineering Implementation
          </h3>
          <ul className="space-y-2">
            {project.engineeringHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CEO / Business Impact */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/[0.08] border border-amber-500/25 space-y-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-amber-400 font-semibold">
            <TrendingUp className="w-4 h-4" />
            <span>Business &amp; User Outcomes</span>
          </div>
          <ul className="space-y-2">
            {project.ceoImpactPoints.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer CTA */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[var(--bg-subtle)] text-[var(--text-primary)]"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-violet-glow"
          >
            <span>Launch {project.domainLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
