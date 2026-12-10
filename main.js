/*==================== MENU SHOW / HIDE ====================*/
const isMobileMenuOpen = () => {
    const navMenu = document.getElementById('nav-menu');
    return Boolean(navMenu && navMenu.classList.contains('show'));
};

const closeMobileMenu = ({ restoreFocus = false } = {}) => {
    const navMenu = document.getElementById('nav-menu');
    const toggle = document.getElementById('nav-toggle');
    const wasOpen = Boolean(navMenu && navMenu.classList.contains('show'));
    if (navMenu) {
        navMenu.classList.remove('show');
    }
    if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        const icon = toggle.querySelector('i');
        if (icon) icon.className = 'bx bx-menu';
        if (restoreFocus && wasOpen) {
            try {
                toggle.focus({ preventScroll: true });
            } catch (_err) {}
        }
    }
};

const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId);
    const nav = document.getElementById(navId);

    if (toggle && nav) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = nav.classList.toggle('show');
            toggle.setAttribute('aria-expanded', String(isOpen));
            const icon = toggle.querySelector('i');
            if (icon) {
                icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
            }
        });

        document.addEventListener('click', (e) => {
            if (!isMobileMenuOpen()) return;
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
};
showMenu('nav-toggle', 'nav-menu');

/*==================== FIVE-SCREEN CYCLIC DECK ENGINE ====================*/
const SCREENS = [
    { id: 'home', route: '/', label: 'Home', title: 'RAVANA TECH | Simple, Fast, Professional Websites' },
    { id: 'about', route: '/about', label: 'About', title: 'ABOUT // RAVANA TECH | Simple, Fast, Professional Websites' },
    { id: 'systems', route: '/systems', label: 'Services', title: 'SERVICES // RAVANA TECH | Web Development Studio' },
    { id: 'projects', route: '/#projects', label: 'Projects', title: 'PROJECTS // RAVANA TECH | Simple, Fast, Professional Websites' },
    { id: 'contact', route: '/contact', label: 'Contact', title: 'START YOUR PROJECT // RAVANA TECH' }
];
const MAIN_SCREEN_COUNT = 5;

let currentScreenIndex = 0;
let isSwitching = false;
let switchUnlockTimer = null;

const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function isAnyModalOpen() {
    const galleryModal = document.getElementById('gallery-preview-modal');
    if (galleryModal && (galleryModal.classList.contains('is-open') || galleryModal.classList.contains('active'))) {
        return true;
    }
    const blueprintModal = document.getElementById('blueprint-modal');
    if (blueprintModal && blueprintModal.classList.contains('active')) {
        return true;
    }
    const openDialog = document.querySelector('dialog[open]');
    return Boolean(openDialog);
}

function getScreenIndex(target) {
    if (typeof target === 'number' && !Number.isNaN(target)) {
        return Math.max(0, Math.min(SCREENS.length - 1, target));
    }
    const raw = String(target || '').toLowerCase().trim();
    if (!raw || raw === '/' || raw === '/home' || raw === '#home' || raw === 'home') return 0;

    const clean = raw
        .replace(/^\/?#/, '')
        .replace(/^\/+|\/+$/g, '')
        .trim();

    if (!clean || clean === 'home') return 0;
    if (clean === 'about') return 1;
    if (clean === 'systems') return 2;
    if (clean === 'projects') return 3;
    if (clean === 'contact') return 4;

    const found = SCREENS.findIndex((s) => s.id === clean || s.route === `/${clean}`);
    return found !== -1 ? found : 0;
}

function currentUrlMatchesRoute(route) {
    const curPath = window.location.pathname || '/';
    const curHash = window.location.hash || '';
    if (route === '/#projects') {
        return curPath === '/' && curHash === '#projects';
    }
    if (route === '/') {
        return (curPath === '/' || curPath === '/home') && !curHash;
    }
    return curPath === route && !curHash;
}

function announceScreen(screen, index) {
    const live = document.getElementById('deck-live-region');
    if (!live) return;
    live.textContent = '';
    requestAnimationFrame(() => {
        if (index < MAIN_SCREEN_COUNT) {
            live.textContent = `${screen.label}, screen ${index + 1} of ${MAIN_SCREEN_COUNT}`;
        } else {
            live.textContent = `${screen.label}`;
        }
    });
}

function switchScreen(target, updateHistory = true, options = {}) {
    const { direction = null, announce = true, force = false, replaceHistory = false } = options;
    const nextIndex = getScreenIndex(target);
    const screens = document.querySelectorAll('.deck-screen');
    if (!screens.length) return;
    if (isSwitching && !force) return;

    const prevIndex = currentScreenIndex;
    if (prevIndex === nextIndex && !force) {
        closeMobileMenu();
        return;
    }

    const nextScreen = SCREENS[nextIndex];
    const mainEl = document.getElementById('main-content');
    const resolvedDir = direction || (nextIndex > prevIndex ? 'next' : 'prev');

    if (mainEl) {
        mainEl.setAttribute('data-deck-dir', resolvedDir);
    }

    clearTimeout(switchUnlockTimer);
    if (prevIndex !== nextIndex && !prefersReducedMotion()) {
        isSwitching = true;
        switchUnlockTimer = setTimeout(() => {
            isSwitching = false;
        }, 250);
    } else {
        isSwitching = false;
    }

    currentScreenIndex = nextIndex;

    // 1. Activate target deck screen and isolate inactive screens from Tab order & AT
    screens.forEach((screen) => {
        if (screen.id === nextScreen.id) {
            screen.classList.add('deck-screen-active');
            screen.inert = false;
            screen.removeAttribute('aria-hidden');
            screen.scrollTop = 0;
        } else {
            screen.classList.remove('deck-screen-active');
            screen.inert = true;
            screen.setAttribute('aria-hidden', 'true');
        }
    });

    // 2. Sync Header Navigation Links
    document.querySelectorAll('.nav__link').forEach((link) => {
        const targetAttr = link.getAttribute('data-target') || link.getAttribute('href');
        const matches = getScreenIndex(targetAttr) === nextIndex;
        link.classList.toggle('active-link', matches);
        if (matches) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    // 3. Sync Footer Dots, Pills & Step Counter
    document.querySelectorAll('.deck-dot, .deck-pill').forEach((dot) => {
        const idxAttr = dot.getAttribute('data-screen-index');
        const dotIdx = idxAttr !== null ? parseInt(idxAttr, 10) : getScreenIndex(dot.getAttribute('data-target'));
        const isCurrent = dotIdx === nextIndex;
        dot.classList.toggle('active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
        if (isCurrent) {
            dot.setAttribute('aria-current', 'step');
        } else {
            dot.removeAttribute('aria-current');
        }
    });

    const stepCounter = document.getElementById('deck-step-counter');
    if (stepCounter) {
        stepCounter.textContent = `${nextIndex + 1} / ${MAIN_SCREEN_COUNT}`;
    }

    // 4. Prev / Next controls stay enabled for the 5-screen cyclic loop
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    // 5. Update Browser URL and History cleanly
    if (updateHistory) {
        const targetUrl = nextScreen.route;
        if (!currentUrlMatchesRoute(targetUrl) || replaceHistory) {
            try {
                const state = { screenIndex: nextIndex, screenId: nextScreen.id };
                if (replaceHistory) {
                    window.history.replaceState(state, '', targetUrl);
                } else {
                    window.history.pushState(state, '', targetUrl);
                }
            } catch (err) {
                console.warn('[DECK] History update skipped:', err);
            }
        }
    }

    // 6. Update Document Title & Announce to Assistive Tech
    document.title = nextScreen.title;
    if (announce) {
        announceScreen(nextScreen, nextIndex);
    }

    // 7. Notify Subsystems (e.g. Matrix canvas / lazy modules)
    window.dispatchEvent(new CustomEvent('screenchange', { detail: { screenId: nextScreen.id, index: nextIndex } }));

    // 8. Close Mobile Menu if open
    closeMobileMenu();
}

function stepScreen(delta) {
    if (currentScreenIndex >= MAIN_SCREEN_COUNT) return;
    const nextIndex = ((currentScreenIndex + delta) % MAIN_SCREEN_COUNT + MAIN_SCREEN_COUNT) % MAIN_SCREEN_COUNT;
    switchScreen(nextIndex, true, {
        direction: delta > 0 ? 'next' : 'prev',
        announce: true,
        force: true
    });
}

// Unified Click Delegation for SPA Deck Navigation (Preserves external routes like /projects, /services, legal)
document.addEventListener('click', (e) => {
    const externalTrigger = e.target.closest('[data-external-route="true"]');
    if (externalTrigger) return;

    const trigger = e.target.closest('[data-target], .deck-dot, .deck-pill, .nav__link');
    if (!trigger) return;

    if (trigger.getAttribute('target') === '_blank') return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const href = trigger.getAttribute('href');
    if (href && (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.includes('.html'))) return;

    const targetVal = trigger.getAttribute('data-target') || trigger.getAttribute('data-screen') || href;
    if (targetVal) {
        e.preventDefault();
        const nextIdx = getScreenIndex(targetVal);
        const dir = nextIdx >= currentScreenIndex ? 'next' : 'prev';
        switchScreen(nextIdx, true, { direction: dir, force: true });
    }
});

// Footer Prev / Next Controls (Cyclic across all 5 main screens)
const prevBtn = document.getElementById('deck-prev-btn');
const nextBtn = document.getElementById('deck-next-btn');
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentScreenIndex === 5) {
            switchScreen('contact', true, { direction: 'prev', force: true });
        } else {
            stepScreen(-1);
        }
    });
}
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentScreenIndex < MAIN_SCREEN_COUNT) {
            stepScreen(1);
        }
    });
}

