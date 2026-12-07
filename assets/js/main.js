/*==================== MENU SHOW / HIDE ====================*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
          nav = document.getElementById(navId);

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show');
            const icon = toggle.querySelector('i');
            if (icon) {
                if (nav.classList.contains('show')) {
                    icon.className = 'bx bx-x';
                } else {
                    icon.className = 'bx bx-menu';
                }
            }
        });
    }
};
showMenu('nav-toggle', 'nav-menu');

/*==================== REMOVE MENU ON LINK CLICK ====================*/
const navLinks = document.querySelectorAll('.nav__link');

function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    const toggle = document.getElementById('nav-toggle');
    if (navMenu) {
        navMenu.classList.remove('show');
    }
    if (toggle) {
        const icon = toggle.querySelector('i');
        if (icon) icon.className = 'bx bx-menu';
    }
}
navLinks.forEach(n => n.addEventListener('click', linkAction));

/*==================== ZERO-SCROLL DECK COMMAND ENGINE ====================*/
const SCREENS = [
    { id: 'home', route: '/', label: 'HOME', title: 'Ravana Tech - Your Digital Solutions Creator' },
    { id: 'about', route: '/about', label: 'ABOUT', title: 'ABOUT // Ravana Tech - Your Digital Solutions Creator' },
    { id: 'systems', route: '/systems', label: 'SYSTEMS', title: 'SERVICES // Ravana Tech - Your Digital Solutions Creator' },
    { id: 'projects', route: '/projects', label: 'PROJECTS', title: 'PROJECTS // Ravana Tech - Your Digital Solutions Creator' },
    { id: 'contact', route: '/contact', label: 'CONTACT', title: 'CONTACT // Ravana Tech - Your Digital Solutions Creator' }
];

let currentScreenIndex = 0;
let isSwitching = false;

function getScreenIndex(target) {
    if (typeof target === 'number') {
        return Math.max(0, Math.min(SCREENS.length - 1, target));
    }
    const clean = String(target || '').toLowerCase().replace(/^[/#]+|[/#]+$/g, '').trim();
    if (!clean || clean === 'home') return 0;
    const found = SCREENS.findIndex(s => s.id === clean || s.route === `/${clean}`);
    return found !== -1 ? found : 0;
}

function switchScreen(target, updateHistory = true) {
    const nextIndex = getScreenIndex(target);
    const screens = document.querySelectorAll('.deck-screen');
    if (!screens.length) return;

    currentScreenIndex = nextIndex;
    const nextScreen = SCREENS[nextIndex];

    // 1. Activate Target Deck Screen strictly by matching ID
    screens.forEach((screen) => {
        if (screen.id === nextScreen.id) {
            screen.classList.add('deck-screen-active');
            screen.scrollTop = 0;
        } else {
            screen.classList.remove('deck-screen-active');
        }
    });

    // 2. Update Header Navigation Links
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        const targetAttr = link.getAttribute('data-target') || link.getAttribute('href');
        if (getScreenIndex(targetAttr) === nextIndex) {
            link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });

    // 3. Update Deck Console Pills
    const pills = document.querySelectorAll('.deck-pill');
    pills.forEach((pill, idx) => {
        if (idx === nextIndex) {
            pill.classList.add('active');
            pill.setAttribute('aria-selected', 'true');
        } else {
            pill.classList.remove('active');
            pill.setAttribute('aria-selected', 'false');
        }
    });

    // 4. Update Prev / Next Buttons State
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    if (prevBtn) prevBtn.disabled = nextIndex === 0;
    if (nextBtn) nextBtn.disabled = nextIndex === SCREENS.length - 1;

    // 5. Update Browser URL and History
    if (updateHistory) {
        const targetUrl = nextScreen.route;
        if (window.location.pathname !== targetUrl) {
            window.history.pushState({ screenIndex: nextIndex, screenId: nextScreen.id }, '', targetUrl);
        }
    }

    // 6. Update Document Title
    document.title = nextScreen.title;

    // 7. Dispatch Screen Change Event for Subsystem Memory Optimization
    window.dispatchEvent(new CustomEvent('screenchange', { detail: { screenId: nextScreen.id, index: nextIndex } }));

    // 8. Close Mobile Menu if open
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    if (navMenu && navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
        if (navToggle) {
            const icon = navToggle.querySelector('i');
            if (icon) icon.className = 'bx bx-menu';
        }
    }
}

// Global Click Delegation for navigation triggers
document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-target], .deck-pill, .nav__link');
    if (!trigger) return;

    if (trigger.getAttribute('target') === '_blank') return;
    const href = trigger.getAttribute('href');
    if (href && (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.includes('.html'))) return;

    const targetVal = trigger.getAttribute('data-target') || trigger.getAttribute('data-screen') || href;
    if (targetVal) {
        e.preventDefault();
        switchScreen(targetVal, true);
    }
});

