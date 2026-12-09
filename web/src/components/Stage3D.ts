import type { Lang, LayerSpec, SceneSpec, StageMode } from '../types';
import {
  clamp,
  computeAmbientBreathing,
  computeLayerTransform,
  computeTiltFromPointer,
  lerp,
} from '../core/physics';

export interface Stage3DOptions {
  scene: SceneSpec;
  lang?: Lang;
  mode?: StageMode;
  interactive?: boolean;
  ambientBreathing?: boolean;
  compactCard?: boolean;
  showLayerTags?: boolean;
  onLayerHover?: (index: number | null) => void;
}

/**
 * Reusable 60fps spring-damped CSS 3D layered diorama engine.
 * Supports:
 *   - Tilt 3D (mouse / touch / gyroscope + specular sheen)
 *   - Exploded Isometric Stack (with drag-to-orbit angle & glowing Z-depth tags)
 *   - Scroll Parallax Storytelling (driven by setScrollProgress)
 *   - Layer Spotlight & per-layer visibility toggle
 */
export class Stage3D {
  public readonly el: HTMLDivElement;
  private readonly stageEl: HTMLDivElement;
  private readonly glareEl: HTMLDivElement;
  private layerEls: HTMLDivElement[] = [];
  private layerImgEls: HTMLImageElement[] = [];

  private scene: SceneSpec;
  private lang: Lang;
  private mode: StageMode;
  private interactive: boolean;
  private ambientBreathing: boolean;
  private compactCard: boolean;
  private showLayerTags: boolean;
  private onLayerHover?: (index: number | null) => void;

  private pointerActive = false;
  private targetNX = 0;
  private targetNY = 0;
  private curNX = 0;
  private curNY = 0;

  // Interactive orbit offsets when in Exploded mode
  private isDraggingOrbit = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private orbitBaseYaw = -44;
  private orbitBasePitch = 30;
  private targetOrbitYaw = -44;
  private targetOrbitPitch = 30;
  private curOrbitYaw = -44;
  private curOrbitPitch = 30;

  private explodeAmount = 0;
  private targetExplode = 0;
  private explodeSpread: number;
  private maxTilt: number;
  private scrollProgress = 0;
  private curScrollProgress = 0;
  private spotlightIndex: number | null = null;
  private gyroEnabled = false;
  private gyroHandler: ((e: DeviceOrientationEvent) => void) | null = null;

  private rafId: number | null = null;
  private reducedMotion = false;
  private destroyed = false;

  constructor(options: Stage3DOptions) {
    this.scene = this.cloneScene(options.scene);
    this.lang = options.lang ?? 'en';
    this.mode = options.mode ?? 'tilt';
    this.interactive = options.interactive ?? true;
    this.ambientBreathing = options.ambientBreathing ?? false;
    this.compactCard = options.compactCard ?? false;
    this.showLayerTags = options.showLayerTags ?? !this.compactCard;
    this.onLayerHover = options.onLayerHover;

    this.explodeSpread = this.scene.explodeSpread;
    this.maxTilt = this.scene.maxTilt;
    this.targetExplode = this.mode === 'explode' ? 1 : 0;
    this.explodeAmount = this.targetExplode;
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.el = document.createElement('div');
    this.el.className = `nb-stage-viewport${this.compactCard ? ' is-compact' : ''}`;
    this.applyAspectAndPerspective();

    this.stageEl = document.createElement('div');
    this.stageEl.className = 'nb-stage-root';
    if (this.mode === 'explode') {
      this.stageEl.classList.add('is-exploded');
    }

    this.glareEl = document.createElement('div');
    this.glareEl.className = 'nb-stage-glare';

    this.el.appendChild(this.stageEl);
    this.rebuildLayers();

    if (this.interactive) {
      this.bindPointerEvents();
    }

    if (!this.reducedMotion) {
      this.startLoop();
    } else {
      this.applyFrame(0);
    }
  }

  private cloneScene(scene: SceneSpec): SceneSpec {
    return {
      ...scene,
      layers: scene.layers.map((l) => ({ ...l, visible: l.visible ?? true })),
    };
  }

