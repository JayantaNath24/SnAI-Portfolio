/**
 * Jayanta Nath - Engineering Portfolio Scripts
 * Handles navigation scrollspy, mobile drawer, audit checklist, and copy functionality.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollSpy();
  initAuditDrawer();
  initCopyButtons();
});

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
  });

  // Close mobile menu when clicking a link
  const links = mobileNav.querySelectorAll('.mobile-nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

/**
 * Active Navigation Scrollspy
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * Pre-Submission Verification Drawer & Interactive Checklist
 */
function initAuditDrawer() {
  const toggleBtn = document.getElementById('audit-toggle-btn');
  const closeBtn = document.getElementById('close-audit-btn');
  const drawer = document.getElementById('audit-drawer');
  const badge = document.getElementById('audit-pending-count');
  const checkboxes = document.querySelectorAll('.audit-checkbox');

  if (!drawer || !toggleBtn) return;

  // Toggle drawer open/close
  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    drawer.classList.toggle('open');
    drawer.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
    toggleBtn.setAttribute('aria-expanded', !isOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  }

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Load saved checklist state from localStorage
  function updatePendingCount() {
    let checkedCount = 0;
    checkboxes.forEach((cb) => {
      const parent = cb.closest('.audit-item');
      if (cb.checked) {
        checkedCount++;
        if (parent) parent.classList.add('completed');
      } else {
        if (parent) parent.classList.remove('completed');
      }
    });

    const pending = checkboxes.length - checkedCount;
    if (badge) {
      badge.textContent = pending;
      if (pending === 0) {
        badge.className = 'badge badge-accent';
        badge.textContent = 'Ready ✓';
      } else {
        badge.className = 'badge badge-warning';
        badge.textContent = pending;
      }
    }
  }

  // Restore state
  try {
    const savedState = JSON.parse(localStorage.getItem('jayanta_portfolio_audit') || '{}');
    checkboxes.forEach((cb, index) => {
      const key = cb.dataset.target || `item_${index}`;
      if (savedState[key]) {
        cb.checked = true;
      }
      cb.addEventListener('change', () => {
        savedState[key] = cb.checked;
        localStorage.setItem('jayanta_portfolio_audit', JSON.stringify(savedState));
        updatePendingCount();
      });
    });
  } catch (err) {
    console.warn('LocalStorage unavailable for checklist state:', err);
  }

  updatePendingCount();
}

/**
 * Copy to Clipboard Functionality
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      const textSpan = btn.querySelector('.copy-text') || btn;
      const originalText = textSpan.textContent;

      if (!textToCopy) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for older browsers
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
