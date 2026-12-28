(() => {
  'use strict';

  const STORAGE_KEYS = {
    saved: 'xvmods_saved_ids',
    theme: 'xvmods_theme',
    requests: 'xvmods_requests',
    view: 'xvmods_view',
    customMods: 'xvmods_custom_mods'
  };

  const ICON_PRESETS = {
    'Media & Audio': {
      gradient: 'linear-gradient(135deg, #00E5FF 0%, #3A7BFF 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#061018" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
    },
    'Photo & Video': {
      gradient: 'linear-gradient(135deg, #FF7A59 0%, #FFB547 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#180D06" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`
    },
    'Customization': {
      gradient: 'linear-gradient(135deg, #7C5CFF 0%, #C06BFF 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
    },
    'Productivity': {
      gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#052017" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`
    },
    'Utilities': {
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
    },
    'Games': {
      gradient: 'linear-gradient(135deg, #F43F5E 0%, #FB7185 100%)',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5Z"/></svg>`
    }
  };

  const state = {
    category: 'All',
    query: '',
    sort: 'popular',
    view: localStorage.getItem(STORAGE_KEYS.view) || 'grid',
    savedIds: loadJSON(STORAGE_KEYS.saved, []),
    requests: loadJSON(STORAGE_KEYS.requests, []),
    customMods: loadJSON(STORAGE_KEYS.customMods, []),
    spotlightIndex: 0,
    dlTimer: null
  };

  function getAllMods() {
    return [...state.customMods, ...MODS_DATA];
  }

  function getCategories() {
    return ['All', ...new Set(getAllMods().map((m) => m.category))];
  }

  function getFeaturedMods() {
    const featured = getAllMods().filter((m) => m.featured);
    return featured.length ? featured : getAllMods().slice(0, 3);
  }

  function isRealUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
  }

  // DOM refs
  const els = {
    mainSearchInput: document.getElementById('mainSearchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    heroSearchGo: document.getElementById('heroSearchGo'),
    headerSearchBtn: document.getElementById('headerSearchBtn'),
    trendingGrid: document.getElementById('trendingGrid'),
    categoryFilters: document.getElementById('categoryFilters'),
    sortSelect: document.getElementById('sortSelect'),
    viewGridBtn: document.getElementById('viewGridBtn'),
    viewListBtn: document.getElementById('viewListBtn'),
    modsContainer: document.getElementById('modsContainer'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    resultsCount: document.getElementById('resultsCount'),
    statTotalMods: document.getElementById('statTotalMods'),
    statTotalDownloads: document.getElementById('statTotalDownloads'),
    spotlightCard: document.getElementById('spotlightCard'),
    updatesList: document.getElementById('updatesList'),
    detailModalBackdrop: document.getElementById('detailModalBackdrop'),
    detailModalContent: document.getElementById('detailModalContent'),
    closeDetailModal: document.getElementById('closeDetailModal'),
    downloadModalBackdrop: document.getElementById('downloadModalBackdrop'),
    downloadModalContent: document.getElementById('downloadModalContent'),
    closeDownloadModal: document.getElementById('closeDownloadModal'),
    savedDrawerBtn: document.getElementById('savedDrawerBtn'),
    savedDrawerBackdrop: document.getElementById('savedDrawerBackdrop'),
    savedDrawerBody: document.getElementById('savedDrawerBody'),
    closeSavedDrawer: document.getElementById('closeSavedDrawer'),
    savedCountBadge: document.getElementById('savedCountBadge'),
    footerSavedLink: document.getElementById('footerSavedLink'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
    openManageBtn: document.getElementById('openManageBtn'),
    mobileManageBtn: document.getElementById('mobileManageBtn'),
    manageModalBackdrop: document.getElementById('manageModalBackdrop'),
    closeManageModal: document.getElementById('closeManageModal'),
    addModForm: document.getElementById('addModForm'),
    exportModsBtn: document.getElementById('exportModsBtn'),
    resetCustomModsBtn: document.getElementById('resetCustomModsBtn'),
    manageStatus: document.getElementById('manageStatus'),
    requestForm: document.getElementById('requestForm'),
    savedRequestsNote: document.getElementById('savedRequestsNote'),
    toastContainer: document.getElementById('toastContainer')
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota/storage errors
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function slugify(str) {
    return String(str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'mod-' + Date.now();
  }

  function formatDownloads(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return String(num);
  }

  function formatDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
  }

  function renderStats() {
    const mods = getAllMods();
    const totalDl = mods.reduce((sum, m) => sum + (Number(m.downloads) || 0), 0);
    els.statTotalMods.textContent = String(mods.length);
    els.statTotalDownloads.textContent = formatDownloads(totalDl) + '+';
  }

  function renderSpotlight() {
    const featuredMods = getFeaturedMods();
    if (!featuredMods.length) return;
    const mod = featuredMods[state.spotlightIndex % featuredMods.length];
    const dots = featuredMods
      .map(
        (_, i) =>
          `<button type="button" class="spotlight-dot ${i === state.spotlightIndex % featuredMods.length ? 'active' : ''}" data-spotlight-idx="${i}" aria-label="Show featured mod ${i + 1}"></button>`
      )
      .join('');

    els.spotlightCard.innerHTML = `
      <div class="spotlight-top">
        <span class="pill pill-accent">Featured Pick</span>
        <div class="spotlight-switcher">${dots}</div>
      </div>
      <div class="spotlight-hero">
        <div class="app-icon-lg" style="background:${mod.gradient}">${mod.iconSvg}</div>
        <div>
          <h3 class="spotlight-title">${escapeHtml(mod.name)}</h3>
          <div class="spotlight-sub">
            <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
            ${mod.verified ? '<span class="pill pill-verified">Verified</span>' : ''}
            <span>${escapeHtml(mod.category)}</span>
          </div>
        </div>
      </div>
      <p class="spotlight-desc">${escapeHtml(mod.tagline)}</p>
      <div class="spotlight-features">
        ${mod.tags.map((t) => `<span class="pill pill-neutral">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div class="spotlight-meta">
        <div><span>Size</span><strong>${escapeHtml(mod.size)}</strong></div>
        <div><span>Downloads</span><strong>${formatDownloads(mod.downloads)}</strong></div>
        <div><span>Rating</span><strong>&#9733; ${Number(mod.rating).toFixed(1)}</strong></div>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="btn btn-primary" data-download-id="${escapeHtml(mod.id)}">Download Mod</button>
        <button type="button" class="btn btn-secondary" data-detail-id="${escapeHtml(mod.id)}">Details</button>
      </div>
    `;
  }

  function renderTrending() {
    const top3 = [...getAllMods()]
      .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
      .slice(0, 3);

    els.trendingGrid.innerHTML = top3
      .map(
        (mod, i) => `
        <div class="trending-card" data-detail-id="${escapeHtml(mod.id)}">
          <span class="trend-rank">#${i + 1}</span>
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="trending-info">
            <strong>${escapeHtml(mod.name)}</strong>
            <span>${escapeHtml(mod.version)} · ${formatDownloads(mod.downloads)} downloads</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
        </div>
      `
      )
      .join('');
  }

  function renderCategories() {
    const mods = getAllMods();
    const cats = getCategories();
    els.categoryFilters.innerHTML = cats
      .map((cat) => {
        const count = cat === 'All' ? mods.length : mods.filter((m) => m.category === cat).length;
        return `
        <button
          type="button"
          class="filter-pill ${state.category === cat ? 'active' : ''}"
          role="tab"
          aria-selected="${state.category === cat}"
          data-category="${escapeHtml(cat)}"
        >${escapeHtml(cat)} <span class="pill-count">${count}</span></button>
      `;
      })
      .join('');
  }

  function getFilteredMods() {
    const q = state.query.trim().toLowerCase();
    const list = getAllMods().filter((mod) => {
      if (state.category !== 'All' && mod.category !== state.category) return false;
      if (!q) return true;
      const haystack = [
        mod.name,
        mod.tagline,
        mod.category,
        mod.version,
        ...(mod.tags || []),
        ...(mod.features || [])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === 'popular') return (b.downloads || 0) - (a.downloads || 0);
      if (state.sort === 'recent') return b.updated.localeCompare(a.updated);
      if (state.sort === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (state.sort === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return list;
  }

  function renderMods() {
    const list = getFilteredMods();
    els.modsContainer.classList.toggle('list-view', state.view === 'list');
    els.viewGridBtn.classList.toggle('active', state.view === 'grid');
    els.viewListBtn.classList.toggle('active', state.view === 'list');
    els.resultsCount.textContent = `Showing ${list.length} mod${list.length === 1 ? '' : 's'}`;

    if (!list.length) {
      els.modsContainer.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.modsContainer.innerHTML = list
      .map((mod) => {
        const isSaved = state.savedIds.includes(mod.id);
        return `
          <article class="mod-card" data-detail-id="${escapeHtml(mod.id)}">
            <div class="mod-card-head">
              <div class="app-icon" style="background:${mod.gradient}">${mod.iconSvg}</div>
              <div class="mod-title-wrap">
                <div class="mod-title-row">
                  <h3 class="mod-title">${escapeHtml(mod.name)}</h3>
                </div>
                <div class="mod-category">${escapeHtml(mod.category)} · <span class="mono">${escapeHtml(mod.version)}</span></div>
              </div>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? 'saved' : ''}"
                data-save-id="${escapeHtml(mod.id)}"
                aria-label="${isSaved ? 'Remove from saved' : 'Save mod'}"
                title="${isSaved ? 'Saved' : 'Save mod'}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </button>
            </div>
            <div class="mod-body">
              <p class="mod-desc">${escapeHtml(mod.tagline)}</p>
              <div class="mod-tags">
                ${mod.isCustom ? '<span class="pill custom-badge">Draft</span>' : ''}
                ${mod.verified ? '<span class="pill pill-verified">Verified</span>' : ''}
                ${(mod.tags || []).slice(0, 3).map((t) => `<span class="pill pill-neutral">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
            <div class="mod-foot">
              <div class="mod-stats">
                <span><span class="star">&#9733;</span> ${Number(mod.rating).toFixed(1)}</span>
                <span>${formatDownloads(mod.downloads)}</span>
                <span>${escapeHtml(mod.size)}</span>
              </div>
              <div class="mod-actions">
                <button type="button" class="btn btn-primary btn-sm" data-download-id="${escapeHtml(mod.id)}">Download</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderUpdates() {
    const latest = [...getAllMods()]
      .sort((a, b) => b.updated.localeCompare(a.updated))
      .slice(0, 5);

    els.updatesList.innerHTML = latest
      .map((mod) => {
        const note = mod.changelog?.[0]?.note || mod.tagline;
        return `
          <div class="update-row" data-detail-id="${escapeHtml(mod.id)}">
            <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
            <div class="update-info">
              <div class="update-info-top">
                <strong>${escapeHtml(mod.name)}</strong>
                <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
                <span class="pill pill-neutral">${escapeHtml(mod.size)}</span>
              </div>
              <p class="update-note">${escapeHtml(note)}</p>
            </div>
            <span class="update-date">${formatDate(mod.updated)}</span>
            <button type="button" class="btn btn-secondary btn-sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
          </div>
        `;
      })
      .join('');
  }

  function refreshAll() {
    renderStats();
    renderSpotlight();
    renderTrending();
    renderCategories();
    renderMods();
    renderUpdates();
    updateSavedBadge();
    updateManageStatus();
  }

  function openDetailModal(id) {
    const mod = getAllMods().find((m) => m.id === id);
    if (!mod) return;
    const isSaved = state.savedIds.includes(mod.id);
    const shareUrl = `${window.location.origin}${window.location.pathname}?mod=${encodeURIComponent(mod.id)}`;

    els.detailModalContent.innerHTML = `
      <div class="detail-header">
        <div class="app-icon-lg" style="background:${mod.gradient}">${mod.iconSvg}</div>
        <div>
          <h2 id="detailModalTitle">${escapeHtml(mod.name)}</h2>
          <div class="detail-badges">
            <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
            ${mod.isCustom ? '<span class="pill custom-badge">Local Draft</span>' : ''}
            ${mod.verified ? '<span class="pill pill-verified">SHA-256 Ready</span>' : ''}
            <span class="pill pill-neutral">${escapeHtml(mod.category)}</span>
          </div>
        </div>
      </div>

      <p style="color:var(--text-muted); margin-top:0;">${escapeHtml(mod.tagline)}</p>

      <div class="detail-specs">
        <div class="spec-box"><span>Size</span><strong>${escapeHtml(mod.size)}</strong></div>
        <div class="spec-box"><span>Platform</span><strong>${escapeHtml(mod.platform)}</strong></div>
        <div class="spec-box"><span>Downloads</span><strong>${Number(mod.downloads).toLocaleString()}</strong></div>
        <div class="spec-box"><span>Updated</span><strong>${formatDate(mod.updated)}</strong></div>
      </div>

      <div class="detail-section">
        <h3>Mod Highlights</h3>
        <ul class="feature-list">
          ${(mod.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>

      <div class="detail-section">
        <h3>Package &amp; Checksum (SHA-256)</h3>
        <div class="checksum-box">
          <span class="checksum-text" title="${escapeHtml(mod.sha256 || 'Not provided')}">${escapeHtml(mod.sha256 || 'Not provided')}</span>
          ${mod.sha256 ? `<button type="button" class="btn btn-ghost btn-sm" data-copy-text="${escapeHtml(mod.sha256)}" data-copy-label="SHA-256 checksum copied!">Copy</button>` : ''}
        </div>
        <p style="font-size:0.78rem; color:var(--text-dim); margin:0.4rem 0 0;">Package: <span class="mono">${escapeHtml(mod.packageId || 'N/A')}</span></p>
      </div>

      ${(mod.changelog || []).length ? `
      <div class="detail-section">
        <h3>Changelog</h3>
        <div class="changelog-list">
          ${mod.changelog
            .map(
              (entry) => `
              <div class="changelog-item">
                <div class="changelog-head">
                  <strong>${escapeHtml(entry.version)}</strong>
                  <span style="color:var(--text-dim)">${formatDate(entry.date)}</span>
                </div>
                <p>${escapeHtml(entry.note)}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </div>` : ''}

      <div class="detail-cta">
        <button type="button" class="btn btn-primary" data-download-id="${escapeHtml(mod.id)}">
          Download ${escapeHtml(mod.version)} (${escapeHtml(mod.size)})
        </button>
        <button type="button" class="btn btn-secondary" data-copy-text="${escapeHtml(shareUrl)}" data-copy-label="Direct mod link copied!">
          Share
        </button>
        <button type="button" class="btn btn-secondary" data-save-id="${escapeHtml(mod.id)}">
          ${isSaved ? 'Saved' : 'Save'}
        </button>
      </div>
    `;

    els.detailModalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    els.detailModalBackdrop.classList.add('hidden');
    if (
      els.downloadModalBackdrop.classList.contains('hidden') &&
      els.manageModalBackdrop.classList.contains('hidden')
    ) {
      document.body.style.overflow = '';
    }
  }

  function openDownloadModal(id) {
    const mod = getAllMods().find((m) => m.id === id);
    if (!mod) return;
    if (state.dlTimer) clearInterval(state.dlTimer);

    const hasRealPrimary = isRealUrl(mod.downloadUrl);
    const mirrors = (mod.mirrors && mod.mirrors.length)
      ? mod.mirrors
      : [{ name: 'Direct Download', speed: hasRealPrimary ? 'Live Link' : 'Placeholder', url: mod.downloadUrl || '#demo-download' }];

    els.downloadModalContent.innerHTML = `
      <div class="detail-header" style="margin-bottom:0.85rem;">
        <div class="app-icon" style="background:${mod.gradient}">${mod.iconSvg}</div>
        <div>
          <h2 id="downloadModalTitle" style="font-size:1.3rem;">${escapeHtml(mod.name)}</h2>
          <div class="detail-badges">
            <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
            <span class="pill pill-neutral">${escapeHtml(mod.size)}</span>
          </div>
        </div>
      </div>

      <div class="dl-progress-track">
        <div class="dl-progress-fill" id="dlProgressFill"></div>
      </div>
      <div class="dl-status" id="dlStatus">Preparing secure download link...</div>

      <div class="mirror-list">
        ${mirrors
          .map(
            (mirror) => isRealUrl(mirror.url)
              ? `<a class="mirror-btn" href="${escapeHtml(mirror.url)}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(mirror.name)}</span>
                  <span class="pill pill-verified">${escapeHtml(mirror.speed || 'Download')}</span>
                </a>`
              : `<button type="button" class="mirror-btn" data-mirror-name="${escapeHtml(mirror.name)}">
                  <span>${escapeHtml(mirror.name)}</span>
                  <span class="pill pill-accent">${escapeHtml(mirror.speed || 'Demo')}</span>
                </button>`
          )
          .join('')}
      </div>

      ${hasRealPrimary
        ? `<div style="margin-top:0.9rem;"><a class="btn btn-primary btn-block" href="${escapeHtml(mod.downloadUrl)}" target="_blank" rel="noopener noreferrer">Open Direct Download</a></div>`
        : `<div class="demo-notice">Demo placeholder: Add your live build URL using <strong>+ Add Mod</strong> or by editing <code>mods.js</code> (<code>downloadUrl</code> / <code>mirrors</code>).</div>`}
    `;

    els.downloadModalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const fill = document.getElementById('dlProgressFill');
    const status = document.getElementById('dlStatus');
    let progress = 0;

    state.dlTimer = setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 22 + 14));
      if (fill) fill.style.width = progress + '%';
      if (status) {
        if (progress < 45) status.textContent = `Checking package metadata... ${progress}%`;
        else if (progress < 100) status.textContent = `Verifying mirror link... ${progress}%`;
        else {
          status.textContent = hasRealPrimary
            ? 'Ready! Click a mirror or Open Direct Download below.'
            : 'Ready! Replace this placeholder URL in mods.js to go live.';
          clearInterval(state.dlTimer);
          state.dlTimer = null;
        }
      }
    }, 240);
  }

  function closeDownloadModal() {
    if (state.dlTimer) {
      clearInterval(state.dlTimer);
      state.dlTimer = null;
    }
    els.downloadModalBackdrop.classList.add('hidden');
    if (
      els.detailModalBackdrop.classList.contains('hidden') &&
      els.manageModalBackdrop.classList.contains('hidden')
    ) {
      document.body.style.overflow = '';
    }
  }

  // Manage / Export Modal
  function openManageModal() {
    updateManageStatus();
    els.manageModalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeManageModal() {
    els.manageModalBackdrop.classList.add('hidden');
    if (
      els.detailModalBackdrop.classList.contains('hidden') &&
      els.downloadModalBackdrop.classList.contains('hidden')
    ) {
      document.body.style.overflow = '';
    }
  }

  function updateManageStatus() {
    if (!els.manageStatus) return;
    const count = state.customMods.length;
    els.manageStatus.textContent = count > 0
      ? `${count} draft mod${count === 1 ? '' : 's'} added in browser preview. Click "Export mods.js" to save permanently.`
      : '';
  }

  function exportModsFile() {
    const cleanList = getAllMods().map(({ isCustom, ...rest }) => rest);
    const content = `/**\n * XV Mods — App Mod Catalog\n * Exported on ${new Date().toISOString().slice(0, 10)}\n */\n\nconst MODS_DATA = ${JSON.stringify(cleanList, null, 2)};\n`;
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mods.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Exported mods.js! Replace it in your GitHub repo to publish.', 'success');
  }

  // Bookmarks / Saved Drawer
  function toggleSaveMod(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx === -1) {
      state.savedIds.push(id);
      showToast('Added to Saved Mods', 'success');
    } else {
      state.savedIds.splice(idx, 1);
      showToast('Removed from Saved Mods');
    }
    saveJSON(STORAGE_KEYS.saved, state.savedIds);
    updateSavedBadge();
    renderMods();
    renderSavedDrawer();
    if (!els.detailModalBackdrop.classList.contains('hidden')) {
      openDetailModal(id);
    }
  }

  function updateSavedBadge() {
    const count = state.savedIds.length;
    els.savedCountBadge.textContent = String(count);
    els.savedCountBadge.classList.toggle('hidden', count === 0);
  }

  function renderSavedDrawer() {
    const all = getAllMods();
    if (!state.savedIds.length) {
      els.savedDrawerBody.innerHTML = `
        <div class="empty-state" style="padding:2.5rem 1rem;">
          <h3 style="font-size:1.05rem;">No saved mods yet</h3>
          <p style="font-size:0.86rem; margin-bottom:0;">Tap the bookmark icon on any app card to save it here for quick access.</p>
        </div>
      `;
      return;
    }

    const items = state.savedIds
      .map((id) => all.find((m) => m.id === id))
      .filter(Boolean);

    els.savedDrawerBody.innerHTML = items
      .map(
        (mod) => `
        <div class="saved-item">
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="saved-item-info" data-detail-id="${escapeHtml(mod.id)}">
            <strong>${escapeHtml(mod.name)}</strong>
            <span>${escapeHtml(mod.version)} · ${escapeHtml(mod.size)}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
          <button type="button" class="icon-btn" style="width:32px;height:32px;" data-save-id="${escapeHtml(mod.id)}" aria-label="Remove saved mod">&times;</button>
        </div>
      `
      )
      .join('');
  }

  function openSavedDrawer() {
    renderSavedDrawer();
    els.savedDrawerBackdrop.classList.remove('hidden');
  }

  function closeSavedDrawer() {
    els.savedDrawerBackdrop.classList.add('hidden');
  }

  function updateRequestsNote() {
    if (state.requests.length > 0) {
      els.savedRequestsNote.textContent = `${state.requests.length} request${state.requests.length === 1 ? '' : 's'} saved locally in your browser.`;
    } else {
      els.savedRequestsNote.textContent = '';
    }
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener('click', toggleTheme);

    els.mobileMenuBtn.addEventListener('click', () => {
      const open = !els.mobileMenu.hidden;
      els.mobileMenu.hidden = open;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(!open));
    });

    els.mobileMenu.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        els.mobileMenu.hidden = true;
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Manage Modal
    els.openManageBtn.addEventListener('click', openManageModal);
    els.mobileManageBtn.addEventListener('click', () => {
      els.mobileMenu.hidden = true;
      openManageModal();
    });
    els.closeManageModal.addEventListener('click', closeManageModal);
    els.manageModalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.manageModalBackdrop) closeManageModal();
    });

    els.addModForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newModName').value.trim();
      const category = document.getElementById('newModCategory').value;
      const version = document.getElementById('newModVersion').value.trim();
      const size = document.getElementById('newModSize').value.trim();
      const platform = document.getElementById('newModPlatform').value.trim() || 'Android 9+';
      const tagline = document.getElementById('newModTagline').value.trim();
      const rawUrl = document.getElementById('newModDownloadUrl').value.trim();
      const tagsRaw = document.getElementById('newModTags').value.trim();
      const sha256 = document.getElementById('newModSha').value.trim() || 'Add checksum before publishing';
      const featuresRaw = document.getElementById('newModFeatures').value.trim();

      if (!name || !version || !size || !tagline) return;

      const preset = ICON_PRESETS[category] || ICON_PRESETS['Utilities'];
      const downloadUrl = isRealUrl(rawUrl) ? rawUrl : '#demo-download';
      const today = new Date().toISOString().slice(0, 10);

      const newMod = {
        id: slugify(name) + '-' + String(Date.now()).slice(-4),
        name,
        tagline,
        category,
        version,
        size,
        platform,
        packageId: `com.xvmods.${slugify(name).replace(/-/g, '')}`,
        updated: today,
        downloads: 1,
        rating: 5.0,
        featured: true,
        verified: Boolean(sha256 && sha256 !== 'Add checksum before publishing'),
        isCustom: true,
        gradient: preset.gradient,
        iconSvg: preset.svg,
        tags: tagsRaw ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean) : [category.split(' ')[0], 'Mod'],
        features: featuresRaw ? featuresRaw.split('\n').map((f) => f.trim()).filter(Boolean) : [tagline],
        changelog: [{ version, date: today, note: 'Initial release added to XV Mods.' }],
        sha256,
        downloadUrl,
        mirrors: [{ name: 'Direct Download', speed: isRealUrl(downloadUrl) ? 'Live Link' : 'Placeholder', url: downloadUrl }]
      };

      state.customMods.unshift(newMod);
      saveJSON(STORAGE_KEYS.customMods, state.customMods);
      state.spotlightIndex = 0;
      els.addModForm.reset();
      document.getElementById('newModPlatform').value = 'Android 9+';
      refreshAll();
      showToast(`Added "${name}" to live preview!`, 'success');
    });

    els.exportModsBtn.addEventListener('click', exportModsFile);

    els.resetCustomModsBtn.addEventListener('click', () => {
      if (!state.customMods.length) {
        showToast('No local draft mods to clear');
        return;
      }
      state.customMods = [];
      saveJSON(STORAGE_KEYS.customMods, []);
      refreshAll();
      showToast('Cleared local draft mods');
    });

    // Search
    const syncSearch = (value) => {
      state.query = value;
      els.clearSearchBtn.classList.toggle('hidden', !value);
      renderMods();
    };

    els.mainSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
    els.clearSearchBtn.addEventListener('click', () => {
      els.mainSearchInput.value = '';
      syncSearch('');
      els.mainSearchInput.focus();
    });

    els.heroSearchGo.addEventListener('click', () => {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    els.headerSearchBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => els.mainSearchInput.focus(), 300);
    });

    document.querySelectorAll('[data-quick-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-quick-tag');
        state.category = 'All';
        els.mainSearchInput.value = tag;
        syncSearch(tag);
        renderCategories();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });

    els.categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.getAttribute('data-category');
      renderCategories();
      renderMods();
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderMods();
    });

    els.viewGridBtn.addEventListener('click', () => {
      state.view = 'grid';
      localStorage.setItem(STORAGE_KEYS.view, 'grid');
      renderMods();
    });

    els.viewListBtn.addEventListener('click', () => {
      state.view = 'list';
      localStorage.setItem(STORAGE_KEYS.view, 'list');
      renderMods();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'All';
      els.mainSearchInput.value = '';
      syncSearch('');
      renderCategories();
    });

    els.closeDetailModal.addEventListener('click', closeDetailModal);
    els.detailModalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.detailModalBackdrop) closeDetailModal();
    });

    els.closeDownloadModal.addEventListener('click', closeDownloadModal);
    els.downloadModalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.downloadModalBackdrop) closeDownloadModal();
    });

    els.savedDrawerBtn.addEventListener('click', openSavedDrawer);
    els.footerSavedLink.addEventListener('click', (e) => {
      e.preventDefault();
      openSavedDrawer();
    });
    els.closeSavedDrawer.addEventListener('click', closeSavedDrawer);
    els.savedDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === els.savedDrawerBackdrop) closeSavedDrawer();
    });

    document.addEventListener('click', (e) => {
      const spotlightBtn = e.target.closest('[data-spotlight-idx]');
      if (spotlightBtn) {
        state.spotlightIndex = Number(spotlightBtn.getAttribute('data-spotlight-idx'));
        renderSpotlight();
        return;
      }

      const copyBtn = e.target.closest('[data-copy-text]');
      if (copyBtn) {
        const text = copyBtn.getAttribute('data-copy-text');
        const label = copyBtn.getAttribute('data-copy-label') || 'Copied!';
        navigator.clipboard?.writeText(text).then(
          () => showToast(label, 'success'),
          () => showToast('Could not copy automatically')
        );
        return;
      }

      const mirrorBtn = e.target.closest('[data-mirror-name]');
      if (mirrorBtn) {
        const name = mirrorBtn.getAttribute('data-mirror-name');
        showToast(`${name} is a demo placeholder — link your URL via + Add Mod or mods.js`);
        return;
      }

      const saveBtn = e.target.closest('[data-save-id]');
      if (saveBtn) {
        e.stopPropagation();
        toggleSaveMod(saveBtn.getAttribute('data-save-id'));
        return;
      }

      const dlBtn = e.target.closest('[data-download-id]');
      if (dlBtn) {
        e.stopPropagation();
        openDownloadModal(dlBtn.getAttribute('data-download-id'));
        return;
      }

      const detailTarget = e.target.closest('[data-detail-id]');
      if (detailTarget) {
        closeSavedDrawer();
        openDetailModal(detailTarget.getAttribute('data-detail-id'));
      }
    });

    els.requestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        app: document.getElementById('reqAppName').value.trim(),
        version: document.getElementById('reqVersion').value.trim(),
        category: document.getElementById('reqCategory').value,
        features: document.getElementById('reqFeatures').value.trim(),
        createdAt: new Date().toISOString()
      };
      if (!entry.app || !entry.features) return;
      state.requests.unshift(entry);
      saveJSON(STORAGE_KEYS.requests, state.requests);
      els.requestForm.reset();
      updateRequestsNote();
      showToast(`Request submitted for ${entry.app}!`, 'success');
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        els.mainSearchInput.focus();
      } else if (e.key === 'Escape') {
        closeDownloadModal();
        closeDetailModal();
        closeManageModal();
        closeSavedDrawer();
      }
    });
  }

  function checkDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const modId = params.get('mod');
    if (modId && getAllMods().some((m) => m.id === modId)) {
      openDetailModal(modId);
    }
  }

  function startSpotlightTimer() {
    setInterval(() => {
      const featured = getFeaturedMods();
      if (
        featured.length > 1 &&
        !document.hidden &&
        els.detailModalBackdrop.classList.contains('hidden') &&
        els.manageModalBackdrop.classList.contains('hidden')
      ) {
        state.spotlightIndex = (state.spotlightIndex + 1) % featured.length;
        renderSpotlight();
      }
    }, 6500);
  }

  // Init
  initTheme();
  refreshAll();
  updateRequestsNote();
  bindEvents();
  checkDeepLink();
  startSpotlightTimer();
})();
