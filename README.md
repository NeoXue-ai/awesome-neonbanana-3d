<div align="center">

<h1>🍌 Awesome Nano Banana 3D</h1>

<p><strong>Multi-Layer Stitched 3D Images · Interactive Exploded-Layer Gallery · Zero-Backend DIY Studio</strong></p>
<p>Curated artworks, prompt blueprints, CLI tooling, and open-source 2.5D/3D engines built around <strong>Google Nano Banana 3</strong> (<code>gemini-nano-banana-3</code> / Neon Banana) native <strong>Layer Decomposition</strong>.</p>

<p>
  <a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/"><strong>🚀 Live 3D Gallery</strong></a> ·
  <a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?studio=1"><strong>🛠️ Open DIY Studio</strong></a> ·
  <a href="README.md"><strong>English</strong></a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="CONTRIBUTING.md">Submit Your 3D Scene (PR)</a>
</p>

<p>
  <a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/"><img src="https://img.shields.io/badge/Live%20Demo-Interactive%203D%20Gallery-eaff4a?style=flat-square&labelColor=09090b" alt="Live 3D Gallery" /></a>
  <img src="https://img.shields.io/badge/Model-gemini--nano--banana--3-38bdf8?style=flat-square&labelColor=09090b" alt="Nano Banana 3" />
  <img src="https://img.shields.io/badge/Curated%203D%20Scenes-5-22c55e?style=flat-square&labelColor=09090b" alt="Scenes count" />
  <img src="https://img.shields.io/badge/Runtime-%3C25KB%20Zero--WebGL-a855f7?style=flat-square&labelColor=09090b" alt="Lightweight Runtime" />
  <a href="https://github.com/NeoXue-ai/awesome-nano-banana-3d/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-f4f4f5?style=flat-square&labelColor=09090b" alt="MIT License" /></a>
</p>

</div>

<p align="center">
  <a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?explode=1">
    <img src="assets/hero-demo.gif" alt="Awesome Nano Banana 3D — Interactive Multi-Layer 3D Tilt & Exploded View Demo" width="780" />
  </a>
</p>

---

## ✨ Why Multi-Layer 3D Changes Everything

**Nano Banana 3** (launched December 2026) introduced native **Layer Decomposition** — splitting a single flat illustration or photograph into **3–6 full-canvas registered RGBA PNGs** with automatically inpainted backdrops (`Layer 0`) and isolated foreground subjects.

Stack those transparent slices along the Z-axis and any static AI image becomes a **living 3D diorama**:
- **60fps Tactile 3D Tilt & Gyroscope Parallax** — reacts smoothly to mouse movement, touch drag, and mobile tilt with dynamic specular sheen.
- **One-Click Exploded Layer View** — pull a 2D composition apart into floating isometric glass planes to inspect every layer's Z-depth and alpha cutout.
- **Scroll-Driven Parallax Theatre** — preview cinematic scroll storytelling powered by differential plane velocities.
- **Drop-In DIY Studio & Standalone Export** — drag your own Nano Banana 3 PNG layers into the browser, tune Z-depths, and export a **< 6KB self-contained `.html` 3D card** or a PR-ready `scene.json`.

---

## 🖼️ Interactive Showcase Gallery

> **Note:** The starter collection below ships out-of-the-box with 5 multi-plane RGBA showcase packs so you can experience assembled 3D tilt, exploded view, and scroll parallax immediately. Run `npm run decompose` or open a PR to add native Nano Banana 3 decomposed artworks!

<table>
  <tr>
    <td align="center" width="33%"><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=alpine-paper-diorama&explode=1"><img src="scenes/alpine-paper-diorama/preview.png" alt="Alpine Paper Shadowbox" width="240" /></a><br/><b><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=alpine-paper-diorama&explode=1">Alpine Paper Shadowbox</a></b><br/><code>papercut</code> · <sub>5 RGBA layers</sub></td>
    <td align="center" width="33%"><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=deep-sea-observatory&explode=1"><img src="scenes/deep-sea-observatory/preview.png" alt="Deep Sea Observatory" width="240" /></a><br/><b><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=deep-sea-observatory&explode=1">Deep Sea Observatory</a></b><br/><code>scifi</code> · <sub>5 RGBA layers</sub></td>
    <td align="center" width="33%"><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=floating-torii-island&explode=1"><img src="scenes/floating-torii-island/preview.png" alt="Floating Torii Island" width="240" /></a><br/><b><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=floating-torii-island&explode=1">Floating Torii Island</a></b><br/><code>diorama</code> · <sub>5 RGBA layers</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=neon-tokyo-alley&explode=1"><img src="scenes/neon-tokyo-alley/preview.png" alt="Neon Tokyo Rain Alley" width="240" /></a><br/><b><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=neon-tokyo-alley&explode=1">Neon Tokyo Rain Alley</a></b><br/><code>cyberpunk</code> · <sub>5 RGBA layers</sub></td>
    <td align="center" width="33%"><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=swiss-vinyl-editorial&explode=1"><img src="scenes/swiss-vinyl-editorial/preview.png" alt="Swiss Vinyl Edition 03" width="240" /></a><br/><b><a href="https://neoxue-ai.github.io/awesome-nano-banana-3d/?scene=swiss-vinyl-editorial&explode=1">Swiss Vinyl Edition 03</a></b><br/><code>editorial</code> · <sub>5 RGBA layers</sub></td>
    <td width="33%"></td>
  </tr>