// Browser Back / Forward & Hash Restoration
function restoreScreenFromLocation() {
    if (window.location.hash && window.location.hash.startsWith('#preview=')) {
        switchScreen('projects', false, { announce: false, force: true });
        return;
    }
    const target = window.location.hash || window.location.pathname;
    switchScreen(target, false, { announce: true, force: true });
}

window.addEventListener('popstate', (e) => {
    if (e.state && typeof e.state.screenIndex === 'number') {
        switchScreen(e.state.screenIndex, false, { announce: true, force: true });
    } else {
        restoreScreenFromLocation();
    }
});

window.addEventListener('hashchange', () => {
    if (window.location.hash && !window.location.hash.startsWith('#preview=')) {
        restoreScreenFromLocation();
    }
});

// Keyboard Navigation
function isInteractiveOrEditableElement(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    return Boolean(
        el.closest('input, textarea, select, option, button, a[href], [role="button"], [role="tab"], [role="slider"], [contenteditable="true"]')
    );
}

window.addEventListener('keydown', (e) => {
    // Allow Escape to close open mobile menu cleanly
    if (e.key === 'Escape' && isMobileMenuOpen()) {
        e.preventDefault();
        closeMobileMenu({ restoreFocus: true });
        return;
    }

    // Do not intercept browser shortcuts like Alt+Left / Cmd+Left
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    // Ignore deck navigation while menu or any modal is open
    if (isMobileMenuOpen()) return;

    const cvEditorModal = document.getElementById('cv-real-editor-modal');
    if (cvEditorModal && cvEditorModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            cvEditorModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        return;
    }

    if (isAnyModalOpen()) return;

    const activeEl = document.activeElement;
    if (activeEl && ['input', 'textarea', 'select'].includes(activeEl.tagName.toLowerCase())) return;

    const activeScreenEl = document.querySelector('.deck-screen.deck-screen-active');

    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        if (isInteractiveOrEditableElement(activeEl)) return;
        e.preventDefault();
        stepScreen(e.key === 'ArrowRight' ? 1 : -1);
    } else if (e.key === 'PageDown' || e.key === 'PageUp') {
        if (isInteractiveOrEditableElement(activeEl)) return;
        e.preventDefault();
        stepScreen(e.key === 'PageDown' ? 1 : -1);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (isInteractiveOrEditableElement(activeEl)) return;
        if (activeScreenEl && activeScreenEl.scrollHeight <= activeScreenEl.clientHeight + 4) {
            e.preventDefault();
            stepScreen(e.key === 'ArrowDown' ? 1 : -1);
        }
    } else if (['1', '2', '3', '4', '5'].includes(e.key) && !isInteractiveOrEditableElement(activeEl)) {
        e.preventDefault();
        const targetIdx = parseInt(e.key, 10) - 1;
        switchScreen(targetIdx, true, { direction: targetIdx >= currentScreenIndex ? 'next' : 'prev', force: true });
    }
});

