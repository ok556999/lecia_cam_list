import type { CameraProduct } from '../data/cameras/types';

let activeDocClickHandler: ((e: MouseEvent) => void) | null = null;

export function renderModelSelector(
  container: HTMLElement,
  cameras: readonly CameraProduct[],
  activeId: string,
  onSelect: (cameraId: string) => void
): void {
  const activeCam = cameras.find((c) => c.id === activeId) ?? cameras[0];

  const brandBadge = document.getElementById('active-brand-model');
  if (brandBadge) {
    brandBadge.textContent = activeCam.name;
  }

  container.innerHTML = `
    <button
      type="button"
      class="switcher-trigger"
      id="switcher-trigger"
      aria-haspopup="listbox"
      aria-expanded="false"
      title="切換 Leica 相機型號"
    >
      <span class="switcher-dot" style="background:${activeCam.accentColor}"></span>
      <span class="switcher-text">選擇相機：<strong>${activeCam.name}</strong></span>
      <span class="switcher-chevron" aria-hidden="true">▾</span>
    </button>
    <div class="switcher-menu" id="switcher-menu" role="listbox" aria-label="選擇 Leica 相機">
      <div class="switcher-menu-header">LEICA Q3 COLLECTION (${cameras.length})</div>
      ${cameras
        .map(
          (cam) => `
        <button
          type="button"
          class="switcher-option ${cam.id === activeId ? 'is-active' : ''}"
          role="option"
          aria-selected="${cam.id === activeId ? 'true' : 'false'}"
          data-camera-id="${cam.id}"
        >
          <span class="switcher-dot" style="background:${cam.accentColor}"></span>
          <span class="switcher-option-info">
            <span class="switcher-option-name">${cam.name}</span>
            <span class="switcher-option-series">${cam.series}</span>
          </span>
          ${cam.id === activeId ? '<span class="switcher-check">✓</span>' : ''}
        </button>
      `
        )
        .join('')}
    </div>
  `;

  const trigger = container.querySelector<HTMLButtonElement>('#switcher-trigger');
  const menu = container.querySelector<HTMLElement>('#switcher-menu');

  const closeMenu = () => {
    container.classList.remove('is-open');
    trigger?.setAttribute('aria-expanded', 'false');
  };

  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = container.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });

  menu?.querySelectorAll<HTMLButtonElement>('.switcher-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cameraId;
      closeMenu();
      if (id && id !== activeId) {
        onSelect(id);
      }
    });
  });

  if (activeDocClickHandler) {
    document.removeEventListener('click', activeDocClickHandler);
  }
  activeDocClickHandler = (e: MouseEvent) => {
    if (!container.contains(e.target as Node)) {
      closeMenu();
    }
  };
  document.addEventListener('click', activeDocClickHandler);
}

