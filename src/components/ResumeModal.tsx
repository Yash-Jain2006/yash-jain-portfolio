import React, { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [resolvedPdfUrl, setResolvedPdfUrl] = useState<string>(PROFILE.resumeUrl);
  const [zoom, setZoom] = useState<number>(100);

  useEffect(() => {
    if (!open) return;
    setZoom(100);

    // Convert embedded base64 data:application/pdf URIs into a native Blob URL
    // so Download PDF & Open PDF in Tab work cleanly everywhere
    if (PROFILE.resumeUrl.startsWith('data:application/pdf;base64,')) {
      try {
        const b64 = PROFILE.resumeUrl.split(',')[1];
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);
        setResolvedPdfUrl(blobUrl);
        return () => URL.revokeObjectURL(blobUrl);
      } catch {
        setResolvedPdfUrl(PROFILE.resumeUrl);
      }
    } else {
      setResolvedPdfUrl(PROFILE.resumeUrl);
    }
  }, [open]);

  if (!open) return null;

  const adjustZoom = (delta: number) => {
    setZoom((prev) => Math.min(160, Math.max(70, prev + delta)));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#04030d]/88 backdrop-blur-xl"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Yash Jain Official Resume Preview"
    >
      <div
        className="w-full max-w-5xl h-[90vh] glass-card rounded-2xl sm:rounded-3xl flex flex-col overflow-hidden border border-violet-400/28 bg-[#09071a]/95 shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div className="px-4 sm:px-5 py-3 border-b border-violet-400/18 flex flex-wrap items-center justify-between gap-2.5 bg-[#0b0920]/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm text-white truncate">
                Yash_Jain_Resume.pdf
              </div>
              <div className="font-mono-tech text-[10.5px] text-slate-400 hidden sm:block">
                Official 1-Page Resume · Verified Snapshot
              </div>
            </div>
          </div>

          {/* Center Zoom Controls */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-violet-400/20">
            <button
              type="button"
              onClick={() => adjustZoom(-15)}
              disabled={zoom <= 70}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-40 cursor-pointer transition-colors"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              className="px-2 py-1 rounded-lg font-mono-tech text-[11px] text-slate-200 hover:text-white hover:bg-white/[0.06] cursor-pointer transition-colors inline-flex items-center gap-1"
              title="Reset zoom to 100%"
            >
              <span>{zoom}%</span>
              {zoom !== 100 && <RotateCcw className="w-2.5 h-2.5 text-violet-300" />}
            </button>
            <button
              type="button"
              onClick={() => adjustZoom(15)}
              disabled={zoom >= 160}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-40 cursor-pointer transition-colors"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Actions: Open PDF · Download PDF · Close */}
          <div className="flex items-center gap-2">
            <a
              href={resolvedPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.09] border border-violet-400/25 text-slate-200 hover:text-white transition-all"
            >
              <span>Open PDF</span>
              <ExternalLink className="w-3.5 h-3.5 text-violet-300" />
            </a>

            <a
              href={resolvedPdfUrl}
              download="Yash_Jain_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold btn-violet-glow text-white"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-violet-400/25 text-slate-300 hover:text-white cursor-pointer transition-colors"
              aria-label="Close resume viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-DPI Universal Resume Sheet Stage (Works on Web, Mobile, file:// & Sandboxed Viewers) */}
        <div className="flex-1 overflow-auto overscroll-contain bg-[#070612] px-3 sm:px-8 py-5 sm:py-7 flex justify-center items-start">
          <div
            style={{
              width: `${Math.round((820 * zoom) / 100)}px`,
              maxWidth: zoom <= 100 ? '100%' : 'none',
            }}
            className="transition-[width] duration-200 ease-out rounded-lg overflow-hidden bg-white shadow-[0_24px_70px_rgba(0,0,0,0.75)] ring-1 ring-white/15 shrink-0"
          >
            <img
              src={PROFILE.resumePreviewImage}
              alt="Yash Jain — Official 1-Page Resume"
              className="w-full h-auto block select-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