  private applyAspectAndPerspective(): void {
    const [w, h] = (this.scene.aspectRatio || '4/5').split('/').map(Number);
    const ratio = Number.isFinite(w) && Number.isFinite(h) && h > 0 ? `${w} / ${h}` : '4 / 5';
    this.el.style.setProperty('--stage-ratio', ratio);
    this.el.style.setProperty('--stage-perspective', `${this.scene.perspective || 1200}px`);
    this.el.style.setProperty('--stage-accent', this.scene.accent || '#eaff4a');
  }

  private rebuildLayers(): void {
    this.stageEl.innerHTML = '';
    this.layerEls = [];
    this.layerImgEls = [];

    this.scene.layers.forEach((layer: LayerSpec, idx: number) => {
      const layerEl = document.createElement('div');
      layerEl.className = 'nb-stage-layer';
      if (layer.visible === false) {
        layerEl.classList.add('is-hidden');
      }
      if (layer.blendMode === 'screen' || layer.blendMode === 'plus-lighter') {
        layerEl.classList.add('is-luminous');
      }
      layerEl.style.setProperty('--layer-opacity', String(layer.opacity ?? 1));

      // Inner clip frame keeps overscan-scaled images razor-sharp inside the card bounds
      // without breaking preserve-3d on the parent stage.
      const clipEl = document.createElement('div');
      clipEl.className = 'nb-layer-clip';

      const img = document.createElement('img');
      img.src = layer.src || `./scenes/${encodeURIComponent(this.scene.id)}/${encodeURIComponent(layer.file)}`;
      img.alt = this.lang === 'zh' ? layer.labelZh || layer.label : layer.label;
      img.draggable = false;
      img.loading = this.compactCard ? 'lazy' : 'eager';
      img.decoding = 'async';
      clipEl.appendChild(img);
      layerEl.appendChild(clipEl);

      if (this.showLayerTags) {
        const tag = document.createElement('div');
        tag.className = 'nb-layer-callout';
        tag.style.top = `${14 + idx * 34}px`;
        const label = this.lang === 'zh' ? layer.labelZh || layer.label : layer.label;
        tag.innerHTML = `<span class="nb-callout-idx">L${idx}</span><span class="nb-callout-name">${this.escapeHtml(label)}</span><span class="nb-callout-z">${layer.depth >= 0 ? '+' : ''}${Math.round(layer.depth)}px</span>`;
        layerEl.appendChild(tag);
      }

      if (this.onLayerHover) {
        layerEl.addEventListener('pointerenter', () => {
          if (this.mode === 'explode') this.onLayerHover?.(idx);
        });
        layerEl.addEventListener('pointerleave', () => {
          if (this.mode === 'explode') this.onLayerHover?.(null);
        });
      }

      this.stageEl.appendChild(layerEl);
      this.layerEls.push(layerEl);
      this.layerImgEls.push(img);
    });

    this.stageEl.appendChild(this.glareEl);
    this.applyFrame(performance.now());
  }