// Unified Deck Gesture & Wheel Engine (1 scroll = 1 screen, 5 scrolls = 5 screens; preserves inner scroll, pinch zoom, modals & inputs)
(function initDeckScrollAndSwipeEngine() {
    const EXCLUDED_GESTURE_SELECTOR =
        'input, textarea, select, option, [contenteditable="true"], dialog, [role="dialog"], .gallery-preview-modal, .cv-editor-modal, .blueprint-modal, iframe, .doc-scanner-viewport, .mdr-table-responsive, [data-no-deck-swipe]';
    const EXCLUDED_WHEEL_SELECTOR =
        'textarea, select, option, [contenteditable="true"], dialog, [role="dialog"], .gallery-preview-modal, .cv-editor-modal, .blueprint-modal, iframe, .doc-scanner-viewport, .mdr-table-responsive, [data-no-deck-swipe]';

    let gesture = null;
    const activePointers = new Set();

    let wheelCooldownUntil = 0;
    let lastWheelTs = 0;
    let lastWheelDeltaAbs = 0;
    let lastWheelDir = 0;
    let wheelAccum = 0;

    function getActiveDeckScreen() {
        return document.querySelector('.deck-screen.deck-screen-active');
    }

    function isPinchZoomed() {
        return Boolean(window.visualViewport && window.visualViewport.scale > 1.05);
    }

    function shouldIgnoreGestureStart(target, selector = EXCLUDED_GESTURE_SELECTOR) {
        if (isMobileMenuOpen() || isAnyModalOpen()) return true;
        if (isSwitching) return true;
        if (target && typeof target.closest === 'function' && target.closest(selector)) {
            return true;
        }
        return false;
    }

    function getScrollBoundaryState(screenEl, dir) {
        if (!screenEl) return { hasOverflow: false, atBoundary: true };
        const hasOverflow = screenEl.scrollHeight > screenEl.clientHeight + 4;
        if (!hasOverflow) return { hasOverflow: false, atBoundary: true };
        if (dir > 0) {
            return {
                hasOverflow: true,
                atBoundary: screenEl.scrollTop + screenEl.clientHeight >= screenEl.scrollHeight - 4
            };
        }
        return {
            hasOverflow: true,
            atBoundary: screenEl.scrollTop <= 4
        };
    }

    function commitTouchGesture(finished, endX, endY) {
        const diffX = endX - finished.startX;
        const diffY = endY - finished.startY;
        const absX = Math.abs(diffX);
        const absY = Math.abs(diffY);

        // 1. Deliberate horizontal swipe (Left = next, Right = prev)
        if (absX >= 52 && absX > absY * 1.4) {
            stepScreen(diffX < 0 ? 1 : -1);
            return;
        }

        // 2. Deliberate vertical scroll-swipe (Up = next, Down = prev) when not zooming or inner-scrolling
        if (absY >= 64 && absY > absX * 1.4 && !isPinchZoomed()) {
            // Preserve browser pull-to-refresh at top edge
            if (diffY > 0 && finished.startY < 80) return;
            const activeScreen = getActiveDeckScreen();
            const currentScrollTop = activeScreen ? activeScreen.scrollTop : 0;
            if (Math.abs(currentScrollTop - finished.startScrollTop) > 4) return;
            const dir = diffY < 0 ? 1 : -1;
            const { atBoundary } = getScrollBoundaryState(activeScreen, dir);
            if (atBoundary) {
                stepScreen(dir);
            }
        }
    }

    // Desktop Mouse Wheel & Trackpad: 1 deliberate scroll = 1 screen (5 scrolls = full 5-screen cycle)
    window.addEventListener('wheel', (e) => {
        if (e.ctrlKey || e.metaKey || isPinchZoomed()) return;
        if (isMobileMenuOpen() || isAnyModalOpen()) return;
        if (currentScreenIndex >= MAIN_SCREEN_COUNT) return;
        if (e.target && typeof e.target.closest === 'function' && e.target.closest(EXCLUDED_WHEEL_SELECTOR)) {
            return;
        }

        const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 600 : 1;
        const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        const primaryDelta = rawDelta * unitScale;
        const absDelta = Math.abs(primaryDelta);
        if (absDelta < 4) return;

        const dir = primaryDelta > 0 ? 1 : -1;
        const activeScreen = getActiveDeckScreen();
        const { hasOverflow, atBoundary } = getScrollBoundaryState(activeScreen, dir);

        // On short viewports / 200% zoom, allow scrolling inside the active screen until its boundary
        if (hasOverflow && !atBoundary) {
            return;
        }

        e.preventDefault();

        const now = performance.now();
        if (isSwitching || now < wheelCooldownUntil) {
            // Absorb continuous trackpad inertia tail so 1 flick never jumps multiple screens
            const isContinuousStream = now - lastWheelTs < 85;
            if (isContinuousStream && absDelta <= lastWheelDeltaAbs + 15 && absDelta < 75) {
                wheelCooldownUntil = Math.max(wheelCooldownUntil, now + 130);
            }
            lastWheelTs = now;
            lastWheelDeltaAbs = absDelta;
            return;
        }

        if (now - lastWheelTs > 180 || dir !== lastWheelDir) {
            wheelAccum = 0;
        }

        wheelAccum += absDelta;
        lastWheelTs = now;
        lastWheelDeltaAbs = absDelta;
        lastWheelDir = dir;

        if (wheelAccum >= 20) {
            wheelAccum = 0;
            wheelCooldownUntil = now + 260;
            stepScreen(dir);
        }
    }, { passive: false });

    // Pointer Events primary path for touch & pen (ignores mouse so desktop text selection stays crisp)
    window.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
        activePointers.add(e.pointerId);

        if (activePointers.size > 1) {
            if (gesture) gesture.cancelled = true;
            return;
        }
        if (shouldIgnoreGestureStart(e.target)) {
            gesture = null;
            return;
        }
        const activeScreen = getActiveDeckScreen();
        gesture = {
            source: 'pointer',
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            lastY: e.clientY,
            startScrollTop: activeScreen ? activeScreen.scrollTop : 0,
            cancelled: false
        };
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
        if (!gesture || gesture.source !== 'pointer' || e.pointerId !== gesture.id) return;
        gesture.lastX = e.clientX;
        gesture.lastY = e.clientY;
    }, { passive: true });

    window.addEventListener('pointerup', (e) => {
        activePointers.delete(e.pointerId);
        if (!gesture || gesture.source !== 'pointer' || e.pointerId !== gesture.id) return;
        const finished = gesture;
        gesture = null;
        if (!finished.cancelled && !isMobileMenuOpen() && !isAnyModalOpen() && currentScreenIndex < MAIN_SCREEN_COUNT) {
            commitTouchGesture(finished, e.clientX, e.clientY);
        }
    }, { passive: true });

    window.addEventListener('pointercancel', (e) => {
        activePointers.delete(e.pointerId);
        if (gesture && gesture.source === 'pointer' && e.pointerId === gesture.id) {
            gesture = null;
        }
    }, { passive: true });

    // Touch Events fallback when synthetic TouchEvent is dispatched without PointerEvents
    window.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length > 1) {
            if (gesture) gesture.cancelled = true;
            return;
        }
        if (gesture && gesture.source === 'pointer') return;
        if (shouldIgnoreGestureStart(e.target)) {
            gesture = null;
            return;
        }
        const t = e.touches && e.touches[0];
        if (!t) return;
        const activeScreen = getActiveDeckScreen();
        gesture = {
            source: 'touch',
            id: t.identifier,
            startX: t.clientX,
            startY: t.clientY,
            lastX: t.clientX,
            lastY: t.clientY,
            startScrollTop: activeScreen ? activeScreen.scrollTop : 0,
            cancelled: false
        };
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length > 1) {
            if (gesture) gesture.cancelled = true;
            return;
        }
        if (!gesture || gesture.source !== 'touch') return;
        const t = Array.from(e.touches).find((item) => item.identifier === gesture.id) || e.touches[0];
        if (!t) return;
        gesture.lastX = t.clientX;
        gesture.lastY = t.clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        if (!gesture || gesture.source !== 'touch') return;
        const t = Array.from(e.changedTouches || []).find((item) => item.identifier === gesture.id) || e.changedTouches?.[0];
        const finished = gesture;
        gesture = null;
        if (!t || finished.cancelled || isMobileMenuOpen() || isAnyModalOpen() || currentScreenIndex >= MAIN_SCREEN_COUNT) return;
        commitTouchGesture(finished, t.clientX, t.clientY);
    }, { passive: true });

    window.addEventListener('touchcancel', () => {
        if (gesture && gesture.source === 'touch') {
            gesture = null;
        }
    }, { passive: true });
})();

