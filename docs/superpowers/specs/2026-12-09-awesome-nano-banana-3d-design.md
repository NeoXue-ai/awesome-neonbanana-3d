# Design Specification: `awesome-nano-banana-3d`

**Date:** 2026-12-09
**Status:** Approved
**Repository:** `awesome-nano-banana-3d`
**Tagline:** Curated multi-layer 3D / 2.5D parallax artworks, interactive exploded-layer gallery, drop-in DIY studio, and Nano Banana 3 Layer Decomposition recipes.

---

## 1. Goals & Positioning

With Google's release of **Nano Banana 3** (`gemini-nano-banana-3`, often paired with Gemini 4 Neon), native **Layer Decomposition** (splitting any scene into 3–6 full-canvas RGBA PNG layers with automatically inpainted backdrops) unlocks a new visual web paradigm: **multi-layer stitched 3D photography, dioramas, and scroll-driven parallax storytelling**.

Traditional Markdown-only `awesome-*` repositories cannot showcase interactive 3D depth. `awesome-nano-banana-3d` combines:

1. **High-Signal Bilingual Awesome Repository (`README.md` + `README.zh-CN.md`)**: Curated tools, official capabilities, prompt engineering recipes for clean layer separation, ComfyUI nodes, and community showcases — accompanied by an animated Hero demo preview.
2. **Zero-Backend Interactive 3D Gallery & Exploded Stage (`web/`)**: Deployed automatically to GitHub Pages, rendering every curated scene with silky 60fps spring-damped CSS 3D transforms, specular light tracking, isometric **Exploded Layer View**, **Scroll Parallax Theatre**, and ambient breathing motion.
3. **Drop-in DIY Multi-Layer 3D Studio**: Lets any visitor drag and drop 2–8 transparent PNG layers directly in the browser, tune Z-depth/scale/blend mode/tilt angle, and export either a self-contained single-file `.html` card (`< 6KB` runtime) or a PR-ready `scene.json`.
4. **Single-Source-of-Truth Contribution Pipeline (`scenes/` + `scripts/`)**: Contributors add one folder under `scenes/<slug>/`; automated validation (`validate-scenes.mjs`) and README synchronization (`build-readme.mjs`) keep the site and both READMEs automatically aligned. Includes a ready-to-run `scripts/decompose.mjs` CLI targeting `gemini-nano-banana-3`.

---

## 2. Repository Architecture

```text
awesome-nano-banana-3d/
├── README.md                          # English Awesome list (auto-synced gallery + resources)
├── README.zh-CN.md                    # Chinese Awesome list (auto-synced gallery + resources)
├── CONTRIBUTING.md                    # 3-step PR guide for adding new multi-layer 3D scenes
├── LICENSE                            # MIT
├── package.json                       # Root workspace scripts (validate, build-readme, build, test, decompose)
├── assets/
│   ├── hero-demo.gif                  # Animated 3D tilt + exploded-layer loop for README hero
│   └── og-preview.png                 # Social preview card (1200x630)
├── data/
│   └── resources.json                 # Curated Awesome links, tools, tutorials, prompt recipes
├── docs/superpowers/
│   ├── specs/2026-12-09-awesome-nano-banana-3d-design.md
│   └── plans/2026-12-09-awesome-nano-banana-3d-plan.md
├── scenes/
│   └── <slug>/
│       ├── scene.json                 # Validated metadata + layer Z-stack recipe
│       ├── preview.png                # Flat composited thumbnail for README / OG
│       └── layer-0.png ... layer-4.png
├── scripts/
│   ├── lib/
│   │   └── scene-schema.mjs           # Pure schema validator & normalizer (unit tested)
│   ├── validate-scenes.mjs            # Validates all scenes/*/scene.json & image budgets
│   ├── build-readme.mjs               # Syncs scenes/ + data/resources.json into README.md & README.zh-CN.md
│   └── decompose.mjs                  # Gemini Nano Banana 3 API CLI -> outputs scenes/<slug>/
├── web/
│   ├── index.html
│   ├── vite.config.ts                 # Static build copying scenes/ + data/ for GitHub Pages
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts
│       ├── types.ts
│       ├── core/
│       │   ├── physics.ts             # Spring-damped tilt, depth parallax & exploded transform math
│       │   ├── exporter.ts            # Self-contained standalone HTML card & scene.json generator
│       │   └── data.ts                # Runtime loader for scenes manifest & Awesome resources
│       ├── components/
│       │   ├── Stage3D.ts             # Reusable interactive 3D layered canvas (Tilt / Explode / Scroll / Spotlight)
│       │   ├── GallerySection.ts      # Filterable 3D card wall + Ambient color theme syncing
│       │   ├── InspectorModal.ts      # Full stage modal with Mode switch, Layer anatomy strip, Prompt recipe
│       │   ├── StudioModal.ts         # Drag-and-drop DIY Studio with reorder, depth sliders, live HTML export
│       │   └── ResourcesSection.ts    # Interactive Awesome resource hub + Prompt recipe copier
│       └── styles/
│           └── main.css               # Neo-editorial dark gallery design system + responsive 390px ergonomics
├── tests/
│   ├── scene-schema.test.mjs
│   ├── physics.test.mjs
│   └── exporter.test.mjs
└── .github/workflows/
    ├── validate-pr.yml                # Runs tests + scene validation + web build on PRs
    └── deploy.yml                     # Builds web/ and deploys to GitHub Pages on push to main
```

