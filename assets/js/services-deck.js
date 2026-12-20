// Services page Command Deck navigation (externalized for strict zero-unsafe-inline CSP)
(function () {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const isMenuOpen = () => Boolean(menu && menu.classList.contains('show'));

  function setMenuState(open, restoreFocus = false) {
    if (!toggle || !menu) return;
    menu.classList.toggle('show', open);
    toggle.setAttribute('aria-expanded', String(open));
    const icon = toggle.querySelector('i');
    if (icon) icon.className = open ? 'bx bx-x' : 'bx bx-menu';
    if (!open && restoreFocus) {
      try {
        toggle.focus({ preventScroll: true });
      } catch (_err) {}
    }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuState(!isMenuOpen());
    });
    document.addEventListener('click', (e) => {
      if (!isMenuOpen()) return;
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        setMenuState(false);
      }
    });
    menu.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  let currentServicesIndex = 0;
  const screens = Array.from(document.querySelectorAll('.deck-screen'));
  const dots = Array.from(document.querySelectorAll('.services-dot-btn'));
  let isTransitioning = false;

  const isMobileLayout = () => true; // natural document scroll at every width; no wheel/touch hijack
  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function switchServiceScreen(index) {
    if (index < 0 || index >= screens.length || isTransitioning) return;
    const reduced = prefersReducedMotion();
    isTransitioning = !reduced;
    currentServicesIndex = index;

    screens.forEach((scr, i) => {
      const isActive = i === currentServicesIndex;
      scr.classList.toggle('deck-screen-active', isActive);
      if (isMobileLayout()) { scr.inert = false; scr.removeAttribute('aria-hidden'); }
      else { scr.inert = !isActive; scr.setAttribute('aria-hidden', String(!isActive)); }
      if (isActive) scr.scrollTop = 0;
    });
    if (isMobileLayout() && screens[currentServicesIndex]) {
      screens[currentServicesIndex].scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    dots.forEach((dot, i) => {
      const isActive = i === currentServicesIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
      if (isActive) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (isTransitioning) {
      setTimeout(() => { isTransitioning = false; }, 320);
    }
  }

  // Initialize ARIA & inert states on load
  screens.forEach((scr, i) => {
    const isActive = i === 0;
    if (isMobileLayout()) { scr.inert = false; scr.removeAttribute('aria-hidden'); }
    else { scr.inert = !isActive; scr.setAttribute('aria-hidden', String(!isActive)); }
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      switchServiceScreen(idx);
    });
  });

  let accumulatedDelta = 0;
  let resetTimer = null;

  window.addEventListener('wheel', (e) => {
    if (isMobileLayout()) return;
    if (isMenuOpen() || isTransitioning) return;
    const activeScreen = screens[currentServicesIndex];
    if (activeScreen && activeScreen.scrollHeight > activeScreen.clientHeight + 4) {
      const atTop = activeScreen.scrollTop <= 4;
      const atBottom = activeScreen.scrollTop + activeScreen.clientHeight >= activeScreen.scrollHeight - 4;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        accumulatedDelta = 0;
        return;
      }
    }

    accumulatedDelta += e.deltaY;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { accumulatedDelta = 0; }, 180);

    if (accumulatedDelta > 20 && currentServicesIndex < screens.length - 1) {
      accumulatedDelta = 0;
      switchServiceScreen(currentServicesIndex + 1);
    } else if (accumulatedDelta < -20 && currentServicesIndex > 0) {
      accumulatedDelta = 0;
      switchServiceScreen(currentServicesIndex - 1);
    }
  }, { passive: true });

  // Mobile horizontal swipe support
  let touchStartX = 0;
  let touchStartY = 0;
  window.addEventListener('touchstart', (e) => {
    if (isMobileLayout()) return;
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (!e.changedTouches.length || isMenuOpen()) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && currentServicesIndex < screens.length - 1) {
        switchServiceScreen(currentServicesIndex + 1);
      } else if (dx > 0 && currentServicesIndex > 0) {
        switchServiceScreen(currentServicesIndex - 1);
      }
    }
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen()) {
      e.preventDefault();
      setMenuState(false, true);
      return;
    }
    return; // natural scroll: keys belong to the browser
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') {
      if (currentServicesIndex < screens.length - 1) {
        switchServiceScreen(currentServicesIndex + 1);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
      if (currentServicesIndex > 0) {
        switchServiceScreen(currentServicesIndex - 1);
      }
    }
  });
})();
