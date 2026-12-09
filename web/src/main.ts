import './styles/main.css';
import type { AwesomeResources, Lang, SceneSpec } from './types';
import { loadGalleryData } from './core/data';
import { COPY } from './components/i18n';
import { Stage3D } from './components/Stage3D';
import { InspectorModal } from './components/InspectorModal';
import { StudioModal } from './components/StudioModal';

class AwesomeNanoBananaApp {
  private root: HTMLElement;
  private scenes: SceneSpec[] = [];
  private resources: AwesomeResources | null = null;
  private lang: Lang = this.detectInitialLang();
  private activeHeroIndex = 0;
  private heroMode: 'tilt' | 'explode' | 'reel' = 'reel';
  private activeCategory = 'all';

  private heroStage: Stage3D | null = null;
  private cardStages: Stage3D[] = [];
  private inspector = new InspectorModal();
  private studio = new StudioModal();

  constructor(root: HTMLElement) {
    this.root = root;
  }

  private detectInitialLang(): Lang {
    try {
      const paramLang = new URLSearchParams(window.location.search).get('lang');
      if (paramLang === 'en' || paramLang === 'zh') return paramLang;
      const saved = localStorage.getItem('nb3d_lang');
      if (saved === 'en' || saved === 'zh') return saved;
      if (navigator.language.toLowerCase().startsWith('zh')) return 'zh';
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  }

  private setLang(lang: Lang): void {
    this.lang = lang;
    try {
      localStorage.setItem('nb3d_lang', lang);
    } catch {
      // Ignore
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    this.render();
  }

  public async init(): Promise<void> {
    this.root.innerHTML = `<div class="nb-boot">Loading 3D Exhibition…</div>`;
    try {
      const data = await loadGalleryData();
      this.scenes = data.scenes;
      this.resources = data.resources;

      const params = new URLSearchParams(window.location.search);
      const sceneParam = params.get('scene');
      if (sceneParam) {
        const idx = this.scenes.findIndex((s) => s.id === sceneParam);
        if (idx >= 0) this.activeHeroIndex = idx;
      }
      if (params.get('explode') === '1') {
        this.heroMode = 'explode';
      } else if (params.get('tilt') === '1') {
        this.heroMode = 'tilt';
      }

      document.documentElement.lang = this.lang === 'zh' ? 'zh-CN' : 'en';
      this.render();

      if (params.get('studio') === '1' && this.scenes[this.activeHeroIndex]) {
        this.studio.open(this.scenes[this.activeHeroIndex], this.lang);
      }
    } catch (err) {
      this.root.innerHTML = `<div class="nb-boot nb-boot-err">Failed to load gallery manifest: ${this.escape(
        err instanceof Error ? err.message : String(err),
      )}</div>`;
    }
  }

  private cleanupStages(): void {
    this.heroStage?.destroy();
    this.heroStage = null;
    for (const st of this.cardStages) st.destroy();
    this.cardStages = [];
  }

  private applyAmbientTheme(scene: SceneSpec): void {
    document.documentElement.style.setProperty('--scene-accent', scene.accent || '#eaff4a');
    document.documentElement.style.setProperty('--scene-glow', scene.ambientGlow || 'rgba(234, 255, 74, 0.24)');
  }

  private render(): void {
    this.cleanupStages();
    const t = COPY[this.lang];
    const heroScene = this.scenes[this.activeHeroIndex] || this.scenes[0];
    if (!heroScene || !this.resources) return;

    this.applyAmbientTheme(heroScene);

    const categories = ['all', ...Array.from(new Set(this.scenes.map((s) => s.category)))];
    const filteredScenes =
      this.activeCategory === 'all'
        ? this.scenes
        : this.scenes.filter((s) => s.category === this.activeCategory);

    const cliCommand = `GEMINI_API_KEY=your_key npm run decompose -- \\
  --slug cyber-lantern-street \\
  --title "Cyber Lantern Street" \\
  --category cyberpunk \\
  --input ./artwork.png \\
  --l3 "foreground cyberpunk samurai" \\
  --l2 "wet bridge railing" \\
  --l1 "neon canal storefronts"`;

    this.root.innerHTML = `
      <div class="nb-ambient-bg" aria-hidden="true"></div>
      <div class="nb-grid-overlay" aria-hidden="true"></div>

      <header class="nb-nav">
        <div class="nb-container nb-nav-inner">
          <a class="nb-brand" href="#top">
            <span class="nb-brand-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" rx="16" fill="#11131a" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
                <path d="M16 44C28 49 46 39 50 18C52 26 48 48 26 52C18 53 13 48 16 44Z" fill="#eaff4a"/>
                <path d="M13 24L32 14L51 24L32 34Z" stroke="#38bdf8" stroke-width="2.5" opacity="0.8"/>
              </svg>
            </span>
            <span class="nb-brand-text">awesome-neonbanana-<strong>3d</strong></span>
          </a>

          <nav class="nb-nav-links" aria-label="Primary">
            <a href="#gallery">${t.navGallery}</a>
            <button type="button" class="nb-nav-link-btn" data-open-studio>${t.navStudio}</button>
            <a href="#awesome">${t.navAwesome}</a>
          </nav>

          <div class="nb-nav-actions">
            <button type="button" class="nb-lang-btn" data-toggle-lang aria-label="Switch language">
              <span class="${this.lang === 'en' ? 'is-on' : ''}">EN</span>
              <span class="nb-sep">/</span>
              <span class="${this.lang === 'zh' ? 'is-on' : ''}">中文</span>
            </button>
            <a
              class="nb-star-btn"
              href="https://github.com/NeoXue-ai/awesome-neonbanana-3d"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="nb-star-icon" aria-hidden="true">★</span>
              <span>${t.navStar}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <!-- HERO EXHIBITION STAGE -->
        <section class="nb-hero">
          <div class="nb-container nb-hero-grid">
            <div class="nb-hero-copy">
              <div class="nb-eyebrow-pill">
                <span class="nb-dot"></span>
                <span>${t.heroBadge}</span>
              </div>

              <h1 class="nb-hero-title">
                ${t.heroTitleA}<span class="nb-accent-text">${t.heroTitleHighlight}</span>${t.heroTitleB}
              </h1>

              <p class="nb-hero-sub">${t.heroSubtitle}</p>

              <div class="nb-hero-ctas">
                <button type="button" class="nb-btn-primary" data-hero-explode>
                  <span class="nb-btn-glyph" aria-hidden="true">${this.heroMode === 'explode' ? '▣' : '❖'}</span>
                  <span>${this.heroMode === 'explode' ? t.ctaAssemble : t.ctaExplode}</span>
                </button>
                <button type="button" class="nb-btn-secondary${this.heroMode === 'reel' ? ' is-reel-on' : ''}" data-hero-reel>
                  <span>▶ ${t.ctaReel}</span>
                </button>
                <button type="button" class="nb-btn-secondary" data-open-studio>
                  <span>${t.ctaStudio}</span>
                </button>
                <button type="button" class="nb-btn-ghost" data-hero-inspect>
                  <span>${t.ctaInspect} →</span>
                </button>
              </div>

              <div class="nb-hero-switcher" role="group" aria-label="Featured scenes">
                ${this.scenes
                  .slice(0, 6)
                  .map((s, idx) => {
                    const label = this.lang === 'zh' ? s.titleZh || s.title : s.title;
                    return `
                      <button
                        type="button"
                        class="nb-switch-pill${idx === this.activeHeroIndex ? ' is-active' : ''}"
                        data-hero-pick="${idx}"
                        style="--pill-accent:${s.accent}"
                      >
                        <img src="./scenes/${encodeURIComponent(s.id)}/preview.png" alt="" />
                        <span>${this.escape(label)}</span>
                      </button>
                    `;
                  })
                  .join('')}
                ${
                  this.scenes.length > 6
                    ? `<a href="#gallery" class="nb-switch-pill" style="--pill-accent:#e5ff00"><span>+${this.scenes.length - 6} ${this.lang === 'zh' ? '全部作品 ↓' : 'more ↓'}</span></a>`
                    : ''
                }
              </div>
            </div>

            <div class="nb-hero-stage-col">
              <div class="nb-hero-frame">
                <div class="nb-hero-stage-host" data-hero-stage-host></div>
                <div class="nb-hero-caption">
                  <span class="nb-mono-pill">${this.escape(this.lang === 'zh' ? heroScene.titleZh || heroScene.title : heroScene.title)}</span>
                  <span class="nb-caption-hint" data-hero-hint>${this.heroMode === 'explode' ? t.heroHintExplode : this.heroMode === 'reel' ? t.heroHintReel : t.heroHintTilt}</span>
                </div>
              </div>

              <div class="nb-layer-strip-wrap">
                <div class="nb-layer-strip-label">${t.layerStripHint}</div>
                <div class="nb-layer-strip" data-hero-layer-strip>
                  ${heroScene.layers
                    .map((layer, idx) => {
                      const label = this.lang === 'zh' ? layer.labelZh || layer.label : layer.label;
                      return `
                        <button type="button" class="nb-slice-chip" data-slice-idx="${idx}">
                          <img src="${layer.src}" alt="${this.escape(label)}" />
                          <span class="nb-slice-meta">
                            <strong>L${idx}</strong>
                            <small>${layer.depth >= 0 ? '+' : ''}${layer.depth}px</small>
                          </span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- INTERACTIVE 3D GALLERY WALL -->
        <section class="nb-section" id="gallery">
          <div class="nb-container">
            <div class="nb-section-head">
              <div>
                <p class="nb-eyebrow">${t.galleryEyebrow}</p>
                <h2 class="nb-section-title">${t.galleryTitle}</h2>
                <p class="nb-section-sub">${t.gallerySub}</p>
              </div>
              <div class="nb-filter-row" role="group" aria-label="Filter by category">
                ${categories
                  .map(
                    (cat) => `
                    <button
                      type="button"
                      class="nb-filter-chip${cat === this.activeCategory ? ' is-active' : ''}"
                      data-filter-cat="${cat}"
                    >
                      ${cat === 'all' ? t.catAll : cat}
                    </button>
                  `,
                  )
                  .join('')}
              </div>
            </div>

            <div class="nb-gallery-grid" data-gallery-grid>
              ${filteredScenes
                .map((scene) => {
                  const title = this.lang === 'zh' ? scene.titleZh || scene.title : scene.title;
                  const sub = this.lang === 'zh' ? scene.title : scene.titleZh || scene.category;
                  return `
                    <article class="nb-gallery-card" data-card-id="${scene.id}" style="--card-accent:${scene.accent}">
                      <div class="nb-card-stage-slot" data-card-slot="${scene.id}"></div>
                      <div class="nb-card-footer">
                        <div class="nb-card-info">
                          <div class="nb-card-badges">
                            <span class="nb-pill-cat">${scene.category}</span>
                            <span class="nb-mono-count">${scene.layers.length} ${t.layersUnit}</span>
                          </div>
                          <h3>${this.escape(title)}</h3>
                          <p>${this.escape(sub)}</p>
                        </div>
                        <div class="nb-card-actions">
                          <button type="button" class="nb-card-btn" data-open-inspector="${scene.id}" data-open-mode="explode">
                            ❖ ${t.modeExplode}
                          </button>
                          <button type="button" class="nb-card-btn nb-card-btn-ghost" data-open-inspector="${scene.id}" data-open-mode="reel">
                            ▶ ${t.modeReel}
                          </button>
                        </div>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>

        <!-- HOW IT WORKS STRIP -->
        <section class="nb-section nb-how-section">
          <div class="nb-container">
            <p class="nb-eyebrow">${t.howEyebrow}</p>
            <h2 class="nb-section-title">${t.howTitle}</h2>
            <div class="nb-how-grid">
              <div class="nb-how-card">
                <span class="nb-step-num">01</span>
                <h3>${t.step1Title}</h3>
                <p>${t.step1Desc}</p>
              </div>
              <div class="nb-how-card">
                <span class="nb-step-num">02</span>
                <h3>${t.step2Title}</h3>
                <p>${t.step2Desc}</p>
              </div>
              <div class="nb-how-card">
                <span class="nb-step-num">03</span>
                <h3>${t.step3Title}</h3>
                <p>${t.step3Desc}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- AWESOME RESOURCES & PROMPT BLUEPRINTS -->
        <section class="nb-section" id="awesome">
          <div class="nb-container">
            <div class="nb-section-head">
              <div>
                <p class="nb-eyebrow">${t.resourcesEyebrow}</p>
                <h2 class="nb-section-title">${t.resourcesTitle}</h2>
                <p class="nb-section-sub">${t.resourcesSub}</p>
              </div>
            </div>

            <div class="nb-resource-groups">
              ${this.resources.categories
                .map((cat) => {
                  const catTitle = this.lang === 'zh' ? cat.titleZh : cat.title;
                  return `
                    <div class="nb-resource-group">
                      <h3 class="nb-resource-group-title">${this.escape(catTitle)}</h3>
                      <div class="nb-resource-cards">
                        ${cat.items
                          .map((item) => {
                            const desc = this.lang === 'zh' ? item.descriptionZh : item.description;
                            return `
                              <a class="nb-resource-card" href="${this.escape(item.url)}" target="_blank" rel="noopener noreferrer">
                                <div class="nb-resource-top">
                                  <strong>${this.escape(item.name)}</strong>
                                  <span class="nb-res-tag">${this.escape(item.tag)}</span>
                                </div>
                                <p>${this.escape(desc)}</p>
                                <span class="nb-res-arrow">↗</span>
                              </a>
                            `;
                          })
                          .join('')}
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div class="nb-prompts-section">
              <h3 class="nb-resource-group-title">${t.promptsTitle}</h3>
              <div class="nb-prompts-grid">
                ${this.resources.promptRecipes
                  .map((recipe, idx) => {
                    const rTitle = this.lang === 'zh' ? recipe.titleZh : recipe.title;
                    return `
                      <div class="nb-recipe-card">
                        <div class="nb-recipe-head">
                          <div>
                            <span class="nb-res-tag">${this.escape(recipe.badge)}</span>
                            <h4>${this.escape(rTitle)}</h4>
                          </div>
                          <button type="button" class="nb-mini-btn" data-copy-recipe="${idx}">${t.copyBtn}</button>
                        </div>
                        <p class="nb-recipe-prompt">${this.escape(recipe.prompt)}</p>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="nb-cli-box">
              <div class="nb-cli-head">
                <span class="nb-cli-title">${t.cliTitle}</span>
                <button type="button" class="nb-mini-btn" data-copy-cli>${t.copyBtn}</button>
              </div>
              <pre><code>${this.escape(cliCommand)}</code></pre>
            </div>
          </div>
        </section>
      </main>

      <footer class="nb-footer">
        <div class="nb-container nb-footer-inner">
          <div>
            <strong>🍌 awesome-neonbanana-3d</strong>
            <p>${t.footerTagline}</p>
          </div>
          <div class="nb-footer-links">
            <button type="button" class="nb-chip-btn" data-open-studio>${t.navStudio}</button>
            <a class="nb-chip-btn" href="https://github.com/NeoXue-ai/awesome-neonbanana-3d/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">${t.footerPr}</a>
          </div>
        </div>
      </footer>
    `;

    // Mount Hero 3D Stage
    const heroHost = this.root.querySelector('[data-hero-stage-host]') as HTMLDivElement;
    this.heroStage = new Stage3D({
      scene: heroScene,
      lang: this.lang,
      mode: this.heroMode,
      interactive: true,
      ambientBreathing: true,
      showLayerTags: true,
    });
    heroHost.appendChild(this.heroStage.el);

    // Hero Layer Anatomy Strip Spotlight
    this.root.querySelectorAll<HTMLButtonElement>('[data-slice-idx]').forEach((btn) => {
      const idx = Number(btn.dataset.sliceIdx);
      btn.addEventListener('pointerenter', () => {
        this.heroStage?.setSpotlight(idx);
        btn.classList.add('is-active');
      });
      btn.addEventListener('pointerleave', () => {
        this.heroStage?.setSpotlight(null);
        btn.classList.remove('is-active');
      });
      btn.addEventListener('click', () => {
        if (this.heroMode !== 'explode') {
          this.heroMode = 'explode';
          this.heroStage?.setMode('explode');
          this.updateHeroModeButtons();
        }
        this.heroStage?.setSpotlight(idx);
      });
    });

    // Hero Explode Toggle
    this.root.querySelector('[data-hero-explode]')?.addEventListener('click', () => {
      this.heroMode = this.heroMode === 'explode' ? 'tilt' : 'explode';
      this.heroStage?.setMode(this.heroMode);
      this.updateHeroModeButtons();
    });

    // Hero 2.5D Cinema Reel Toggle
    this.root.querySelector('[data-hero-reel]')?.addEventListener('click', () => {
      this.heroMode = this.heroMode === 'reel' ? 'tilt' : 'reel';
      this.heroStage?.setMode(this.heroMode);
      this.updateHeroModeButtons();
    });

    // Hero Full Inspector
    this.root.querySelector('[data-hero-inspect]')?.addEventListener('click', () => {
      this.inspector.open(heroScene, this.lang, this.heroMode);
    });

    // Hero Scene Switcher
    this.root.querySelectorAll<HTMLButtonElement>('[data-hero-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.heroPick);
        if (idx === this.activeHeroIndex) return;
        this.activeHeroIndex = idx;
        this.render();
      });
    });

    // Mount Gallery 3D Cards
    filteredScenes.forEach((scene) => {
      const slot = this.root.querySelector(`[data-card-slot="${scene.id}"]`) as HTMLDivElement | null;
      if (!slot) return;
      const cardStage = new Stage3D({
        scene,
        lang: this.lang,
        mode: 'tilt',
        interactive: true,
        ambientBreathing: false,
        compactCard: true,
        showLayerTags: false,
      });
      this.cardStages.push(cardStage);
      slot.appendChild(cardStage.el);
      slot.addEventListener('click', () => {
        this.inspector.open(scene, this.lang, 'explode');
      });
    });

    // Card action buttons
    this.root.querySelectorAll<HTMLButtonElement>('[data-open-inspector]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.openInspector;
        const mode = (btn.dataset.openMode as 'tilt' | 'explode' | 'reel' | 'scroll') || 'explode';
        const scene = this.scenes.find((s) => s.id === id);
        if (scene) this.inspector.open(scene, this.lang, mode);
      });
    });

    // Category filter buttons
    this.root.querySelectorAll<HTMLButtonElement>('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeCategory = btn.dataset.filterCat || 'all';
        this.render();
      });
    });