// Keep focused contact form control reachable when software keyboard shrinks viewport height
document.addEventListener('focusin', (e) => {
    const contactScreen = document.getElementById('contact');
    if (!contactScreen || !contactScreen.classList.contains('deck-screen-active')) return;
    const field = e.target && e.target.closest && e.target.closest('#contact-form input, #contact-form select, #contact-form textarea, #contact-form button[type="submit"]');
    if (!field) return;
    requestAnimationFrame(() => {
        try {
            field.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        } catch (_err) {}
    });
});

// Initialize screen based on URL on load (supports /, /about, /systems, /#projects, /contact, ?p=...)
const initDeckRoute = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const redirectedPath = urlParams.get('p');
    if (redirectedPath) {
        const idx = getScreenIndex(redirectedPath);
        switchScreen(idx, true, { announce: false, force: true, replaceHistory: true });
        return;
    }

    const initialHash = window.location.hash || '';
    if (initialHash.startsWith('#preview=')) {
        switchScreen('projects', false, { announce: false, force: true });
        return;
    }

    const idx = getScreenIndex(initialHash || window.location.pathname);
    switchScreen(idx, true, { announce: false, force: true, replaceHistory: true });
};

// Real-Time Dynamic Project Counter
const updateDynamicProjectCount = async () => {
    const statEl = document.getElementById('stats-projects-count');
    if (!statEl) return;

    try {
        const res = await fetch('/api/conceptual-projects.json');
        if (res.ok) {
            const data = await res.json();
            if (data && typeof data.count === 'number' && data.count > 0) {
                const countFormatted = data.count < 10 ? `0${data.count}` : `${data.count}`;
                statEl.textContent = `${countFormatted}+`;
                return;
            }
        }
    } catch (e) {
        console.warn('[PROJECT STATS] API fetch deferred:', e);
    }

    if (window.CONCEPTUAL_PROJECTS && window.CONCEPTUAL_PROJECTS.length > 0) {
        const localCount = window.CONCEPTUAL_PROJECTS.length;
        const countFormatted = localCount < 10 ? `0${localCount}` : `${localCount}`;
        statEl.textContent = `${countFormatted}+`;
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initDeckRoute();
        updateDynamicProjectCount();
    });
} else {
    initDeckRoute();
    updateDynamicProjectCount();
}

