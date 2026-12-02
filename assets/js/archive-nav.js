// Dedicated Archive mobile menu toggle (externalized for strict zero-unsafe-inline CSP)
(function () {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!navToggle || !navMenu) return;

  const isOpen = () => navMenu.classList.contains('show');
  function setOpen(open, restoreFocus = false) {
    navMenu.classList.toggle('show', open);
    navToggle.setAttribute('aria-expanded', String(open));
    const icon = navToggle.querySelector('i');
    if (icon) icon.className = open ? 'bx bx-x' : 'bx bx-menu';
    if (!open && restoreFocus) {
      try {
        navToggle.focus({ preventScroll: true });
      } catch (_err) {}
    }
  }

  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  document.addEventListener('click', (e) => {
    if (!isOpen()) return;
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      setOpen(false);
    }
  });

  navMenu.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      setOpen(false, true);
    }
  });
})();
