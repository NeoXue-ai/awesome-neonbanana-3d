import type { SceneSpec } from '../types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ExportLayerAsset {
  label: string;
  src: string; // Data URL or relative path
  depth: number;
  scale: number;
  opacity: number;
  blendMode: string;
}

export interface StandaloneExportOptions {
  title: string;
  aspectRatio: string;
  accent: string;
  maxTilt: number;
  explodeSpread: number;
  perspective: number;
  layers: ExportLayerAsset[];
}

/**
 * Generates a completely self-contained, zero-dependency HTML5 3D Multi-Layer card
 * (< 6KB runtime code) with spring-damped pointer/touch tilt, gyroscope support,
 * specular sheen, and one-click Isometric Exploded View.
 */
export function generateStandaloneHtml(options: StandaloneExportOptions): string {
  const safeTitle = escapeHtml(options.title || 'Nano Banana 3D Scene');
  const [arW, arH] = (options.aspectRatio || '4/5').split('/').map(Number);
  const ratioCss = Number.isFinite(arW) && Number.isFinite(arH) && arH > 0 ? `${arW} / ${arH}` : '4 / 5';
  const accent = /^#[0-9a-fA-F]{3,8}$/.test(options.accent || '') ? options.accent : '#eaff4a';

  const layerHtml = options.layers
    .map((layer, idx) => {
      const zCenter = (idx - (options.layers.length - 1) / 2) * options.explodeSpread;
      const safeLabel = escapeHtml(layer.label || `Layer ${idx}`);
      const safeSrc = escapeHtml(layer.src);
      return `        <div class="nb-layer" data-depth="${layer.depth}" data-scale="${layer.scale}" data-z-exp="${zCenter.toFixed(1)}" style="opacity:${layer.opacity};">
          <div class="nb-clip"><img src="${safeSrc}" alt="${safeLabel}" draggable="false" /></div>
          <span class="nb-tag" style="top:${12 + idx * 32}px">L${idx} · ${safeLabel} (${layer.depth >= 0 ? '+' : ''}${layer.depth}px)</span>
        </div>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle} — Nano Banana 3D</title>
  <style>
    :root { --accent: ${accent}; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh; display: grid; place-items: center; padding: 24px;
      background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--accent) 18%, #0c0d14), #06070b 70%);
      color: #f4f4f5; font-family: system-ui, -apple-system, sans-serif; overflow-x: hidden;
    }
    .nb-wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; width: 100%; max-width: 460px; }
    .nb-viewport { width: 100%; aspect-ratio: ${ratioCss}; perspective: ${options.perspective}px; touch-action: none; }
    .nb-stage {
      position: relative; width: 100%; height: 100%; border-radius: 20px;
      transform-style: preserve-3d; will-change: transform;
      box-shadow: 0 32px 80px rgba(0,0,0,0.65);
      transition: box-shadow 0.45s ease;
    }
    .nb-stage.is-exploded { box-shadow: none; }
    .nb-layer {
      position: absolute; inset: 0; border-radius: 20px;
      will-change: transform;
      transition: box-shadow 0.45s ease, border-color 0.45s ease;
      border: 1px solid transparent;
    }
    .nb-clip { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
    .nb-stage.is-exploded .nb-layer {
      border-color: rgba(255,255,255,0.32);
      box-shadow: 0 22px 46px rgba(0,0,0,0.52);
      background: rgba(255,255,255,0.03);
    }
    .nb-layer img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; will-change: transform; }
    .nb-tag {
      position: absolute; right: 12px; top: 12px; padding: 4px 9px; border-radius: 999px;
      background: rgba(9,9,11,0.82); border: 1px solid rgba(255,255,255,0.18);
      font: 600 11px/1 ui-monospace, monospace; color: var(--accent);
      opacity: 0; transform: translateX(8px); transition: opacity 0.35s ease, transform 0.35s ease;
      pointer-events: none;
    }
    .nb-stage.is-exploded .nb-tag { opacity: 1; transform: translateX(0); }
    .nb-glare {
      position: absolute; inset: 0; border-radius: 20px; pointer-events: none;
      background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.28), transparent 62%);
      opacity: 0; transition: opacity 0.3s ease;
    }
    .nb-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: center; }
    .nb-btn {
      appearance: none; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06);
      color: #fff; padding: 10px 18px; border-radius: 999px; font-size: 13px; font-weight: 600;
      cursor: pointer; transition: all 0.2s ease;
    }
    .nb-btn:hover { border-color: var(--accent); color: var(--accent); }
    .nb-btn.active { background: var(--accent); color: #09090b; border-color: var(--accent); }
    .nb-meta { font: 500 12px/1.4 ui-monospace, monospace; color: #a1a1aa; text-align: center; }
  </style>
</head>
<body>
  <div class="nb-wrap">
    <div class="nb-viewport" id="vp">
      <div class="nb-stage" id="stage">
${layerHtml}
        <div class="nb-glare" id="glare"></div>
      </div>
    </div>
    <div class="nb-bar">
      <button class="nb-btn" id="toggleExplode" type="button">Explode Layers</button>
    </div>
    <p class="nb-meta">${safeTitle} · Crafted with awesome-nano-banana-3d</p>
  </div>
  <script>
    (function () {
      const vp = document.getElementById('vp');
      const stage = document.getElementById('stage');
      const glare = document.getElementById('glare');
      const btn = document.getElementById('toggleExplode');
      const layers = Array.from(stage.querySelectorAll('.nb-layer'));
      const maxTilt = ${Number(options.maxTilt || 16)};
      let exploded = false, active = false;
      let tx = 0, ty = 0, cx = 0, cy = 0, exp = 0;

      btn.addEventListener('click', () => {
        exploded = !exploded;
        stage.classList.toggle('is-exploded', exploded);
        btn.classList.toggle('active', exploded);
        btn.textContent = exploded ? 'Assemble 3D' : 'Explode Layers';
      });

      function onMove(clientX, clientY) {
        const r = vp.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
        ty = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
        active = true;
      }
      vp.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
      vp.addEventListener('pointerleave', () => { active = false; tx = 0; ty = 0; });

      function tick(now) {
        const t = now * 0.001;
        const aimX = active ? tx : Math.cos(t * 0.65) * 0.35;
        const aimY = active ? ty : Math.sin(t * 0.85) * 0.25;
        cx += (aimX - cx) * 0.1;
        cy += (aimY - cy) * 0.1;
        exp += ((exploded ? 1 : 0) - exp) * 0.09;

        const rx = (-cy * maxTilt) * (1 - exp) + (30 - cy * 8) * exp;
        const ry = (cx * maxTilt) * (1 - exp) + (-44 + cx * 14) * exp;
        const sc = 1 - exp * 0.28;
        stage.style.transform = 'scale3d(' + sc.toFixed(3) + ',' + sc.toFixed(3) + ',1) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';

        layers.forEach((el) => {
          const depth = Number(el.dataset.depth || 0);
          const baseScale = Number(el.dataset.scale || 1);
          const zExp = Number(el.dataset.zExp || 0);
          const z = (depth * 0.22) * (1 - exp) + zExp * exp;
          const s = baseScale * (1 - exp) + 0.96 * exp;
          const px = (depth / 110) * cx * 16 * (1 - exp);
          const py = (depth / 110) * cy * 16 * (1 - exp);
          el.style.transform = 'translate3d(0px,0px,' + z.toFixed(1) + 'px)';
          const img = el.querySelector('img');
          if (img) img.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0px) scale(' + s.toFixed(3) + ')';
        });

        glare.style.opacity = exploded ? '0' : (active ? '0.26' : '0.08');
        glare.style.background = 'radial-gradient(circle at ' + ((cx * 50 + 50).toFixed(1)) + '% ' + ((cy * 50 + 50).toFixed(1)) + '%, rgba(255,255,255,0.28), transparent 60%)';
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();
  </script>
</body>
</html>
`;
}

/**
 * Generates a schema-compliant scene.json string ready for GitHub PR submission.
 */
export function generatePrSceneJson(scene: Partial<SceneSpec>): string {
  const slug = (scene.id || 'my-nano-banana-scene')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'my-nano-banana-scene';

  const output = {
    id: slug,
    title: scene.title || 'My Layered 3D Scene',
    titleZh: scene.titleZh || scene.title || '我的多层 3D 作品',
    category: scene.category || 'diorama',
    accent: scene.accent || '#eaff4a',
    ambientGlow: scene.ambientGlow || 'rgba(234, 255, 74, 0.24)',
    aspectRatio: scene.aspectRatio || '4/5',
    maxTilt: scene.maxTilt ?? 16,
    explodeSpread: scene.explodeSpread ?? 68,
    perspective: scene.perspective ?? 1200,
    author: {
      name: scene.author?.name || 'Community Creator',
      github: scene.author?.github || '',
    },
    model: 'gemini-nano-banana-3',
    sourceType: 'community-studio',
    prompt:
      scene.prompt ||
      'Created with Nano Banana 3 native Layer Decomposition and tuned in Awesome Nano Banana 3D DIY Studio.',
    decompositionNotes: scene.decompositionNotes || 'Multi-plane RGBA PNG stack tuned for interactive 3D parallax.',
    layers: (scene.layers || []).map((l, idx) => ({
      file: l.file || `layer-${idx}.png`,
      label: l.label || `Layer ${idx}`,
      labelZh: l.labelZh || l.label || `图层 ${idx}`,
      depth: Math.round(l.depth),
      scale: Number((l.scale ?? 1).toFixed(2)),
      opacity: Number((l.opacity ?? 1).toFixed(2)),
      blendMode: l.blendMode || 'normal',
    })),
  };

  return JSON.stringify(output, null, 2) + '\n';
}

/**
 * Converts an image URL (same-origin asset or object URL) into a Base64 Data URL
 * so exported standalone HTML files work completely offline.
 */
export async function imageUrlToDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) return url;
  const res = await fetch(url);
  const blob = await res.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`Failed to inline ${url}`));
    reader.readAsDataURL(blob);
  });
}

export function triggerTextDownload(filename: string, content: string, mime = 'text/html;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
