import React, { useState, useEffect, useCallback } from 'react';
import type { DeckScreen, SystemTelemetry } from './types.ts';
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
import { ProjectPreviewModal } from './components/modals/ProjectPreviewModal.tsx';

const SCREENS: DeckScreen[] = [
  { id: 'home', route: '/', label: 'HOME', title: 'RAVANA TECH — Simple, Fast, Professional Websites' },
  { id: 'about', route: '/about', label: 'ABOUT', title: 'ABOUT // RAVANA TECH | Simple, Fast, Professional Websites' },
  { id: 'systems', route: '/systems', label: 'SERVICES', title: 'SERVICES // RAVANA TECH | Web Design Studio' },
  { id: 'projects', route: '/projects', label: 'PROJECTS', title: 'PROJECTS // RAVANA TECH | Conceptual Demos' },
  { id: 'contact', route: '/contact', label: 'CONTACT', title: 'START YOUR PROJECT // RAVANA TECH' },
];

export const App: React.FC = () => {
  const [screenIndex, setScreenIndex] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<string>('Business Website');
  const [telemetry, setTelemetry] = useState<SystemTelemetry | null>(null);

  // Project Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalProjectIndex, setModalProjectIndex] = useState<number>(0);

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

      if (modalOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        navigateTo((screenIndex + 1) % SCREENS.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        navigateTo((screenIndex - 1 + SCREENS.length) % SCREENS.length);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        navigateTo(parseInt(e.key, 10) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screenIndex, modalOpen, navigateTo]);

  // Mouse Wheel & Mobile Touch Swipe Navigation Engine
  useEffect(() => {
    let accumulatedWheelDelta = 0;
    let wheelResetTimer: ReturnType<typeof setTimeout> | null = null;
    let isTransitioning = false;

    const handleWheel = (e: WheelEvent) => {
      if (modalOpen) return;

      const activeScreenEl = document.querySelector<HTMLElement>('.deck-screen.deck-screen-active');
      if (!activeScreenEl) return;

      const scrollableHeight = activeScreenEl.scrollHeight - activeScreenEl.clientHeight;
      const hasScroll = scrollableHeight > 10;
      const atTop = !hasScroll || activeScreenEl.scrollTop <= 8;
      const atBottom = !hasScroll || activeScreenEl.scrollTop >= scrollableHeight - 14;

      accumulatedWheelDelta += e.deltaY;
      if (wheelResetTimer) clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        accumulatedWheelDelta = 0;
      }, 180);

      if (isTransitioning) return;

      if (accumulatedWheelDelta > 28 && atBottom) {
        if (screenIndex < SCREENS.length - 1) {
          isTransitioning = true;
          accumulatedWheelDelta = 0;
          navigateTo(screenIndex + 1);
          setTimeout(() => {
            isTransitioning = false;
          }, 420);
        }
      } else if (accumulatedWheelDelta < -28 && atTop) {
        if (screenIndex > 0) {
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
      if (modalOpen) return;
      const activeScreenEl = document.querySelector<HTMLElement>('.deck-screen.deck-screen-active');
      if (!activeScreenEl) return;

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

        if (absX > 45 && absX > absY * 1.2) {
          if (diffX < 0 && screenIndex < SCREENS.length - 1) {
            navigateTo(screenIndex + 1);
          } else if (diffX > 0 && screenIndex > 0) {
            navigateTo(screenIndex - 1);
          }
        } else if (absY > 45 && absY > absX * 1.2) {
          if (diffY < 0 && atBottom && screenIndex < SCREENS.length - 1) {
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
      if (wheelResetTimer) clearTimeout(wheelResetTimer);
    };
  }, [screenIndex, modalOpen, navigateTo]);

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
    </>
  );
};
