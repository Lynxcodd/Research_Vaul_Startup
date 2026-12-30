
document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const btn = document.querySelector('.menu-btn');

  function updateButtonState(isOpen) {
    if (!btn || !sidebar) return;
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.setAttribute('aria-label', isOpen ? 'Close sidebar' : 'Open sidebar');
    btn.textContent = isOpen ? '⮜' : '⮞';
    btn.style.left = isOpen ? `${sidebar.offsetWidth}px` : '0';
  }

  function setSidebarOpen(isOpen) {
    if (!sidebar) return;
    sidebar.classList.toggle('open', isOpen);
    updateButtonState(isOpen);
  }

  function toggleSidebar() {
    if (!sidebar) return;
    setSidebarOpen(!sidebar.classList.contains('open'));
  }

  if (btn) {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleSidebar();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sidebar && sidebar.classList.contains('open')) {
      setSidebarOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!sidebar || !sidebar.classList.contains('open')) return;
    const isInside = sidebar.contains(event.target) || (btn && btn.contains(event.target));
    if (!isInside) {
      setSidebarOpen(false);
    }
  });

  const revealElements = document.querySelectorAll('.intro-row, .feature-boxes, .feature-box, .info-box, .nav-menu, .tutorial, .nav, .ready');

  revealElements.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min(index * 70, 250)}ms`;
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  updateButtonState(false);
});

