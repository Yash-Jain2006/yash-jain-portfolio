import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  PenLine,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { BrandLogo } from './BrandLogo';

interface ContactAndFooterProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

interface InquiryTopic {
  id: string;
  defaultSubject: string;
  isCustom?: boolean;
}

const INQUIRY_TOPICS: InquiryTopic[] = [
  {
    id: 'Internship / Role',
    defaultSubject: 'Hiring Inquiry — Cloud & Full-Stack Engineering Opportunity',
  },
  {
    id: 'Project / Freelance',
    defaultSubject: 'Project Inquiry — Custom Web & Cloud Product Development',
  },
  {
    id: 'Collaboration',
    defaultSubject: 'Collaboration Proposal — Engineering & Open-Source Build',
  },
  {
    id: 'Just Saying Hi',
    defaultSubject: 'Connecting After Viewing Your Portfolio — Quick Hello',
  },
  { id: 'Custom', defaultSubject: '', isCustom: true },
];

const PRESET_SUBJECTS = new Set(
  INQUIRY_TOPICS.filter((t) => !t.isCustom).map((t) => t.defaultSubject)
);

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback for sandboxed iframes / file://
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  onOpenResume,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topicId, setTopicId] = useState<string>(INQUIRY_TOPICS[0].id);
  const [subject, setSubject] = useState<string>(INQUIRY_TOPICS[0].defaultSubject);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const subjectInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectTopic = (item: InquiryTopic) => {
    setTopicId(item.id);
    if (item.isCustom) {
      if (PRESET_SUBJECTS.has(subject.trim())) {
        setSubject('');
      }
      window.requestAnimationFrame(() => {
        subjectInputRef.current?.focus();
      });
    } else {
      setSubject(item.defaultSubject);
    }
  };

  const handleCopyEmail = async () => {
    await copyTextSafe(PROFILE.email);
    setCopiedEmail(true);
    onShowToast(`Copied ${PROFILE.email} to clipboard`);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const resolvedSubject =
    subject.trim() ||
    (topicId === 'Custom' ? 'Message from Portfolio' : INQUIRY_TOPICS[0].defaultSubject);

  const buildComposedBody = () => {
    const senderLine = name.trim()
      ? `Best,\n${name.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`
      : senderEmail.trim()
      ? `Reply-To: ${senderEmail.trim()}`
      : '';
    return [
      `Hi Yash,`,
      ``,
      message.trim() ||
        `I came across your portfolio and would love to connect regarding ${resolvedSubject.toLowerCase()}.`,
      ``,
      senderLine,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildGmailComposeUrl = () => {
    const su = encodeURIComponent(
      `${resolvedSubject}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(buildComposedBody());
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${su}&body=${body}`;
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (topicId === 'Custom' && !subject.trim()) {
      subjectInputRef.current?.focus();
      onShowToast('Please enter a custom subject line first.');
      return;
    }

    const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();
    if (web3Key) {
      try {
        setIsSubmitting(true);
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `${resolvedSubject}${name.trim() ? ` — ${name.trim()}` : ''}`,
            name: name.trim() || 'Portfolio Visitor',
            email: senderEmail.trim() || PROFILE.email,
            message: buildComposedBody(),
          }),
        });
        const data = await res.json();
        if (data?.success) {
          onShowToast('Message delivered directly to Yash’s inbox!');
          setMessage('');
          setIsSubmitting(false);
          return;
        }
      } catch {
        // Fall back to native mailto client if offline
      } finally {
        setIsSubmitting(false);
      }
    }

    const finalSubject = encodeURIComponent(
      `${resolvedSubject}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(buildComposedBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${finalSubject}&body=${body}`;
    onShowToast('Opening your email app with pre-filled subject & message...');
  };

  const handleWhatsAppSend = () => {
    if (topicId === 'Custom' && !subject.trim()) {
      subjectInputRef.current?.focus();
      onShowToast('Please enter a custom subject line first.');
      return;
    }
    const text = encodeURIComponent(`*${resolvedSubject}*\n\n${buildComposedBody()}`);
    window.open(
      `https://wa.me/916394084256?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
    onShowToast('Opening WhatsApp chat with pre-filled message...');
  };

  return (
    <>
      <div className="h-8 sm:h-12" aria-hidden="true" />
      <section
        id="contact"
        className="scroll-mt-[4.5rem] pt-2 pb-12 sm:pb-16 px-4 sm:px-8 relative z-10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-stretch">
          {/* LEFT (5 cols): Warm, Minimal, Friendly Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#061c18]/95 border border-emerald-400/65 backdrop-blur-xl text-xs font-semibold tracking-wide text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(255,255,255,0.15)]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                </span>
                <span>Available for Internships &amp; Projects</span>
              </span>

              <h2 className="font-display text-3xl sm:text-[2.25rem] font-bold tracking-tight text-white leading-[1.13]">
                Let’s connect and build{' '}
                <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  something great.
                </span>
              </h2>

              <p className="text-sm sm:text-[14.5px] text-slate-300/90 leading-relaxed">
                Have an internship opportunity, a product idea to bring to life, or just want to
                say hello? Feel free to reach out — I’m always happy to chat and usually reply
                within a few hours.
              </p>
            </div>

            {/* Unified, Minimal Direct-Reach Glass Card */}
            <div className="glass-card rounded-2xl bg-[#0a081d]/86 border border-violet-400/22 divide-y divide-violet-400/14 overflow-hidden">
              {/* Row 1: Email + Copy */}
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/14 border border-violet-400/28 text-violet-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-400 leading-none">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-white hover:text-violet-200 transition-colors truncate block mt-1"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-violet-500/18 border border-violet-400/22 text-xs font-medium text-slate-200 hover:text-white transition-all cursor-pointer shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-violet-300" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Row 2: Phone & Direct WhatsApp */}
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/14 border border-violet-400/28 text-violet-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-400 leading-none">
                      Phone &amp; WhatsApp
                    </div>
                    <a
                      href={`tel:${PROFILE.phoneRaw}`}
                      className="text-sm font-semibold text-white hover:text-violet-200 transition-colors block mt-1"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-emerald-500/16 border border-violet-400/22 hover:border-emerald-400/40 text-xs font-medium text-slate-200 hover:text-emerald-200 transition-all shrink-0"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Row 3: Location & Timezone */}
              <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-slate-300/90">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-violet-300 shrink-0" />
                  <span>Indore, India · IST (UTC+5:30)</span>
                </div>
                <span className="font-mono-tech text-[10.5px] text-slate-400">
                  Replies &lt; 24h
                </span>
              </div>
            </div>

            {/* Minimal 3-Link Strip: LinkedIn · GitHub · Resume */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0a081d]/82 hover:bg-violet-500/15 border border-violet-400/22 hover:border-violet-400/45 text-xs font-semibold text-slate-200 hover:text-white transition-all"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-sky-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0a081d]/82 hover:bg-violet-500/15 border border-violet-400/22 hover:border-violet-400/45 text-xs font-semibold text-slate-200 hover:text-white transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5 text-white" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0a081d]/82 hover:bg-violet-500/15 border border-violet-400/22 hover:border-violet-400/45 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-violet-300" />
                <span>Preview Resume</span>
              </button>
            </div>
          </div>

          {/* RIGHT (7 cols): Clean, Minimal, Friendly Message Card */}
          <div className="lg:col-span-7 flex min-w-0">
            <form
              onSubmit={handleEmailSubmit}
              className="w-full min-w-0 glass-card rounded-2xl overflow-hidden bg-[#0a081d]/86 border border-violet-400/24 shadow-[0_24px_60px_-16px_rgba(3,2,14,0.85)] flex flex-col justify-between"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-violet-400/80 via-purple-400/80 to-indigo-400/80" />

              <div className="p-5 sm:px-6 sm:py-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      Send a Message
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Pick a topic or write a custom subject — everything stays editable.
                    </p>
                  </div>
                </div>

                {/* Friendly 1-Click Topic Selector Pills (+ Custom Box) */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-slate-300">
                    What’s on your mind?
                  </span>
                  <div className="flex flex-wrap xl:flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                    {INQUIRY_TOPICS.map((item) => {
                      const active = topicId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTopic(item)}
                          className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            active
                              ? 'bg-violet-500/24 border border-violet-400/55 text-white shadow-[0_0_16px_rgba(139,92,246,0.28)]'
                              : 'bg-white/[0.03] border border-violet-400/18 text-slate-300 hover:text-white hover:border-violet-400/38'
                          }`}
                        >
                          {item.isCustom && (
                            <PenLine
                              className={`w-3 h-3 ${
                                active ? 'text-violet-200' : 'text-violet-300/85'
                              }`}
                            />
                          )}
                          <span>{item.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pre-Filled & Fully Editable Subject Line */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Subject
                    </label>
                    <span className="font-mono-tech text-[10px] text-violet-300/80">
                      {topicId === 'Custom' ? 'Custom Subject' : 'Pre-filled · Editable'}
                    </span>
                  </div>
                  <input
                    ref={subjectInputRef}
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      topicId === 'Custom'
                        ? 'Enter your custom subject line...'
                        : 'Subject line...'
                    }
                    className={`w-full px-3.5 py-2 rounded-xl text-base sm:text-sm bg-[#060514]/90 border focus:outline-none text-white placeholder:text-slate-500 transition-colors ${
                      topicId === 'Custom'
                        ? 'border-violet-400/45 focus:border-violet-300'
                        : 'border-violet-400/20 focus:border-violet-400/60'
                    }`}
                  />
                </div>

                {/* Minimal 2-Column Name & Email (No Placeholder Clutter) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl text-base sm:text-sm bg-[#060514]/90 border border-violet-400/20 focus:border-violet-400/60 focus:outline-none text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl text-base sm:text-sm bg-[#060514]/90 border border-violet-400/20 focus:border-violet-400/60 focus:outline-none text-white transition-colors"
                    />
                  </div>
                </div>

                {/* Friendly Compact Message Area */}
                <div className="space-y-1">
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Yash, I’d love to connect about..."
                    className="w-full min-h-[4.4rem] px-3.5 py-2 rounded-xl text-base sm:text-sm bg-[#060514]/90 border border-violet-400/20 focus:border-violet-400/60 focus:outline-none text-white placeholder:text-slate-500 resize-y transition-colors"
                  />
                </div>

                {/* Harmonious Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="shimmer-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-violet-glow cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSend}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.04] hover:bg-emerald-500/14 border border-violet-400/22 hover:border-emerald-400/40 text-slate-200 hover:text-emerald-200 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      <span>Chat on WhatsApp</span>
                    </button>
                  </div>

                  <a
                    href={buildGmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-violet-200 transition-colors"
                    title="Compose directly in Gmail Web"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FULL-BLEED ARCHITECTURAL EXECUTIVE FOOTER
         ===================================================================== */}
      <footer className="relative z-10 w-full border-t border-violet-400/18 bg-gradient-to-b from-[#09071d]/94 via-[#060514]/98 to-[#04030b] backdrop-blur-2xl overflow-hidden">
        {/* Luminous Cosmic-Violet Horizon Top Glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-400/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-44 rounded-full bg-violet-600/14 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-11 pb-9 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-10 items-start">
            {/* COL 1 (5 cols): Brand Lockup, Executive Pitch, Status & Social Dock */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="space-y-3">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-block focus:outline-none"
                >
                  <BrandLogo />
                </a>

                <p className="text-xs sm:text-[13px] text-slate-300/85 leading-relaxed max-w-md">
                  Cloud Computing &amp; Full-Stack Engineer turning AWS/GCP architectures and
                  product ideas into dependable, production-ready web platforms.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-400/30 text-[11px] font-medium text-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open to Cloud &amp; SWE Roles</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-violet-400/20 text-[11px] text-slate-300">
                    <MapPin className="w-3 h-3 text-violet-400 shrink-0" />
                    <span>Indore, India · IST</span>
                  </span>
                </div>
              </div>

              {/* Clean Social Icon Dock */}
              <div className="pt-0.5 flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub (@Yash-Jain2006)"
                  className="w-9 h-9 rounded-xl bg-white/[0.03] hover:bg-violet-500/18 border border-violet-400/22 hover:border-violet-400/60 flex items-center justify-center text-slate-300 hover:text-white transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn (in/yash-jain2006)"
                  className="w-9 h-9 rounded-xl bg-white/[0.03] hover:bg-violet-500/18 border border-violet-400/22 hover:border-violet-400/60 flex items-center justify-center text-slate-300 hover:text-white transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Yash Jain"
                  title={PROFILE.email}
                  className="w-9 h-9 rounded-xl bg-white/[0.03] hover:bg-violet-500/18 border border-violet-400/22 hover:border-violet-400/60 flex items-center justify-center text-slate-300 hover:text-white transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="Direct WhatsApp"
                  className="w-9 h-9 rounded-xl bg-white/[0.03] hover:bg-emerald-500/18 border border-violet-400/22 hover:border-emerald-400/55 flex items-center justify-center text-slate-300 hover:text-emerald-300 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* COL 2 (3 cols): Symmetrical 2×3 Navigation Grid */}
            <div className="lg:col-span-3 space-y-3.5">
              <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.2em] text-violet-300/90">
                Navigation
              </div>

              <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-[13.5px] pt-1">
                {[
                  { label: 'Home', elId: 'top', href: '#top' },
                  { label: 'Projects', elId: 'projects', href: '#projects' },
                  { label: 'About', elId: 'architecture', href: '#architecture' },
                  { label: 'Experience', elId: 'experience', href: '#experience' },
                  { label: 'Skills', elId: 'credentials', href: '#credentials' },
                  { label: 'Certs', elId: 'certs', href: '#certs' },
                ].map((nav) => (
                  <li key={nav.label}>
                    <a
                      href={nav.href}
                      onClick={(e) => {
                        e.preventDefault();
                        if (nav.elId === 'top') {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          return;
                        }
                        const el = document.getElementById(nav.elId);
                        if (!el) return;
                        const navH = 64;
                        const rect = el.getBoundingClientRect();
                        window.scrollTo({
                          top: Math.max(0, rect.top + window.scrollY - (navH + 14)),
                          behavior: 'smooth',
                        });
                      }}
                      className="text-slate-300/90 hover:text-white transition-colors inline-flex items-center gap-2 group whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400/65 group-hover:bg-violet-300 group-hover:scale-125 transition-all shrink-0" />
                      <span>{nav.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* COL 3 (4 cols): Co-Founded Flagship Venture — SKiL MATRiX */}
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.2em] text-violet-300/90">
                Co-Founded Venture
              </div>

              <a
                href="https://skilmatrix.site"
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-4 sm:p-5 rounded-2xl bg-[#0b0920]/85 hover:bg-violet-500/12 border border-violet-400/28 hover:border-violet-400/60 shadow-[0_14px_36px_rgba(2,1,12,0.55)] transition-all space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] shrink-0" />
                      <span className="text-sm sm:text-[15px] font-display font-bold text-white group-hover:text-violet-100 truncate">
                        SKiL MATRiX
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-violet-500/22 border border-violet-400/45 text-[10.5px] font-semibold text-violet-100 shrink-0">
                        Co-Founder
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300/88 leading-relaxed">
                    Live academic &amp; AI learning platform serving 10.4K+ engineering students
                    across 541+ curated resources.
                  </p>
                </div>

                <div className="pt-2.5 border-t border-violet-400/16 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-500/22 group-hover:bg-violet-500/35 border border-violet-400/50 text-xs font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.28)] transition-all">
                    <span>skilmatrix.site</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-violet-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <span className="font-mono-tech text-[11px] font-medium text-slate-300">
                    10.4K+ Students
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Crisp, Minimal Bottom Copyright & Back-to-Top Bar */}
        <div className="border-t border-white/[0.06] bg-[#03020a]/85">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-slate-400">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Engineered in Indore, India.
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.03] hover:bg-violet-500/18 border border-violet-400/22 hover:border-violet-400/45 text-[11px] font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3 text-violet-300" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