/*==================== CONTACT FORM DISPATCH ====================*/
// Handled exclusively by assets/js/contact-form.js (XSS-safe textContent + anti-double-submit + confirmed persistence).

/*==================== CYBER MATRIX DIGITAL CODE RAIN ENGINE (GLOBAL ACROSS ALL SECTIONS) ====================*/
(function initMatrixRain() {
    const canvas = document.getElementById('matrix-rain-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let animationFrameId = null;
    let lastRenderTime = 0;
    let isRunning = false;

    const FPS = 15; // Lightweight cadence for smooth cyber ambience with minimal CPU/GPU footprint
    const FRAME_INTERVAL = 1000 / FPS;

    // Characters: futuristic mix of cyber glyphs, binary, hex, and tech characters
    const CHARACTERS = '010101RAVANATECHｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜXYZ<>{}/*#$';
    const FONT_SIZE = 18;

    function resize() {
        const parent = canvas.parentElement;
        if (!parent) return;

        // Cap DPR to 1 for background ambient canvas to save up to 75% GPU and RAM buffer memory
        width = parent.clientWidth || window.innerWidth;
        height = parent.clientHeight || window.innerHeight;

        canvas.width = Math.floor(width);
        canvas.height = Math.floor(height);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';

        columns = Math.floor(width / FONT_SIZE);
        drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.floor(Math.random() * -40);
        }

        ctx.fillStyle = '#01060D';
        ctx.fillRect(0, 0, width, height);
    }

    function render(currentTime) {
        if (!isRunning) return;

        animationFrameId = requestAnimationFrame(render);

        if (document.hidden) return;

        const delta = currentTime - lastRenderTime;
        if (delta < FRAME_INTERVAL) return;
        lastRenderTime = currentTime - (delta % FRAME_INTERVAL);

        // Smooth translucent fade for elegant streaming trails
        ctx.fillStyle = 'rgba(1, 6, 13, 0.09)';
        ctx.fillRect(0, 0, width, height);

        ctx.font = `${FONT_SIZE}px "Courier New", monospace`;

        for (let i = 0; i < drops.length; i++) {
            const char = CHARACTERS.charAt(Math.floor(Math.random() * CHARACTERS.length));
            const x = i * FONT_SIZE;
            const y = drops[i] * FONT_SIZE;

            if (y > 0 && y < height + FONT_SIZE) {
                // High-performance direct glyph rendering without shadowBlur memory thrashing
                ctx.fillStyle = '#ffffff';
                ctx.fillText(char, x, y);

                // Trailing character color
                ctx.fillStyle = '#00e1ff';
            }

            // Loop reset with staggered random intervals
            if (y > height && Math.random() > 0.975) {
                drops[i] = 0;
            } else {
                drops[i]++;
            }
        }
    }

    function startAnimation() {
        if (isRunning) return;
        isRunning = true;
        lastRenderTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
    }

    function stopAnimation() {
        if (!isRunning) return;
        isRunning = false;
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    // Keep running smoothly across all screen transitions
    window.addEventListener('screenchange', () => {
        if (!document.hidden && !isRunning) {
            startAnimation();
        }
    });

    // Pause when tab is inactive / hidden to conserve device power
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    }, { passive: true });

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bootMatrix = () => {
        resize();
        if (!document.hidden && !prefersReducedMotion) {
            startAnimation();
        }
    };
    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(bootMatrix, { timeout: 300 });
    } else {
        setTimeout(bootMatrix, 120);
    }
})();

/*==================== INSTANT ZERO-LATENCY PREFETCHER (MEMORY-SAFE) ====================*/
(function initInstantPrefetch() {
    const prefetchedUrls = new Set();
    const ALLOWED_PREFETCH = new Set([
        '/',
        '/home',
        '/about',
        '/systems',
        '/projects',
        '/contact',
        '/services.html',
        '/projects.html'
    ]);

    function prefetchUrl(url) {
        if (!url || prefetchedUrls.has(url)) return;
        // Strictly prevent prefetching heavy multi-megabyte project files into memory
        if (!ALLOWED_PREFETCH.has(url)) return;

        try {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = url;
            link.as = 'document';
            document.head.appendChild(link);
            prefetchedUrls.add(url);
        } catch (e) {}
    }

    // Prefetch only on intentional navigation cues
    document.addEventListener('mouseover', (e) => {
        const anchor = e.target.closest('a');
        if (anchor && anchor.origin === window.location.origin) {
            const path = anchor.getAttribute('href');
            if (path && ALLOWED_PREFETCH.has(path)) {
                prefetchUrl(path);
            }
        }
    }, { passive: true });
})();