    // Open DIY Studio triggers
    this.root.querySelectorAll<HTMLElement>('[data-open-studio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.studio.open(heroScene, this.lang);
      });
    });

    // Language switcher
    this.root.querySelector('[data-toggle-lang]')?.addEventListener('click', () => {
      this.setLang(this.lang === 'en' ? 'zh' : 'en');
    });

    // Copy recipe buttons
    this.root.querySelectorAll<HTMLButtonElement>('[data-copy-recipe]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.copyRecipe);
        const prompt = this.resources?.promptRecipes[idx]?.prompt;
        if (!prompt) return;
        await this.copyWithFeedback(prompt, btn, t.copyBtn, t.copiedBtn);
      });
    });

    // Copy CLI button
    const cliBtn = this.root.querySelector('[data-copy-cli]') as HTMLButtonElement | null;
    if (cliBtn) {
      cliBtn.addEventListener('click', async () => {
        await this.copyWithFeedback(cliCommand, cliBtn, t.copyBtn, t.copiedBtn);
      });
    }
  }

  private updateHeroModeButtons(): void {
    const t = COPY[this.lang];
    const expBtn = this.root.querySelector('[data-hero-explode]');
    const reelBtn = this.root.querySelector('[data-hero-reel]');
    const hint = this.root.querySelector('[data-hero-hint]');
    if (expBtn) {
      expBtn.innerHTML = `<span class="nb-btn-glyph" aria-hidden="true">${this.heroMode === 'explode' ? '▣' : '❖'}</span><span>${
        this.heroMode === 'explode' ? t.ctaAssemble : t.ctaExplode
      }</span>`;
    }
    if (reelBtn) {
      reelBtn.classList.toggle('is-reel-on', this.heroMode === 'reel');
    }
    if (hint) {
      hint.textContent =
        this.heroMode === 'explode'
          ? t.heroHintExplode
          : this.heroMode === 'reel'
            ? t.heroHintReel
            : t.heroHintTilt;
    }
  }

  private async copyWithFeedback(
    text: string,
    btn: HTMLButtonElement,
    idleLabel: string,
    doneLabel: string,
  ): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = doneLabel;
      setTimeout(() => {
        btn.textContent = idleLabel;
      }, 1500);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  private escape(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

const appRoot = document.getElementById('app');
if (appRoot) {
  const app = new AwesomeNanoBananaApp(appRoot);
  app.init();
}
