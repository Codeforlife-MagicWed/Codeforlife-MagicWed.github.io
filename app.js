(function () {
  const DATA = window.PORTFOLIO_DATA;

  const state = {
    lang: localStorage.getItem('phuc_portfolio_lang') || 'vi',
    activeCategory: 'all',
    activePipeline: 'agents',
    searchQuery: '',
    liveRepos: DATA.fallbackLiveRepos,
    publicReposCount: 36,
    githubSynced: false,
  };

  // Helpers
  const t = (key) => DATA.i18n[state.lang][key] || key;
  const pick = (obj) => (typeof obj === 'string' ? obj : obj[state.lang] || obj.en);
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(state.lang === 'vi' ? 'vi-VN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return iso.slice(0, 10);
    }
  };

  // DOM refs
  const els = {
    langToggle: document.getElementById('langToggle'),
    menuBtn: document.getElementById('menuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    pipelineLayers: document.getElementById('pipelineLayers'),
    pipelineDetail: document.getElementById('pipelineDetail'),
    pipelineJump: document.getElementById('pipelineJump'),
    flagshipGrid: document.getElementById('flagshipGrid'),
    filterTabs: document.getElementById('filterTabs'),
    projectSearch: document.getElementById('projectSearch'),
    projectsGrid: document.getElementById('projectsGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),
    liveRepoList: document.getElementById('liveRepoList'),
    capabilitiesGrid: document.getElementById('capabilitiesGrid'),
    timeline: document.getElementById('timeline'),
    metricRepos: document.getElementById('metricRepos'),
    githubSyncBadge: document.getElementById('githubSyncBadge'),
    copyEmailHero: document.getElementById('copyEmailHero'),
    copyEmailFooter: document.getElementById('copyEmailFooter'),
    projectModal: document.getElementById('projectModal'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose'),
    toast: document.getElementById('toast'),
  };

  // Toast
  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2600);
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

  // Apply i18n text
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dataset.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (DATA.i18n[state.lang][key]) {
        node.textContent = DATA.i18n[state.lang][key];
      }
    });

    els.projectSearch.placeholder = t('systems.searchPlaceholder');

    document.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === state.lang);
    });

    if (state.githubSynced && els.githubSyncBadge) {
      els.githubSyncBadge.textContent = t('ui.githubSynced');
    }
  }

  // Render Interactive Pipeline Panel
  function renderPipeline() {
    els.pipelineLayers.innerHTML = DATA.pipelineLayers
      .map((layer) => {
        const count = DATA.projects.filter((p) => p.category === layer.id).length;
        const active = layer.id === state.activePipeline ? 'is-active' : '';
        return `
          <button type="button" class="pipeline-layer ${active}" data-layer="${layer.id}">
            <span class="pipeline-layer__left">
              <span class="pipeline-layer__idx">${layer.idx}</span>
              <span class="pipeline-layer__name">${escapeHtml(pick(layer.name))}</span>
            </span>
            <span class="pipeline-layer__count">${count} ${escapeHtml(t('ui.projectsCount'))}</span>
          </button>
        `;
      })
      .join('');

    const current = DATA.pipelineLayers.find((l) => l.id === state.activePipeline) || DATA.pipelineLayers[0];
    els.pipelineDetail.innerHTML = `
      <p>${escapeHtml(pick(current.desc))}</p>
      <div class="telemetry-card__tags">
        ${current.tags.map((tag) => `<span class="tech-chip">${escapeHtml(tag)}</span>`).join('')}
      </div>
    `;

    els.pipelineLayers.querySelectorAll('[data-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePipeline = btn.getAttribute('data-layer');
        renderPipeline();
      });
    });
  }

  // Render Flagships
  function renderFlagships() {
    const flagships = DATA.projects.filter((p) => p.flagship);
    els.flagshipGrid.innerHTML = flagships
      .map(
        (p) => `
      <article class="flagship-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${escapeHtml(pick(p.title))}">
        <div>
          <div class="flagship-card__top">
            <span class="badge badge--${p.badge.tone}">${escapeHtml(pick(p.badge))}</span>
            <span class="project-card__date">${escapeHtml(p.date)}</span>
          </div>
          <h3 class="flagship-card__title">${escapeHtml(pick(p.title))}</h3>
          <p class="flagship-card__summary">${escapeHtml(pick(p.summary))}</p>
          <ul class="flagship-card__highlights">
            ${pick(p.highlights)
              .map((h) => `<li>${escapeHtml(h)}</li>`)
              .join('')}
          </ul>
        </div>
        <div class="flagship-card__footer">
          <div class="tag-row">
            ${p.tech.map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="card-links">
            ${
              p.demoUrl
                ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" data-stop-modal>${escapeHtml(t('ui.liveDemo'))} ↗</a>`
                : ''
            }
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm" data-stop-modal>${escapeHtml(t('ui.sourceCode'))} ↗</a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  // Render Category Tabs
  function renderFilterTabs() {
    els.filterTabs.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === cat.id).length;
        const active = cat.id === state.activeCategory ? 'is-active' : '';
        return `
          <button type="button" class="filter-tab ${active}" role="tab" aria-selected="${cat.id === state.activeCategory}" data-cat="${cat.id}">
            ${escapeHtml(pick(cat))} <span style="opacity:.6">(${count})</span>
          </button>
        `;
      })
      .join('');

    els.filterTabs.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-cat');
        renderFilterTabs();
        renderProjects();
      });
    });
  }

  // Render Projects Grid
  function renderProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = DATA.projects.filter((p) => {
      const catMatch = state.activeCategory === 'all' || p.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        p.title.vi,
        p.title.en,
        p.summary.vi,
        p.summary.en,
        p.language,
        ...p.tech,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    els.emptyState.hidden = filtered.length > 0;

    els.projectsGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${escapeHtml(pick(p.title))}">
        <div>
          <div class="project-card__meta">
            <span class="badge badge--${p.badge.tone}">${escapeHtml(pick(p.badge))}</span>
            <span class="project-card__date">${escapeHtml(p.date)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(pick(p.title))}</h3>
          <p class="project-card__desc">${escapeHtml(pick(p.summary))}</p>
        </div>
        <div class="project-card__bottom">
          <div class="tag-row">
            ${p.tech
              .slice(0, 4)
              .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
              .join('')}
          </div>
          <div class="project-card__footrow">
            <span class="lang-dot" style="--dot-color:${p.langColor}">${escapeHtml(p.language)}</span>
            <span class="inspect-link">${escapeHtml(t('ui.inspect'))}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  // Render Live GitHub Strip
  function renderLiveRepos() {
    els.liveRepoList.innerHTML = state.liveRepos
      .slice(0, 6)
      .map(
        (repo) => `
      <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="live-repo">
        <span class="live-repo__name" title="${escapeHtml(repo.name)}">${escapeHtml(repo.name)}</span>
        <span class="live-repo__meta">
          <span>${escapeHtml(repo.language || 'Code')}</span>
          <span>${escapeHtml(t('ui.updated'))} ${escapeHtml(formatDate(repo.updated_at))}</span>
        </span>
      </a>
    `
      )
      .join('');
  }

  // Render Capabilities
  function renderCapabilities() {
    els.capabilitiesGrid.innerHTML = DATA.capabilities
      .map(
        (c) => `
      <div class="cap-card reveal is-visible">
        <div class="cap-card__head">
          <span class="cap-card__num">// PILLAR ${c.num}</span>
        </div>
        <h3 class="cap-card__title">${escapeHtml(pick(c.title))}</h3>
        <p class="cap-card__desc">${escapeHtml(pick(c.desc))}</p>
        <div class="tag-row">
          ${c.skills.map((s) => `<span class="tech-chip">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `
      )
      .join('');
  }

  // Render Timeline
  function renderTimeline() {
    els.timeline.innerHTML = DATA.timeline
      .map(
        (item) => `
      <div class="timeline-item reveal is-visible">
        <div class="timeline-item__period">${escapeHtml(pick(item.period))}</div>
        <h3 class="timeline-item__title">${escapeHtml(pick(item.title))}</h3>
        <p class="timeline-item__desc">${escapeHtml(pick(item.desc))}</p>
        <div class="tag-row">
          ${item.tags.map((tag) => `<span class="tech-chip">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>
    `
      )
      .join('');
  }

  // Modal
  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;

    els.modalBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:.65rem;flex-wrap:wrap;">
        <span class="badge badge--${p.badge.tone}">${escapeHtml(pick(p.badge))}</span>
        <span class="project-card__date">${escapeHtml(p.date)}</span>
        <span class="lang-dot" style="--dot-color:${p.langColor};font-family:var(--font-mono);font-size:.76rem;">${escapeHtml(p.language)}</span>
      </div>
      <h3 class="modal__title" id="modalTitle">${escapeHtml(pick(p.title))}</h3>
      <p class="modal__desc">${escapeHtml(pick(p.summary))}</p>

      <div class="modal__section-title">${escapeHtml(t('ui.highlights'))}</div>
      <ul class="flagship-card__highlights">
        ${pick(p.highlights)
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join('')}
      </ul>

      <div class="modal__section-title">${escapeHtml(t('ui.techStack'))}</div>
      <div class="tag-row">
        ${p.tech.map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`).join('')}
      </div>

      <div class="modal__actions">
        ${
          p.demoUrl
            ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${escapeHtml(t('ui.liveDemo'))} ↗</a>`
            : ''
        }
        <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">${escapeHtml(t('ui.sourceCode'))} ↗</a>
      </div>
    `;

    els.projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    els.modalClose.focus();
  }

  function closeModal() {
    els.projectModal.hidden = true;
    document.body.style.overflow = '';
  }

  // Sync live GitHub metadata (non-blocking, safe fallback)
  async function syncGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${DATA.profile.github}`),
        fetch(`https://api.github.com/users/${DATA.profile.github}/repos?sort=updated&per_page=6`),
      ]);
      if (userRes.ok) {
        const user = await userRes.json();
        if (typeof user.public_repos === 'number') {
          state.publicReposCount = user.public_repos;
          els.metricRepos.textContent = `${user.public_repos}`;
        }
      }
      if (reposRes.ok) {
        const repos = await reposRes.json();
        if (Array.isArray(repos) && repos.length > 0) {
          state.liveRepos = repos;
          state.githubSynced = true;
          renderLiveRepos();
          els.githubSyncBadge.textContent = t('ui.githubSynced');
        }
      }
    } catch {
      // Gracefully keep static curated fallback
    }
  }

  // Full render
  function renderAll() {
    applyI18n();
    renderPipeline();
    renderFlagships();
    renderFilterTabs();
    renderProjects();
    renderLiveRepos();
    renderCapabilities();
    renderTimeline();
  }

  // Event listeners
  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('phuc_portfolio_lang', state.lang);
    renderAll();
  });

  els.menuBtn.addEventListener('click', () => {
    const isHidden = els.mobileNav.hidden;
    els.mobileNav.hidden = !isHidden;
    els.menuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  els.mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      els.mobileNav.hidden = true;
      els.menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  els.pipelineJump.addEventListener('click', () => {
    state.activeCategory = state.activePipeline;
    state.searchQuery = '';
    els.projectSearch.value = '';
    renderFilterTabs();
    renderProjects();
  });

  els.projectSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProjects();
  });

  els.resetFilterBtn.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    els.projectSearch.value = '';
    renderFilterTabs();
    renderProjects();
  });

  // Delegate card clicks & keyboard open for modal
  function handleCardActivation(e) {
    if (e.target.closest('[data-stop-modal]')) return;
    const card = e.target.closest('[data-project-id]');
    if (card) {
      openProjectModal(card.getAttribute('data-project-id'));
    }
  }

  [els.flagshipGrid, els.projectsGrid].forEach((container) => {
    container.addEventListener('click', handleCardActivation);
    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-project-id]');
        if (card) {
          e.preventDefault();
          openProjectModal(card.getAttribute('data-project-id'));
        }
      }
    });
  });

  els.modalClose.addEventListener('click', closeModal);
  els.projectModal.addEventListener('click', (e) => {
    if (e.target === els.projectModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.projectModal.hidden) closeModal();
  });

  els.copyEmailHero.addEventListener('click', copyEmail);
  els.copyEmailFooter.addEventListener('click', copyEmail);

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Initial render + live GitHub sync
  renderAll();
  syncGitHub();
})();
