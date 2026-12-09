import type { Lang, LayerSpec, SceneSpec } from '../types';
import { COPY } from './i18n';
import { Stage3D } from './Stage3D';
import {
  generatePrSceneJson,
  generateStandaloneHtml,
  imageUrlToDataUrl,
  triggerTextDownload,
} from '../core/exporter';

/**
 * Zero-backend Drag-and-Drop Multi-Layer 3D Studio.
 * Visitors drop 2-8 transparent PNGs straight from Nano Banana 3,
 * reorder & sculpt Z-depths interactively, then export a standalone
 * <6KB-runtime .html card or PR-ready scene.json.
 */
export class StudioModal {
  private overlay: HTMLDivElement | null = null;
  private stage: Stage3D | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private objectUrls: string[] = [];

  private state: {
    title: string;
    aspectRatio: string;
    maxTilt: number;
    explodeSpread: number;
    exploded: boolean;
    layers: LayerSpec[];
  } = {
    title: 'My Nano Banana 3D Scene',
    aspectRatio: '4/5',
    maxTilt: 16,
    explodeSpread: 68,
    exploded: false,
    layers: [],
  };

  public open(sampleScene: SceneSpec, lang: Lang): void {
    this.close();
    const t = COPY[lang];

    // Start preloaded with sample layers so user immediately sees working 3D studio
    this.state = {
      title: lang === 'zh' ? '我的多层 3D 作品' : 'My Nano Banana 3D Scene',
      aspectRatio: sampleScene.aspectRatio,
      maxTilt: sampleScene.maxTilt,
      explodeSpread: sampleScene.explodeSpread,
      exploded: true,
      layers: sampleScene.layers.map((l) => ({ ...l, visible: true })),
    };

    const overlay = document.createElement('div');
    overlay.className = 'nb-modal-backdrop';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t.studioTitle);

    const dialog = document.createElement('div');
    dialog.className = 'nb-modal nb-studio-modal';
    dialog.innerHTML = `
      <header class="nb-modal-header">
        <div class="nb-modal-title-group">
          <span class="nb-pill-cat">DIY STUDIO</span>
          <h2>${t.studioTitle}</h2>
          <span class="nb-modal-sub">${t.studioSub}</span>
        </div>
        <button class="nb-icon-btn" type="button" data-close aria-label="Close">✕</button>
      </header>

      <div class="nb-studio-body">
        <div class="nb-studio-preview-col">
          <div class="nb-studio-preview-bar">
            <button type="button" class="nb-chip-btn is-active" data-studio-explode>${t.ctaAssemble}</button>
            <button type="button" class="nb-chip-btn" data-load-sample>${t.studioLoadSample}</button>
            <label class="nb-chip-btn nb-file-trigger">
              <span>+ ${t.studioAddFiles}</span>
              <input type="file" accept="image/png,image/webp,image/jpeg" multiple data-file-input />
            </label>
          </div>

          <div class="nb-studio-stage-wrap" data-studio-stage-wrap>
            <div class="nb-drop-zone" data-drop-zone>
              <div class="nb-drop-prompt">
                <strong>${t.studioDropTitle}</strong>
                <span>${t.studioDropSub}</span>
              </div>
              <div class="nb-studio-stage-host" data-studio-stage></div>
            </div>
          </div>

          <div class="nb-studio-export-row">
            <button type="button" class="nb-btn-primary" data-dl-html>${t.studioDownloadHtml}</button>
            <button type="button" class="nb-btn-secondary" data-copy-json>${t.studioCopyJson}</button>
            <button type="button" class="nb-btn-secondary" data-dl-json>${t.studioDownloadJson}</button>
          </div>
        </div>

        <aside class="nb-studio-controls-col">
          <div class="nb-studio-meta-grid">
            <label class="nb-input-group">
              <span>${t.studioSceneTitle}</span>
              <input type="text" value="${this.escape(this.state.title)}" data-title-input />
            </label>
            <label class="nb-input-group">
              <span>${t.studioAspect}</span>
              <select aria-label="${t.studioAspect}" data-aspect-select>
                <option value="4/5"${this.state.aspectRatio === '4/5' ? ' selected' : ''}>4 : 5 (Portrait)</option>
                <option value="3/4"${this.state.aspectRatio === '3/4' ? ' selected' : ''}>3 : 4</option>
                <option value="1/1"${this.state.aspectRatio === '1/1' ? ' selected' : ''}>1 : 1 (Square)</option>
                <option value="16/10"${this.state.aspectRatio === '16/10' ? ' selected' : ''}>16 : 10</option>
                <option value="16/9"${this.state.aspectRatio === '16/9' ? ' selected' : ''}>16 : 9 (Cinema)</option>
              </select>
            </label>
          </div>

          <div class="nb-studio-layer-list" data-layer-list></div>
        </aside>
      </div>
    `;

    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    document.body.classList.add('nb-no-scroll');
    this.overlay = overlay;

