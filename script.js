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
  initOrbitAccessibility();
  initCopyButtons();
});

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
 * 3D Orbit Keyboard Accessibility
 * Keeps continuous linear rotation uninterrupted for visual browsing,
 * while bringing any keyboard-focused card cleanly to the front.
 */
function initOrbitAccessibility() {
  const stage = document.querySelector('.orbit-stage');
  const offset = document.querySelector('.orbit-offset');
  const ring = document.querySelector('.orbit-ring');

  if (!stage || !offset || !ring || prefersReducedMotion) return;

  let usingKeyboard = false;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' || e.key.startsWith('Arrow')) {
      usingKeyboard = true;
    }
  });

  document.addEventListener('pointerdown', () => {
    usingKeyboard = false;
  });

  const getRingAngleDeg = () => {
    const transform = window.getComputedStyle(ring).transform;
    if (!transform || transform === 'none' || typeof DOMMatrix === 'undefined') {
      return 0;
    }
    const matrix = new DOMMatrix(transform);
    return (Math.atan2(matrix.m13, matrix.m11) * 180) / Math.PI;
  };

  stage.addEventListener('focusin', (e) => {
    if (!usingKeyboard) return;
    const card = e.target.closest('.orbit-card');
    if (!card) return;

    stage.classList.add('is-keyboard-focused');
    const index = Number(card.style.getPropertyValue('--card-index') || 0);
    const currentAngle = getRingAngleDeg() + index * 36;
    const normalized = ((((currentAngle % 360) + 540) % 360) - 180);
    offset.style.transform = `rotateY(${-normalized}deg)`;
  });

  stage.addEventListener('focusout', (e) => {
    if (e.relatedTarget && stage.contains(e.relatedTarget)) return;
    stage.classList.remove('is-keyboard-focused');
    offset.style.transform = '';
  });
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