// Deck Prev / Next Button Listeners
const prevBtn = document.getElementById('deck-prev-btn');
const nextBtn = document.getElementById('deck-next-btn');
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentScreenIndex > 0) switchScreen(currentScreenIndex - 1, true);
    });
}
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentScreenIndex < SCREENS.length - 1) switchScreen(currentScreenIndex + 1, true);
    });
}

// Browser Back / Forward Support
window.addEventListener('popstate', (e) => {
    if (e.state && typeof e.state.screenIndex === 'number') {
        switchScreen(e.state.screenIndex, false);
    } else {
        switchScreen(window.location.pathname, false);
    }
});

// Keyboard Hotkey Navigation (Left/Right Arrows, PageUp/Down, 1-5 keys)
window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

    const modal = document.getElementById('gallery-preview-modal');
    if (modal && modal.classList.contains('active')) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentScreenIndex < SCREENS.length - 1) switchScreen(currentScreenIndex + 1, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentScreenIndex > 0) switchScreen(currentScreenIndex - 1, true);
    } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        switchScreen(parseInt(e.key, 10) - 1, true);
    }
});

// Debounced Mouse Wheel Navigation
window.addEventListener('wheel', (e) => {
    const modal = document.getElementById('gallery-preview-modal');
    if (modal && modal.classList.contains('active')) return;

    const activeScreenEl = document.querySelector('.deck-screen.deck-screen-active');
    if (activeScreenEl) {
        const atTop = activeScreenEl.scrollTop <= 2;
        const atBottom = activeScreenEl.scrollTop + activeScreenEl.clientHeight >= activeScreenEl.scrollHeight - 2;

        if (e.deltaY > 60 && atBottom) {
            if (isSwitching) return;
            if (currentScreenIndex < SCREENS.length - 1) {
                isSwitching = true;
                switchScreen(currentScreenIndex + 1, true);
                setTimeout(() => { isSwitching = false; }, 450);
            }
        } else if (e.deltaY < -60 && atTop) {
            if (isSwitching) return;
            if (currentScreenIndex > 0) {
                isSwitching = true;
                switchScreen(currentScreenIndex - 1, true);
                setTimeout(() => { isSwitching = false; }, 450);
            }
        }
    }
}, { passive: true });

// Mobile Touch Swipe Navigation
let touchStartX = 0;
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }
}, { passive: true });

window.addEventListener('touchend', (e) => {
    const modal = document.getElementById('gallery-preview-modal');
    if (modal && modal.classList.contains('active')) return;

    if (e.changedTouches && e.changedTouches.length) {
        const diffX = e.changedTouches[0].clientX - touchStartX;
        const diffY = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
            if (diffX < 0 && currentScreenIndex < SCREENS.length - 1) {
                switchScreen(currentScreenIndex + 1, true);
            } else if (diffX > 0 && currentScreenIndex > 0) {
                switchScreen(currentScreenIndex - 1, true);
            }
        }
    }
}, { passive: true });