    const stageHost = dialog.querySelector('[data-studio-stage]') as HTMLDivElement;
    const dropZone = dialog.querySelector('[data-drop-zone]') as HTMLDivElement;
    const layerList = dialog.querySelector('[data-layer-list]') as HTMLDivElement;
    const explodeBtn = dialog.querySelector('[data-studio-explode]') as HTMLButtonElement;
    const fileInput = dialog.querySelector('[data-file-input]') as HTMLInputElement;
    const titleInput = dialog.querySelector('[data-title-input]') as HTMLInputElement;
    const aspectSelect = dialog.querySelector('[data-aspect-select]') as HTMLSelectElement;

    const buildSceneObject = (): SceneSpec => ({
      id:
        this.state.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'custom-3d-scene',
      title: this.state.title || 'Custom 3D Scene',
      titleZh: this.state.title || '自定义 3D 作品',
      category: 'diorama',
      accent: '#eaff4a',
      ambientGlow: 'rgba(234, 255, 74, 0.24)',
      aspectRatio: this.state.aspectRatio,
      maxTilt: this.state.maxTilt,
      explodeSpread: this.state.explodeSpread,
      perspective: 1200,
      author: { name: 'Studio Creator', github: '' },
      model: 'gemini-nano-banana-3',
      sourceType: 'studio',
      prompt: 'Custom multi-layer RGBA scene assembled in Awesome Nano Banana 3D Studio.',
      layers: this.state.layers,
    });

    const syncStage = () => {
      if (this.stage) {
        this.stage.destroy();
        this.stage = null;
      }
      stageHost.innerHTML = '';
      if (this.state.layers.length < 1) {
        stageHost.innerHTML = `<p class="nb-empty-msg">${t.studioEmptyHint}</p>`;
        return;
      }
      const stage = new Stage3D({
        scene: buildSceneObject(),
        lang,
        mode: this.state.exploded ? 'explode' : 'tilt',
        interactive: true,
        ambientBreathing: true,
        showLayerTags: true,
      });
      this.stage = stage;
      stageHost.appendChild(stage.el);
    };