</table>

### Depth Stack Anatomy

- **Alpine Paper Shadowbox** — [`scenes/alpine-paper-diorama/scene.json`](scenes/alpine-paper-diorama/scene.json)
  - Depth stack: `L0: Aurora Backplate (-118px)` → `L1: Alpine Snow Peaks (-54px)` → `L2: Pine Ridge & Lake (+4px)` → `L3: Backlit A-Frame Cabin (+66px)` → `L4: Pine Vignette & Snow (+132px)`
- **Deep Sea Observatory** — [`scenes/deep-sea-observatory/scene.json`](scenes/deep-sea-observatory/scene.json)
  - Depth stack: `L0: Abyssal God-Rays (-118px)` → `L1: Bioluminescent Whale (-46px)` → `L2: Coral & Jellyfish (+12px)` → `L3: Brass Porthole Frame (+76px)` → `L4: Bubbles & Plankton (+132px)`
- **Floating Torii Island** — [`scenes/floating-torii-island/scene.json`](scenes/floating-torii-island/scene.json)
  - Depth stack: `L0: Twilight Cloud Sea (-112px)` → `L1: Sunlit Clouds & Cranes (-50px)` → `L2: Mossy Floating Island (+6px)` → `L3: Vermilion Torii & Lanterns (+68px)` → `L4: Drifting Sakura Petals (+130px)`
- **Neon Tokyo Rain Alley** — [`scenes/neon-tokyo-alley/scene.json`](scenes/neon-tokyo-alley/scene.json)
  - Depth stack: `L0: Midnight Megacity (-110px)` → `L1: Neon Kanji Billboards (-48px)` → `L2: Monorail Overpass (+8px)` → `L3: Banana Ramen Stall (+70px)` → `L4: Rain & Lens Bokeh (+128px)`
- **Swiss Vinyl Edition 03** — [`scenes/swiss-vinyl-editorial/scene.json`](scenes/swiss-vinyl-editorial/scene.json)
  - Depth stack: `L0: Chiaroscuro Concrete (-110px)` → `L1: Swiss Grid & Arc (-46px)` → `L2: Glossy Vinyl & Sleeve (+12px)` → `L3: Editorial Typography (+72px)` → `L4: Optical Glass Prism (+128px)`

---

## 🚀 Live 3D Gallery & DIY Studio

Run the interactive museum gallery & drag-and-drop DIY studio locally in 10 seconds (or enable **GitHub Pages** via Actions using the included `.github/workflows/deploy.yml`):

```bash
git clone https://github.com/NeoXue-ai/awesome-nano-banana-3d.git
cd awesome-nano-banana-3d
npm install
npm run dev
```

### Turn Any Image into a Multi-Layer 3D Scene (Nano Banana 3 CLI)

```bash
# Decompose a local image via gemini-nano-banana-3 and scaffold scenes/<slug>/
GEMINI_API_KEY=your_api_key npm run decompose -- \
  --slug cyber-lantern-street \
  --title "Cyber Lantern Street" \
  --category cyberpunk \
  --layers 5 \
  --input ./my-artwork.png

# Validate assets & sync READMEs
npm run validate && npm run build-readme
```

*(Pass `--dry-run` to inspect the exact Gemini `v1beta` Layer Decomposition request payload without spending quota.)*

---

## 🎨 Prompt Blueprints for Clean Layer Separation

The secret to jaw-dropping multi-layer 3D parallax is prompting for **distinct depth planes** and **clean silhouette separation**:

<details>
<summary><b>5-Plane Layered Diorama Blueprint</b> — <code>Best for Exploded View</code></summary>

