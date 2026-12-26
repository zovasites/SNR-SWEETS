/**
 * SNR Varshinie — Keerthi Sweets & Snacks
 * Kalamkaari-inspired floating particles, scroll reveals, nav toggle & blessing glow
 */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header scroll shadow */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile navigation toggle */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('primary-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Scroll reveals */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* Generate smooth CSS-animated floating golden particles inside each .hero-particles */
  const particleHosts = document.querySelectorAll('.hero-particles');
  if (particleHosts.length && !prefersReducedMotion) {
    particleHosts.forEach((particleHost, hostIdx) => {
      const total = hostIdx === 0 ? 22 : 12;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < total; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'hero-particle';
        const size = (3 + Math.random() * 5).toFixed(1);
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(Math.random() * 98).toFixed(1)}%`;
        dot.style.bottom = `${(Math.random() * 38).toFixed(1)}%`;
        dot.style.animationDuration = `${(7 + Math.random() * 9).toFixed(2)}s`;
        dot.style.animationDelay = `${(Math.random() * 8).toFixed(2)}s`;
        frag.appendChild(dot);
      }
      particleHost.appendChild(frag);
    });
  }

  /* Single-page scroll-spy for Home -> About Us -> Contact Us */
  const spySections = ['home', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const spyLinks = spySections.length
    ? Array.from(document.querySelectorAll('#primary-nav a[href^="#"]'))
    : [];

  if (spySections.length && spyLinks.length) {
    const updateActive = () => {
      const probeY = window.scrollY + 180;
      let currentId = spySections[0].id;
      spySections.forEach((sec) => {
        if (sec.offsetTop <= probeY) {
          currentId = sec.id;
        }
      });
      spyLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${currentId}`;
        if (matches) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* Interactive golden blessing glow ripple */
  const blessingBtn = document.querySelector('[data-blessing-trigger]');
  const ringEl = document.querySelector('.blessing-ring');
  const toastEl = document.querySelector('.blessing-toast');
  const chants = [
    'ஓம் சரவணபவ — Peace, warmth & sweetness to your home.',
    'வெற்றி வேல் முருகனுக்கு அரோகரா — Auspicious beginnings always.',
    'யாமிருக்க பயமேன் — Prosperity & grace to your family.',
  ];
  let idx = 0;
  let timer = null;

  if (blessingBtn) {
    blessingBtn.addEventListener('click', () => {
      if (ringEl) {
        ringEl.classList.remove('is-active');
        void ringEl.offsetWidth;
        ringEl.classList.add('is-active');
      }
      if (toastEl) {
        toastEl.textContent = chants[idx % chants.length];
        idx += 1;
        toastEl.classList.add('is-visible');
        window.clearTimeout(timer);
        timer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 3400);
      }
    });
  }

  /* Dynamic footer year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
