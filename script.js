/**
 * Jayanta Nath — Editorial Portfolio Scripts
 * Lightweight scroll progress, reveal animations, navigation scrollspy,
 * mobile drawer, and clipboard copy functionality.
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollSpy();
  initScrollProgressAndHeader();
  initScrollReveals();
  initHeroHighlightOrbit();
  initInteractiveOrbit();
  initCopyButtons();
});

/**
 * Hero Portrait Orbit Boxes & Pop-Up Modal
 * - Reveals orbiting highlight boxes after the first scroll (or immediately for reduced motion)
 * - Opens an accessible pop-up window when any box is clicked
 */
function initHeroHighlightOrbit() {
  const stage = document.getElementById('hero-portrait-stage');
  const scrollCue = document.getElementById('hero-scroll-cue');
  const modal = document.getElementById('hero-box-modal');
  const modalBackdrop = document.getElementById('hero-modal-backdrop');
  const modalClose = document.getElementById('hero-modal-close');
  const modalDismiss = document.getElementById('hero-modal-dismiss');
  const modalKicker = document.getElementById('hero-modal-kicker');
  const modalTitle = document.getElementById('hero-modal-title');
  const modalDesc = document.getElementById('hero-modal-desc');
  const modalList = document.getElementById('hero-modal-list');
  const modalLink = document.getElementById('hero-modal-link');
  const modalLinkText = document.getElementById('hero-modal-link-text');

  if (!stage) return;

  const revealOrbit = () => {
    stage.classList.add('is-orbit-revealed');
  };

  if (prefersReducedMotion || window.scrollY > 18) {
    revealOrbit();
  } else {
    const onFirstScroll = () => {
      if (window.scrollY > 18) {
        revealOrbit();
        window.removeEventListener('scroll', onFirstScroll);
      }
    };
    window.addEventListener('scroll', onFirstScroll, { passive: true });
  }

  if (scrollCue) {
    scrollCue.addEventListener('click', revealOrbit);
  }

  const boxData = {
    academics: {
      kicker: '01 / ACADEMICS',
      title: 'AI & ML Studies at NST Pune',
      desc: 'First-year B.Tech undergraduate in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at Newton School of Technology, Pune (Expected Graduation: 2030).',
      bullets: [
        'Python 3 programming: functions, loops, recursion, and modular code.',
        'Core data structures, indexing, and complexity basics.',
        'Git branching, GitHub pull requests, and macOS Zsh command-line workflows.'
      ],
      href: '#education-awards',
      linkText: 'View Education & Honors'
    },
    opensource: {
      kicker: '02 / COURSEWORK',
      title: 'S&AI Open-Source Contributions',
      desc: 'Authored 10 Python validation and linting utilities for the S&AI curriculum, submitted via pull requests #71–#80 to S-AI-Projects/free-programming-books from JayantaNath24/free-programming-books.',
      bullets: [
        'Task IDs R10-T051 through R10-T060 with offline test fixtures.',
        'AST/regex link checking, redirect invariant validation, and duplicate detection.',
        'UTF-8 catalog validation, HTTP failure classification, and SHA-256 invariance checks.'
      ],
      href: '#sai-contributions',
      linkText: 'Explore S&AI Contributions'
    },
    projects: {
      kicker: '03 / BUILDS',
      title: 'Technical Projects',
      desc: 'Hands-on web and algorithmic builds focused on language model tokenization, fast inference interfaces, and foundational Python problem solving.',
      bullets: [
        'Tokenizer: interactive subword tokenization visualizer built with Python, JS, HTML/CSS.',
        'AI Playground (Ignite): multi-model Groq LPU inference UI with streaming responses.',
        'Algorithmic Python Program Suite: iterative, recursive, and collection-handling programs.'
      ],
      href: '#projects',
      linkText: 'View Technical Projects'
    },
    automotive: {
      kicker: '04 / INTERESTS',
      title: 'Automotive & Motorsport',
      desc: 'Personal interest in performance cars, motorcycles, driving dynamics, motorsport, and machine mechanics — inspiring a career focus at the intersection of software and vehicle technology.',
      bullets: [
        'Motivated by how telemetry, software, and AI support diagnostics and vehicle dynamics.',
        'Exploring embedded control concepts and automotive software engineering pathways.',
        'Grounded in strong computer science and algorithmic fundamentals first.'
      ],
      href: '#about',
      linkText: 'Read About Me'
    },
    creative: {
      kicker: '05 / BEYOND CODE',
      title: 'Creative Work & MUN Honors',
      desc: 'Storytelling through video production alongside verified achievements in fine arts and Model United Nations diplomacy.',
      bullets: [
        'Filmed and edited reels across cinematic, documentary, education, and gaming genres (@jayanta_creates).',
        'First Prize — Digi Dhan Mela District-Level Art Competition, Shillong (2017).',
        'Special Mentions — NIT Meghalaya MUN (2024, G20) & Meghalaya MUN (2025, Caricature Journalism).'
      ],
      href: '#creative',
      linkText: 'View Creative & Interests'
    }
  };

  if (!modal) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  const openModal = (boxId, triggerEl) => {
    const info = boxData[boxId];
    if (!info) return;

    lastTrigger = triggerEl;
    modalKicker.textContent = info.kicker;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalList.innerHTML = '';
    info.bullets.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });
    modalLink.setAttribute('href', info.href);
    modalLinkText.textContent = info.linkText;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  };

  document.querySelectorAll('.hero-orbit-box').forEach((btn) => {
    btn.addEventListener('click', () => {
      revealOrbit();
      openModal(btn.getAttribute('data-box-id'), btn);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalLink) {
    modalLink.addEventListener('click', () => {
      modal.hidden = true;
      document.body.style.overflow = '';
      lastTrigger = null;
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (!toggleBtn || !mobileNav) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
  });

  mobileNav.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/**
 * Active Navigation Scrollspy
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    {
      root: null,
      rootMargin: '-22% 0px -60% 0px',
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Scroll Progress Hairline & Sticky Header Elevation
 */
function initScrollProgressAndHeader() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  let ticking = false;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 16);
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

/**
 * Calm Editorial Scroll Reveals (Respects Reduced Motion)
 */
function initScrollReveals() {
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (!revealNodes.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08
    }
  );

  revealNodes.forEach((el) => observer.observe(el));
}

/**
 * Continuous 360° 3D Circular Orbit with Hover Pause & Scroll Control
 * - Continuous 360° rotation at +0.1 deg/frame faster than the 56s baseline
 * - Pauses orbit and scroll movement while hovering over any card, resumes on leave
 * - Supports smooth scroll/swipe, prev/next buttons, and keyboard focus alignment
 */
function initInteractiveOrbit() {
  const stage = document.querySelector('.orbit-stage');
  const ring = document.querySelector('.orbit-ring');
  const currentEl = document.getElementById('orbit-current-index');
  const totalEl = document.getElementById('orbit-total-count');
  const prevBtn = document.getElementById('orbit-prev-btn');
  const nextBtn = document.getElementById('orbit-next-btn');

  if (!stage || !ring) return;

  const cards = Array.from(ring.querySelectorAll('.orbit-card'));
  const total = cards.length;
  if (!total) return;

  const pad2 = (n) => String(n).padStart(2, '0');
  if (totalEl) totalEl.textContent = String(total);

  if (prefersReducedMotion) return;

  const stepDeg = 360 / total;
  // Baseline continuous orbit speed was 56s per 360° = 360 / (56 * 60) ≈ 0.1071 deg/frame at 60fps.
  // Increased by +0.1 deg/frame => 0.2071 deg/frame.
  const BASE_SPEED_DEG_PER_FRAME = 360 / (56 * 60);
  const ORBIT_SPEED_DEG_PER_FRAME = BASE_SPEED_DEG_PER_FRAME + 0.1;

  let currentAngle = 0;
  let scrollBoost = 0;
  let isCardHovered = false;
  let isKeyboardFocused = false;
  let keyboardTargetAngle = null;
  let lastTime = null;

  const updateIndicator = (angle) => {
    const wrappedIndex =
      ((Math.round(-angle / stepDeg) % total) + total) % total;
    if (currentEl) {
      currentEl.textContent = pad2(wrappedIndex + 1);
    }
  };

    const applyTransform = () => {
      ring.style.transform = `translateZ(calc(-1 * var(--orbit-radius))) rotateY(${currentAngle}deg)`;
      updateIndicator(currentAngle);
    };

        const tick = (now) => {
          if (lastTime === null) lastTime = now;
          const dtFrames = Math.min(3, (now - lastTime) / (1000 / 60));
          lastTime = now;

          if (isKeyboardFocused && keyboardTargetAngle !== null) {
            const diff = keyboardTargetAngle - currentAngle;
            if (Math.abs(diff) > 0.05) {
              currentAngle += diff * 0.16;
            } else {
              currentAngle = keyboardTargetAngle;
            }
            applyTransform();
          } else if (!isCardHovered) {
            currentAngle -= ORBIT_SPEED_DEG_PER_FRAME * dtFrames;
            if (Math.abs(scrollBoost) > 0.01) {
              const delta = scrollBoost * 0.18;
              currentAngle += delta;
              scrollBoost -= delta;
            } else {
              scrollBoost = 0;
            }
            applyTransform();
          }

          window.requestAnimationFrame(tick);
        };

        // Pause both orbit and scroll movement while hovering over a card; resume on leave
        cards.forEach((card) => {
          card.addEventListener('mouseenter', () => {
            isCardHovered = true;
            scrollBoost = 0;
          });
          card.addEventListener('mouseleave', () => {
            isCardHovered = false;
            lastTime = null;
          });
        });

        // Smooth wheel / trackpad scroll over the orbit card area (paused when hovering a card)
        stage.addEventListener(
          'wheel',
          (e) => {
            if (isCardHovered) return;
            const primaryDelta =
              Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (Math.abs(primaryDelta) < 0.5) return;

            e.preventDefault();
            const clampedDelta = Math.max(-90, Math.min(90, primaryDelta));
            scrollBoost -= clampedDelta * 0.24;
          },
          { passive: false }
        );

        // Horizontal touch swipe for touch devices
        let touchStartX = 0;
        let touchStartY = 0;
        let touchLastX = 0;
        let isHorizontalSwipe = null;

        stage.addEventListener(
          'touchstart',
          (e) => {
            if (e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            touchLastX = touchStartX;
            isHorizontalSwipe = null;
          },
          { passive: true }
        );

        stage.addEventListener(
          'touchmove',
          (e) => {
            if (isCardHovered || e.touches.length !== 1) return;
            const x = e.touches[0].clientX;
            const y = e.touches[0].clientY;

            if (isHorizontalSwipe === null) {
              isHorizontalSwipe =
                Math.abs(x - touchStartX) > Math.abs(y - touchStartY);
            }
            if (!isHorizontalSwipe) return;

            e.preventDefault();
            const dx = x - touchLastX;
            touchLastX = x;
            scrollBoost += dx * 0.32;
          },
          { passive: false }
        );

        // Previous / Next buttons step smoothly by one card
        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            scrollBoost += stepDeg;
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            scrollBoost -= stepDeg;
          });
        }

        // Bring keyboard-focused card smoothly to the front and pause while focused
        stage.addEventListener('focusin', (e) => {
          const card = e.target.closest('.orbit-card');
          if (!card) return;
          isKeyboardFocused = true;
          const index = Number(card.style.getPropertyValue('--card-index') || 0);
          const desiredMod = -index * stepDeg;
          const currentMod = currentAngle % 360;
          let delta = desiredMod - currentMod;
          delta = ((((delta % 360) + 540) % 360) - 180);
          keyboardTargetAngle = currentAngle + delta;
        });

        stage.addEventListener('focusout', (e) => {
          if (e.relatedTarget && stage.contains(e.relatedTarget)) return;
          isKeyboardFocused = false;
          keyboardTargetAngle = null;
          lastTime = null;
        });

        applyTransform();
        window.requestAnimationFrame(tick);
      }

      /**
       * Copy to Clipboard Functionality
       */
      function initCopyButtons() {
        const copyButtons = document.querySelectorAll('.copy-btn');

        copyButtons.forEach((btn) => {
          btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            const textSpan = btn.querySelector('.copy-text') || btn;
            const originalText = textSpan.textContent;

            if (!textToCopy) return;

            try {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(textToCopy);
              } else {
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
              }

              textSpan.textContent = 'Copied!';
              btn.classList.add('btn-primary');
              btn.classList.remove('btn-secondary');

              setTimeout(() => {
                textSpan.textContent = originalText;
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-secondary');
              }, 2000);
            } catch (err) {
              console.error('Failed to copy text: ', err);
              textSpan.textContent = 'Error';
              setTimeout(() => {
                textSpan.textContent = originalText;
              }, 2000);
            }
          });
        });
      }