// Initialize initial screen based on URL on load
const initDeckRoute = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const redirectedPath = urlParams.get('p');
    if (redirectedPath) {
        const cleanPath = '/' + redirectedPath.replace(/^[/]+/, '');
        window.history.replaceState(null, '', cleanPath);
        switchScreen(cleanPath, false);
        return;
    }
    const target = window.location.hash || window.location.pathname;
    switchScreen(target, false);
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
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const system = document.getElementById('sender-system').value;
        const message = document.getElementById('sender-message').value.trim();
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
            formFeedback.className = 'form__status-msg error';
            formFeedback.textContent = 'Please fill out all required fields (Name, Email, and Message).';
            return;
        }

        // Animated sending state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Submitting Your Inquiry...";

        // 1. Submit to Backend REST API
        try {
            fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, service: system, message, source: 'website_contact_form' })
            }).catch(e => console.warn('[API Inquiry] Deferred/Background error:', e));
        } catch (apiErr) {
            console.warn('[API Inquiry] Error:', apiErr);
        }

        // 2. Submit to Firestore if available
        let firestoreDocId = null;
        if (typeof window.saveInquiryToFirestore === 'function') {
            try {
                const res = await window.saveInquiryToFirestore({ name, email, system, message });
                if (res && res.success && res.id) {
                    firestoreDocId = res.id;
                }
            } catch (err) {
                console.warn("[RAVANA TECH] Firestore write deferred:", err);
            }
        }

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = "<i class='bx bx-check-circle'></i> Inquiry Submitted";

            formFeedback.className = 'form__status-msg success';
            formFeedback.textContent = '';

            const strongEl = document.createElement('strong');
            strongEl.textContent = `Thank you, ${name}!`;
            formFeedback.appendChild(strongEl);
            formFeedback.appendChild(document.createElement('br'));

            if (firestoreDocId) {
                const safeRef = String(firestoreDocId).replace(/[^A-Za-z0-9_-]/g, '').substring(0, 8).toUpperCase();
                if (safeRef) {
                    formFeedback.appendChild(document.createTextNode(`Reference ID: #${safeRef}`));
                    formFeedback.appendChild(document.createElement('br'));
                }
            }

            formFeedback.appendChild(document.createTextNode('Your project inquiry for '));
            const emEl = document.createElement('em');
            emEl.textContent = system;
            formFeedback.appendChild(emEl);
            formFeedback.appendChild(document.createTextNode(' has been received. Our team will review your requirements and respond within 60 minutes.'));

            // Prepare instant WhatsApp Handoff CTA
            const waText = encodeURIComponent(`Hello Ravana Tech! I just sent a project inquiry from your website.\n\nName: ${name}\nService: ${system}\nEmail: ${email}\n\nProject Scope:\n${message}`);
            const waUrl = `https://wa.me/94788470610?text=${waText}`;

            const actionsWrap = document.createElement('div');
            actionsWrap.style.display = 'flex';
            actionsWrap.style.flexWrap = 'wrap';
            actionsWrap.style.gap = '0.5rem';
            actionsWrap.style.marginTop = '0.75rem';

            const waLink = document.createElement('a');
            waLink.href = waUrl;
            waLink.target = '_blank';
            waLink.rel = 'noopener noreferrer';
            waLink.style.display = 'inline-flex';
            waLink.style.alignItems = 'center';
            waLink.style.gap = '0.4rem';
            waLink.style.padding = '0.45rem 0.85rem';
            waLink.style.background = '#25D366';
            waLink.style.borderRadius = '4px';
            waLink.style.color = '#000';
            waLink.style.fontWeight = '600';
            waLink.style.fontSize = '0.78rem';
            waLink.style.fontFamily = 'var(--font-hud)';
            waLink.style.textDecoration = 'none';
            const waIcon = document.createElement('i');
            waIcon.className = 'bx bxl-whatsapp';
            waIcon.style.fontSize = '1rem';
            waLink.appendChild(waIcon);
            waLink.appendChild(document.createTextNode(' CHAT WITH US ON WHATSAPP'));
            actionsWrap.appendChild(waLink);

            formFeedback.appendChild(actionsWrap);
            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerHTML = originalBtnText;
            }, 6000);
        }, 900);
    });
}

/*==================== CYBER MATRIX DIGITAL CODE RAIN ENGINE (OPTIMIZED) ====================*/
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
    let isHomeScreenActive = (currentScreenIndex === 0);

    const FPS = 28; // Optimized cadence for silky smooth visual cyber effect with ultra-low CPU/RAM footprint
    const FRAME_INTERVAL = 1000 / FPS;

    // Characters: futuristic mix of cyber glyphs, binary, hex, and tech characters
    const CHARACTERS = '010101RAVANATECHｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜXYZ<>{}/*#$';
    const FONT_SIZE = 14;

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

        if (document.hidden || !isHomeScreenActive) return;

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

    // Pause when switching away from Home screen; resume when returning
    window.addEventListener('screenchange', (e) => {
        const isHome = e.detail && e.detail.screenId === 'home';
        isHomeScreenActive = isHome;
        if (isHome && !document.hidden) {
            startAnimation();
        } else {
            stopAnimation();
        }
    });

    // Pause when tab is inactive / hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAnimation();
        } else if (isHomeScreenActive) {
            startAnimation();
        }
    });

    window.addEventListener('resize', () => {
        resize();
    }, { passive: true });

    resize();
    if (isHomeScreenActive && !document.hidden) {
        startAnimation();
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
