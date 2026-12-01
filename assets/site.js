// Shared portfolio progressive enhancements:
// 1. Two-state color-scheme override toggle (Modern Web Guidance dark-mode-toggle pattern)
// 2. One-click email copy with accessible live-region status feedback

(function () {
  const STORAGE_KEY = 'color-scheme';
  const meta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredScheme() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  }

  function applyScheme(storedValue) {
    if (!meta) return;
    meta.content = storedValue || 'light dark';
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stored = getStoredScheme();
      const systemScheme = darkQuery.matches ? 'dark' : 'light';
      const currentlyRendered = stored || systemScheme;
      const target = currentlyRendered === 'dark' ? 'light' : 'dark';

      if (target === systemScheme) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        applyScheme(null);
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch {}
        applyScheme(target);
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
      applyScheme(next);
    }
  });

  // Accessible polite live region for clipboard announcements
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  if (copyButtons.length > 0) {
    const liveStatus = document.createElement('span');
    liveStatus.className = 'sr-only';
    liveStatus.setAttribute('role', 'status');
    liveStatus.setAttribute('aria-live', 'polite');
    document.body.appendChild(liveStatus);

    copyButtons.forEach((btn) => {
      const defaultLabel = btn.textContent;
      let timerId = null;

      btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-copy-email') || '';
        if (!email) return;

        try {
          await navigator.clipboard.writeText(email);
          btn.textContent = 'Email copied';
          liveStatus.textContent = 'Copied ' + email + ' to clipboard';
        } catch {
          window.location.href = 'mailto:' + email;
          return;
        }

        if (timerId !== null) {
          window.clearTimeout(timerId);
        }
        timerId = window.setTimeout(() => {
          btn.textContent = defaultLabel;
          liveStatus.textContent = '';
        }, 2200);
      });
    });
  }
})();