  private escapeHtml(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  private bindPointerEvents(): void {
    const updateFromClient = (clientX: number, clientY: number) => {
      const rect = this.el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      this.targetNX = clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      this.targetNY = clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      this.pointerActive = true;
    };

    this.el.addEventListener('pointerdown', (e) => {
      if (this.mode === 'explode') {
        this.isDraggingOrbit = true;
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        this.orbitBaseYaw = this.targetOrbitYaw;
        this.orbitBasePitch = this.targetOrbitPitch;
        this.el.setPointerCapture?.(e.pointerId);
        this.el.classList.add('is-grabbing');
      } else {
        updateFromClient(e.clientX, e.clientY);
      }
    });

    this.el.addEventListener('pointermove', (e) => {
      if (this.isDraggingOrbit && this.mode === 'explode') {
        const dx = e.clientX - this.dragStartX;
        const dy = e.clientY - this.dragStartY;
        this.targetOrbitYaw = clamp(this.orbitBaseYaw + dx * 0.34, -64, 64);
        this.targetOrbitPitch = clamp(this.orbitBasePitch - dy * 0.28, -12, 52);
        return;
      }
      updateFromClient(e.clientX, e.clientY);
    });

    const endDrag = () => {
      this.isDraggingOrbit = false;
      this.el.classList.remove('is-grabbing');
    };
    this.el.addEventListener('pointerup', endDrag);
    this.el.addEventListener('pointercancel', endDrag);

    this.el.addEventListener('pointerleave', () => {
      endDrag();
      this.pointerActive = false;
      this.targetNX = 0;
      this.targetNY = 0;
    });
  }

  public setScene(scene: SceneSpec, lang?: Lang): void {
    this.scene = this.cloneScene(scene);
    if (lang) this.lang = lang;
    this.explodeSpread = this.scene.explodeSpread;
    this.maxTilt = this.scene.maxTilt;
    this.spotlightIndex = null;
    this.applyAspectAndPerspective();
    this.rebuildLayers();
  }

  public setLang(lang: Lang): void {
    this.lang = lang;
    this.rebuildLayers();
  }

  public setMode(mode: StageMode): void {
    this.mode = mode;
    this.targetExplode = mode === 'explode' ? 1 : 0;
    this.stageEl.classList.toggle('is-exploded', mode === 'explode');
    this.stageEl.classList.toggle('is-scroll-mode', mode === 'scroll');
    if (mode === 'explode') {
      this.targetOrbitYaw = -44;
      this.targetOrbitPitch = 30;
    }
    if (this.reducedMotion) {
      this.explodeAmount = this.targetExplode;
      this.curOrbitYaw = this.targetOrbitYaw;
      this.curOrbitPitch = this.targetOrbitPitch;
      this.applyFrame(0);
    }
  }

  public getMode(): StageMode {
    return this.mode;
  }

  public setExplodeSpread(spread: number): void {
    this.explodeSpread = clamp(spread, 20, 150);
    if (this.reducedMotion) this.applyFrame(0);
  }

  public setMaxTilt(tilt: number): void {
    this.maxTilt = clamp(tilt, 2, 32);
    if (this.reducedMotion) this.applyFrame(0);
  }

  public setScrollProgress(progress: number): void {
    this.scrollProgress = clamp(progress, -1, 1);
    if (this.reducedMotion) {
      this.curScrollProgress = this.scrollProgress;
      this.applyFrame(0);
    }
  }

  public setSpotlight(index: number | null): void {
    this.spotlightIndex = index;
    if (this.reducedMotion) this.applyFrame(0);
  }

  public setLayerVisibility(index: number, visible: boolean): void {
    if (!this.scene.layers[index]) return;
    this.scene.layers[index].visible = visible;
    this.layerEls[index]?.classList.toggle('is-hidden', !visible);
  }

  public resetOrbit(): void {
    this.targetOrbitYaw = -44;
    this.targetOrbitPitch = 30;
    this.targetNX = 0;
    this.targetNY = 0;
  }

  public async enableGyroscope(): Promise<boolean> {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return false;
    }
    const devOri = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (typeof devOri.requestPermission === 'function') {
      try {
        const perm = await devOri.requestPermission();
        if (perm !== 'granted') return false;
      } catch {
        return false;
      }
    }
    if (!this.gyroHandler) {
      this.gyroHandler = (ev: DeviceOrientationEvent) => {
        if (ev.gamma == null || ev.beta == null) return;
        this.targetNX = clamp(ev.gamma / 28, -1, 1);
        this.targetNY = clamp((ev.beta - 45) / 28, -1, 1);
        this.pointerActive = true;
      };
      window.addEventListener('deviceorientation', this.gyroHandler);
    }
    this.gyroEnabled = true;
    return true;
  }

  public isGyroEnabled(): boolean {
    return this.gyroEnabled;
  }

