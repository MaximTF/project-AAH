/* ═══════════════════════════════════════════════
   main.js — GO! Erasmusatheneum Deinze
   ═══════════════════════════════════════════════ */

/* ── NAV ── */
(function () {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('nav-burger');
  const menu   = document.getElementById('mobile-menu');

  // Elevate nav on scroll
  window.addEventListener('scroll', () => {
    nav.classList.toggle('elevated', window.scrollY > 10);
  }, { passive: true });

  // Mobile menu toggle
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Active nav link based on scroll position
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-link-cta)');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(l => {
      const href = l.getAttribute('href');
      l.classList.toggle('active', href === `#${current}` || (current === '' && href === '/'));
    });
  }, { passive: true });
})();

/* ── FILTER RICHTINGEN ── */
(function () {
  let activeGraad = 'alle';
  let activeType  = 'alle';

  function applyFilters() {
    const cards = document.querySelectorAll('.richting-card');
    cards.forEach(card => {
      const gMatch = activeGraad === 'alle' || card.dataset.graad === activeGraad;
      const tMatch = activeType  === 'alle' || card.dataset.type  === activeType;
      card.classList.toggle('hidden', !(gMatch && tMatch));
    });
  }

  const graadFilter = document.getElementById('filter-graad');
  const typeFilter  = document.getElementById('filter-type');

  if (graadFilter) {
    graadFilter.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      graadFilter.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('on'));
      pill.classList.add('on');
      activeGraad = pill.dataset.graad;
      applyFilters();
    });
  }

  if (typeFilter) {
    typeFilter.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      typeFilter.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('on'));
      pill.classList.add('on');
      activeType = pill.dataset.type;
      applyFilters();
    });
  }
})();

/* ── SCROLL REVEAL ── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── RIPPLE EFFECT on .btn ── */
(function () {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.4;
    const x    = e.clientX - rect.left  - size / 2;
    const y    = e.clientY - rect.top   - size / 2;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      left: ${x}px; top: ${y}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.18);
      transform: scale(0);
      animation: rippleOut 0.55s linear forwards;
      pointer-events: none;
    `;

    // Inject keyframes once
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = '@keyframes rippleOut { to { transform: scale(1); opacity: 0; } }';
      document.head.appendChild(style);
    }

    btn.style.overflow = 'hidden';
    btn.style.position = 'relative';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
})();

/* ── SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });

    // Close mobile menu if open
    const menu   = document.getElementById('mobile-menu');
    const burger = document.getElementById('nav-burger');
    if (menu && menu.classList.contains('open')) {
      menu.classList.remove('open');
      if (burger) burger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});
