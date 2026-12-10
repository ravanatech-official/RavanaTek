import React, { useState, useEffect, useCallback } from 'react';
import type { DeckScreen, SystemTelemetry, UserCvProfile } from './types.ts';
import { CONCEPTUAL_PROJECTS } from './data/projectsData.ts';
import { MatrixRainCanvas } from './components/MatrixRainCanvas.tsx';
import { WatermarkAnimatedLogo } from './components/WatermarkAnimatedLogo.tsx';
import { HeaderNav } from './components/HeaderNav.tsx';
import { CommandDeckFooter } from './components/CommandDeckFooter.tsx';
import { HomeScreen } from './components/screens/HomeScreen.tsx';
import { AboutScreen } from './components/screens/AboutScreen.tsx';
import { ServicesScreen } from './components/screens/ServicesScreen.tsx';
import { ProjectsScreen } from './components/screens/ProjectsScreen.tsx';
import { ContactScreen } from './components/screens/ContactScreen.tsx';
import { AiLabScreen } from './components/screens/AiLabScreen.tsx';
import { ProjectPreviewModal } from './components/modals/ProjectPreviewModal.tsx';
import { CvEditorModal } from './components/modals/CvEditorModal.tsx';

const SCREENS: DeckScreen[] = [
  { id: 'home', route: '/', label: 'HOME', title: 'RAVANA TECH | Simple, Fast, Professional Websites' },
  { id: 'about', route: '/about', label: 'ABOUT', title: 'ABOUT // RAVANA TECH | Simple, Fast, Professional Websites' },
  { id: 'systems', route: '/systems', label: 'SERVICES', title: 'SERVICES // RAVANA TECH | Web Development Studio' },
  { id: 'projects', route: '/projects', label: 'PROJECTS', title: 'PROJECTS // RAVANA TECH | Simple, Fast, Professional Websites' },
  { id: 'contact', route: '/contact', label: 'CONTACT', title: 'CONTACT // RAVANA TECH | Simple, Fast, Professional Websites' },
  { id: 'ai-lab', route: '/ai-lab', label: 'AI LAB', title: 'AI & AUTOMATION LAB // RAVANA TECH | Shanthapriya Silva' },
];

const DEFAULT_PROFILE: UserCvProfile = {
  name: 'SHANTHAPRIYA SILVA',
  title: 'FOUNDER, RAVANA TECH',
  phone: '+94 78 847 0610',
  email: 'info.ravanatech@gmail.com',
  location: 'Ja-Ela, Colombo, Sri Lanka',
  portfolioUrl: 'https://ravanatek.web.app/',
  profile:
    'Founder of Ravana Tech, a web design studio building simple, fast, professional websites for small businesses. Shanthapriya brings about 20 years of operations and document control experience and 10+ years of Microsoft Office expertise to every project — organised, precise, and delivered on time.',
  experience: [
    {
      role: 'Founder',
      company: 'Ravana Tech',
      dates: '2025 - Present',
      bullets: [
        'Builds simple, fast, professional websites for small businesses.',
        'Business websites, landing pages, portfolio websites, website redesigns, website care and updates, and menu / catalogue websites.',
        'About 20 years of operations and document control experience, and 10+ years of Microsoft Office expertise.',
      ],
    },
  ],
  education: [
    "St. John the Baptist's College, Kandana — G.C.E. A/L Arts, 2001–2004.",
    'Christ King National School, Tudella — G.C.E. O/L, 1990–2000.',
    'Languages: English (Professional Working Proficiency), Sinhala (Native).',
  ],
  skills: [
    'Microsoft Office: 10+ years — Word, Excel, PowerPoint, Outlook.',
    'Document Control & Data Entry: about 20 years of operations experience.',
    'Web Design: simple, fast, professional business websites.',
  ],
  rawCv: '',
};