    const renderLayerRows = () => {
      layerList.innerHTML = '';
      this.state.layers.forEach((layer, idx) => {
        const card = document.createElement('div');
        card.className = 'nb-studio-layer-card';
        card.innerHTML = `
          <div class="nb-studio-layer-top">
            <img class="nb-studio-thumb" src="${layer.src}" alt="${this.escape(layer.label)}" />
            <span class="nb-mono-tag">L${idx}</span>
            <input type="text" class="nb-layer-name-input" value="${this.escape(layer.label)}" aria-label="Layer ${idx} name" />
            <div class="nb-layer-order-btns">
              <button type="button" class="nb-mini-btn" data-up ${idx === 0 ? 'disabled' : ''} aria-label="Move down depth">↑</button>
              <button type="button" class="nb-mini-btn" data-down ${idx === this.state.layers.length - 1 ? 'disabled' : ''} aria-label="Move up depth">↓</button>
              <button type="button" class="nb-mini-btn nb-danger-btn" data-del aria-label="Remove layer">✕</button>
            </div>
          </div>
          <div class="nb-studio-layer-sliders">
            <label>
              <span>Z-Depth</span>
              <input type="range" min="-200" max="200" step="2" value="${layer.depth}" data-depth />
              <code data-depth-val>${layer.depth >= 0 ? '+' : ''}${layer.depth}px</code>
            </label>
            <label>
              <span>Scale</span>
              <input type="range" min="0.85" max="1.30" step="0.01" value="${layer.scale}" data-scale />
              <code data-scale-val>${layer.scale.toFixed(2)}</code>
            </label>
            <label>
              <span>Blend</span>
              <select aria-label="Layer ${idx} blend mode" data-blend>
                ${['normal', 'screen', 'multiply', 'overlay', 'lighten']
                  .map((m) => `<option value="${m}"${layer.blendMode === m ? ' selected' : ''}>${m}</option>`)
                  .join('')}
              </select>
            </label>
          </div>
        `;

        card.addEventListener('pointerenter', () => this.stage?.setSpotlight(idx));
        card.addEventListener('pointerleave', () => this.stage?.setSpotlight(null));

        const nameInput = card.querySelector('.nb-layer-name-input') as HTMLInputElement;
        nameInput.addEventListener('input', () => {
          layer.label = nameInput.value;
          layer.labelZh = nameInput.value;
        });

        const depthInput = card.querySelector('[data-depth]') as HTMLInputElement;
        const depthVal = card.querySelector('[data-depth-val]') as HTMLElement;
        depthInput.addEventListener('input', () => {
          layer.depth = Number(depthInput.value);
          depthVal.textContent = `${layer.depth >= 0 ? '+' : ''}${layer.depth}px`;
          this.stage?.setScene(buildSceneObject(), lang);
        });

        const scaleInput = card.querySelector('[data-scale]') as HTMLInputElement;
        const scaleVal = card.querySelector('[data-scale-val]') as HTMLElement;
        scaleInput.addEventListener('input', () => {
          layer.scale = Number(scaleInput.value);
          scaleVal.textContent = layer.scale.toFixed(2);
          this.stage?.setScene(buildSceneObject(), lang);
        });

        const blendSelect = card.querySelector('[data-blend]') as HTMLSelectElement;
        blendSelect.addEventListener('change', () => {
          layer.blendMode = blendSelect.value;
          this.stage?.setScene(buildSceneObject(), lang);
        });

        card.querySelector('[data-up]')?.addEventListener('click', () => {
          if (idx <= 0) return;
          const copy = [...this.state.layers];
          [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
          this.state.layers = copy;
          renderLayerRows();
          syncStage();
        });

        card.querySelector('[data-down]')?.addEventListener('click', () => {
          if (idx >= this.state.layers.length - 1) return;
          const copy = [...this.state.layers];
          [copy[idx], copy[idx + 1]] = [copy[idx + 1], copy[idx]];
          this.state.layers = copy;
          renderLayerRows();
          syncStage();
        });

        card.querySelector('[data-del]')?.addEventListener('click', () => {
          this.state.layers = this.state.layers.filter((_, i) => i !== idx);
          renderLayerRows();
          syncStage();
        });

        layerList.appendChild(card);
      });
    };

    const ingestFiles = (files: FileList | File[]) => {
      const valid = Array.from(files)
        .filter((f) => f.type.startsWith('image/'))
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
        .slice(0, 8);
      if (valid.length === 0) return;

      // Replace sample layers cleanly if user drops a batch of >= 2 files
      const replacing = valid.length >= 2;
      const base = replacing ? [] : [...this.state.layers];
      const combinedCount = Math.min(8, base.length + valid.length);

      valid.forEach((file, i) => {
        if (base.length >= 8) return;
        const url = URL.createObjectURL(file);
        this.objectUrls.push(url);
        const idx = base.length;
        const frac = combinedCount > 1 ? idx / (combinedCount - 1) : 0.5;
        const depth = Math.round(-110 + 230 * frac);
        const scale = Number((1.15 - 0.14 * frac).toFixed(2));
        base.push({
          file: file.name || `layer-${i}.png`,
          src: url,
          label: file.name.replace(/\.[^.]+$/, '') || `Layer ${idx}`,
          labelZh: file.name.replace(/\.[^.]+$/, '') || `图层 ${idx}`,
          depth,
          scale,
          opacity: 1,
          blendMode: 'normal',
          visible: true,
        });
      });

      this.state.layers = base;
      renderLayerRows();
      syncStage();
    };

    fileInput.addEventListener('change', () => {
      if (fileInput.files) ingestFiles(fileInput.files);
      fileInput.value = '';
    });

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('is-drag-over');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('is-drag-over'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('is-drag-over');
      if (e.dataTransfer?.files) ingestFiles(e.dataTransfer.files);
    });

