/* ═══════════════════════════════════════════════
   main.js — GO! Erasmusatheneum Deinze
   ═══════════════════════════════════════════════ */

/* ── NAV ── */
(function () {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('elevated', window.scrollY > 10);
  }, { passive: true });

  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
})();

/* ── GRADE TABS + TYPE FILTERS ── */
(function () {
  let activeGrade = '1';
  let activeType  = 'alle';

  function applyFilters() {
    document.querySelectorAll('.rcard').forEach(card => {
      const gMatch = card.dataset.g === activeGrade;
      const tMatch = activeType === 'alle' || card.dataset.t === activeType;
      card.classList.toggle('hidden', !(gMatch && tMatch));
    });
  }

  // Grade tabs
  const gradeTabs = document.getElementById('grade-tabs');
  if (gradeTabs) {
    gradeTabs.addEventListener('click', e => {
      const btn = e.target.closest('.gtab');
      if (!btn) return;
      gradeTabs.querySelectorAll('.gtab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGrade = btn.dataset.g;
      activeType = 'alle'; // reset type filter on grade change

      // Switch visible filter group
      document.querySelectorAll('.tfilter-group').forEach(g => {
        const show = g.dataset.fg === activeGrade;
        g.classList.toggle('hidden', !show);
        if (show) g.querySelectorAll('.fpill').forEach((p, i) => p.classList.toggle('on', i === 0));
      });

      applyFilters();
    });
  }

  // Type filter pills
  document.addEventListener('click', e => {
    const pill = e.target.closest('.fpill');
    if (!pill) return;
    const group = pill.closest('.tfilter-group');
    if (!group) return;
    group.querySelectorAll('.fpill').forEach(p => p.classList.remove('on'));
    pill.classList.add('on');
    activeType = pill.dataset.t;
    applyFilters();
  });

  applyFilters(); // init
})();

/* ── FOOTER switchGrade helper ── */
function switchGrade(g) {
  const btn = document.querySelector(`.gtab[data-g="${g}"]`);
  if (btn) btn.click();
  setTimeout(() => {
    const el = document.getElementById('richtingen');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

/* ── SCROLL REVEAL ── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
})();

/* ── RIPPLE ── */
(function () {
  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = '@keyframes ripOut{to{transform:scale(1);opacity:0}}';
    document.head.appendChild(s);
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const sz = Math.max(r.width, r.height) * 1.4;
    const el = document.createElement('span');
    el.style.cssText = `position:absolute;width:${sz}px;height:${sz}px;
      left:${e.clientX - r.left - sz/2}px;top:${e.clientY - r.top - sz/2}px;
      border-radius:50%;background:rgba(255,255,255,.18);
      transform:scale(0);animation:ripOut .55s linear forwards;pointer-events:none;`;
    btn.style.overflow = 'hidden';
    btn.style.position = 'relative';
    btn.appendChild(el);
    setTimeout(() => el.remove(), 600);
  });
})();

/* ── SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
    // close mobile menu
    const menu = document.getElementById('mobile-menu');
    const burger = document.getElementById('burger');
    if (menu?.classList.contains('open')) {
      menu.classList.remove('open');
      burger?.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});
