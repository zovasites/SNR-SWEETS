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

  /* Single-page scroll-spy for Home -> Products -> Enquiry -> About Us -> Contact Us */
  const spySections = ['home', 'products', 'enquiry', 'about', 'contact']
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

  /* Product category filter pills (page-like animated view switch) */
  const categoryPills = Array.from(document.querySelectorAll('[data-filter-category]'));
  const productSections = Array.from(document.querySelectorAll('.products-section[data-category]'));
  const catalogBand = document.querySelector('.heritage-band[aria-label="Shop products catalogue"]');
  if (categoryPills.length && productSections.length) {
    // Inject a clean "Back to All Products" button inside each section header (shown only when filtered)
    const backBtns = [];
    productSections.forEach((section) => {
      const copyWrap = section.querySelector('.products-section-head__copy');
      if (!copyWrap || copyWrap.querySelector('.category-back-btn')) return;
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'category-back-btn';
      backBtn.hidden = true;
      backBtn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg><span>All Products</span>';
      backBtn.addEventListener('click', () => applyCategoryFilter('all', true, true));
      copyWrap.prepend(backBtn);
      backBtns.push(backBtn);
    });

    const applyCategoryFilter = (target, shouldScroll, animateTransition) => {
      const isFiltered = target !== 'all';
      categoryPills.forEach((p) => {
        const active = p.getAttribute('data-filter-category') === target;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });

      backBtns.forEach((btn) => {
        btn.hidden = !isFiltered;
      });

      let firstVisible = null;
      productSections.forEach((section) => {
        const matches = target === 'all' || section.getAttribute('data-category') === target;
        section.hidden = !matches;
        section.classList.remove('is-first-visible', 'is-entering');
        if (matches) {
          if (!firstVisible) firstVisible = section;
          section.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
          if (animateTransition && !prefersReducedMotion) {
            void section.offsetWidth;
            section.classList.add('is-entering');
          }
        }
      });

      if (firstVisible) {
        firstVisible.classList.add('is-first-visible');
        if (shouldScroll) {
          const scrollTarget = catalogBand || firstVisible;
          const headerOffset = header ? header.offsetHeight : 112;
          const targetTop = scrollTarget.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
      }

      if (animateTransition && window.history && window.history.replaceState) {
        const nextHash = isFiltered ? `#${target}` : '#products-catalog';
        window.history.replaceState(null, '', nextHash);
      }
    };

    // Honor direct category hash on page load (e.g. #karam, #sweets, #special)
    const initialHash = window.location.hash.replace('#', '');
    const validCategories = new Set(productSections.map((s) => s.getAttribute('data-category')));
    const initialCategory = validCategories.has(initialHash) ? initialHash : 'all';
    applyCategoryFilter(initialCategory, false, false);

    categoryPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = pill.getAttribute('data-filter-category') || 'all';
        applyCategoryFilter(target, true, true);
      });
    });

    // Make "Explore Products" jump directly to the product cards (All Products view, skipping banner)
    document.querySelectorAll('a[href="#products-catalog"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (!catalogBand) return;
        e.preventDefault();
        applyCategoryFilter('all', true, true);
      });
    });

    /* Home category showcase cards activate the chosen filter pill and scroll directly to its products */
    document.querySelectorAll('[data-jump-category]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = link.getAttribute('data-jump-category');
        const matchingPill = categoryPills.find(
          (p) => p.getAttribute('data-filter-category') === target
        );
        const targetSection = document.getElementById(target);
        if (matchingPill) matchingPill.click();
        if (targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', `#${target}`);
        }
      });
    });
  }

  /* Product fullscreen lightbox viewer */
  const lightbox = document.getElementById('product-lightbox');
  const productCards = Array.from(document.querySelectorAll('.product-card[data-product-title]'));
  if (lightbox && productCards.length) {
    const imgEl = lightbox.querySelector('[data-lightbox-img]');
    const indexEl = lightbox.querySelector('[data-lightbox-index]');
    const catEl = lightbox.querySelector('[data-lightbox-category]');
    const titleEl = lightbox.querySelector('[data-lightbox-title]');
    const tamilEl = lightbox.querySelector('[data-lightbox-tamil]');
    const descEl = lightbox.querySelector('[data-lightbox-desc]');
    const closeBtn = lightbox.querySelector('[data-lightbox-close]');
    const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    const nextBtn = lightbox.querySelector('[data-lightbox-next]');
    let activeIndex = 0;
    let lastTrigger = null;

    const getVisibleCards = () =>
      productCards.filter((card) => !card.closest('.products-section')?.hidden);

    const renderSlide = (idx) => {
      const visible = getVisibleCards();
      if (!visible.length) return;
      activeIndex = (idx + visible.length) % visible.length;
      const card = visible[activeIndex];
      imgEl.src = card.getAttribute('data-product-img') || '';
      imgEl.alt = card.getAttribute('data-product-title') || '';
      if (indexEl) indexEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
      if (catEl) catEl.textContent = card.getAttribute('data-product-category') || 'Karam';
      const titleText = card.getAttribute('data-product-title') || '';
      const tamilText = card.getAttribute('data-product-tamil') || '';
      const priceText = card.getAttribute('data-product-price') || '';
      if (titleEl) titleEl.textContent = titleText;
      if (tamilEl) tamilEl.textContent = tamilText;
      if (descEl) descEl.textContent = card.getAttribute('data-product-desc') || '';
      const priceEl = lightbox.querySelector('[data-lightbox-price]');
      if (priceEl) {
        priceEl.textContent = priceText;
        priceEl.hidden = !priceText;
      }
      const waBtn = lightbox.querySelector('a[href*="wa.me/"]');
      if (waBtn && titleText) {
        const namePart = tamilText ? `${titleText} (${tamilText})` : titleText;
        const pricePart = priceText ? ` — ${priceText}` : '';
        const msg = `Hello! I want to enquire about ${namePart}${pricePart} from SNR Varshinie — Keerthi Sweets & Snacks. Please share the details.`;
        waBtn.href = `https://wa.me/919842788333?text=${encodeURIComponent(msg)}`;
      }
    };

    const openLightbox = (card, trigger) => {
      const visible = getVisibleCards();
      const idx = visible.indexOf(card);
      lastTrigger = trigger || card;
      renderSlide(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    };

    productCards.forEach((card) => {
      card.querySelectorAll('[data-open-lightbox]').forEach((trigger) => {
        trigger.addEventListener('click', () => openLightbox(card, trigger));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderSlide(activeIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(activeIndex + 1);
    });
  }

  /* Video reel controls (Special Bombay Samosa on index.html & products.html) */
  document.querySelectorAll('[data-reel-frame]').forEach((frame) => {
    const video = frame.querySelector('video');
    const playBtn = frame.querySelector('[data-reel-play]');
    const muteBtn = frame.querySelector('[data-reel-mute]');
    if (!video) return;

    const iconPlay = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>';
    const iconPause = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>';
    const iconMuted = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>';
    const iconSound = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>';

    const syncPlayUI = () => {
      if (!playBtn) return;
      const paused = video.paused;
      playBtn.innerHTML = paused ? iconPlay : iconPause;
      playBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
      playBtn.setAttribute('aria-pressed', String(!paused));
    };

    const syncMuteUI = () => {
      if (!muteBtn) return;
      const muted = video.muted;
      muteBtn.innerHTML = muted ? iconMuted : iconSound;
      muteBtn.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
      muteBtn.setAttribute('aria-pressed', String(!muted));
    };

    const togglePlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncPlayUI();
    };

    if (prefersReducedMotion) {
      video.removeAttribute('autoplay');
      video.pause();
    } else {
      video.play().catch(() => {});
    }

    syncPlayUI();
    syncMuteUI();

    video.addEventListener('play', syncPlayUI);
    video.addEventListener('pause', syncPlayUI);
    video.addEventListener('click', togglePlay);
    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        if (!video.muted && video.paused) {
          video.play().catch(() => {});
        }
        syncMuteUI();
      });
    }
  });

  /* WhatsApp Enquiry Form -> 98427-88333 */
  const enquiryForm = document.getElementById('whatsapp-enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = enquiryForm.querySelector('[name="name"]')?.value.trim() || '';
      const phone = enquiryForm.querySelector('[name="phone"]')?.value.trim() || '';
      const category = enquiryForm.querySelector('[name="category"]')?.value.trim() || 'General Enquiry';
      const quantity = enquiryForm.querySelector('[name="quantity"]')?.value.trim() || '';
      const message = enquiryForm.querySelector('[name="message"]')?.value.trim() || '';

      const lines = [
        'Vanakkam SNR Varshinie — Keerthi Sweets & Snacks!',
        '',
        `*Name:* ${name}`,
      ];
      if (phone) lines.push(`*Phone:* ${phone}`);
      lines.push(`*Category:* ${category}`);
      if (quantity) lines.push(`*Quantity:* ${quantity}`);
      lines.push(`*Enquiry:* ${message}`);

      const waUrl = `https://wa.me/919842788333?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (toastEl) {
        toastEl.textContent = 'Opening WhatsApp enquiry with 98427-88333...';
        toastEl.classList.add('is-visible');
        window.clearTimeout(timer);
        timer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 3600);
      }
    });
  }

  /* Dynamic footer year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