    explodeBtn.addEventListener('click', () => {
      this.state.exploded = !this.state.exploded;
      explodeBtn.classList.toggle('is-active', this.state.exploded);
      explodeBtn.textContent = this.state.exploded ? t.ctaAssemble : t.ctaExplode;
      this.stage?.setMode(this.state.exploded ? 'explode' : 'tilt');
    });

    dialog.querySelector('[data-load-sample]')?.addEventListener('click', () => {
      this.state.layers = sampleScene.layers.map((l) => ({ ...l, visible: true }));
      renderLayerRows();
      syncStage();
    });

    titleInput.addEventListener('input', () => {
      this.state.title = titleInput.value;
    });

    aspectSelect.addEventListener('change', () => {
      this.state.aspectRatio = aspectSelect.value;
      syncStage();
    });

    // Export standalone HTML
    const dlHtmlBtn = dialog.querySelector('[data-dl-html]') as HTMLButtonElement;
    dlHtmlBtn.addEventListener('click', async () => {
      if (this.state.layers.length < 1) return;
      dlHtmlBtn.disabled = true;
      dlHtmlBtn.textContent = t.exportingBtn;
      try {
        const assets = await Promise.all(
          this.state.layers.map(async (l) => ({
            label: l.label,
            src: await imageUrlToDataUrl(l.src || ''),
            depth: l.depth,
            scale: l.scale,
            opacity: l.opacity,
            blendMode: l.blendMode,
          })),
        );
        const html = generateStandaloneHtml({
          title: this.state.title,
          aspectRatio: this.state.aspectRatio,
          accent: '#eaff4a',
          maxTilt: this.state.maxTilt,
          explodeSpread: this.state.explodeSpread,
          perspective: 1200,
          layers: assets,
        });
        const slug = buildSceneObject().id;
        triggerTextDownload(`${slug}-3d-card.html`, html);
      } finally {
        dlHtmlBtn.disabled = false;
        dlHtmlBtn.textContent = t.studioDownloadHtml;
      }
    });

    const copyJsonBtn = dialog.querySelector('[data-copy-json]') as HTMLButtonElement;
    copyJsonBtn.addEventListener('click', async () => {
      const json = generatePrSceneJson(buildSceneObject());
      try {
        await navigator.clipboard.writeText(json);
        copyJsonBtn.textContent = t.copiedBtn;
        setTimeout(() => {
          copyJsonBtn.textContent = t.studioCopyJson;
        }, 1600);
      } catch {
        // Fallback download
        triggerTextDownload('scene.json', json, 'application/json;charset=utf-8');
      }
    });

    dialog.querySelector('[data-dl-json]')?.addEventListener('click', () => {
      const json = generatePrSceneJson(buildSceneObject());
      triggerTextDownload('scene.json', json, 'application/json;charset=utf-8');
    });

    dialog.querySelector('[data-close]')?.addEventListener('click', () => this.close());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });
    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') this.close();
    };
    window.addEventListener('keydown', this.keyHandler);

    renderLayerRows();
    syncStage();
  }

  public close(): void {
    if (this.stage) {
      this.stage.destroy();
      this.stage = null;
    }
    for (const url of this.objectUrls) {
      URL.revokeObjectURL(url);
    }
    this.objectUrls = [];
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
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