  private startLoop(): void {
    const tick = (now: number) => {
      if (this.destroyed) return;
      this.applyFrame(now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private applyFrame(nowMs: number): void {
    const timeSec = nowMs * 0.001;
    const damp = this.reducedMotion ? 1 : 0.11;

    let aimX = this.targetNX;
    let aimY = this.targetNY;
    if (!this.pointerActive && this.ambientBreathing && !this.reducedMotion && this.mode !== 'scroll') {
      const breath = computeAmbientBreathing(timeSec, 0.42);
      aimX = breath.ry;
      aimY = breath.rx;
    }

    this.curNX = lerp(this.curNX, aimX, damp);
    this.curNY = lerp(this.curNY, aimY, damp);
    this.explodeAmount = lerp(this.explodeAmount, this.targetExplode, this.reducedMotion ? 1 : 0.085);
    this.curOrbitYaw = lerp(this.curOrbitYaw, this.targetOrbitYaw, this.reducedMotion ? 1 : 0.1);
    this.curOrbitPitch = lerp(this.curOrbitPitch, this.targetOrbitPitch, this.reducedMotion ? 1 : 0.1);
    this.curScrollProgress = lerp(this.curScrollProgress, this.scrollProgress, this.reducedMotion ? 1 : 0.14);

    const tilt = computeTiltFromPointer(this.curNX, this.curNY, this.maxTilt, this.pointerActive || this.ambientBreathing);

    let stageRx: number;
    let stageRy: number;
    let stageScale = 1;

    if (this.mode === 'scroll') {
      stageRx = this.curScrollProgress * 5.5;
      stageRy = -this.curScrollProgress * 3;
      stageScale = 1;
    } else if (this.mode === 'reel') {
      // Smooth cinema horizon drift & subtle camera breathing
      stageRx = Math.sin(timeSec * 0.72) * 3.4;
      stageRy = Math.cos(timeSec * 0.72) * 5.2;
      stageScale = 1;
    } else {
      const exp = this.explodeAmount;
      const expPitch = this.curOrbitPitch - (this.isDraggingOrbit ? 0 : this.curNY * 6);
      const expYaw = this.curOrbitYaw + (this.isDraggingOrbit ? 0 : this.curNX * 10);
      stageRx = lerp(tilt.rotateX, expPitch, exp);
      stageRy = lerp(tilt.rotateY, expYaw, exp);
      stageScale = lerp(1, this.compactCard ? 0.72 : 0.7, exp);
    }

    this.stageEl.style.transform = `scale3d(${stageScale.toFixed(4)}, ${stageScale.toFixed(4)}, 1) rotateX(${stageRx.toFixed(2)}deg) rotateY(${stageRy.toFixed(2)}deg)`;

    const total = this.scene.layers.length;
    for (let i = 0; i < total; i++) {
      const layer = this.scene.layers[i];
      const el = this.layerEls[i];
      const imgEl = this.layerImgEls[i];
      if (!el || !imgEl) continue;

      const t = computeLayerTransform({
        index: i,
        totalLayers: total,
        depth: layer.depth,
        scale: layer.scale,
        mode: this.mode,
        explodeAmount: this.explodeAmount,
        explodeSpread: this.explodeSpread,
        pointerX: this.curNX,
        pointerY: this.curNY,
        scrollProgress: this.curScrollProgress,
        reelTime: timeSec,
        spotlightIndex: this.spotlightIndex,
      });

      // Layer plane handles pure Z-depth (zero 2D scale overflow outside card borders!)
      // Inner image handles overscan scale + stereo X/Y parallax clipped cleanly inside the plane!
      const planeZ = this.explodeAmount > 0.01 ? t.translateZ : t.translateZ * 0.35;
      const focusBoost = this.spotlightIndex === i ? 1.035 : 1;
      el.style.transform = `translate3d(0px, 0px, ${planeZ.toFixed(2)}px) scale(${focusBoost})`;
      imgEl.style.transform = `translate3d(${t.translateX}px, ${t.translateY}px, 0px) scale(${t.scale})`;
      el.classList.toggle('is-dimmed', t.dimmed);
      el.classList.toggle('is-focused', this.spotlightIndex === i);
    }

    const showGlare = this.explodeAmount < 0.25 && this.mode === 'tilt';
    this.glareEl.style.opacity = showGlare ? String(tilt.glareOpacity) : '0';
    this.glareEl.style.background = `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.34), transparent 58%)`;
  }

  public destroy(): void {
    this.destroyed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.gyroHandler) {
      window.removeEventListener('deviceorientation', this.gyroHandler);
      this.gyroHandler = null;
    }
  }
}
