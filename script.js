/* ==========================================================================
   DEVIKA AP. — Signature Lime & Orange Portfolio Interactions
   Vanilla JavaScript, zero external dependencies
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* 1. Dynamic Year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 2. Header Scroll State & Active Nav Highlight */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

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
      if (window.innerWidth > 860) setMobileOpen(false);
    });
  }

  /* 4. Print / Save PDF */
  ['footer-print-btn', 'dossier-print-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => window.print());
  });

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
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  /* 6. Filter Bars (Projects & Achievements) */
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

  setupFilterBar('proj-filters', 'proj-grid', '.proj-card');
  setupFilterBar('cred-filters', 'cred-stack', '.showcase-card');

  /* 7. Tabbed Technical Skills */
  const skillTabsBar = document.getElementById('skill-tabs');
  const skillChipsWrap = document.getElementById('skill-chips');
  const skillCounter = document.getElementById('skill-counter');

  if (skillTabsBar && skillChipsWrap && skillCounter) {
    const tabs = Array.from(skillTabsBar.querySelectorAll('.skill-tab'));
    const chips = Array.from(skillChipsWrap.querySelectorAll('.skill-chip'));
    const total = chips.length;

    function applyCat(cat) {
      let shown = 0;
      chips.forEach((chip) => {
        const match = cat === 'all' || chip.getAttribute('data-skill-cat') === cat;
        chip.classList.toggle('is-hidden', !match);
        if (match) shown += 1;
      });
      skillCounter.textContent = `${shown} of ${total} skills`;
    }

    applyCat('all');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.getAttribute('data-skill-cat') || 'all';
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        applyCat(cat);
      });
    });
  }

  /* 8. Workflow Accordion */
  const wfItems = Array.from(document.querySelectorAll('#workflow-acc .wf-item'));
  wfItems.forEach((item) => {
    const trigger = item.querySelector('.wf-trigger');
    const panel = item.querySelector('.wf-panel');
    const sign = item.querySelector('.wf-sign');
    if (!trigger || !panel || !sign) return;

    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      wfItems.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.wf-trigger');
        const p = other.querySelector('.wf-panel');
        const s = other.querySelector('.wf-sign');
        if (t) t.setAttribute('aria-expanded', 'false');
        if (p) p.hidden = true;
        if (s) s.textContent = '+';
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        sign.textContent = '−';
      }
    });
  });

  /* 9. Dynamic Degree Progress (Jan 2023 – Jul 2028) */
  const degreeBar = document.getElementById('degree-bar');
  const degreeFill = document.getElementById('degree-fill');
  if (degreeBar && degreeFill) {
    const start = new Date(2023, 0, 1).getTime();
    const end = new Date(2028, 6, 31).getTime();
    const pct = Math.round(Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100)));
    degreeFill.style.width = `${pct}%`;
    degreeBar.setAttribute('aria-valuenow', String(pct));
  }

  /* 10. Modals (Contact & Project / Achievement Details) */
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

  const detailData = {
    lexi: {
      tag: '01 · CHROME AI CHATBOT',
      title: 'Lexi — Multilingual Chrome Side-Panel Chatbot',
      desc: 'Lexi is a multilingual voice and text AI chatbot for Google Chrome that lives inside the side panel. It understands queries in English, Hindi, Tamil, and Malayalam and replies in the same language in both text and speech.',
      bullets: [
        'Lives in Google Chrome’s side panel for always-available assistance',
        'Supports English, Hindi, Tamil, and Malayalam (text and speech)',
        'Learns the structure of any website to answer from that site’s content with source links',
        'Either guides you step by step or executes tasks for you'
      ],
      tags: ['Chrome Side Panel', 'Voice & Speech', 'EN / HI / TA / ML', 'Site Structure', 'Source Links'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    ecofinops: {
      tag: '02 · AGENTIC AI · 12 AGENTS',
      title: 'EcoFinOps AI',
      desc: 'Forecasts cloud spending and compares where and when to run workloads using financial cost and carbon intensity.',
      bullets: [
        'Multi-agent AI architecture with 12 agents',
        'Cloud spending forecasting',
        'Cost- and carbon-aware workload comparison'
      ],
      tags: ['Agentic AI', '12 Agents', 'Nitrostack MCP', 'Cloud FinOps'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    civictrack: {
      tag: '03 · FULL-STACK SAAS',
      title: 'CivicTrack — Public Issue Reporting Platform',
      desc: 'Full-stack civic-tech SaaS built with React, Tailwind CSS, Leaflet, Recharts, Flask, SQLAlchemy, JWT, and MySQL.',
      bullets: [
        'Citizen, Authority, and Admin role-based dashboards',
        'Multi-photo reporting, Leaflet map picker & duplicate detection',
        '5-step tracking timeline & Recharts analytics'
      ],
      tags: ['React', 'Flask', 'SQLAlchemy', 'MySQL', 'Leaflet', 'Recharts'],
      url: 'https://civictrack-acsw.onrender.com',
      linkText: 'OPEN LIVE APP ↗'
    },
    paperlens: {
      tag: '04 · RESEARCH PAPER ANALYZER',
      title: 'PaperLens Analyzer',
      desc: 'Drag-and-drop research paper PDF analyzer running 100% locally in your browser with bundled PDF.js — zero server upload required.',
      bullets: [
        'Column-aware single- and two-column PDF parsing (IEEE, ACM, arXiv)',
        'Organizes Abstract, Methodology, Dataset, Results, Limitations & Future Scope',
        'Split-pane PDF inspector, drag-and-drop lens cards & side-by-side compare',
        'Exports Markdown/JSON and supports optional BYO-key AI Assist'
      ],
      tags: ['JavaScript', 'PDF.js', 'Local Parsing', 'Compare View', 'Markdown / JSON'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    dashcraft: {
      tag: '05 · CHART & BI BUILDER',
      title: 'DashCraft Studio',
      desc: 'Interactive drag-and-drop dashboard builder web app supporting visual chart composition, layout customization, and PDF export.',
      bullets: [
        'Drag-and-drop widgets with dnd-kit',
        'Interactive chart visualization using Recharts',
        'Dashboard export via html2canvas & jsPDF'
      ],
      tags: ['React', 'Recharts', 'dnd-kit', 'Tailwind CSS', 'jsPDF'],
      url: 'https://dashcraft-studio.netlify.app',
      linkText: 'OPEN LIVE APP ↗'
    },
    elliptic: {
      tag: '06 · GRAPH LEARNING',
      title: 'Elliptic++ – Bitcoin Transaction Analysis',
      desc: 'Studies how transaction direction and connections between Bitcoin addresses can help classify potentially illicit activity.',
      bullets: [
        'Transaction and address-network analysis',
        'Directed graph relationships between Bitcoin addresses',
        'Built with Python, PyTorch Geometric, and Jupyter Notebook'
      ],
      tags: ['Python', 'PyTorch Geometric', 'Jupyter Notebook'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    wrangling: {
      tag: '07 · DATA ENGINEERING & WEB',
      title: 'Data Wrangling & Transformation',
      desc: 'Data-cleaning and transformation notebook workflows paired with a deployed web frontend.',
      bullets: [
        'Data preprocessing and transformation',
        'Notebook-based workflows',
        'Deployed web frontend'
      ],
      tags: ['Pandas', 'NumPy', 'Data Cleaning', 'Web Frontend'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    airport: {
      tag: '08 · APPLICATION DEV',
      title: 'Airport Management System',
      desc: 'An airport management application project published on GitHub.',
      bullets: ['Repository hosted at github.com/devikaap7'],
      tags: ['Application Dev', 'GitHub'],
      url: 'https://github.com/devikaap7',
      linkText: 'VIEW GITHUB ↗'
    },
    'nitro-rank': {
      tag: 'FEATURED ACHIEVEMENT',
      title: '2nd Place – Nitrostack',
      desc: 'Secured second place in Nitrostack, demonstrating practical problem solving and rapid AI tooling execution.',
      bullets: [],
      tags: ['Nitrostack', '2nd Place', 'Achievement'],
      url: ''
    },
    mcp: {
      tag: 'FEATURED CREDENTIAL',
      title: 'Nitrostack MCP Creator',
      desc: 'Creator certification recognizing hands-on work with Model Context Protocol (MCP) tooling and modern AI workflow integration.',
      bullets: [],
      tags: ['Nitrostack MCP', 'AI Tooling'],
      url: ''
    },
    ba: {
      tag: 'JOB SIMULATION',
      title: 'British Airways Data Science Job Simulation',
      desc: 'Virtual job simulation applying data science and analytical reasoning to airline and customer scenarios.',
      bullets: [],
      tags: ['Data Science', 'Simulation'],
      url: ''
    },
    ipl: {
      tag: 'SPORTS ANALYTICS · 2026',
      title: 'IPL Crunch ’26 – Certificate of Participation',
      desc: 'Participation certificate from a cricket analytics event, reinforcing an interest in sports analytics and statistical insight.',
      bullets: [],
      tags: ['Sports Analytics', '2026'],
      url: ''
    },
    ieee: {
      tag: 'CERTIFICATE · 2026',
      title: 'Certificate of Publication – WcCST 2026 (IEEE Conference)',
      desc: 'Rbot Botnet Traffic Detection Using Multi-Stage Feature Selection and Machine Learning — presented at the 2026 World Conference on Computational Science and Technology (WcCST), pp. 723–728 (March 2026).',
      bullets: [
        'Authors: G. Kirubavathi, D. Varsha, Kavisri Mahendran, A. P. Devika, Namitha Manoj Unnithan',
        'Topic: Multi-stage feature selection and machine learning for Rbot botnet network traffic detection'
      ],
      tags: ['WcCST 2026', 'Machine Learning', 'Feature Selection'],
      url: ''
    }
  };

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = detailData[btn.getAttribute('data-inspect')];
      if (!info) return;
      document.getElementById('detail-modal-tag').textContent = info.tag;
      document.getElementById('detail-modal-title').textContent = info.title;
      document.getElementById('detail-modal-desc').textContent = info.desc;
      const ul = document.getElementById('detail-modal-bullets');
      ul.innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join('');
      ul.hidden = info.bullets.length === 0;
      document.getElementById('detail-modal-tags').innerHTML = info.tags.map((t) => `<span>${t}</span>`).join('');
      const foot = document.getElementById('detail-modal-foot');
      const link = document.getElementById('detail-modal-link');
      if (info.url) {
        link.href = info.url;
        link.textContent = info.linkText;
        foot.hidden = false;
      } else {
        foot.hidden = true;
      }
      openModalById('detail-modal', btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.getAttribute('data-close-modal'))));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(backdrop); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
      if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') setMobileOpen(false);
    }
  });

  /* 11. Toast & Copy Helpers */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const t = document.createElement('textarea');
        t.value = text;
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
      }
      showToast(successMsg);
    } catch (e) {
      showToast(text);
    }
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email') || 'devikamanoj78@gmail.com';
      copyText(email, `Copied ${email}`);
    });
  });

  /* 12. Inline Composer & Contact Modal Forms */
  let activeTopic = 'Internship Opportunity';
  const topicPills = Array.from(document.querySelectorAll('#topic-pills .topic-pill'));
  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeTopic = pill.getAttribute('data-topic') || 'Portfolio Inquiry';
      topicPills.forEach((p) => p.classList.toggle('is-active', p === pill));
    });
  });

  const msgBox = document.getElementById('composer-message');
  const charCount = document.getElementById('char-count');
  const copyMsgBtn = document.getElementById('copy-msg-btn');
  const inlineComposer = document.getElementById('inline-composer');

  if (msgBox && charCount) {
    msgBox.addEventListener('input', () => { charCount.textContent = String(msgBox.value.length); });
  }
  if (copyMsgBtn && msgBox) {
    copyMsgBtn.addEventListener('click', () => {
      const txt = msgBox.value.trim();
      if (!txt) { showToast('Write a message first'); return; }
      copyText(txt, 'Message copied to clipboard');
    });
  }
  if (inlineComposer && msgBox) {
    inlineComposer.addEventListener('submit', (e) => {
      e.preventDefault();
      const body = msgBox.value.trim();
      if (!body) { showToast('Write a message first'); return; }
      const mailto =
        `mailto:devikamanoj78@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${activeTopic}`)}` +
        `&body=${encodeURIComponent(`Hi Devika,\n\n${body}\n`)}`;
      showToast('Opening email draft to devikamanoj78@gmail.com');
      window.location.href = mailto;
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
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
