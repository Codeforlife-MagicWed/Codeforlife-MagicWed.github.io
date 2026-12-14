(function () {
  const DATA = window.PORTFOLIO_DATA;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    lang: localStorage.getItem('phuc_portfolio_lang') || 'vi',
    activeCategory: 'all',
    searchQuery: '',
    liveRepos: DATA.fallbackLiveRepos,
  };

  const t = (key) => DATA.i18n[state.lang][key] || key;
  const pick = (obj) => (typeof obj === 'string' ? obj : obj[state.lang] || obj.en);
  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const els = {
    scrollProgress: document.getElementById('scrollProgress'),
    cursorAura: document.getElementById('cursorAura'),
    topbar: document.getElementById('topbar'),
    heroCanvas: document.getElementById('heroCanvas'),
    marquee: document.getElementById('marquee'),
    marqueeTrack: document.getElementById('marqueeTrack'),
    marqueeGroup: document.getElementById('marqueeGroup'),
    langToggle: document.getElementById('langToggle'),
    selectedList: document.getElementById('selectedList'),
    filterTabs: document.getElementById('filterTabs'),
    tabIndicator: document.getElementById('tabIndicator'),
    projectSearch: document.getElementById('projectSearch'),
    archiveTable: document.getElementById('archiveTable'),
    emptyState: document.getElementById('emptyState'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),
    liveRepoList: document.getElementById('liveRepoList'),
    capabilitiesList: document.getElementById('capabilitiesList'),
    timelineList: document.getElementById('timelineList'),
    metricRepos: document.getElementById('metricRepos'),
    copyEmailHero: document.getElementById('copyEmailHero'),
    copyEmailFooter: document.getElementById('copyEmailFooter'),
    drawerOverlay: document.getElementById('drawerOverlay'),
    projectDrawer: document.getElementById('projectDrawer'),
    drawerEyebrow: document.getElementById('drawerEyebrow'),
    drawerContent: document.getElementById('drawerContent'),
    drawerClose: document.getElementById('drawerClose'),
    toast: document.getElementById('toast'),
  };

  /* ------------------------------------------------------------------
     1. Toast & Email Copy
     ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2500);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(t('ui.copied'));
  }

  /* ------------------------------------------------------------------
     2. Interactive Kinetic Hero Canvas (Smooth Ambient Constellation)
     ------------------------------------------------------------------ */
  function initHeroCanvas() {
    if (reducedMotion || !els.heroCanvas) return;
    const canvas = els.heroCanvas;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };

    let nodes = [];
    function setup() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 24000), 28), 64);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.7,
      }));
    }

    setup();
    window.addEventListener('resize', setup, { passive: true });

    window.addEventListener(
      'pointermove',
      (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = pointer.y >= 0 && pointer.y <= height;
      },
      { passive: true }
    );

    let visible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    visObserver.observe(canvas);

    function frame() {
      if (visible) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 10 && dist < 210) {
              const pull = (1 - dist / 210) * 0.018;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          // Gentle velocity damping
          n.vx *= 0.992;
          n.vy *= 0.992;
          const speed = Math.hypot(n.vx, n.vy);
          if (speed < 0.08) {
            n.vx += (Math.random() - 0.5) * 0.04;
            n.vy += (Math.random() - 0.5) * 0.04;
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 145) {
              const alpha = (1 - dist / 145) * 0.16;
              ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = 'rgba(226, 232, 240, 0.42)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------
     3. Smooth Lerped Cursor Aura + Scroll Progress + Magnetic Elements
     ------------------------------------------------------------------ */
  function initMotionFX() {
    // Scroll progress + header backdrop
    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      els.scrollProgress.style.transform = `scaleX(${pct})`;
      els.topbar.classList.toggle('is-scrolled', scrollTop > 28);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (reducedMotion) return;

    // Lerped ambient cursor glow
    if (els.cursorAura && window.matchMedia('(pointer: fine)').matches) {
      let targetX = window.innerWidth * 0.65;
      let targetY = window.innerHeight * 0.35;
      let curX = targetX;
      let curY = targetY;

      window.addEventListener(
        'pointermove',
        (e) => {
          targetX = e.clientX;
          targetY = e.clientY;
        },
        { passive: true }
      );

      function tickAura() {
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        els.cursorAura.style.transform = `translate3d(${curX - 280}px, ${curY - 280}px, 0)`;
        requestAnimationFrame(tickAura);
      }
      requestAnimationFrame(tickAura);
      // Track pointer coordinates inside .cta-btn for liquid entry flood & spotlight border
      function updateBtnPointer(e) {
        const btn = e.target.closest('.cta-btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
      document.addEventListener('pointerover', updateBtnPointer, { passive: true });
      document.addEventListener('pointermove', updateBtnPointer, { passive: true });
    }

    // Smooth hero number count-up
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.hasAttribute('data-suffix') ? el.getAttribute('data-suffix') : '+';
      const duration = 1100;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(eased * target);
        el.textContent = progress < 1 ? `${val}` : `${target}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      setTimeout(() => requestAnimationFrame(step), 420);
    });
  }

  /* ------------------------------------------------------------------
     3b. Interactive Draggable Infinite Marquee (Auto-scroll + Drag)
     ------------------------------------------------------------------ */
  function initInteractiveMarquee() {
    const marquee = els.marquee;
    const track = els.marqueeTrack;
    const group = els.marqueeGroup;
    if (!marquee || !track || !group) return;

    let groupWidth = group.offsetWidth || 1200;
    let offset = 0;
    let velocity = 0;
    let dragging = false;
    let hovered = false;
    let lastX = 0;
    const baseSpeed = reducedMotion ? 0 : 0.65;

    function measure() {
      groupWidth = group.offsetWidth || 1200;
    }
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    marquee.addEventListener('pointerenter', () => {
      hovered = true;
    });
    marquee.addEventListener('pointerleave', () => {
      hovered = false;
    });

    marquee.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      velocity = 0;
      marquee.classList.add('is-dragging');
      if (marquee.setPointerCapture) {
        try { marquee.setPointerCapture(e.pointerId); } catch {}
      }
    });

    marquee.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      offset += dx;
      velocity = dx;
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      marquee.classList.remove('is-dragging');
      if (e && marquee.releasePointerCapture) {
        try { marquee.releasePointerCapture(e.pointerId); } catch {}
      }
    }

    marquee.addEventListener('pointerup', endDrag);
    marquee.addEventListener('pointercancel', endDrag);

    // Optional horizontal trackpad/wheel glide when hovered
    marquee.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
          e.preventDefault();
          offset -= e.deltaX * 0.8;
          velocity = -e.deltaX * 0.12;
        }
      },
      { passive: false }
    );

    function tick() {
      if (!dragging) {
        if (Math.abs(velocity) > 0.05) {
          offset += velocity;
          velocity *= 0.94;
        } else {
          velocity = 0;
          const speed = hovered ? baseSpeed * 0.35 : baseSpeed;
          offset -= speed;
        }
      }

      if (groupWidth > 0) {
        while (offset <= -groupWidth) offset += groupWidth;
        while (offset > 0) offset -= groupWidth;
      }

      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
     4. i18n & Section Renderers
     ------------------------------------------------------------------ */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dataset.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (DATA.i18n[state.lang][key]) {
        node.textContent = DATA.i18n[state.lang][key];
      }
    });

    els.projectSearch.placeholder = t('archive.search');

    document.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === state.lang);
    });
  }

  function renderSelectedWork() {
    const flagships = DATA.projects.filter((p) => p.flagship);
    els.selectedList.innerHTML = flagships
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
        <article class="editorial-row reveal-up is-visible" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${esc(pick(p.title))}">
          <div class="editorial-row__num">${num}</div>
          <div>
            <div class="editorial-row__kicker">${esc(pick(p.domain))} · ${esc(p.date)}</div>
            <h3 class="editorial-row__title">${esc(pick(p.title))}</h3>
            <div class="editorial-row__stack">${esc(p.tech.join(' · '))}</div>
          </div>
          <div>
            <p class="editorial-row__story">${esc(pick(p.summary))}</p>
            <div class="editorial-row__links">
              ${
                p.demoUrl
                  ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-drawer>${esc(t('ui.liveDemo'))} <span class="arrow">↗</span></a>`
                  : ''
              }
              ${
                p.videoUrl
                  ? `<a href="${p.videoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-drawer>${esc(t('ui.videoDemo'))} <span class="arrow">↗</span></a>`
                  : ''
              }
              ${
                p.reportUrl
                  ? `<a href="${p.reportUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-drawer>${esc(t('ui.reportPdf'))} <span class="arrow">↗</span></a>`
                  : ''
              }
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-drawer>${esc(t('ui.sourceCode'))} <span class="arrow">↗</span></a>
            </div>
          </div>
          <div class="editorial-row__arrow" aria-hidden="true">↗</div>
        </article>
      `;
      })
      .join('');
  }

  function positionTabIndicator() {
    const activeBtn = els.filterTabs.querySelector('.tab-btn.is-active');
    if (!activeBtn || !els.tabIndicator) return;
    els.tabIndicator.style.width = `${activeBtn.offsetWidth}px`;
    els.tabIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  function renderTabs() {
    // Keep indicator element, replace buttons cleanly
    const buttonsHtml = DATA.categories
      .map((cat) => {
        const active = cat.id === state.activeCategory ? 'is-active' : '';
        return `
          <button type="button" class="tab-btn ${active}" role="tab" aria-selected="${cat.id === state.activeCategory}" data-cat="${cat.id}">
            ${esc(pick(cat))}
          </button>
        `;
      })
      .join('');

    els.filterTabs.innerHTML = `<div class="tabs-bar__indicator" id="tabIndicator" aria-hidden="true"></div>${buttonsHtml}`;
    els.tabIndicator = document.getElementById('tabIndicator');

    els.filterTabs.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-cat');
        els.filterTabs.querySelectorAll('[data-cat]').forEach((b) => {
          const isAct = b.getAttribute('data-cat') === state.activeCategory;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        positionTabIndicator();
        renderArchive();
      });
    });

    requestAnimationFrame(positionTabIndicator);
  }

  function renderArchive() {
    const q = state.searchQuery.trim().toLowerCase();
    const archiveItems = DATA.projects.filter((p) => !p.flagship);
    const filtered = archiveItems.filter((p) => {
      const catMatch = state.activeCategory === 'all' || p.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = [p.title.vi, p.title.en, p.summary.vi, p.summary.en, p.domain.vi, p.domain.en, ...p.tech]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    els.emptyState.hidden = filtered.length > 0;

    els.archiveTable.innerHTML = filtered
      .map(
        (p) => `
      <div class="index-row" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${esc(pick(p.title))}">
        <span class="index-row__date">${esc(p.date)}</span>
        <span class="index-row__name">${esc(pick(p.title))}</span>
        <span class="index-row__tech">${esc(p.tech.slice(0, 4).join(' · '))}</span>
        <span class="index-row__domain">${esc(pick(p.domain))}</span>
        <span class="index-row__go" aria-hidden="true">↗</span>
      </div>
    `
      )
      .join('');
  }

  function renderLiveFeed() {
    els.liveRepoList.innerHTML = state.liveRepos
      .slice(0, 5)
      .map(
        (r) => `
      <a href="${r.html_url}" target="_blank" rel="noopener noreferrer" class="gh-inline-link">
        ${esc(r.name.replace(/^K5-L3A-(Track3-)?/, '').replace(/DoHoangPhuc-2A202603652-/, ''))} ↗
      </a>
    `
      )
      .join('');
  }

  function renderCraftAndJourney() {
    els.capabilitiesList.innerHTML = DATA.capabilities
      .map(
        (c) => `
      <div class="craft-row">
        <div class="craft-row__head">
          <span class="craft-row__num">${c.num}</span>
          <h3 class="craft-row__title">${esc(pick(c.title))}</h3>
        </div>
        <p class="craft-row__desc">${esc(pick(c.desc))}</p>
        <div class="craft-row__inline">${esc(c.inline)}</div>
      </div>
    `
      )
      .join('');

    els.timelineList.innerHTML = DATA.timeline
      .map(
        (item) => `
      <div class="mile-row">
        <div class="mile-row__period">${esc(pick(item.period))}</div>
        <div>
          <h4 class="mile-row__title">${esc(pick(item.title))}</h4>
          <p class="mile-row__desc">${esc(pick(item.desc))}</p>
        </div>
      </div>
    `
      )
      .join('');
  }

  /* ------------------------------------------------------------------
     5. Slide-Over Project Drawer
     ------------------------------------------------------------------ */
  function openDrawer(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;

    els.drawerEyebrow.textContent = `${pick(p.domain)} · ${p.date}`;
    els.drawerContent.innerHTML = `
      <h3 class="drawer__title" id="drawerTitle">${esc(pick(p.title))}</h3>
      <p class="drawer__summary">${esc(pick(p.summary))}</p>

      <div class="drawer__subhead">${esc(t('ui.highlights'))}</div>
      <ul class="drawer__points">
        ${pick(p.highlights)
          .map((h) => `<li>${esc(h)}</li>`)
          .join('')}
      </ul>

      <div class="drawer__subhead">${esc(t('ui.techStack'))}</div>
      <div class="drawer__stack">${esc(p.tech.join('  ·  '))}</div>

      <div class="drawer__actions">
        ${
          p.demoUrl
            ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="cta-btn cta-btn--solid">
                <span class="cta-btn__flood" aria-hidden="true"></span>
                <span class="cta-btn__label">
                  <span class="cta-btn__text">${esc(t('ui.liveDemo'))}</span>
                  <span class="cta-btn__text cta-btn__text--clone" aria-hidden="true">${esc(t('ui.liveDemo'))}</span>
                </span>
                <span class="cta-btn__icon" aria-hidden="true">
                  <span class="cta-btn__arrow">↗</span>
                  <span class="cta-btn__arrow cta-btn__arrow--clone">↗</span>
                </span>
              </a>`
            : ''
        }
        ${
          p.videoUrl
            ? `<a href="${p.videoUrl}" target="_blank" rel="noopener noreferrer" class="cta-btn cta-btn--line">
                <span class="cta-btn__label">
                  <span class="cta-btn__text">${esc(t('ui.videoDemo'))}</span>
                  <span class="cta-btn__text cta-btn__text--clone" aria-hidden="true">${esc(t('ui.videoDemo'))}</span>
                </span>
                <span class="cta-btn__icon" aria-hidden="true">
                  <span class="cta-btn__arrow">↗</span>
                  <span class="cta-btn__arrow cta-btn__arrow--clone">↗</span>
                </span>
              </a>`
            : ''
        }
        ${
          p.reportUrl
            ? `<a href="${p.reportUrl}" target="_blank" rel="noopener noreferrer" class="cta-btn cta-btn--line">
                <span class="cta-btn__label">
                  <span class="cta-btn__text">${esc(t('ui.reportPdf'))}</span>
                  <span class="cta-btn__text cta-btn__text--clone" aria-hidden="true">${esc(t('ui.reportPdf'))}</span>
                </span>
                <span class="cta-btn__icon" aria-hidden="true">
                  <span class="cta-btn__arrow">↗</span>
                  <span class="cta-btn__arrow cta-btn__arrow--clone">↗</span>
                </span>
              </a>`
            : ''
        }
        <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="cta-btn cta-btn--line">
          <span class="cta-btn__label">
            <span class="cta-btn__text">${esc(t('ui.sourceCode'))}</span>
            <span class="cta-btn__text cta-btn__text--clone" aria-hidden="true">${esc(t('ui.sourceCode'))}</span>
          </span>
          <span class="cta-btn__icon" aria-hidden="true">
            <span class="cta-btn__arrow">↗</span>
            <span class="cta-btn__arrow cta-btn__arrow--clone">↗</span>
          </span>
        </a>
      </div>
    `;

    els.drawerOverlay.hidden = false;
    requestAnimationFrame(() => {
      els.drawerOverlay.classList.add('is-open');
      els.projectDrawer.classList.add('is-open');
      els.projectDrawer.setAttribute('aria-hidden', 'false');
    });
    document.body.style.overflow = 'hidden';
    els.drawerClose.focus();
  }

  function closeDrawer() {
    els.drawerOverlay.classList.remove('is-open');
    els.projectDrawer.classList.remove('is-open');
    els.projectDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!els.projectDrawer.classList.contains('is-open')) {
        els.drawerOverlay.hidden = true;
      }
    }, 380);
  }

  /* ------------------------------------------------------------------
     6. Live GitHub Sync (Non-blocking)
     ------------------------------------------------------------------ */
  async function syncGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${DATA.profile.github}`),
        fetch(`https://api.github.com/users/${DATA.profile.github}/repos?sort=updated&per_page=10`),
      ]);
      if (userRes.ok) {
        const user = await userRes.json();
        if (typeof user.public_repos === 'number') {
          els.metricRepos.textContent = `${user.public_repos}`;
        }
      }
      if (reposRes.ok) {
        const repos = await reposRes.json();
        if (Array.isArray(repos) && repos.length > 0) {
          const skip = new Set([DATA.profile.github.toLowerCase(), `${DATA.profile.github.toLowerCase()}.github.io`]);
          const filtered = repos.filter((r) => !skip.has(String(r.name || '').toLowerCase()));
          if (filtered.length > 0) {
            state.liveRepos = filtered;
            renderLiveFeed();
          }
        }
      }
    } catch {
      // Fallback already displayed
    }
  }

  /* ------------------------------------------------------------------
     7. Scroll Reveals + Events
     ------------------------------------------------------------------ */
  function initReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal-up, .draw-line').forEach((el) => observer.observe(el));
  }

  function renderAll() {
    applyI18n();
    renderSelectedWork();
    renderTabs();
    renderArchive();
    renderLiveFeed();
    renderCraftAndJourney();
  }

  // Events
  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('phuc_portfolio_lang', state.lang);
    renderAll();
  });

  els.projectSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderArchive();
  });

  els.resetFilterBtn.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    els.projectSearch.value = '';
    renderTabs();
    renderArchive();
  });

  function onRowActivate(e) {
    if (e.target.closest('[data-stop-drawer]')) return;
    const row = e.target.closest('[data-project-id]');
    if (row) openDrawer(row.getAttribute('data-project-id'));
  }

  [els.selectedList, els.archiveTable].forEach((container) => {
    container.addEventListener('click', onRowActivate);
    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const row = e.target.closest('[data-project-id]');
        if (row) {
          e.preventDefault();
          onRowActivate(e);
        }
      }
    });
  });

  els.drawerClose.addEventListener('click', closeDrawer);
  els.drawerOverlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.projectDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  els.copyEmailHero.addEventListener('click', copyEmail);
  els.copyEmailFooter.addEventListener('click', copyEmail);
  window.addEventListener('resize', positionTabIndicator, { passive: true });

  // Boot
  renderAll();
  initHeroCanvas();
  initMotionFX();
  initInteractiveMarquee();
  initReveals();
  syncGitHub();
})();