export function renderCameraPage(root: HTMLElement, product: CameraProduct): void {
  document.documentElement.style.setProperty('--accent-gold', product.accentColor);
  document.title = `${product.name} — 3D 互動鑑賞 | Leica Wetzlar`;

  const resTabsHtml = product.chapters.sensor.resolutions
    .map(
      (res, idx) => `
      <button type="button" class="res-tab ${idx === 0 ? 'is-active' : ''}" data-res-index="${idx}">
        <span class="res-mp">${res.mp}</span>
        <span class="res-label">${res.label}</span>
      </button>
    `
    )
    .join('');

  const initialRes = product.chapters.sensor.resolutions[0];

  root.innerHTML = `
    <!-- Chapter 1: Hero -->
    <section class="story-section section-hero" id="chapter-hero" data-chapter="hero">
      <div class="story-card align-left hero-card">
        <span class="eyebrow">${product.hero.eyebrow}</span>
        <h1 class="hero-title">${product.name}</h1>
        <p class="hero-subtitle-lead">${product.hero.title}</p>
        <p class="section-desc">${product.hero.subtitle}</p>
        <div class="metric-strip">
          ${product.hero.metrics
            .map(
              (m) => `
            <div class="metric-item">
              <span class="metric-label">${m.label}</span>
              <strong class="metric-value">${m.value}</strong>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="hero-cta-row">
          <button type="button" class="btn-accent" data-scroll-target="chapter-optics">開始探索</button>
          <button type="button" class="btn-outline" data-scroll-target="chapter-studio">進入 360° 檢視台</button>
        </div>
      </div>
      <div class="scroll-indicator" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- Chapter 2: Optics -->
    <section class="story-section" id="chapter-optics" data-chapter="optics">
      <div class="story-card align-right">
        <span class="eyebrow">${product.chapters.optics.eyebrow}</span>
        <h2 class="section-title">${product.chapters.optics.title}</h2>
        <p class="section-desc">${product.chapters.optics.description}</p>
        <ul class="highlight-list">
          ${product.chapters.optics.highlights
            .map(
              (item) => `
            <li>
              <span class="hl-label">${item.label}</span>
              <span class="hl-value">${item.value}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    </section>

    <!-- Chapter 3: Sensor & Video -->
    <section class="story-section" id="chapter-sensor" data-chapter="sensor">
      <div class="story-card align-left">
        <span class="eyebrow">${product.chapters.sensor.eyebrow}</span>
        <h2 class="section-title">${product.chapters.sensor.title}</h2>
        <p class="section-desc">${product.chapters.sensor.description}</p>

        <div class="triple-res-box">
          <div class="triple-res-header">
            <span class="mono-tag">TRIPLE RESOLUTION TECHNOLOGY</span>
            <span class="mono-dim" id="res-dimensions">${initialRes.dimensions}</span>
          </div>
          <div class="res-tabs" id="res-tabs">
            ${resTabsHtml}
          </div>
          <p class="res-detail" id="res-detail">${initialRes.highlight}</p>
        </div>

        <ul class="highlight-list compact">
          ${product.chapters.sensor.videoSpecs
            .map(
              (item) => `
            <li>
              <span class="hl-label">${item.label}</span>
              <span class="hl-value">${item.value}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    </section>

    <!-- Chapter 4: Craftsmanship & Controls -->
    <section class="story-section" id="chapter-craft" data-chapter="craft">
      <div class="story-card align-right">
        <span class="eyebrow">${product.chapters.craft.eyebrow}</span>
        <h2 class="section-title">${product.chapters.craft.title}</h2>
        <p class="section-desc">${product.chapters.craft.description}</p>
        <ul class="highlight-list">
          ${product.chapters.craft.highlights
            .map(
              (item) => `
            <li>
              <span class="hl-label">${item.label}</span>
              <span class="hl-value">${item.value}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    </section>

    <!-- Chapter 5: 360° Interactive Studio -->
    <section class="story-section section-studio" id="chapter-studio" data-chapter="studio">
      <div class="studio-top-banner">
        <span class="eyebrow">${product.chapters.studio.eyebrow}</span>
        <h2 class="section-title">${product.chapters.studio.title}</h2>
        <p class="studio-hint">滑鼠左鍵拖曳旋轉 · 滾輪縮放 · 下方控制台調整實體機構與棚燈</p>
      </div>

      <div class="studio-dock" id="studio-dock">
        <div class="dock-group">
          <span class="dock-label">六視角定位</span>
          <div class="viewpoint-pills" id="viewpoint-pills">
            ${product.viewpoints
              .map(
                (vp) => `
              <button type="button" class="pill-btn" data-viewpoint="${vp.id}">
                ${vp.labelZh}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          product.capabilities.hasApertureControl
            ? `
        <div class="dock-group slider-group">
          <div class="slider-header">
            <span class="dock-label">光圈葉片 Aperture</span>
            <span class="mono-val" id="aperture-readout">f/${product.id.includes('28') ? '1.7' : '2.0'}</span>
          </div>
          <input type="range" id="slider-aperture" min="${product.id.includes('28') ? '1.7' : '2'}" max="16" step="0.1" value="${product.id.includes('28') ? '1.7' : '2'}" />
        </div>
        `
            : ''
        }

        ${
          product.capabilities.hasTiltingLcd
            ? `
        <div class="dock-group slider-group">
          <div class="slider-header">
            <span class="dock-label">翻轉螢幕 Tilting LCD</span>
            <span class="mono-val" id="lcd-readout">0°</span>
          </div>
          <input type="range" id="slider-lcd" min="0" max="85" step="1" value="0" />
        </div>
        `
            : ''
        }

        <div class="dock-group">
          <span class="dock-label">棚燈模式</span>
          <div class="lighting-pills" id="lighting-pills">
            <button type="button" class="pill-btn is-active" data-light="darkroom">暗房聚光</button>
            <button type="button" class="pill-btn" data-light="gallery">藝廊柔光</button>
            <button type="button" class="pill-btn" data-light="rim">輪廓邊光</button>
          </div>
        </div>

        <div class="dock-group dock-action">
          <button type="button" class="btn-accent full-width" id="btn-studio-gallery">
            開啟實機六視角原圖
          </button>
        </div>
      </div>
    </section>

    <!-- Chapter 6: Specifications -->
    <section class="story-section section-specs" id="chapter-specs" data-chapter="specs">
      <div class="specs-container">
        <div class="specs-header">
          <div>
            <span class="eyebrow">TECHNICAL SPECIFICATIONS</span>
            <h2 class="section-title">${product.name} 完整規格總覽</h2>
          </div>
          <button type="button" class="btn-outline" id="btn-specs-gallery">檢視六視角棚拍原圖</button>
        </div>

        <div class="specs-grid">
          ${product.specs
            .map(
              (spec, idx) => `
            <article class="spec-card">
              <div class="spec-card-top">
                <span class="spec-index">${String(idx + 1).padStart(2, '0')}</span>
                <span class="spec-cat">${spec.category}</span>
              </div>
              <h3 class="spec-zh">${spec.titleZh}</h3>
              <p class="spec-en">${spec.valueEn}</p>
              <p class="spec-detail">${spec.detailZh}</p>
            </article>
          `
            )
            .join('')}
        </div>

        <footer class="site-footer">
          <div class="footer-brand">
            <span class="leica-dot small"></span>
            <span>LEICA CAMERA · WETZLAR GERMANY</span>
          </div>
          <div class="footer-actions">
            <span class="footer-note">Built with Vite &amp; Three.js · Scalable Multi-Camera Architecture</span>
            <button type="button" class="btn-outline small" data-scroll-target="chapter-hero">回到頂部 ↑</button>
          </div>
        </footer>
      </div>
    </section>
  `;

  // Wire Triple Resolution interactive tabs
  const resTabs = root.querySelectorAll<HTMLButtonElement>('#res-tabs .res-tab');
  const resDimensions = root.querySelector<HTMLElement>('#res-dimensions');
  const resDetail = root.querySelector<HTMLElement>('#res-detail');
  resTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.resIndex ?? 0);
      const chosen = product.chapters.sensor.resolutions[idx];
      if (!chosen) return;
      resTabs.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (resDimensions) resDimensions.textContent = chosen.dimensions;
      if (resDetail) resDetail.textContent = chosen.highlight;
    });
  });
}
