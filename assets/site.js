// Shared portfolio interactions & lightweight 60fps animations
// Respects prefers-reduced-motion throughout.

(function () {
  const STORAGE_KEY = 'color-scheme';
  const meta = document.querySelector('meta[name="color-scheme"]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Dark-first theme toggle (<meta name="color-scheme"> + localStorage sync)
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
    meta.content = storedValue || 'dark';
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = meta?.content === 'light' ? 'light' : 'dark';
      const target = current === 'light' ? 'dark' : 'light';
      if (target === 'dark') {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        applyScheme(null);
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, 'light');
        } catch {}
        applyScheme('light');
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(event.newValue === 'light' ? 'light' : null);
    }
  });

  // 2. One-click email copy with accessible live region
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

        if (timerId !== null) window.clearTimeout(timerId);
        timerId = window.setTimeout(() => {
          btn.textContent = defaultLabel;
          liveStatus.textContent = '';
        }, 2200);
      });
    });
  }

  // 3. Scroll Progress Bar fallback when native CSS scroll-timeline is unsupported
  const progressEl = document.querySelector('.scroll-progress');
  if (progressEl && !reduceMotion && !CSS.supports('animation-timeline', 'scroll()')) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${pct})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
  }

  // 4. Scrollspy navigation (native scroll-target-group aria sync + IntersectionObserver fallback)
  const navLinks = Array.from(document.querySelectorAll('.site-header nav a[href^="#"]'));
  if (navLinks.length > 0) {
    if (CSS.supports('scroll-target-group: auto')) {
      const syncAria = () => {
        const current = document.querySelector('.site-header nav a:target-current');
        navLinks.forEach((link) => {
          link.setAttribute('aria-current', link === current ? 'true' : 'false');
        });
      };
      syncAria();
      document.addEventListener('scrollend', syncAria, { passive: true });
    } else {
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href') || ''))
        .filter(Boolean);

      if (sections.length > 0 && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                const active = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('target-current', active);
                link.setAttribute('aria-current', active ? 'true' : 'false');
              });
            });
          },
          { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
        );
        sections.forEach((sec) => spy.observe(sec));
      }
    }
  }

  // 5. Cursor Spotlight on cards (updates CSS custom properties --mx / --my)
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(event.clientX - rect.left)}px`);
        card.style.setProperty('--my', `${Math.round(event.clientY - rect.top)}px`);
      });
    });
  }

  // 6. Scroll Reveal Stagger
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!reduceMotion && revealEls.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  // 7. Metric Counters & Eyebrow ASCII Scramble
  if (!reduceMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      const decimals = Number(el.getAttribute('data-decimals') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      if (!Number.isFinite(target)) return;

      const duration = 850;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = (decimals > 0 ? val.toFixed(decimals) : String(Math.round(val))) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    const scrambleEl = document.querySelector('[data-scramble]');
    if (scrambleEl) {
      const finalText = scrambleEl.textContent || '';
      const glyphPool = '01#@$%*+=-:';
      const totalFrames = 24;
      let frame = 0;

      const tickScramble = () => {
        const progress = frame / totalFrames;
        const settledCount = Math.floor(progress * finalText.length);
        let output = '';
        for (let i = 0; i < finalText.length; i += 1) {
          if (finalText[i] === ' ') {
            output += ' ';
          } else if (i < settledCount) {
            output += finalText[i];
          } else {
            output += glyphPool[(frame + i * 7) % glyphPool.length];
          }
        }
        scrambleEl.textContent = output;
        frame += 1;
        if (frame <= totalFrames) {
          requestAnimationFrame(tickScramble);
        } else {
          scrambleEl.textContent = finalText;
        }
      };
      requestAnimationFrame(tickScramble);
    }
  }

  // 8. Interactive Hero Dot-Grid Canvas (auto-pauses when scrolled off-screen)
  const heroCanvas = document.getElementById('hero-canvas');
  const heroSection = heroCanvas?.closest('.hero');
  if (heroCanvas instanceof HTMLCanvasElement && heroSection) {
    const ctx = heroCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let pointerX = -9999;
      let pointerY = -9999;
      let isHeroVisible = true;
      let rafId = null;

      const resize = () => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const rect = heroSection.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        heroCanvas.width = Math.round(width * dpr);
        heroCanvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const draw = (time) => {
        ctx.clearRect(0, 0, width, height);
        const isLight = meta?.content === 'light';
        const spacing = 28;
        const radius = 155;
        const t = time * 0.0012;

        for (let y = 14; y < height; y += spacing) {
          for (let x = 14; x < width; x += spacing) {
            const dx = x - pointerX;
            const dy = y - pointerY;
            const dist = Math.hypot(dx, dy);
            const influence = dist < radius ? 1 - dist / radius : 0;

            const wave = Math.sin(x * 0.015 + y * 0.015 + t) * 0.5 + 0.5;
            const alpha = (isLight ? 0.1 : 0.14) + wave * 0.06 + influence * 0.62;
            const dotSize = 1.15 + influence * 1.45;
            const shiftX = influence > 0 && dist > 1 ? (dx / dist) * influence * 5 : 0;
            const shiftY = influence > 0 && dist > 1 ? (dy / dist) * influence * 5 : 0;

            if (influence > 0.05) {
              ctx.fillStyle = isLight
                ? `rgba(15, 118, 110, ${alpha.toFixed(3)})`
                : `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
            } else {
              ctx.fillStyle = isLight
                ? `rgba(15, 23, 42, ${alpha.toFixed(3)})`
                : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
            }

            ctx.beginPath();
            ctx.arc(x + shiftX, y + shiftY, dotSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      if (reduceMotion) {
        draw(0);
      } else {
        heroSection.addEventListener('pointermove', (event) => {
          const rect = heroSection.getBoundingClientRect();
          pointerX = event.clientX - rect.left;
          pointerY = event.clientY - rect.top;
        });
        heroSection.addEventListener('pointerleave', () => {
          pointerX = -9999;
          pointerY = -9999;
        });

        const loop = (now) => {
          if (!isHeroVisible) {
            rafId = null;
            return;
          }
          draw(now);
          rafId = requestAnimationFrame(loop);
        };

        if ('IntersectionObserver' in window) {
          const heroObs = new IntersectionObserver((entries) => {
            isHeroVisible = entries[0]?.isIntersecting ?? true;
            if (isHeroVisible && rafId === null) {
              rafId = requestAnimationFrame(loop);
            }
          });
          heroObs.observe(heroSection);
        }

        rafId = requestAnimationFrame(loop);
      }
    }
  }
})();