---

## 3. Data Contract (`scenes/<slug>/scene.json`)

```json
{
  "id": "neon-tokyo-alley",
  "title": "Neon Tokyo Rain Alley",
  "titleZh": "雨夜新东京霓虹巷",
  "category": "cyberpunk",
  "accent": "#eaff4a",
  "ambientGlow": "rgba(234, 255, 74, 0.22)",
  "aspectRatio": "4/5",
  "maxTilt": 16,
  "explodeSpread": 68,
  "perspective": 1200,
  "author": {
    "name": "Nano Banana 3D Lab",
    "github": "awesome-nano-banana-3d"
  },
  "model": "gemini-nano-banana-3",
  "sourceType": "starter-showcase",
  "prompt": "Rain-slicked Neo-Tokyo cyberpunk alley at midnight...",
  "decompositionNotes": "Split into 5 clean depth planes from distant megatower skyline to foreground rain bokeh HUD.",
  "layers": [
    { "file": "layer-0.png", "label": "Midnight Skyline", "labelZh": "雨夜天际线", "depth": -110, "scale": 1.16, "opacity": 1, "blendMode": "normal" },
    { "file": "layer-1.png", "label": "Distant Neon Signs", "labelZh": "远景霓虹招牌", "depth": -50, "scale": 1.09, "opacity": 1, "blendMode": "normal" },
    { "file": "layer-2.png", "label": "Monorail Overpass", "labelZh": "高架轻轨与雾气", "depth": 0, "scale": 1.04, "opacity": 1, "blendMode": "normal" },
    { "file": "layer-3.png", "label": "Banana Ramen Stall", "labelZh": "香蕉拉面亭主体", "depth": 65, "scale": 1.01, "opacity": 1, "blendMode": "normal" },
    { "file": "layer-4.png", "label": "Rain Streaks & Bokeh", "labelZh": "前景雨丝与光斑", "depth": 125, "scale": 1.02, "opacity": 0.92, "blendMode": "screen" }
  ]
}
```

Validation rules enforced by `scripts/validate-scenes.mjs`:
- Required fields: `id` (matching directory slug, kebab-case), `title`, `category` (from allowed taxonomy), `aspectRatio` (`4/5`, `3/4`, `1/1`, `16/10`, `16/9`), `prompt`, `layers` (2 to 8 items).
- Every layer must reference an existing PNG/WebP file inside the scene folder, with finite numeric `depth` (`-300..300`), `scale` (`0.5..2.0`), `opacity` (`0..1`), and valid CSS `blendMode`.
- Every scene folder must include `preview.png`.
- Individual layer assets must stay under `3MB` to guarantee fast GitHub Pages delivery.

