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
  initInteractiveOrbit();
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
 * Scroll-Driven 3D Circular Orbit & Keyboard Accessibility
 * Updates PR total from actual DOM cards, responds smoothly to scroll/swipe
 * over the card stage, and aligns any keyboard-focused card to the front.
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
  const maxAngle = 0;
  const minAngle = -((total - 1) * stepDeg);

  let currentAngle = 0;
  let targetAngle = 0;
  let rafId = null;

  const clampAngle = (deg) => Math.max(minAngle, Math.min(maxAngle, deg));

  const updateIndicator = (angle) => {
    const activeIndex = Math.min(
      total - 1,
      Math.max(0, Math.round(-angle / stepDeg))
    );
    if (currentEl) {
      currentEl.textContent = pad2(activeIndex + 1);
    }
    if (prevBtn) prevBtn.disabled = activeIndex === 0;
    if (nextBtn) nextBtn.disabled = activeIndex === total - 1;
  };

  const render = () => {
    const diff = targetAngle - currentAngle;
    if (Math.abs(diff) < 0.05) {
      currentAngle = targetAngle;
      rafId = null;
    } else {
      currentAngle += diff * 0.14;
      rafId = window.requestAnimationFrame(render);
    }

    ring.style.transform = `translateZ(calc(-1 * var(--orbit-radius))) rotateY(${currentAngle}deg)`;
    updateIndicator(currentAngle);
  };

  const animateTo = (nextAngle) => {
    targetAngle = clampAngle(nextAngle);
    if (!rafId) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  // Smooth wheel / trackpad scroll over the orbit card area
  stage.addEventListener(
    'wheel',
    (e) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 0.5) return;

      const atStart = targetAngle >= maxAngle - 0.1 && primaryDelta < 0;
      const atEnd = targetAngle <= minAngle + 0.1 && primaryDelta > 0;

      // Release scroll back to the page once user reaches first or last card
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && (atStart || atEnd)) {
        return;
      }

      e.preventDefault();
      const clampedDelta = Math.max(-90, Math.min(90, primaryDelta));
      animateTo(targetAngle - clampedDelta * 0.24);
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
      if (e.touches.length !== 1) return;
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
      animateTo(targetAngle + dx * 0.32);
    },
    { passive: false }
  );

  // Previous / Next buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const nearestIndex = Math.round(-targetAngle / stepDeg);
      animateTo(-Math.max(0, nearestIndex - 1) * stepDeg);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const nearestIndex = Math.round(-targetAngle / stepDeg);
      animateTo(-Math.min(total - 1, nearestIndex + 1) * stepDeg);
    });
  }

  // Bring keyboard-focused card smoothly to the front
  stage.addEventListener('focusin', (e) => {
    const card = e.target.closest('.orbit-card');
    if (!card) return;
    const index = Number(card.style.getPropertyValue('--card-index') || 0);
    animateTo(-index * stepDeg);
  });

  updateIndicator(0);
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
