(function () {
  const data = window.NEXAPPS_DATA;
  if (!data) return;

  const { studio } = data;
  let apps = Array.isArray(data.apps) ? data.apps.slice() : [];
  let activeCategory = "Tümü";
  let searchQuery = "";

  // Theme management
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("nexapps_theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("nexapps_theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
      btn.innerHTML = theme === "dark"
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mapDbRowToApp(row) {
    return {
      id: row.id,
      name: row.name,
      shortTagline: row.short_tagline || "",
      category: row.category || "Uygulama",
      featured: Boolean(row.featured),
      badge: row.badge || "",
      version: row.version || "1.0.0",
      buildNumber: row.build_number || 1,
      size: row.size || "",
      minAndroid: row.min_android || "Android 7.0+",
      packageName: row.package_name || "",
      updatedAt: row.updated_at_text || "",
      iconUrl: row.icon_url || "",
      bannerUrl: row.banner_url || "",
      accentGradient: row.accent_gradient || "linear-gradient(135deg, #1D63ED 0%, #06B6D4 100%)",
      downloadUrl: row.download_url || "",
      stores: row.stores && typeof row.stores === "object" ? row.stores : {},
      summary: row.summary || "",
      description: row.description || "",
      features: Array.isArray(row.features) ? row.features : [],
      changelog: Array.isArray(row.changelog) ? row.changelog : [],
      screenshots: Array.isArray(row.screenshots) ? row.screenshots : [],
      legal: row.legal && typeof row.legal === "object" ? row.legal : {}
    };
  }

  async function loadAppsFromSupabase() {
    const cfg = window.NEXAPPS_SUPABASE;
    if (!cfg || !cfg.url || !cfg.anonKey || cfg.url.includes("PROJE_ID") || !window.supabase) {
      return null;
    }
    try {
      const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
      const { data: rows, error } = await sb
        .from("nexapps_apps")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error || !rows || rows.length === 0) return null;
      return rows.map(mapDbRowToApp);
    } catch (_) {
      return null;
    }
  }

  function normalizeScreenshots(app) {
    return (app.screenshots || []).map((item, idx) => {
      if (typeof item === "string") {
        return { src: item, caption: `${app.name} — Ekran Görüntüsü ${idx + 1}` };
      }
      return {
        src: item.src,
        caption: item.caption || `${app.name} — Ekran Görüntüsü ${idx + 1}`
      };
    });
  }

  function buildMediaGalleryList(app) {
    const list = [];
    if (app.bannerUrl) {
      list.push({ src: app.bannerUrl, caption: `${app.name} — ${app.shortTagline}` });
    }
    return list.concat(normalizeScreenshots(app));
  }

  function renderAppIcon(app) {
    if (app.iconUrl) {
      return `<div class="app-icon-box" style="background:${escapeHtml(app.accentGradient)}"><img src="${escapeHtml(app.iconUrl)}" alt="${escapeHtml(app.name)}" /></div>`;
    }
    const initials = (app.name || "NA").slice(0, 2).toUpperCase();
    return `<div class="app-icon-box" style="background:${escapeHtml(app.accentGradient)}">${escapeHtml(initials)}</div>`;
  }

  function handleDownload(app) {
    if (!app.downloadUrl || app.downloadUrl === "#apk-eklenecek") {
      showToast(`${app.name} indirme bağlantısı yakında eklenecek.`);
      return;
    }
    const a = document.createElement("a");
    a.href = app.downloadUrl;
    a.rel = "noopener noreferrer";
    if (/\.apk(\?|#|$)/i.test(app.downloadUrl)) {
      a.setAttribute("download", `${app.name}.apk`);
    } else {
      a.target = "_blank";
    }
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`${app.name} v${app.version} (${app.size}) indiriliyor...`);
  }

  // Lightbox Controller
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxClose = document.getElementById("lightboxClose");

  let lbItems = [];
  let lbIndex = 0;
  let touchStartX = 0;

  function renderLightbox() {
    if (!lbItems.length) return;
    const item = lbItems[lbIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxCaption.textContent = item.caption || "";
    lightboxCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    const showNav = lbItems.length > 1;
    lightboxPrev.style.display = showNav ? "inline-flex" : "none";
    lightboxNext.style.display = showNav ? "inline-flex" : "none";
  }

  function openLightbox(items, startIndex) {
    if (!lightbox || !items || !items.length) return;
    lbItems = items;
    lbIndex = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    renderLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    if (!modalBackdrop || !modalBackdrop.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function stepLightbox(delta) {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    renderLightbox();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  // Static studio fields
  const supportEmailLink = document.getElementById("supportEmailLink");
  if (supportEmailLink) {
    supportEmailLink.href = `mailto:${studio.supportEmail}?subject=NexApps%20Destek`;
    supportEmailLink.textContent = studio.supportEmail;
  }

  const footerYear = document.getElementById("footerYear");
  if (footerYear) footerYear.textContent = studio.year;

  // Featured Section
  const featuredContainer = document.getElementById("featuredContainer");
  function renderFeatured() {
    const featuredApp = apps.find((a) => a.featured) || apps[0];
    if (!featuredContainer) return;
    if (!featuredApp) {
      featuredContainer.innerHTML = "";
      return;
    }

    const fShots = normalizeScreenshots(featuredApp);
    const fGalleryAll = buildMediaGalleryList(featuredApp);
    const hasBanner = Boolean(featuredApp.bannerUrl);
    const shotOffset = hasBanner ? 1 : 0;

    const bannerHtml = hasBanner
      ? `
      <button type="button" class="featured-banner-btn" id="featuredBannerBtn" aria-label="${escapeHtml(featuredApp.name)} kapak görselini büyüt">
        <img src="${escapeHtml(featuredApp.bannerUrl)}" alt="${escapeHtml(featuredApp.name)} tanıtım görseli" />
        <span class="banner-zoom-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          Büyüt
        </span>
      </button>
    `
      : "";

    const galleryHtml = fShots.length
      ? `
      <div class="featured-gallery-wrap">
        <div class="featured-gallery-head">
          <h4>Uygulama Ekran Görüntüleri (${fShots.length})</h4>
          <span>Büyütmek için görsele dokunun</span>
        </div>
        <div class="screenshots-strip" id="featuredGalleryStrip">
          ${fShots
            .map(
              (s, i) => `
            <button type="button" class="shot-thumb" data-lb-index="${i + shotOffset}" aria-label="${escapeHtml(s.caption)}">
              <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}" loading="lazy" />
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : "";

    featuredContainer.innerHTML = `
      <div class="featured-shell">
        ${bannerHtml}
        <div class="featured-body">
          ${renderAppIcon(featuredApp)}
          <div>
            <div class="app-meta-row">
              <span class="pill pill-blue">${escapeHtml(featuredApp.category)}</span>
              ${featuredApp.badge ? `<span class="pill pill-cyan">${escapeHtml(featuredApp.badge)}</span>` : ""}
              <span class="pill">v${escapeHtml(featuredApp.version)}</span>
            </div>
            <h3 class="featured-title">${escapeHtml(featuredApp.name)} — ${escapeHtml(featuredApp.shortTagline)}</h3>
            <p class="featured-summary">${escapeHtml(featuredApp.summary)}</p>
            <div class="featured-specs">
              <span>Boyut: ${escapeHtml(featuredApp.size)}</span>
              <span>•</span>
              <span>${escapeHtml(featuredApp.minAndroid)}</span>
              <span>•</span>
              <span>Güncelleme: ${escapeHtml(featuredApp.updatedAt)}</span>
            </div>
          </div>
          <div class="featured-actions">
            <button class="btn btn-primary" id="featuredDownloadBtn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              ${escapeHtml(featuredApp.name)}.apk İndir
            </button>
            <button class="btn btn-secondary" id="featuredDetailBtn">Detayları İncele</button>
          </div>
        </div>
        ${galleryHtml}
      </div>
    `;

    document.getElementById("featuredDownloadBtn").addEventListener("click", () => handleDownload(featuredApp));
    document.getElementById("featuredDetailBtn").addEventListener("click", () => openAppModal(featuredApp.id));
    const fBannerBtn = document.getElementById("featuredBannerBtn");
    if (fBannerBtn) {
      fBannerBtn.addEventListener("click", () => openLightbox(fGalleryAll, 0));
    }
    featuredContainer.querySelectorAll("[data-lb-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(fGalleryAll, Number(btn.getAttribute("data-lb-index")));
      });
    });
  }

  // Filter Pills
  const filterContainer = document.getElementById("filterPills");
  function renderFilters() {
    if (!filterContainer) return;
    const categories = ["Tümü", ...Array.from(new Set(apps.map((a) => a.category).filter(Boolean)))];
    if (!categories.includes(activeCategory)) activeCategory = "Tümü";

    filterContainer.innerHTML = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${cat === activeCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");
    filterContainer.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat");
        renderFilters();
        renderAppsGrid();
      });
    });
  }

  // Search Input
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderAppsGrid();
    });
  }

  // Apps Grid
  const appsGrid = document.getElementById("appsGrid");
  function renderAppsGrid() {
    if (!appsGrid) return;
    const filtered = apps.filter((app) => {
      const catMatch = activeCategory === "Tümü" || app.category === activeCategory;
      const text = `${app.name} ${app.shortTagline} ${app.summary} ${app.category}`.toLowerCase();
      const queryMatch = !searchQuery || text.includes(searchQuery);
      return catMatch && queryMatch;
    });

    if (filtered.length === 0) {
      appsGrid.innerHTML = `
        <div class="app-card coming-soon-card" style="grid-column: 1 / -1;">
          <p style="font-weight:700;margin-bottom:4px;">Aramanızla eşleşen uygulama bulunamadı.</p>
          <p style="font-size:0.88rem;color:var(--text-muted);">Farklı bir kelime veya kategori deneyebilirsiniz.</p>
        </div>
      `;
      return;
    }

    const cardsHtml = filtered
      .map(
        (app) => `
      <article class="app-card" style="overflow:hidden;">
        ${
          app.bannerUrl
            ? `<div class="app-card-banner" data-open="${escapeHtml(app.id)}"><img src="${escapeHtml(app.bannerUrl)}" alt="${escapeHtml(app.name)}" loading="lazy" /></div>`
            : ""
        }
        <div class="app-card-top">
          ${renderAppIcon(app)}
          <div>
            <div class="app-meta-row" style="margin-bottom:4px;">
              <span class="pill pill-blue">${escapeHtml(app.category)}</span>
              <span class="pill">v${escapeHtml(app.version)}</span>
            </div>
            <h3 class="app-card-title">${escapeHtml(app.name)}</h3>
            <p class="app-card-tagline">${escapeHtml(app.shortTagline)}</p>
          </div>
        </div>
        <p class="app-card-desc">${escapeHtml(app.summary)}</p>
        <div class="app-card-footer">
          <button class="btn btn-secondary btn-sm" data-open="${escapeHtml(app.id)}">İncele</button>
          <button class="btn btn-primary btn-sm" data-dl="${escapeHtml(app.id)}">APK İndir (${escapeHtml(app.size)})</button>
        </div>
      </article>
    `
      )
      .join("");

    const upcomingCard =
      !searchQuery && activeCategory === "Tümü"
        ? `
      <article class="app-card coming-soon-card">
        <div class="pill pill-cyan" style="margin-bottom:8px;">Yakında</div>
        <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:4px;">Yeni NexApps Uygulamaları Yolda</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);max-width:260px;">
          Geliştirdiğimiz yeni Android uygulamaları hazır olduğunda ilk olarak burada yayınlanacak.
        </p>
      </article>
    `
        : "";

    appsGrid.innerHTML = cardsHtml + upcomingCard;

    appsGrid.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openAppModal(el.getAttribute("data-open")));
    });
    appsGrid.querySelectorAll("[data-dl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = apps.find((a) => a.id === btn.getAttribute("data-dl"));
        if (target) handleDownload(target);
      });
    });
  }

  // Modal Logic
  const modalBackdrop = document.getElementById("appModal");
  const modalContent = document.getElementById("modalContent");

  function openAppModal(appId) {
    const app = apps.find((a) => a.id === appId);
    if (!app || !modalBackdrop || !modalContent) return;

    const shots = normalizeScreenshots(app);
    const mediaAll = buildMediaGalleryList(app);
    const hasBanner = Boolean(app.bannerUrl);
    const shotOffset = hasBanner ? 1 : 0;

    const storeLabels = {
      samsung: "Samsung Galaxy Store",
      xiaomi: "Xiaomi GetApps",
      huawei: "Huawei AppGallery",
      uptodown: "Uptodown",
      apkpure: "APKPure",
      playStore: "Google Play"
    };

    const storeButtons = Object.entries(app.stores || {})
      .filter(([, url]) => url && url.trim().length > 0)
      .map(
        ([key, url]) =>
          `<a class="btn btn-secondary btn-sm" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(storeLabels[key] || key)}</a>`
      )
      .join("");

    const featuresHtml = (app.features || [])
      .map((f) => `<li><span class="feature-check">✓</span><span>${escapeHtml(f)}</span></li>`)
      .join("");

    const changelogHtml = (app.changelog || [])
      .map(
        (c) => `
      <div class="changelog-item">
        <strong>v${escapeHtml(c.version)}</strong>
        <span style="font-size:0.8rem;color:var(--text-muted);margin-left:8px;">${escapeHtml(c.date)}</span>
        <ul>${(c.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>
      </div>
    `
      )
      .join("");

    const bannerBlock = hasBanner
      ? `<div class="modal-banner" id="modalBannerBtn"><img src="${escapeHtml(app.bannerUrl)}" alt="${escapeHtml(app.name)} tanıtım görseli" /></div>`
      : "";

    const screenshotsHtml = shots.length
      ? `
      <div class="modal-section">
        <h4>Ekran Görüntüleri (${shots.length})</h4>
        <div class="screenshots-strip">
          ${shots
            .map(
              (s, idx) => `
            <button type="button" class="shot-thumb" data-modal-shot="${idx + shotOffset}" aria-label="${escapeHtml(s.caption)}">
              <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}" loading="lazy" />
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : "";

    modalContent.innerHTML = `
      <div class="modal-header">
        <div class="modal-app-head">
          ${renderAppIcon(app)}
          <div>
            <div class="app-meta-row" style="margin-bottom:4px;">
              <span class="pill pill-blue">${escapeHtml(app.category)}</span>
              <span class="pill">v${escapeHtml(app.version)}</span>
            </div>
            <h3 style="font-size:1.38rem;font-weight:800;">${escapeHtml(app.name)}</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);">${escapeHtml(app.shortTagline)}</p>
          </div>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Kapat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      ${bannerBlock}

      <p style="font-size:0.94rem;color:var(--text-muted);">${escapeHtml(app.description)}</p>

      <div class="specs-grid">
        <div class="spec-box"><span>Sürüm</span><strong>v${escapeHtml(app.version)}</strong></div>
        <div class="spec-box"><span>Dosya Boyutu</span><strong>${escapeHtml(app.size)}</strong></div>
        <div class="spec-box"><span>Gereksinim</span><strong>${escapeHtml(app.minAndroid)}</strong></div>
        <div class="spec-box"><span>Güncelleme</span><strong>${escapeHtml(app.updatedAt)}</strong></div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-primary" id="modalDownloadBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          ${escapeHtml(app.name)}.apk İndir
        </button>
        <button class="btn btn-secondary" id="modalShareBtn">Bağlantıyı Kopyala</button>
      </div>

      ${storeButtons ? `<div class="store-badges">${storeButtons}</div>` : ""}

      ${screenshotsHtml}

      <div class="modal-section">
        <h4>Öne Çıkan Özellikler</h4>
        <ul class="feature-list">${featuresHtml}</ul>
      </div>

      <div class="modal-section">
        <h4>Sürüm Notları</h4>
        ${changelogHtml}
      </div>

      <div class="modal-section">
        <h4>Yasal Bilgiler ve Hesap Yönetimi</h4>
        <div class="legal-links-row">
          <a class="btn btn-secondary btn-sm" href="legal.html?app=${encodeURIComponent(app.id)}&doc=privacy">Gizlilik Politikası</a>
          <a class="btn btn-secondary btn-sm" href="legal.html?app=${encodeURIComponent(app.id)}&doc=terms">Kullanım Koşulları</a>
          <a class="btn btn-secondary btn-sm" href="legal.html?app=${encodeURIComponent(app.id)}&doc=delete">Hesap Silme Rehberi</a>
        </div>
      </div>
    `;

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("app", app.id);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}

    document.getElementById("closeModalBtn").addEventListener("click", closeAppModal);
    document.getElementById("modalDownloadBtn").addEventListener("click", () => handleDownload(app));
    document.getElementById("modalShareBtn").addEventListener("click", async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const ta = document.createElement("textarea");
          ta.value = shareUrl;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast(`${app.name} sayfa bağlantısı kopyalandı!`);
      } catch (_) {
        showToast("Bağlantı kopyalanamadı.");
      }
    });

    const mBanner = document.getElementById("modalBannerBtn");
    if (mBanner) {
      mBanner.addEventListener("click", () => openLightbox(mediaAll, 0));
    }
    modalContent.querySelectorAll("[data-modal-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(mediaAll, Number(btn.getAttribute("data-modal-shot")));
      });
    });
  }

  function closeAppModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    if (!lightbox || !lightbox.classList.contains("open")) {
      document.body.style.overflow = "";
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("app");
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeAppModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (e.key === "Escape") closeAppModal();
  });

  function renderAll() {
    const appCountEl = document.getElementById("statAppCount");
    if (appCountEl) appCountEl.textContent = `${apps.length} Uygulama`;
    renderFeatured();
    renderFilters();
    renderAppsGrid();
  }

  // Önce yedek veriyi anında çiz, ardından Supabase verisi varsa güncelle
  async function init() {
    renderAll();

    const remoteApps = await loadAppsFromSupabase();
    if (remoteApps && remoteApps.length > 0) {
      apps = remoteApps;
      renderAll();
    }

    const params = new URLSearchParams(window.location.search);
    const requestedApp = params.get("app");
    if (requestedApp) {
      openAppModal(requestedApp);
    }
  }

  init();
})();