export const App: React.FC = () => {
  const [screenIndex, setScreenIndex] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<string>('Bespoke High-Speed Websites');
  const [telemetry, setTelemetry] = useState<SystemTelemetry | null>(null);

  // Project Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalProjectIndex, setModalProjectIndex] = useState<number>(0);

  // CV Profile & Editor State
  const [userProfile, setUserProfile] = useState<UserCvProfile>(() => {
    try {
      const saved = localStorage.getItem('ravana_user_real_cv');
      if (saved) return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
    } catch (e) {}
    return DEFAULT_PROFILE;
  });
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);

  // Switch Screen Handler
  const navigateTo = useCallback((target: string | number, updateHistory = true) => {
    let nextIndex = 0;
    if (typeof target === 'number') {
      nextIndex = Math.max(0, Math.min(SCREENS.length - 1, target));
    } else {
      const clean = String(target || '').toLowerCase().replace(/^[/#]+|[/#]+$/g, '').trim();
      const idx = SCREENS.findIndex((s) => s.id === clean || s.route === `/${clean}`);
      nextIndex = idx !== -1 ? idx : 0;
    }

    setScreenIndex(nextIndex);
    const screen = SCREENS[nextIndex];
    if (screen) {
      document.title = screen.title;
      if (updateHistory && window.location.pathname !== screen.route) {
        window.history.pushState({ screenIndex: nextIndex, screenId: screen.id }, '', screen.route);
      }
    }
  }, []);

  // Fetch telemetry
  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.telemetry) setTelemetry(data);
      })
      .catch(() => {});
  }, []);

  // Popstate & Initial Route setup
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (e.state && typeof e.state.screenIndex === 'number') {
        navigateTo(e.state.screenIndex, false);
      } else {
        navigateTo(window.location.pathname, false);
      }
    };

    const path = window.location.pathname;
    const hash = window.location.hash;
    if (hash && hash.startsWith('#preview=')) {
      const pid = hash.replace('#preview=', '');
      const idx = CONCEPTUAL_PROJECTS.findIndex((p) => p.id === pid);
      if (idx !== -1) {
        setModalProjectIndex(idx);
        setModalOpen(true);
      }
    }
    navigateTo(path, false);

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigateTo]);

  // Keyboard hotkeys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

      if (modalOpen || cvModalOpen) return;

      if (screenIndex === 5) {
        if (e.key === 'Escape') {
          e.preventDefault();
          navigateTo('contact');
        }
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (screenIndex < 4) navigateTo(screenIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (screenIndex > 0) navigateTo(screenIndex - 1);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        navigateTo(parseInt(e.key, 10) - 1);
      } else if (e.key === '6' || e.key.toLowerCase() === 'l') {
        e.preventDefault();
        navigateTo('ai-lab');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screenIndex, modalOpen, cvModalOpen, navigateTo]);

  // Mouse Wheel & Mobile Touch Swipe Navigation Engine
  useEffect(() => {
    let accumulatedWheelDelta = 0;
    let wheelResetTimer: any = null;
    let isTransitioning = false;

    const handleWheel = (e: WheelEvent) => {
      if (modalOpen || cvModalOpen) return;

      const activeScreenEl = document.querySelector<HTMLElement>('.deck-screen.deck-screen-active');
      if (!activeScreenEl) return;

      // Inside AI Lab, scroll internally without deck transitions
      if (activeScreenEl.id === 'ai-lab') return;

      const scrollableHeight = activeScreenEl.scrollHeight - activeScreenEl.clientHeight;
      const hasScroll = scrollableHeight > 10;
      const atTop = !hasScroll || activeScreenEl.scrollTop <= 8;
      const atBottom = !hasScroll || activeScreenEl.scrollTop >= scrollableHeight - 14;

      accumulatedWheelDelta += e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        accumulatedWheelDelta = 0;
      }, 180);

      if (isTransitioning) return;

      // Downward scroll / Next Screen (stops at screen 4 / Contact)
      if (accumulatedWheelDelta > 28 && atBottom) {
        if (screenIndex < 4) {
          isTransitioning = true;
          accumulatedWheelDelta = 0;
          navigateTo(screenIndex + 1);
          setTimeout(() => {
            isTransitioning = false;
          }, 420);
        }
      }
      // Upward scroll / Previous Screen
      else if (accumulatedWheelDelta < -28 && atTop) {
        if (screenIndex > 0 && screenIndex <= 4) {
          isTransitioning = true;
          accumulatedWheelDelta = 0;
          navigateTo(screenIndex - 1);
          setTimeout(() => {
            isTransitioning = false;
          }, 420);
        }
      }
    };

    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (modalOpen || cvModalOpen) return;
      const activeScreenEl = document.querySelector<HTMLElement>('.deck-screen.deck-screen-active');
      if (!activeScreenEl || activeScreenEl.id === 'ai-lab') return;

      if (e.changedTouches && e.changedTouches.length > 0) {
        const diffX = e.changedTouches[0].clientX - touchStartX;
        const diffY = e.changedTouches[0].clientY - touchStartY;
        const absX = Math.abs(diffX);
        const absY = Math.abs(diffY);

        const scrollableHeight = activeScreenEl.scrollHeight - activeScreenEl.clientHeight;
        const hasScroll = scrollableHeight > 10;
        const atTop = !hasScroll || activeScreenEl.scrollTop <= 8;
        const atBottom = !hasScroll || activeScreenEl.scrollTop >= scrollableHeight - 14;

        if (isTransitioning) return;

        // Horizontal swipe (left = next, right = prev)
        if (absX > 45 && absX > absY * 1.2) {
          if (diffX < 0 && screenIndex < 4) {
            navigateTo(screenIndex + 1);
          } else if (diffX > 0 && screenIndex > 0) {
            navigateTo(screenIndex - 1);
          }
        }
        // Vertical swipe
        else if (absY > 45 && absY > absX * 1.2) {
          if (diffY < 0 && atBottom && screenIndex < 4) {
            navigateTo(screenIndex + 1);
          } else if (diffY > 0 && atTop && screenIndex > 0) {
            navigateTo(screenIndex - 1);
          }
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      clearTimeout(wheelResetTimer);
    };
  }, [screenIndex, modalOpen, cvModalOpen, navigateTo]);

  // Modal navigation
  const handleOpenProjectModal = (index: number) => {
    setModalProjectIndex(index);
    setModalOpen(true);
    const p = CONCEPTUAL_PROJECTS[index];
    if (p) {
      window.history.replaceState(null, '', `#preview=${p.id}`);
    }
  };

  const handleCloseProjectModal = () => {
    setModalOpen(false);
    if (window.location.hash.startsWith('#preview=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleNavigateModal = (direction: number) => {
    let nextIdx = modalProjectIndex + direction;
    if (nextIdx < 0) nextIdx = CONCEPTUAL_PROJECTS.length - 1;
    if (nextIdx >= CONCEPTUAL_PROJECTS.length) nextIdx = 0;
    setModalProjectIndex(nextIdx);
    const p = CONCEPTUAL_PROJECTS[nextIdx];
    if (p) {
      window.history.replaceState(null, '', `#preview=${p.id}`);
    }
  };

  const handleSaveCv = (updated: UserCvProfile) => {
    setUserProfile(updated);
    try {
      localStorage.setItem('ravana_user_real_cv', JSON.stringify(updated));
    } catch (e) {}
    setCvModalOpen(false);
  };

  const handleResetCv = () => {
    try {
      localStorage.removeItem('ravana_user_real_cv');
    } catch (e) {}
    setUserProfile(DEFAULT_PROFILE);
    setCvModalOpen(false);
  };

  const currentScreen = SCREENS[screenIndex] || SCREENS[0];

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Header */}
      <HeaderNav currentScreenId={currentScreen.id} onNavigate={(id) => navigateTo(id)} />

      {/* Main Command Deck */}
      <main className="l-main" id="main-content" role="main">
        {/* Matrix Rain Canvas */}
        <MatrixRainCanvas />

        {/* Global Logo Watermark with Glowing Cyber Eyes */}
        <WatermarkAnimatedLogo />

        {/* Screens */}
        <HomeScreen
          isActive={screenIndex === 0}
          onNavigate={(id) => navigateTo(id)}
          projectCount={CONCEPTUAL_PROJECTS.length}
        />

        <AboutScreen
          isActive={screenIndex === 1}
          onNavigate={(id) => navigateTo(id)}
        />

        <ServicesScreen
          isActive={screenIndex === 2}
          onNavigate={(id) => navigateTo(id)}
          onSelectService={(svc) => setSelectedService(svc)}
        />

        <ProjectsScreen
          isActive={screenIndex === 3}
          projects={CONCEPTUAL_PROJECTS}
          onOpenPreview={handleOpenProjectModal}
        />

        <ContactScreen
          isActive={screenIndex === 4}
          selectedService={selectedService}
          onNavigate={(id) => navigateTo(id)}
        />

        <AiLabScreen
          isActive={screenIndex === 5}
          onNavigate={(id) => navigateTo(id)}
          onOpenCvEditor={() => setCvModalOpen(true)}
          userProfile={userProfile}
        />
      </main>

      {/* Command Deck Footer */}
      <CommandDeckFooter
        screens={SCREENS}
        currentIndex={screenIndex}
        onNavigateIndex={(idx) => navigateTo(idx)}
        telemetry={telemetry}
      />

      {/* Interactive Project Preview Lightbox Modal */}
      <ProjectPreviewModal
        isOpen={modalOpen}
        currentIndex={modalProjectIndex}
        projects={CONCEPTUAL_PROJECTS}
        onClose={handleCloseProjectModal}
        onNavigateModal={handleNavigateModal}
      />

      {/* Real CV Customizer Modal */}
      <CvEditorModal
        isOpen={cvModalOpen}
        userProfile={userProfile}
        onSave={handleSaveCv}
        onReset={handleResetCv}
        onClose={() => setCvModalOpen(false)}
      />
    </>
  );
};
