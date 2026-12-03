import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CloudArchitectureBento } from './components/CloudArchitectureBento';
import { CloudCore3DCanvas } from './components/CloudCore3DCanvas';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ExperienceAndGithub } from './components/ExperienceAndGithub';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ResumeModal } from './components/ResumeModal';
import { SkillsAndCredentials } from './components/SkillsAndCredentials';
import type { FlagshipProject } from './data/portfolioData';

export function App() {
  const [paused3D, setPaused3D] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<FlagshipProject | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const anyModalOpen = resumeModalOpen || activeCaseStudy !== null;
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [resumeModalOpen, activeCaseStudy]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResumeModalOpen(false);
        setActiveCaseStudy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  return (
    <div className="min-h-screen relative selection:bg-violet-500/35 selection:text-violet-100">
      {/* Interactive Constellation Plexus Background on Scrolled Sections */}
      <CloudCore3DCanvas paused={paused3D} />

      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      <main className="relative z-10">
        <HeroSection
          paused3D={paused3D}
          onTogglePause3D={() => setPaused3D((p) => !p)}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        <ProjectsShowcase onSelectCaseStudy={(p) => setActiveCaseStudy(p)} />

        <CloudArchitectureBento />

        <ExperienceAndGithub />

        <SkillsAndCredentials />
      </main>

      <div className="relative z-10">
        <ContactAndFooter
          onOpenResume={() => setResumeModalOpen(true)}
          onShowToast={showToast}
        />
      </div>

      {/* Interactive Glassy Modals */}
      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <ProjectCaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      {/* Floating Glassy Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 glass-card rounded-2xl px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-violet-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
