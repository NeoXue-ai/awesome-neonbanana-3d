import type { Lang, SceneSpec, StageMode } from '../types';
import { COPY } from './i18n';
import { Stage3D } from './Stage3D';
import { generateStandaloneHtml, imageUrlToDataUrl, triggerTextDownload } from '../core/exporter';

export class InspectorModal {
  private overlay: HTMLDivElement | null = null;
  private stage: Stage3D | null = null;
  private autoScrubRaf: number | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;

  public open(scene: SceneSpec, lang: Lang, initialMode: StageMode = 'explode'): void {
    this.close();
    const t = COPY[lang];

    const overlay = document.createElement('div');
    overlay.className = 'nb-modal-backdrop';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', lang === 'zh' ? scene.titleZh || scene.title : scene.title);

    const dialog = document.createElement('div');
    dialog.className = 'nb-modal nb-inspector-modal';
    dialog.style.setProperty('--scene-accent', scene.accent);
    dialog.style.setProperty('--scene-glow', scene.ambientGlow);

    const titleText = lang === 'zh' ? scene.titleZh || scene.title : scene.title;
    const subTitle = lang === 'zh' ? scene.title : scene.titleZh || scene.category;

    dialog.innerHTML = `
      <header class="nb-modal-header">
        <div class="nb-modal-title-group">
          <span class="nb-pill-cat">${scene.category}</span>
          <h2>${this.escape(titleText)}</h2>
          <span class="nb-modal-sub">${this.escape(subTitle)} · ${scene.layers.length} ${t.layersUnit}</span>
        </div>
        <button class="nb-icon-btn" type="button" data-close aria-label="Close">✕</button>
      </header>

      <div class="nb-inspector-body">
        <div class="nb-inspector-stage-col">
          <div class="nb-mode-tabs" role="tablist">
            <button type="button" class="nb-mode-tab${initialMode === 'tilt' ? ' is-active' : ''}" data-mode="tilt">${t.modeTilt}</button>
            <button type="button" class="nb-mode-tab${initialMode === 'explode' ? ' is-active' : ''}" data-mode="explode">${t.modeExplode}</button>
            <button type="button" class="nb-mode-tab${initialMode === 'reel' ? ' is-active' : ''}" data-mode="reel">${t.modeReel}</button>
            <button type="button" class="nb-mode-tab${initialMode === 'scroll' ? ' is-active' : ''}" data-mode="scroll">${t.modeScroll}</button>
          </div>

          <div class="nb-inspector-canvas-shell" data-stage-shell>
            <div class="nb-scroll-theatre is-hidden" data-scroll-theatre>
              <div class="nb-scroll-spacer">
                <div class="nb-scroll-sticky" data-scroll-sticky></div>
              </div>
            </div>
            <div class="nb-stage-host" data-stage-host></div>
          </div>

          <div class="nb-stage-controls">
            <label class="nb-slider-field" data-spread-wrap>
              <span>${t.spreadLabel}</span>
              <input type="range" min="25" max="125" value="${scene.explodeSpread}" data-spread-input />
              <code data-spread-val>${scene.explodeSpread}px</code>
            </label>
            <label class="nb-slider-field is-hidden" data-tilt-wrap>
              <span>${t.tiltLabel}</span>
              <input type="range" min="4" max="28" value="${scene.maxTilt}" data-tilt-input />
              <code data-tilt-val>${scene.maxTilt}°</code>
            </label>
            <div class="nb-scroll-bar is-hidden" data-scroll-controls>
              <span class="nb-hint-inline">${t.scrollHint}</span>
              <button type="button" class="nb-chip-btn" data-auto-scrub>${t.autoScrub}</button>
            </div>
            <button type="button" class="nb-chip-btn" data-gyro-btn>${t.gyroEnable}</button>
          </div>
        </div>

        <aside class="nb-inspector-side">
          <section class="nb-side-block">
            <div class="nb-side-head">
              <h3>${t.layersHeading}</h3>
            </div>
            <div class="nb-anatomy-list" data-anatomy-list></div>
          </section>

          <section class="nb-side-block">
            <div class="nb-side-head">
              <h3>${t.promptHeading}</h3>
              <button type="button" class="nb-mini-btn" data-copy-prompt>${t.copyBtn}</button>
            </div>
            <p class="nb-prompt-box">${this.escape(scene.prompt)}</p>
            ${scene.decompositionNotes ? `<p class="nb-notes-text">${this.escape(scene.decompositionNotes)}</p>` : ''}
          </section>

          <div class="nb-side-actions">
            <button type="button" class="nb-btn-primary nb-full-btn" data-export-html>${t.exportHtmlBtn}</button>
          </div>
        </aside>
      </div>
    `;

    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    document.body.classList.add('nb-no-scroll');
    this.overlay = overlay;

    // Mount Stage3D
    const stageHost = dialog.querySelector('[data-stage-host]') as HTMLDivElement;
    const scrollTheatre = dialog.querySelector('[data-scroll-theatre]') as HTMLDivElement;
    const scrollSticky = dialog.querySelector('[data-scroll-sticky]') as HTMLDivElement;

    const stage = new Stage3D({
      scene,
      lang,
      mode: initialMode,
      interactive: true,
      ambientBreathing: true,
      showLayerTags: true,
    });
    this.stage = stage;
    stageHost.appendChild(stage.el);

    // Populate Layer Anatomy List
    const anatomyList = dialog.querySelector('[data-anatomy-list]') as HTMLDivElement;
    scene.layers.forEach((layer, idx) => {
      const row = document.createElement('div');
      row.className = 'nb-anatomy-row';
      const label = lang === 'zh' ? layer.labelZh || layer.label : layer.label;
      row.innerHTML = `
        <div class="nb-anatomy-thumb"><img src="${layer.src}" alt="${this.escape(label)}" /></div>
        <div class="nb-anatomy-info">
          <div class="nb-anatomy-name"><span class="nb-mono-tag">L${idx}</span> ${this.escape(label)}</div>
          <div class="nb-anatomy-meta">Z: ${layer.depth >= 0 ? '+' : ''}${layer.depth}px · scale ${layer.scale} · ${layer.blendMode}</div>
        </div>
        <button type="button" class="nb-eye-btn is-visible" aria-label="Toggle layer ${idx}" data-eye="${idx}">👁</button>
      `;

      row.addEventListener('pointerenter', () => stage.setSpotlight(idx));
      row.addEventListener('pointerleave', () => stage.setSpotlight(null));

      const eyeBtn = row.querySelector('[data-eye]') as HTMLButtonElement;
      let visible = true;
      eyeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        visible = !visible;
        eyeBtn.classList.toggle('is-visible', visible);
        eyeBtn.classList.toggle('is-off', !visible);
        row.classList.toggle('is-muted', !visible);
        stage.setLayerVisibility(idx, visible);
      });

      anatomyList.appendChild(row);
    });

    // Mode Switching
    const spreadWrap = dialog.querySelector('[data-spread-wrap]') as HTMLElement;
    const tiltWrap = dialog.querySelector('[data-tilt-wrap]') as HTMLElement;
    const scrollControls = dialog.querySelector('[data-scroll-controls]') as HTMLElement;
    const tabs = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-mode]'));

    const applyModeUi = (mode: StageMode) => {
      this.stopAutoScrub();
      tabs.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.mode === mode));
      spreadWrap.classList.toggle('is-hidden', mode !== 'explode');
      tiltWrap.classList.toggle('is-hidden', mode !== 'tilt');
      scrollControls.classList.toggle('is-hidden', mode !== 'scroll');

      if (mode === 'scroll') {
        scrollTheatre.classList.remove('is-hidden');
        stageHost.classList.add('is-hidden');
        scrollSticky.appendChild(stage.el);
        scrollTheatre.scrollTop = scrollTheatre.scrollHeight * 0.25;
        this.updateScrollFromContainer(scrollTheatre);
      } else {
        scrollTheatre.classList.add('is-hidden');
        stageHost.classList.remove('is-hidden');
        stageHost.appendChild(stage.el);
      }
      stage.setMode(mode);
    };

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyModeUi((btn.dataset.mode as StageMode) || 'tilt');
      });
    });

    scrollTheatre.addEventListener('scroll', () => this.updateScrollFromContainer(scrollTheatre));

    const autoScrubBtn = dialog.querySelector('[data-auto-scrub]') as HTMLButtonElement;
    autoScrubBtn.addEventListener('click', () => {
      if (this.autoScrubRaf !== null) {
        this.stopAutoScrub();
        autoScrubBtn.classList.remove('is-active');
        return;
      }
      autoScrubBtn.classList.add('is-active');
      const start = performance.now();
      const maxScroll = Math.max(1, scrollTheatre.scrollHeight - scrollTheatre.clientHeight);
      const step = (now: number) => {
        const phase = (Math.sin((now - start) * 0.0016) + 1) * 0.5;
        scrollTheatre.scrollTop = phase * maxScroll;
        this.updateScrollFromContainer(scrollTheatre);
        this.autoScrubRaf = requestAnimationFrame(step);
      };
      this.autoScrubRaf = requestAnimationFrame(step);
    });

    // Sliders
    const spreadInput = dialog.querySelector('[data-spread-input]') as HTMLInputElement;
    const spreadVal = dialog.querySelector('[data-spread-val]') as HTMLElement;
    spreadInput.addEventListener('input', () => {
      const v = Number(spreadInput.value);
      spreadVal.textContent = `${v}px`;
      stage.setExplodeSpread(v);
    });

    const tiltInput = dialog.querySelector('[data-tilt-input]') as HTMLInputElement;
    const tiltVal = dialog.querySelector('[data-tilt-val]') as HTMLElement;
    tiltInput.addEventListener('input', () => {
      const v = Number(tiltInput.value);
      tiltVal.textContent = `${v}°`;
      stage.setMaxTilt(v);
    });

    // Gyroscope button
    const gyroBtn = dialog.querySelector('[data-gyro-btn]') as HTMLButtonElement;
    gyroBtn.addEventListener('click', async () => {
      const ok = await stage.enableGyroscope();
      if (ok) {
        gyroBtn.textContent = t.gyroActive;
        gyroBtn.classList.add('is-active');
      }
    });

    // Copy Prompt
    const copyBtn = dialog.querySelector('[data-copy-prompt]') as HTMLButtonElement;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(scene.prompt);
        copyBtn.textContent = t.copiedBtn;
        setTimeout(() => {
          copyBtn.textContent = t.copyBtn;
        }, 1600);
      } catch {
        // Fallback ignored
      }
    });

    // Export Standalone 3D HTML
    const exportBtn = dialog.querySelector('[data-export-html]') as HTMLButtonElement;
    exportBtn.addEventListener('click', async () => {
      exportBtn.disabled = true;
      exportBtn.textContent = t.exportingBtn;
      try {
        const inlinedLayers = await Promise.all(
          scene.layers.map(async (layer) => ({
            label: lang === 'zh' ? layer.labelZh || layer.label : layer.label,
            src: await imageUrlToDataUrl(layer.src || `./scenes/${scene.id}/${layer.file}`),
            depth: layer.depth,
            scale: layer.scale,
            opacity: layer.opacity,
            blendMode: layer.blendMode,
          })),
        );
        const html = generateStandaloneHtml({
          title: titleText,
          aspectRatio: scene.aspectRatio,
          accent: scene.accent,
          maxTilt: Number(tiltInput.value),
          explodeSpread: Number(spreadInput.value),
          perspective: scene.perspective,
          layers: inlinedLayers,
        });
        triggerTextDownload(`${scene.id}-3d.html`, html);
      } finally {
        exportBtn.disabled = false;
        exportBtn.textContent = t.exportHtmlBtn;
      }
    });

    // Initialize mode UI
    applyModeUi(initialMode);

    // Close wiring
    dialog.querySelector('[data-close]')?.addEventListener('click', () => this.close());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });
    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') this.close();
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  private updateScrollFromContainer(container: HTMLDivElement): void {
    if (!this.stage) return;
    const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
    const normalized = (container.scrollTop / maxScroll) * 2 - 1;
    this.stage.setScrollProgress(normalized);
  }

  private stopAutoScrub(): void {
    if (this.autoScrubRaf !== null) {
      cancelAnimationFrame(this.autoScrubRaf);
      this.autoScrubRaf = null;
    }
  }

  public close(): void {
    this.stopAutoScrub();
    if (this.stage) {
      this.stage.destroy();
      this.stage = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    document.body.classList.remove('nb-no-scroll');
  }

  private escape(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
