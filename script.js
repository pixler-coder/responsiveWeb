/* ═══════════════════════════════════════════════════════════════
   BRUT.NAV — Red Glass-Brutalist Interaction Logic
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM Refs ─────────────────────────────────────────────
  const navbar       = document.getElementById('navbar');
  const hamburger    = document.getElementById('nav-hamburger');
  const navLinks     = document.getElementById('nav-links');
  const allNavLinks  = document.querySelectorAll('.navbar__link');
  const sections     = document.querySelectorAll('.section');

  // ── Constants ────────────────────────────────────────────
  const SCROLL_THRESHOLD = 50;

  // ═══════════════════════════════════════════════════════════
  // 1. SCROLL-AWARE NAVBAR (rAF-throttled per PRD spec)
  // ═══════════════════════════════════════════════════════════
  let ticking = false;
  let lastScrolled = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY || window.pageYOffset;
      const isScrolled = scrollY > SCROLL_THRESHOLD;

      // Only mutate DOM when state changes
      if (isScrolled !== lastScrolled) {
        navbar.classList.toggle('scrolled', isScrolled);
        lastScrolled = isScrolled;
      }

      updateActiveSection();
      ticking = false;
    });
  }

  // Edge case: page refresh mid-scroll → load immediately into scrolled state
  function initScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
      lastScrolled = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  initScrollState();

  // ═══════════════════════════════════════════════════════════
  // 2. ACTIVE SECTION TRACKING
  // ═══════════════════════════════════════════════════════════
  function updateActiveSection() {
    const navHeight = navbar.offsetHeight;
    let currentId = '';

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navHeight + 100 && rect.bottom > navHeight + 100) {
        currentId = section.id;
      }
    });

    allNavLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 3. HAMBURGER TOGGLE (Brutalist Red Toggle)
  // ═══════════════════════════════════════════════════════════
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  allNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });

  // ═══════════════════════════════════════════════════════════
  // 4. KEYBOARD NAV (Arrow keys, Home, End)
  // ═══════════════════════════════════════════════════════════
  navLinks.addEventListener('keydown', (e) => {
    const focusable = [...allNavLinks];
    const idx = focusable.indexOf(document.activeElement);

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      focusable[(idx + 1) % focusable.length].focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      focusable[(idx - 1 + focusable.length) % focusable.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusable[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      focusable[focusable.length - 1].focus();
    }
  });

  // ═══════════════════════════════════════════════════════════
  // 5. SCROLL-REVEAL (IntersectionObserver)
  // ═══════════════════════════════════════════════════════════
  const revealTargets = document.querySelectorAll(
    '.feature-card, .showcase__card, .testimonial-card, .manifesto__card, .section__header, .contact__form'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const parent = entry.target.parentElement;
            if (parent) {
              const siblings = [...parent.querySelectorAll('.reveal')];
              const index = siblings.indexOf(entry.target);
              entry.target.style.transitionDelay = `${index * 0.07}s`;
            }
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  // ═══════════════════════════════════════════════════════════
  // 6. SMOOTH SCROLL FOR IN-PAGE LINKS
  // ═══════════════════════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar.offsetHeight;

      window.scrollTo({
        top: target.offsetTop - navHeight,
        behavior: 'smooth',
      });

      history.pushState(null, '', targetId);
    });
  });

  // ═══════════════════════════════════════════════════════════
  // 7. CONTACT FORM FEEDBACK
  // ═══════════════════════════════════════════════════════════
  const contactForm = document.getElementById('contact-form');
  const submitBtn   = document.getElementById('contact-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitBtn.textContent = '✓ SENT';
      submitBtn.style.background = '#000';
      submitBtn.style.color = '#E60000';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'SEND MESSAGE →';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 2500);
    });
  }
})();