---

## 4. Starter Showcase Pack (5 Multi-Layer 3D Scenes)

1. **`neon-tokyo-alley`** (`cyberpunk`, `4/5`) — Atmospheric cyberpunk rainy alley with glowing neon kanji signage, elevated monorail streaks, foreground neon banana ramen facade, and luminous rain bokeh.
2. **`floating-torii-island`** (`diorama`, `4/5`) — Floating twilight shrine island suspended over golden cloud seas, layered waterfalls, vermilion torii gate & stone lanterns, and drifting foreground sakura petals.
3. **`deep-sea-observatory`** (`scifi`, `4/5`) — Abyssal bioluminescent trench, giant glowing whale silhouette, illuminated coral shelf, circular brass-and-glass deep-sea porthole frame, and floating luminous plankton bubbles.
4. **`swiss-vinyl-editorial`** (`editorial`, `4/5`) — Luxury museum poster with warm archival grid, chromatic arc, floating glossy vinyl disc & sleeve, architectural typography `NANO / 03`, and iridescent optical prism flare.
5. **`alpine-paper-diorama`** (`papercut`, `4/5`) — Physical shadowbox paper-cut diorama with aurora borealis sky, layered snow peaks, pine forest ridge, glowing warm A-frame cabin, and foreground pine vignette with drifting snow.

---

## 5. Interaction & Visual Craft Details

- **Damped Spring Physics (`physics.ts`)**: Pointer / touch / gyroscope inputs drive target `(rx, ry)` angles, smoothly interpolated via critically-damped lerp (`requestAnimationFrame`) with idle ambient breathing so every artwork feels tactile and alive.
- **Exploded Isometric View**: Smoothly transitions container rotation to `(rotateX: 28deg, rotateY: -34deg)` while expanding each layer along `translateZ` using `index * explodeSpread`, projecting glowing depth rails, glassmorphic layer edges, and floating `L0..L4 · Z` callout badges.
- **Layer Anatomy Spotlight**: Hovering a layer chip in the Inspector dims sibling layers and elevates the active layer, making multi-layer compositing immediately intuitive.
- **Scroll Parallax Mode**: Interactive scroll theatre container calculates normalized scroll progress `[-1, 1]` and maps each layer's `depth` to differential `translateY` + subtle `scale` motion.
- **DIY Studio & Standalone Exporter (`exporter.ts`)**: Generates a clean, self-contained HTML5 document embedding Base64 layer data URLs (or relative paths), inline damped 3D tilt + explode toggle + mobile gyroscope support, requiring zero external scripts or CDNs.
- **Accessibility & Mobile Ergonomics (`390×844`)**: `16px+` form controls (no iOS zoom), `prefers-reduced-motion` static fallback, full keyboard navigation (`Escape` to close modals, arrow keys to switch scenes), and zero horizontal overflow.

---

## 6. Verification Plan

1. **Automated Unit Tests (`vitest`)**:
   - `scene-schema.test.mjs`: Valid/invalid scene configs, depth bounds, missing files.
   - `physics.test.mjs`: Tilt clamping, parallax offset scaling, exploded Z-spacing math.
   - `exporter.test.mjs`: Generated standalone HTML contains embedded layer markup, script, valid escaping, and no broken placeholders.
2. **CLI & Build Verification**:
   - `npm run validate` passes on all 5 scenes.
   - `npm run build-readme` cleanly syncs `README.md` and `README.zh-CN.md`.
   - `npm run build` succeeds with zero TypeScript errors and compact bundle output.
3. **Real Browser Visual & E2E QA**:
   - Inspect live served site at `1440×900` (Hero assembled + Hero exploded + Gallery wall + Scene Inspector modal + Scroll Parallax mode + DIY Studio) and `390×844` mobile layout.
   - Capture animated `assets/hero-demo.gif` and `assets/og-preview.png` directly from the live interactive 3D showcase.
