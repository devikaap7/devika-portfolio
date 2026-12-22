/* ==========================================================================
   DEVIKA AP. — Dark Lime & Orange Portfolio Interactions
   Vanilla JavaScript, zero dependencies
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* 1. Dynamic Year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Header Scroll State & Active Nav Highlight */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id], #about'));

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 30);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* 3. Mobile Nav */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileOpen(open) {
    if (!mobileToggle || !mobileNav) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      setMobileOpen(mobileToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setMobileOpen(false));
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) setMobileOpen(false);
    });
  }

  /* 4. Print / Save PDF */
  const printBtn = document.getElementById('footer-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* 5. Scroll Reveal */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  /* 6. Credential & Project Filters */
  function setupFilterBar(barId, containerId, cardSelector) {
    const bar = document.getElementById(barId);
    const container = document.getElementById(containerId);
    if (!bar || !container) return;

    const buttons = Array.from(bar.querySelectorAll('.filter-pill'));
    const cards = Array.from(container.querySelectorAll(cardSelector));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) card.classList.add('is-visible');
        });
      });
    });
  }

  setupFilterBar('cred-filters', 'cred-stack', '.showcase-card');

  /* 7. Dynamic Degree Progress (Jan 2023 – Jul 2028) */
  const barEl = document.getElementById('degree-bar');
  const fillEl = document.getElementById('degree-fill');
  const labelEl = document.getElementById('degree-label');

  if (barEl && fillEl && labelEl) {
    const start = new Date(2023, 0, 1).getTime();
    const end = new Date(2028, 6, 31).getTime();
    const pct = Math.round(Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100)));
    fillEl.style.width = `${pct}%`;
    barEl.setAttribute('aria-valuenow', String(pct));
    if (pct >= 100) {
      labelEl.textContent = 'Completed · Class of 2028';
    } else {
      const yr = Math.max(1, Math.min(5, Math.ceil((pct / 100) * 5)));
      const sfx = yr === 1 ? 'st' : yr === 2 ? 'nd' : yr === 3 ? 'rd' : 'th';
      labelEl.textContent = `${yr}${sfx} Year · ${pct}%`;
    }
  }

  /* 8. Modals (Contact & Credential Details) */
  let lastTrigger = null;

  function openModalById(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const close = modal.querySelector('.modal-close');
    if (close) close.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll('.open-contact-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModalById('contact-modal', btn));
  });

  const credData = {
    ieee: {
      tag: 'CERTIFICATE · 2026',
      title: 'Certificate of Publication – WcCST 2026 (IEEE Conference)',
      desc: 'Certificate of publication listed from the WcCST 2026 IEEE Conference.',
      meta: 'WcCST 2026 · LinkedIn Certification'
    },
    ba: {
      tag: 'JOB SIMULATION',
      title: 'British Airways Data Science Job Simulation',
      desc: 'Virtual job simulation applying data science and analytical reasoning to real-world airline and customer scenarios.',
      meta: 'Applied Data Science · LinkedIn Certification'
    },
    mcp: {
      tag: 'FEATURED CREDENTIAL · AI & TOOLING',
      title: 'Nitrostack MCP Creator',
      desc: 'Featured creator certification recognizing hands-on work with Model Context Protocol (MCP) tooling and modern AI workflow integration in the Nitrostack ecosystem.',
      meta: 'Featured Credential · Nitrostack MCP'
    },
    ipl: {
      tag: 'SPORTS ANALYTICS · 2026',
      title: 'IPL Crunch ’26 – Certificate of Participation',
      desc: 'Certificate of participation from a cricket analytics event, reinforcing a strong interest in sports analytics and statistical insight.',
      meta: 'Event Participation · Sports Analytics'
    }
  };

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = credData[btn.getAttribute('data-modal-id')];
      if (!info) return;
      document.getElementById('cred-modal-tag').textContent = info.tag;
      document.getElementById('cred-modal-title').textContent = info.title;
      document.getElementById('cred-modal-desc').textContent = info.desc;
      document.getElementById('cred-modal-meta').textContent = info.meta;
      openModalById('cred-modal', btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(document.getElementById(btn.getAttribute('data-close-modal')));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
      if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileOpen(false);
      }
    }
  });

  /* 9. Toast & Copy Email */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'devikamanoj78@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const t = document.createElement('textarea');
          t.value = email;
          t.style.position = 'fixed';
          t.style.opacity = '0';
          document.body.appendChild(t);
          t.select();
          document.execCommand('copy');
          document.body.removeChild(t);
        }
        showToast(`Copied ${email}`);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
    });
  });

  /* 10. Contact Modal Form (mailto: draft composer) */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('sender-name').value || '').trim();
      const subject = (document.getElementById('sender-subject').value || '').trim();
      const message = (document.getElementById('sender-message').value || '').trim();

      if (!name || !subject || !message) {
        if (formStatus) formStatus.textContent = 'Please complete all three fields.';
        return;
      }

      const mailto =
        `mailto:devikamanoj78@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}` +
        `&body=${encodeURIComponent(`Hi Devika,\n\n${message}\n\nBest,\n${name}`)}`;

      if (formStatus) formStatus.textContent = 'Opening your email app with this draft…';
      showToast('Opening email draft to devikamanoj78@gmail.com');
      window.location.href = mailto;
    });
  }
})();
