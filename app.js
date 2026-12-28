(() => {
  'use strict';

  const STORAGE_KEYS = {
    saved: 'xvmods_saved_ids',
    theme: 'xvmods_theme',
    requests: 'xvmods_requests',
    view: 'xvmods_view'
  };

  const CATEGORY_ICONS = {
    'All': '✦',
    'Media & Audio': '♪',
    'Photo & Video': '◈',
    'Customization': '◩',
    'Productivity': '✎',
    'Utilities': '⚙',
    'Games': '◆'
  };

  const state = {
    category: 'All',
    query: '',
    collectionLabel: '',
    sort: 'popular',
    view: localStorage.getItem(STORAGE_KEYS.view) || 'grid',
    savedIds: loadJSON(STORAGE_KEYS.saved, []),
    requests: loadJSON(STORAGE_KEYS.requests, []),
    spotlightIndex: 0,
    cmdIndex: 0,
    cmdMatches: [],
    dlTimer: null
  };

  const els = {
    scrollProgress: document.getElementById('scrollProgress'),
    navCapsule: document.getElementById('navCapsule'),
    navLens: document.getElementById('navLens'),
    mainSearchInput: document.getElementById('mainSearchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    heroSearchGo: document.getElementById('heroSearchGo'),
    headerSearchBtn: document.getElementById('headerSearchBtn'),
    trendingGrid: document.getElementById('trendingGrid'),
    categoryFilters: document.getElementById('categoryFilters'),
    sortSelect: document.getElementById('sortSelect'),
    viewGridBtn: document.getElementById('viewGridBtn'),
    viewListBtn: document.getElementById('viewListBtn'),
    activeFilterBar: document.getElementById('activeFilterBar'),
    activeFilterText: document.getElementById('activeFilterText'),
    clearActiveFilterBtn: document.getElementById('clearActiveFilterBtn'),
    modsContainer: document.getElementById('modsContainer'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    resultsCount: document.getElementById('resultsCount'),
    statTotalMods: document.getElementById('statTotalMods'),
    statTotalDownloads: document.getElementById('statTotalDownloads'),
    spotlightCard: document.getElementById('spotlightCard'),
    spotlightGlow: document.getElementById('spotlightGlow'),
    updatesList: document.getElementById('updatesList'),
    cmdBackdrop: document.getElementById('cmdBackdrop'),
    cmdInput: document.getElementById('cmdInput'),
    cmdResults: document.getElementById('cmdResults'),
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
    requestForm: document.getElementById('requestForm'),
    savedRequestsNote: document.getElementById('savedRequestsNote'),
    toastContainer: document.getElementById('toastContainer'),
    mbSearchBtn: document.getElementById('mbSearchBtn'),
    mbSavedBtn: document.getElementById('mbSavedBtn')
  };

  function getAllMods() { return MODS_DATA; }
  function getCategories() { return ['All', ...new Set(getAllMods().map((m) => m.category))]; }
  function getFeaturedMods() {
    const f = getAllMods().filter((m) => m.featured);
    return f.length ? f : getAllMods().slice(0, 3);
  }
  function isRealUrl(url) { return typeof url === 'string' && /^https?:\/\//i.test(url.trim()); }

  function loadJSON(key, fallback) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; }
  }
  function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }
  function slugify(str) {
    return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mod-' + Date.now();
  }
  function formatDownloads(num) {
    return num >= 1000 ? (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(num);
  }
  function formatDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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

  function moveNavLens(targetLink) {
    if (!els.navCapsule || !els.navLens || !targetLink) return;
    if (window.getComputedStyle(els.navCapsule).display === 'none') return;
    const capRect = els.navCapsule.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    els.navLens.style.width = `${linkRect.width}px`;
    els.navLens.style.transform = `translateX(${linkRect.left - capRect.left - 4}px)`;
  }

  function setActiveNav(id) {
    let matched = null;
    document.querySelectorAll('.nav-link').forEach((link) => {
      const isMatch = link.getAttribute('data-nav') === id;
      link.classList.toggle('active', isMatch);
      if (isMatch) matched = link;
    });
    if (matched) moveNavLens(matched);
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  function toggleTheme() {
    const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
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
    const idx = ((state.spotlightIndex % featuredMods.length) + featuredMods.length) % featuredMods.length;
    const mod = featuredMods[idx];

    const dots = featuredMods
      .map((_, i) => `<button type="button" class="spotlight-dot ${i === idx ? 'active' : ''}" data-spotlight-idx="${i}" aria-label="Featured mod ${i + 1}"></button>`)
      .join('');

    if (els.spotlightGlow) els.spotlightGlow.style.background = mod.gradient;

    els.spotlightCard.innerHTML = `
      <div class="spotlight-top">
        <span class="pill pill-accent">★ Featured Pick</span>
        <div class="spotlight-controls">
          <div class="spotlight-switcher">${dots}</div>
          <button type="button" class="spot-arrow" data-spot-nav="-1" aria-label="Previous featured">&lsaquo;</button>
          <button type="button" class="spot-arrow" data-spot-nav="1" aria-label="Next featured">&rsaquo;</button>
        </div>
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
      <div class="spotlight-preview">
        <div class="preview-copy">
          <small>Mod Highlight</small>
          <p>${escapeHtml(mod.features?.[0] || mod.tagline)}</p>
        </div>
        <div class="preview-wave" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="spotlight-meta">
        <div><span>Size</span><strong>${escapeHtml(mod.size)}</strong></div>
        <div><span>Downloads</span><strong>${formatDownloads(mod.downloads)}</strong></div>
        <div><span>Rating</span><strong>&#9733; ${Number(mod.rating).toFixed(1)}</strong></div>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="magic-btn" data-download-id="${escapeHtml(mod.id)}">Download Mod</button>
        <button type="button" class="glass-btn" data-detail-id="${escapeHtml(mod.id)}">Inspect</button>
      </div>
    `;
  }

  function renderTrending() {
    const top3 = [...getAllMods()].sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 3);
    els.trendingGrid.innerHTML = top3
      .map((mod, i) => `
        <div class="glass-surface trending-card" data-detail-id="${escapeHtml(mod.id)}">
          <span class="trend-rank">#${i + 1}</span>
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="trending-info">
            <strong>${escapeHtml(mod.name)}</strong>
            <span>${escapeHtml(mod.version)} · ${formatDownloads(mod.downloads)}</span>
          </div>
          <button type="button" class="glass-btn glass-btn--sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
        </div>
      `)
      .join('');
  }

  function renderCategories() {
    const mods = getAllMods();
    els.categoryFilters.innerHTML = getCategories()
      .map((cat) => {
        const count = cat === 'All' ? mods.length : mods.filter((m) => m.category === cat).length;
        const icon = CATEGORY_ICONS[cat] || '•';
        return `
          <button
            type="button"
            class="filter-pill ${state.category === cat ? 'active' : ''}"
            role="tab"
            aria-selected="${state.category === cat}"
            data-category="${escapeHtml(cat)}"
          ><span>${icon}</span> ${escapeHtml(cat)} <span class="pill-count">${count}</span></button>
        `;
      })
      .join('');
  }

  function getFilteredMods() {
    const q = state.query.trim().toLowerCase();
    const list = getAllMods().filter((mod) => {
      if (state.category !== 'All' && mod.category !== state.category) return false;
      if (!q) return true;
      return [mod.name, mod.tagline, mod.category, mod.version, ...(mod.tags || []), ...(mod.features || [])]
        .join(' ')
        .toLowerCase()
        .includes(q);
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

  function updateActiveFilterBanner() {
    const hasFilter = state.query.trim() || state.collectionLabel;
    if (hasFilter) {
      els.activeFilterText.innerHTML = state.collectionLabel
        ? `Collection: <strong>${escapeHtml(state.collectionLabel)}</strong>`
        : `Filtering by: <strong>"${escapeHtml(state.query.trim())}"</strong>`;
      els.activeFilterBar.classList.remove('hidden');
    } else {
      els.activeFilterBar.classList.add('hidden');
    }
  }

  function renderMods() {
    const list = getFilteredMods();
    els.modsContainer.classList.toggle('list-view', state.view === 'list');
    els.viewGridBtn.classList.toggle('active', state.view === 'grid');
    els.viewListBtn.classList.toggle('active', state.view === 'list');
    els.resultsCount.textContent = `${list.length} mod${list.length === 1 ? '' : 's'}`;
    updateActiveFilterBanner();

    if (!list.length) {
      els.modsContainer.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.modsContainer.innerHTML = list
      .map((mod, idx) => {
        const isSaved = state.savedIds.includes(mod.id);
        return `
          <article class="glass-surface mod-card pop-in" style="animation-delay:${Math.min(idx, 11) * 40}ms" data-detail-id="${escapeHtml(mod.id)}">
            <div class="mod-card-head">
              <div class="app-icon" style="background:${mod.gradient}">${mod.iconSvg}</div>
              <div class="mod-title-wrap">
                <h3 class="mod-title">${escapeHtml(mod.name)}</h3>
                <div class="mod-category">${escapeHtml(mod.category)} · <span class="mono">${escapeHtml(mod.version)}</span></div>
              </div>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? 'saved' : ''}"
                data-save-id="${escapeHtml(mod.id)}"
                aria-label="${isSaved ? 'Remove from saved' : 'Save mod'}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </button>
            </div>
            <div class="mod-body">
              <p class="mod-desc">${escapeHtml(mod.tagline)}</p>
              <div class="mod-tags">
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
              <button type="button" class="glass-btn glass-btn--primary glass-btn--sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderUpdates() {
    const latest = [...getAllMods()].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 5);
    els.updatesList.innerHTML = latest
      .map((mod) => `
        <div class="glass-surface update-row" data-detail-id="${escapeHtml(mod.id)}">
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="update-info">
            <div class="update-info-top">
              <strong>${escapeHtml(mod.name)}</strong>
              <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
              <span class="pill pill-neutral">${escapeHtml(mod.size)}</span>
            </div>
            <p class="update-note">${escapeHtml(mod.changelog?.[0]?.note || mod.tagline)}</p>
          </div>
          <span class="update-date">${formatDate(mod.updated)}</span>
          <button type="button" class="glass-btn glass-btn--sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
        </div>
      `)
      .join('');
  }

  function renderCmdResults(query = '') {
    const q = query.trim().toLowerCase();
    const matches = getAllMods()
      .filter((m) => !q || [m.name, m.category, m.tagline, ...(m.tags || [])].join(' ').toLowerCase().includes(q))
      .slice(0, 7);
    state.cmdMatches = matches;
    state.cmdIndex = 0;

    if (!matches.length) {
      els.cmdResults.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--text-dim);font-size:0.9rem;">No mods match "${escapeHtml(query)}"</div>`;
      return;
    }

    els.cmdResults.innerHTML = matches
      .map((mod, i) => `
        <button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" data-cmd-id="${escapeHtml(mod.id)}">
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="cmd-item-info">
            <strong>${escapeHtml(mod.name)}</strong>
            <span>${escapeHtml(mod.category)} · ${escapeHtml(mod.tagline)}</span>
          </div>
          <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
        </button>
      `)
      .join('');
  }

  function openCmdPalette() {
    els.cmdInput.value = '';
    renderCmdResults('');
    els.cmdBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => els.cmdInput.focus(), 40);
  }
  function closeCmdPalette() { els.cmdBackdrop.classList.add('hidden'); restoreBodyScroll(); }

  function restoreBodyScroll() {
    const anyOpen = [els.cmdBackdrop, els.detailModalBackdrop, els.downloadModalBackdrop]
      .some((el) => el && !el.classList.contains('hidden'));
    if (!anyOpen) document.body.style.overflow = '';
  }

  function openDetailModal(id) {
    const mod = getAllMods().find((m) => m.id === id);
    if (!mod) return;
    const isSaved = state.savedIds.includes(mod.id);
    const shareUrl = `${window.location.origin}${window.location.pathname}?mod=${encodeURIComponent(mod.id)}`;

    els.detailModalContent.innerHTML = `
      <div class="detail-banner">
        <div class="detail-banner-bg" style="background:${mod.gradient}"></div>
        <div class="detail-header">
          <div class="app-icon-lg" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div>
            <h2 id="detailModalTitle">${escapeHtml(mod.name)}</h2>
            <div class="detail-badges">
              <span class="pill pill-mod">${escapeHtml(mod.version)}</span>
              ${mod.verified ? '<span class="pill pill-verified">SHA-256 Ready</span>' : ''}
              <span class="pill pill-neutral">${escapeHtml(mod.category)}</span>
            </div>
          </div>
        </div>
      </div>

      <p style="color:var(--text-muted); margin:0 0 1rem;">${escapeHtml(mod.tagline)}</p>

      <div class="shot-strip">
        <div class="shot-card">
          <div class="shot-bar" style="background:${mod.gradient}"></div>
          <strong>${escapeHtml((mod.tags || ['Liquid UI'])[0])}</strong>
          <span>Preview Mode</span>
        </div>
        <div class="shot-card">
          <div class="shot-bar" style="background:${mod.gradient}; width:74%"></div>
          <strong>${escapeHtml(mod.size)}</strong>
          <span>${escapeHtml(mod.platform)}</span>
        </div>
        <div class="shot-card">
          <div class="shot-bar" style="background:${mod.gradient}; width:46%"></div>
          <strong>&#9733; ${Number(mod.rating).toFixed(1)} Rated</strong>
          <span>${formatDownloads(mod.downloads)} installs</span>
        </div>
      </div>

      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab active" data-tab="overview">Overview</button>
        <button type="button" class="modal-tab" data-tab="changelog">Changelog</button>
        <button type="button" class="modal-tab" data-tab="tech">Technical</button>
      </div>

      <div class="tab-panel active" data-tab-panel="overview">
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
      </div>

      <div class="tab-panel" data-tab-panel="changelog">
        <div class="changelog-list">
          ${(mod.changelog || [{ version: mod.version, date: mod.updated, note: 'Initial release.' }])
            .map((entry) => `
              <div class="changelog-item">
                <div class="changelog-head"><strong>${escapeHtml(entry.version)}</strong><span style="color:var(--text-dim)">${formatDate(entry.date)}</span></div>
                <p>${escapeHtml(entry.note)}</p>
              </div>`)
            .join('')}
        </div>
      </div>

      <div class="tab-panel" data-tab-panel="tech">
        <div class="detail-section">
          <h3>Package ID</h3>
          <p class="mono" style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(mod.packageId || 'N/A')}</p>
        </div>
        <div class="detail-section">
          <h3>SHA-256 Checksum</h3>
          <div class="checksum-box">
            <span class="checksum-text" title="${escapeHtml(mod.sha256 || 'Not provided')}">${escapeHtml(mod.sha256 || 'Not provided')}</span>
            ${mod.sha256 ? `<button type="button" class="glass-btn glass-btn--sm" data-copy-text="${escapeHtml(mod.sha256)}" data-copy-label="SHA-256 copied!">Copy</button>` : ''}
          </div>
        </div>
      </div>

      <div class="detail-cta">
        <button type="button" class="magic-btn" data-download-id="${escapeHtml(mod.id)}">Download ${escapeHtml(mod.version)} (${escapeHtml(mod.size)})</button>
        <button type="button" class="glass-btn" data-copy-text="${escapeHtml(shareUrl)}" data-copy-label="Direct mod link copied!">Share</button>
        <button type="button" class="glass-btn" data-save-id="${escapeHtml(mod.id)}">${isSaved ? 'Saved' : 'Save'}</button>
      </div>
    `;

    els.detailModalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() { els.detailModalBackdrop.classList.add('hidden'); restoreBodyScroll(); }

  function openDownloadModal(id) {
    const mod = getAllMods().find((m) => m.id === id);
    if (!mod) return;
    if (state.dlTimer) clearInterval(state.dlTimer);

    const hasRealPrimary = isRealUrl(mod.downloadUrl);
    const dlAttrName = mod.apkFileName || `${slugify(mod.name)}-${mod.version}.apk`;
    const mirrors = (mod.mirrors && mod.mirrors.length)
      ? mod.mirrors
      : [{ name: 'Direct Download', speed: hasRealPrimary ? 'Live APK' : 'Coming Soon', url: mod.downloadUrl || '#demo-download' }];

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
      <div class="dl-progress-track"><div class="dl-progress-fill" id="dlProgressFill"></div></div>
      <div class="dl-status" id="dlStatus">Preparing download link...</div>
      <div class="mirror-list">
        ${mirrors
          .map((mirror) => isRealUrl(mirror.url)
            ? `<a class="mirror-btn" href="${escapeHtml(mirror.url)}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(dlAttrName)}">
                <span>${escapeHtml(mirror.name)}</span>
                <span class="pill pill-verified">${escapeHtml(mirror.speed || 'Download')}</span>
              </a>`
            : `<button type="button" class="mirror-btn" data-mirror-name="${escapeHtml(mirror.name)}">
                <span>${escapeHtml(mirror.name)}</span>
                <span class="pill pill-accent">${escapeHtml(mirror.speed || 'Soon')}</span>
              </button>`)
          .join('')}
      </div>
      ${hasRealPrimary
        ? `<div style="margin-top:0.9rem;"><a class="magic-btn btn-block" href="${escapeHtml(mod.downloadUrl)}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(dlAttrName)}">Download ${escapeHtml(dlAttrName)}</a></div>`
        : `<div class="demo-notice">Download link will be available soon. Check back shortly!</div>`}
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
            ? 'Ready! Click Download below to grab the APK.'
            : 'Showcase preview build — live link coming soon.';
          clearInterval(state.dlTimer);
          state.dlTimer = null;
        }
      }
    }, 240);
  }

  function closeDownloadModal() {
    if (state.dlTimer) { clearInterval(state.dlTimer); state.dlTimer = null; }
    els.downloadModalBackdrop.classList.add('hidden');
    restoreBodyScroll();
  }

  function toggleSaveMod(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx === -1) { state.savedIds.push(id); showToast('Added to Saved Mods', 'success'); }
    else { state.savedIds.splice(idx, 1); showToast('Removed from Saved Mods'); }
    saveJSON(STORAGE_KEYS.saved, state.savedIds);
    updateSavedBadge();
    renderMods();
    renderSavedDrawer();
    if (!els.detailModalBackdrop.classList.contains('hidden')) openDetailModal(id);
  }

  function updateSavedBadge() {
    const c = state.savedIds.length;
    els.savedCountBadge.textContent = String(c);
    els.savedCountBadge.classList.toggle('hidden', c === 0);
  }

  function renderSavedDrawer() {
    const all = getAllMods();
    if (!state.savedIds.length) {
      els.savedDrawerBody.innerHTML = `<div class="empty-state" style="padding:2.5rem 1rem;"><h3 style="font-size:1.05rem;">No saved mods yet</h3><p style="font-size:0.86rem;margin-bottom:0;">Tap the bookmark icon on any app card to save it here.</p></div>`;
      return;
    }
    els.savedDrawerBody.innerHTML = state.savedIds
      .map((id) => all.find((m) => m.id === id))
      .filter(Boolean)
      .map((mod) => `
        <div class="saved-item">
          <div class="app-icon-sm" style="background:${mod.gradient}">${mod.iconSvg}</div>
          <div class="saved-item-info" data-detail-id="${escapeHtml(mod.id)}">
            <strong>${escapeHtml(mod.name)}</strong>
            <span>${escapeHtml(mod.version)} · ${escapeHtml(mod.size)}</span>
          </div>
          <button type="button" class="glass-btn glass-btn--primary glass-btn--sm" data-download-id="${escapeHtml(mod.id)}">Get</button>
          <button type="button" class="glass-orb" style="width:32px;height:32px;" data-save-id="${escapeHtml(mod.id)}" aria-label="Remove">&times;</button>
        </div>
      `)
      .join('');
  }
  function openSavedDrawer() { renderSavedDrawer(); els.savedDrawerBackdrop.classList.remove('hidden'); }
  function closeSavedDrawer() { els.savedDrawerBackdrop.classList.add('hidden'); }

  function updateRequestsNote() {
    els.savedRequestsNote.textContent = state.requests.length
      ? `${state.requests.length} request${state.requests.length === 1 ? '' : 's'} submitted locally.`
      : '';
  }

  function initScrollEffects() {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
      els.scrollProgress.style.width = `${Math.min(100, pct)}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => moveNavLens(document.querySelector('.nav-link.active')));
    onScroll();

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-visible'); }),
        { threshold: 0.1 }
      );
      document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

      const navObs = new IntersectionObserver(
        (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveNav(entry.target.id); }),
        { rootMargin: '-32% 0px -58% 0px' }
      );
      ['collections', 'catalog', 'updates', 'request', 'faq'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) navObs.observe(el);
      });
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  }

  function applyFilter(query, label = '') {
    state.category = 'All';
    state.query = query;
    state.collectionLabel = label;
    els.mainSearchInput.value = query;
    els.clearSearchBtn.classList.toggle('hidden', !query);
    renderCategories();
    renderMods();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener('click', toggleTheme);
    els.headerSearchBtn.addEventListener('click', openCmdPalette);
    els.mbSearchBtn?.addEventListener('click', openCmdPalette);
    els.mbSavedBtn?.addEventListener('click', openSavedDrawer);

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('mouseenter', () => moveNavLens(link));
      link.addEventListener('click', () => setActiveNav(link.getAttribute('data-nav')));
    });
    els.navCapsule?.addEventListener('mouseleave', () => moveNavLens(document.querySelector('.nav-link.active')));

    els.cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    els.cmdBackdrop.addEventListener('click', (e) => { if (e.target === els.cmdBackdrop) closeCmdPalette(); });
    els.cmdInput.addEventListener('keydown', (e) => {
      const items = els.cmdResults.querySelectorAll('.cmd-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === state.cmdIndex));
        items[state.cmdIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === state.cmdIndex));
        items[state.cmdIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const mod = state.cmdMatches[state.cmdIndex];
        if (mod) { closeCmdPalette(); openDetailModal(mod.id); }
      }
    });

    els.modsContainer.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.mod-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });

    const syncSearch = (val) => {
      state.query = val;
      state.collectionLabel = '';
      els.clearSearchBtn.classList.toggle('hidden', !val);
      renderMods();
    };
    els.mainSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
    els.clearSearchBtn.addEventListener('click', () => { els.mainSearchInput.value = ''; syncSearch(''); els.mainSearchInput.focus(); });
    els.heroSearchGo.addEventListener('click', () => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' }));

    document.querySelectorAll('[data-quick-tag]').forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-quick-tag'))));
    document.querySelectorAll('[data-collection-tag]').forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-collection-tag'), btn.querySelector('h3')?.textContent || ''));
    });

    const clearFilters = () => { state.category = 'All'; state.collectionLabel = ''; els.mainSearchInput.value = ''; syncSearch(''); renderCategories(); };
    els.clearActiveFilterBtn.addEventListener('click', clearFilters);
    els.resetFiltersBtn.addEventListener('click', clearFilters);

    els.categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.getAttribute('data-category');
      state.collectionLabel = '';
      renderCategories();
      renderMods();
    });

    els.sortSelect.addEventListener('change', (e) => { state.sort = e.target.value; renderMods(); });
    els.viewGridBtn.addEventListener('click', () => { state.view = 'grid'; localStorage.setItem(STORAGE_KEYS.view, 'grid'); renderMods(); });
    els.viewListBtn.addEventListener('click', () => { state.view = 'list'; localStorage.setItem(STORAGE_KEYS.view, 'list'); renderMods(); });

    els.closeDetailModal.addEventListener('click', closeDetailModal);
    els.detailModalBackdrop.addEventListener('click', (e) => { if (e.target === els.detailModalBackdrop) closeDetailModal(); });
    els.closeDownloadModal.addEventListener('click', closeDownloadModal);
    els.downloadModalBackdrop.addEventListener('click', (e) => { if (e.target === els.downloadModalBackdrop) closeDownloadModal(); });
    els.savedDrawerBtn.addEventListener('click', openSavedDrawer);
    els.footerSavedLink.addEventListener('click', (e) => { e.preventDefault(); openSavedDrawer(); });
    els.closeSavedDrawer.addEventListener('click', closeSavedDrawer);
    els.savedDrawerBackdrop.addEventListener('click', (e) => { if (e.target === els.savedDrawerBackdrop) closeSavedDrawer(); });

    document.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        const key = tabBtn.getAttribute('data-tab');
        document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b === tabBtn));
        document.querySelectorAll('[data-tab-panel]').forEach((p) => p.classList.toggle('active', p.getAttribute('data-tab-panel') === key));
        return;
      }
      const cmdItem = e.target.closest('[data-cmd-id]');
      if (cmdItem) { closeCmdPalette(); openDetailModal(cmdItem.getAttribute('data-cmd-id')); return; }
      const spotNav = e.target.closest('[data-spot-nav]');
      if (spotNav) { state.spotlightIndex += Number(spotNav.getAttribute('data-spot-nav')); renderSpotlight(); return; }
      const spotDot = e.target.closest('[data-spotlight-idx]');
      if (spotDot) { state.spotlightIndex = Number(spotDot.getAttribute('data-spotlight-idx')); renderSpotlight(); return; }
      const copyBtn = e.target.closest('[data-copy-text]');
      if (copyBtn) {
        navigator.clipboard?.writeText(copyBtn.getAttribute('data-copy-text')).then(
          () => showToast(copyBtn.getAttribute('data-copy-label') || 'Copied!', 'success'),
          () => showToast('Copy failed')
        );
        return;
      }
      const mirrorBtn = e.target.closest('[data-mirror-name]');
      if (mirrorBtn) { showToast(`${mirrorBtn.getAttribute('data-mirror-name')} is coming soon.`); return; }
      const saveBtn = e.target.closest('[data-save-id]');
      if (saveBtn) { e.stopPropagation(); toggleSaveMod(saveBtn.getAttribute('data-save-id')); return; }
      const dlBtn = e.target.closest('[data-download-id]');
      if (dlBtn) { e.stopPropagation(); openDownloadModal(dlBtn.getAttribute('data-download-id')); return; }
      const detailTarget = e.target.closest('[data-detail-id]');
      if (detailTarget) { closeSavedDrawer(); openDetailModal(detailTarget.getAttribute('data-detail-id')); }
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmdPalette(); }
      else if (e.key === 'Escape') { closeCmdPalette(); closeDownloadModal(); closeDetailModal(); closeSavedDrawer(); }
    });
  }

  function initMarquee() {
    const items = [
      'Liquid Glass UI',
      'SHA-256 Verified Builds',
      'AMOLED Dark Themes',
      '120Hz Gaming Presets',
      'Direct Fast Mirrors',
      'PixelTune Studio',
      'NovaGrid Launcher',
      'LensCraft Camera',
      'Zero-Bloat Performance'
    ];
    const html = items.map((t) => `<span class="marquee-item"><span class="marquee-dot"></span>${escapeHtml(t)}</span>`).join('');
    const g1 = document.getElementById('marqueeGroup');
    const g2 = document.getElementById('marqueeGroupClone');
    if (g1 && g2) { g1.innerHTML = html; g2.innerHTML = html; }
  }

  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const colors = ['rgba(34,211,238,', 'rgba(10,132,255,', 'rgba(167,139,250,', 'rgba(255,255,255,'];
    const dots = Array.from({ length: 34 }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.25, vy: -Math.random() * 0.35 - 0.08,
      a: Math.random() * 0.45 + 0.15, c: colors[Math.floor(Math.random() * colors.length)]
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `${d.c}${d.a})`; ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function init3DTiltAndParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    window.addEventListener('pointermove', (e) => {
      const cx = (e.clientX / window.innerWidth) - 0.5;
      const cy = (e.clientY / window.innerHeight) - 0.5;
      parallaxEls.forEach((el) => {
        const factor = Number(el.getAttribute('data-parallax')) || 0.02;
        el.style.transform = `translate3d(${cx * factor * 900}px, ${cy * factor * 650}px, 0)`;
      });
    }, { passive: true });
    const bindTilt = (selector, maxDeg) => {
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest(selector);
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg) translateY(-3px)`;
      });
      document.addEventListener('pointerout', (e) => {
        const card = e.target.closest(selector);
        if (!card || card.contains(e.relatedTarget)) return;
        card.style.transform = '';
      });
    };
    bindTilt('.spotlight-card', 7);
    bindTilt('.showcase-visual', 10);
    bindTilt('.bento-card', 8);
    bindTilt('.mod-card', 6);
  }

  function animateCounters() {
    const mods = getAllMods();
    const totalMods = mods.length;
    const totalDl = mods.reduce((sum, m) => sum + (Number(m.downloads) || 0), 0);
    const start = performance.now();
    const dur = 950;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      if (els.statTotalMods) els.statTotalMods.textContent = String(Math.max(1, Math.round(totalMods * ease)));
      if (els.statTotalDownloads) els.statTotalDownloads.textContent = formatDownloads(Math.round(totalDl * ease)) + (t >= 1 ? '+' : '');
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function checkDeepLink() {
    const modId = new URLSearchParams(window.location.search).get('mod');
    if (modId && getAllMods().some((m) => m.id === modId)) openDetailModal(modId);
  }

  function startSpotlightTimer() {
    setInterval(() => {
      const f = getFeaturedMods();
      if (
        f.length > 1 && !document.hidden &&
        els.detailModalBackdrop.classList.contains('hidden') &&
        els.cmdBackdrop.classList.contains('hidden')
      ) {
        state.spotlightIndex = (state.spotlightIndex + 1) % f.length;
        renderSpotlight();
      }
    }, 6500);
  }

  initTheme();
  renderStats();
  renderSpotlight();
  renderTrending();
  renderCategories();
  renderMods();
  renderUpdates();
  updateSavedBadge();
  updateRequestsNote();
  bindEvents();
  initScrollEffects();
  initMarquee();
  initParticles();
  init3DTiltAndParallax();
  animateCounters();
  checkDeepLink();
  startSpotlightTimer();
  requestAnimationFrame(() => moveNavLens(document.querySelector('.nav-link.active')));
})();
