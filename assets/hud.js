// HUD Telemetry (live Almaty clock, real FPS, real LCP) + Interactive CLI Mode + Project Deck Navigation

(() => {
  // 1. Live Almaty, KZ clock (inspired by herasymenkox.com)
  const clockEl = document.getElementById('hud-clock');
  if (clockEl) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Almaty',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `ALMATY, KZ_${fmt.format(new Date())}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // 2. Real FPS counter (inspired by carterogunsola.com)
  const fpsEl = document.getElementById('hud-fps');
  if (fpsEl && 'requestAnimationFrame' in window) {
    let frames = 0;
    let last = performance.now();
    const measureFps = (now) => {
      frames += 1;
      if (now - last >= 1000) {
        fpsEl.textContent = `${Math.round((frames * 1000) / (now - last))}`;
        frames = 0;
        last = now;
      }
      requestAnimationFrame(measureFps);
    };
    requestAnimationFrame(measureFps);
  }

  // 3. Real LCP measurement via PerformanceObserver
  const lcpEl = document.getElementById('hud-lcp');
  if (lcpEl && 'PerformanceObserver' in window) {
    try {
      const po = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const latest = entries[entries.length - 1];
        if (latest) {
          lcpEl.textContent = `${Math.round(latest.startTime)}ms`;
        }
      });
      po.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      lcpEl.textContent = 'n/a';
    }
  }

  // 4. Visual mode toggles: CRT scanlines (mitchivin.com) & B&W (arcmarumo.com)
  const crtBtn = document.getElementById('toggle-crt');
  const bwBtn = document.getElementById('toggle-bw');
  const cliBtn = document.getElementById('toggle-cli');

  const setToggle = (btn, cls, label, active) => {
    if (!btn) return;
    document.body.classList.toggle(cls, active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = `${label} [${active ? 'ON' : 'OFF'}]`;
  };

  if (crtBtn) {
    crtBtn.addEventListener('click', () => {
      setToggle(crtBtn, 'mode-crt', 'CRT', !document.body.classList.contains('mode-crt'));
    });
  }

  if (bwBtn) {
    bwBtn.addEventListener('click', () => {
      setToggle(bwBtn, 'mode-bw', 'B&W', !document.body.classList.contains('mode-bw'));
    });
  }

  // 5. Dual-personality CLI Mode (inspired by maferozi.vercel.app, vladburca.com, aava.sh)
  const cliOutput = document.getElementById('cli-output');
  const cliInput = document.getElementById('cli-input');
  const cliForm = document.getElementById('cli-form');

  const setCliMode = (on) => {
    if (!cliBtn) return;
    document.body.classList.toggle('mode-cli', on);
    cliBtn.setAttribute('aria-pressed', String(on));
    cliBtn.textContent = on ? '[D] HUD MODE' : '[D] CLI MODE';
    if (on && cliInput) {
      setTimeout(() => cliInput.focus(), 30);
    }
  };

  if (cliBtn) {
    cliBtn.addEventListener('click', () => {
      setCliMode(!document.body.classList.contains('mode-cli'));
    });
  }

  // Support ?mode=cli or ?mode=dev query param
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'cli' || params.get('mode') === 'dev') {
    setCliMode(true);
  }

  const appendLine = (text, cls = '') => {
    if (!cliOutput) return;
    const div = document.createElement('div');
    div.className = `cli-line ${cls}`.trim();
    div.textContent = text;
    cliOutput.appendChild(div);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  };

  const appendHtmlLine = (html, cls = '') => {
    if (!cliOutput) return;
    const div = document.createElement('div');
    div.className = `cli-line ${cls}`.trim();
    div.innerHTML = html;
    cliOutput.appendChild(div);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  };

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    appendLine(`miras@sdu:~$ ${cmd}`, 'accent');

    const lower = cmd.toLowerCase();
    if (lower === 'help') {
      appendLine(
        [
          'Available commands:',
          '  whoami            - profile & current focus',
          '  ls / projects     - list all 3 Data Science projects',
          '  open 1 | 2 | 3    - open project case study page',
          '  skills            - technical stack by domain',
          '  education         - SDU University & Tech Orda training',
          '  contact           - email & GitHub links',
          '  ./do-not-run-me   - definitely do not run this',
          '  /exit             - kill -9 portfolio',
          '  clear             - clear terminal output',
        ].join('\n'),
        'muted'
      );
    } else if (lower === 'whoami') {
      appendLine(
        'Miras Kassymuly — 3rd-year undergraduate at SDU University.\nFocus: Feature Engineering, Exploratory Data Analysis, and Statistical Regression Modeling.\nTraining: Python Development program by Tech Orda.'
      );
    } else if (lower === 'ls' || lower === 'projects') {
      appendHtmlLine(
        [
          '[1] <a href="projects/ozon-price-prediction/index.html">ozon-price-prediction/</a>          16,311 listings | CatBoost R² = 0.74',
          '[2] <a href="projects/myanimelist-rating-prediction/index.html">myanimelist-rating-prediction/</a>   10,142 titles   | Random Forest R² = 0.72',
          '[3] <a href="projects/coinmarketcap-analysis/index.html">coinmarketcap-analysis/</a>          3,564 tokens    | Market Cap vs Vol r = 0.631',
          '',
          'Tip: type "open 1", "open 2", or "open 3" to launch a case study.',
        ].join('\n')
      );
    } else if (lower === 'open 1' || lower === 'cd ozon') {
      window.location.href = 'projects/ozon-price-prediction/index.html';
    } else if (lower === 'open 2' || lower === 'cd anime') {
      window.location.href = 'projects/myanimelist-rating-prediction/index.html';
    } else if (lower === 'open 3' || lower === 'cd crypto') {
      window.location.href = 'projects/coinmarketcap-analysis/index.html';
    } else if (lower === 'skills') {
      appendLine(
        [
          '[CORE]     Python, pandas, NumPy, Web Scraping & REST APIs, Git/GitHub',
          '[MODELING] scikit-learn, statsmodels (OLS, VIF), Ridge, Random Forest, CatBoost',
          '[DATA_VIZ] Feature Engineering, EDA, Matplotlib, Seaborn, Reproducible Notebooks',
        ].join('\n')
      );
    } else if (lower === 'education' || lower === 'cat education.txt') {
      appendLine(
        [
          '1) SDU University — 3rd Year Undergraduate (SDS 307 Modern Regression Analysis, Data Wrangling, ML)',
          '2) Tech Orda — Python Development Course (in progress)',
        ].join('\n')
      );
    } else if (lower === 'contact') {
      appendHtmlLine(
        'Email:  <a href="mailto:miraskasym27@gmail.com">miraskasym27@gmail.com</a>\nGitHub: <a href="https://github.com/MirasKassymuly" target="_blank" rel="noopener noreferrer">https://github.com/MirasKassymuly</a>'
      );
    } else if (lower === './do-not-run-me') {
      appendLine(
        [
          '  _____   ___   _____   ____  ______',
          ' / ____| / _ \\ / ____| |___ \\|____  |',
          '| (___  | | | | (___     __) |   / / ',
          ' \\___ \\ | | | |\\___ \\   |__ <   / /  ',
          ' ____) || |_| |____) |  ___) | / /   ',
          '|_____/  \\___/|_____/  |____/ /_/    ',
          '',
          'Warning: overfitting detected on training set. Applying L2 regularization... done.',
          'Never gonna drop your features, never gonna let R² down.',
        ].join('\n'),
        'warn'
      );
    } else if (lower === '/exit' || lower === 'exit') {
      appendLine('kill -9 portfolio', 'err');
      appendLine('Process terminated with exit code 137.', 'muted');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.style.marginTop = '10px';
      btn.textContent = 'Reopen terminal';
      btn.addEventListener('click', () => {
        if (cliOutput) cliOutput.replaceChildren();
        appendLine('Session restored. Type "help" for available commands.', 'accent');
      });
      if (cliOutput) cliOutput.appendChild(btn);
    } else if (lower === 'clear') {
      if (cliOutput) cliOutput.replaceChildren();
    } else {
      appendLine(`bash: ${cmd}: command not found. Type "help" for available commands.`, 'err');
    }
  };

  if (cliForm && cliInput) {
    cliForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCommand(cliInput.value);
      cliInput.value = '';
    });
  }

  document.querySelectorAll('[data-cli-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCommand(btn.getAttribute('data-cli-cmd') || '');
      if (cliInput) cliInput.focus();
    });
  });

  // 6. Keyboard shortcuts: D toggles CLI mode; ← / → cycle project cards (arcmarumo.com)
  const cards = Array.from(document.querySelectorAll('.project-card[data-project-url]'));
  let activeIdx = 0;
  const deckStatus = document.getElementById('deck-status');

  const highlightCard = (idx) => {
    if (!cards.length) return;
    activeIdx = (idx + cards.length) % cards.length;
    cards.forEach((c, i) => c.classList.toggle('is-selected', i === activeIdx));
    if (deckStatus) {
      deckStatus.textContent = `0${activeIdx + 1} / 0${cards.length}`;
    }
  };

  const prevBtn = document.getElementById('deck-prev');
  const nextBtn = document.getElementById('deck-next');
  if (prevBtn) prevBtn.addEventListener('click', () => highlightCard(activeIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => highlightCard(activeIdx + 1));

  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'd' || e.key === 'D') {
      if (cliBtn) {
        e.preventDefault();
        setCliMode(!document.body.classList.contains('mode-cli'));
      }
    } else if (!document.body.classList.contains('mode-cli') && cards.length) {
      if (e.key === 'ArrowRight') {
        highlightCard(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        highlightCard(activeIdx - 1);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        const url = cards[activeIdx]?.getAttribute('data-project-url');
        if (url) window.location.href = url;
      }
    }
  });
})();
