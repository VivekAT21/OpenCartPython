/* ========================================
   KAZRIVERSTONE ENERGY LTD — MAIN JS
   ======================================== */

(function () {
  'use strict';

  // ── HEADER SCROLL EFFECT ──
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ── MOBILE NAV ──
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close nav on link click
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── ACTIVE NAV LINK ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav__link[href="#${section.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ── COUNTER ANIMATION ──
  function animateCounter(el, target, duration = 1800) {
    const suffix = el.nextElementSibling;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = start;
    }, 16);
  }

  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    const hero = document.querySelector('.hero__stats');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      countersStarted = true;
      document.querySelectorAll('.stat__number[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
      });
    }
  }
  window.addEventListener('scroll', startCounters, { passive: true });
  startCounters();

  // ── INTERSECTION OBSERVER — FADE IN ──
  const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add animation classes dynamically
  function addAnimations() {
    // Service cards
    document.querySelectorAll('.service-card').forEach((el, i) => {
      el.classList.add('fade-in');
      el.style.transitionDelay = `${i * 0.08}s`;
      observer.observe(el);
    });

    // Ops cards
    document.querySelectorAll('.ops-card').forEach((el, i) => {
      el.classList.add('fade-in');
      el.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(el);
    });

    // Product items
    document.querySelectorAll('.product-item').forEach((el, i) => {
      el.classList.add('fade-in');
      el.style.transitionDelay = `${i * 0.06}s`;
      observer.observe(el);
    });

    // About grid
    const aboutVis = document.querySelector('.about__visual');
    const aboutCont = document.querySelector('.about__content');
    if (aboutVis) { aboutVis.classList.add('fade-in-left'); observer.observe(aboutVis); }
    if (aboutCont) { aboutCont.classList.add('fade-in-right'); observer.observe(aboutCont); }

    // HSE grid
    const hseContent = document.querySelector('.hse__content');
    const hseCommit = document.querySelector('.hse__commitments');
    if (hseContent) { hseContent.classList.add('fade-in-left'); observer.observe(hseContent); }
    if (hseCommit) { hseCommit.classList.add('fade-in-right'); observer.observe(hseCommit); }

    // Contact
    const contactInfo = document.querySelector('.contact__info');
    const contactForm = document.querySelector('.contact__form');
    if (contactInfo) { contactInfo.classList.add('fade-in-left'); observer.observe(contactInfo); }
    if (contactForm) { contactForm.classList.add('fade-in-right'); observer.observe(contactForm); }

    // Section headers
    document.querySelectorAll('.section__header').forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  addAnimations();

  // ── BACK TO TOP ──
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── CONTACT FORM ──
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const origText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate submission delay
      setTimeout(() => {
        contactForm.reset();
        btn.textContent = origText;
        btn.disabled = false;
        formSuccess.style.display = 'block';
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
      }, 1200);
    });
  }

  // ── PARTICLE BACKGROUND ──
  (function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 28;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const dur = Math.random() * 20 + 15;
      const delay = Math.random() * 10;
      const opacity = Math.random() * 0.25 + 0.05;
      Object.assign(dot.style, {
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: `rgba(232,160,32,${opacity})`,
        animation: `floatParticle ${dur}s ${delay}s ease-in-out infinite`,
        pointerEvents: 'none',
      });
      container.appendChild(dot);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatParticle {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: var(--op, 0.1); }
        25%       { transform: translate(${rand()}px, ${rand()}px) scale(1.2); }
        50%       { transform: translate(${rand()}px, ${rand()}px) scale(0.8); }
        75%       { transform: translate(${rand()}px, ${rand()}px) scale(1.1); }
      }
    `;
    document.head.appendChild(style);
    function rand() { return Math.floor(Math.random() * 40 - 20); }
  })();

  // ── SMOOTH ANCHOR SCROLL (offset for fixed header) ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
        window.scrollTo({ top: target.offsetTop - offset + 1, behavior: 'smooth' });
      }
    });
  });

})();