```text
Create a dramatic 4:5 vertical scene designed explicitly for 5-layer depth separation: (Layer 0) expansive atmospheric sky & distant horizon mist with zero foreground clutter, (Layer 1) silhouetted far architecture or mountain ridge, (Layer 2) luminous midground focal landscape, (Layer 3) razor-sharp hero subject centered with clean outer silhouette and rim lighting, (Layer 4) floating foreground framing elements, bokeh particles, or drifting petals at the edges. Cinema lighting, cohesive color grade, crisp object boundaries.
```

</details>

<details>
<summary><b>Physical Shadowbox Paper-Cut</b> — <code>Zero Matting Halo</code></summary>

```text
Luxury museum backlit paper-cut shadowbox diorama in 5 distinct depth planes, fine matte cotton cardstock texture, each plane clearly separated in Z-depth from glowing aurora backplate through layered mountain silhouettes, pine canopy, warm backlit cabin centerpiece, to a dark silhouetted foreground frame. Crisp die-cut edges ideal for clean RGBA layer decomposition.
```

</details>

<details>
<summary><b>Neo-Swiss Floating Typography Poster</b> — <code>Editable Text + Layers</code></summary>

```text
High-fashion Swiss editorial exhibition poster structured in 5 independent visual planes: subtle archival paper backdrop with diagonal spotlight, bold geometric color arc, floating glossy hero object with soft cast separation, razor-sharp oversized grotesque headline typography, and foreground translucent optical glass prism flare. Clean spatial separation for interactive 3D card parallax.
```

</details>

---

## 📚 Curated Awesome Resources

### Official Capabilities & Demos

- **[google-gemini/demolab — nano-banana-parallax](https://github.com/google-gemini/demolab)** `Official Skill` — Google Gemini's official agent skill for turning Nano Banana 3 transparent RGBA layers into scroll-driven 4K multi-plane 2.5D parallax storytelling sites.
- **[Google AI Studio & Gemini API (gemini-nano-banana-3)](https://ai.google.dev/)** `API & Docs` — Access native Layer Decomposition (3–6 full-canvas RGBA layers with inpainted Layer 0 backdrops), editable layered SVGs, and dense visual perception maps.
- **[Google DeepMind / Official Blog](https://blog.google/)** `Announcement` — Release deep-dive into Nano Banana 3 spatial understanding, shadow-aware object isolation, and multi-layer editing workflows.

### Open-Source 3D Viewers & Pipelines

- **[xikhar/playbanana3](https://github.com/xikhar/playbanana3)** `WebGL / 3D` — Client-side browser 3D scene reconstruction powered by Nano Banana 3 depth maps, surface normals, and segmentation layers—complete with dynamic relighting and GLB export.
- **[Programalyst/nano-banana-3d](https://github.com/Programalyst/nano-banana-3d)** `Image-to-3D` — Open-source pipeline bridging Nano Banana consistent multi-view generation with Tencent Hunyuan3D to produce full 3D mesh assets.
- **[ketthub/Nano-banana-lab](https://github.com/ketthub/Nano-banana-lab)** `Local Lab` — Local-first serverless workbench for Gemini image generation with parallel batch runs and direct filesystem sync.

### Prompt Libraries & Community Lists

- **[nexu-io/awesome-nano-banana-3-prompts](https://github.com/nexu-io/awesome-nano-banana-3-prompts)** `NB3 Prompts` — Curated Nano Banana 3 prompt library spanning Smart Layers, Precision Masking, Transparent PNGs, Editable SVG, and 8K upscaling.
- **[JimmyLv/awesome-nano-banana](https://github.com/JimmyLv/awesome-nano-banana)** `Community` — Foundational community showcase tracking creative Nano Banana workflows, edits, and visual case studies.
- **[ZeroLu/awesome-nanobanana-pro](https://github.com/ZeroLu/awesome-nanobanana-pro)** `Gallery` — High-volume multi-language prompt engineering showcase covering 3D dioramas, isometric cutaways, and product visuals.

---

## 🤝 Contribute Your Own 3D Scene

We built this repo as a **Single-Source-of-Truth** showcase:
1. Drop your layered PNGs + `scene.json` into `scenes/<your-slug>/` (or export `scene.json` straight from the DIY Studio).
2. Run `npm run validate && npm run build-readme`.
3. Open a Pull Request — CI automatically verifies your schema, asset budgets, and deploys to the live gallery upon merge!

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full 3-step guide.

---

<p align="center">
  If this sparks an idea for your next 3D web experience, consider giving it a ⭐ on GitHub!
</p>
