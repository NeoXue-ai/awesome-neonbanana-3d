<div align="center">

<h1>🍌 Awesome NeonBanana 3D</h1>

<p><strong>Multi-Layer Stitched 3D Images · 2.5D Cinema Reel · Interactive Exploded-Layer Gallery · Zero-Backend DIY Studio</strong></p>
<p>Open-source companion to <strong><a href="https://neonbanana.xyz">NeonBanana.xyz</a></strong> — curated artworks, prompt blueprints, peel-back CLI tooling, and 60fps 2.5D/3D engines built for <strong>NeonBanana / Nano Banana 3</strong> (<code>gemini-nano-banana-3</code>) native <strong>Layer Decomposition</strong>.</p>

<p>
  <a href="https://neonbanana.xyz/nano-banana-3d-layers"><strong>🚀 Live 3D Gallery (neonbanana.xyz)</strong></a> ·
  <a href="https://neonbanana.xyz/nano-banana-3d-layers?studio=1"><strong>🛠️ DIY 3D Studio</strong></a> ·
  <a href="https://neonbanana.xyz/blog/how-to-make-3d-images-with-nano-banana-3"><strong>📖 3D Layers Guide</strong></a> ·
  <a href="https://neonbanana.xyz"><strong>⚡ NeonBanana AI Studio</strong></a> ·
  <a href="README.md"><strong>English</strong></a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="CONTRIBUTING.md">Submit Your 3D Scene (PR)</a>
</p>

<p>
  <a href="https://neonbanana.xyz/nano-banana-3d-layers"><img src="https://img.shields.io/badge/Live%20Demo-neonbanana.xyz-e5ff00?style=flat-square&labelColor=050608" alt="Live 3D Gallery on neonbanana.xyz" /></a>
  <img src="https://img.shields.io/badge/Model-gemini--nano--banana--3-38bdf8?style=flat-square&labelColor=050608" alt="Nano Banana 3" />
  <img src="https://img.shields.io/badge/Curated%203D%20Scenes-20-22c55e?style=flat-square&labelColor=050608" alt="Scenes count" />
  <img src="https://img.shields.io/badge/Runtime-%3C25KB%20Zero--WebGL-a855f7?style=flat-square&labelColor=050608" alt="Lightweight Runtime" />
  <a href="https://github.com/NeoXue-ai/awesome-neonbanana-3d/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-f4f4f5?style=flat-square&labelColor=050608" alt="MIT License" /></a>
</p>

</div>

<p align="center">
  <a href="https://neonbanana.xyz/nano-banana-3d-layers?explode=1">
    <img src="assets/hero-demo.gif" alt="Awesome NeonBanana 3D — Interactive Multi-Layer 3D Tilt & Exploded View Demo" width="780" />
  </a>
</p>

---

## ✨ Why Multi-Layer 3D Changes Everything

**Nano Banana 3** (launched December 2026) introduced native **Layer Decomposition** — splitting a single flat illustration or photograph into **3–6 full-canvas registered RGBA PNGs** with automatically inpainted backdrops (`Layer 0`) and isolated foreground subjects.

Stack those transparent slices along the Z-axis and any static AI image becomes a **living 3D diorama**:
- **Zero-AI-Morphing 2.5D Cinema Reel** — smooth theatrical dolly-in + figure-8 parallax camera drift over real painted brushstrokes.
- **One-Click Exploded Layer View** — pull a 2D composition apart into floating isometric glass planes to inspect every layer's Z-depth and alpha cutout.
- **60fps Tactile 3D Tilt & Gyroscope Parallax** — reacts smoothly to mouse movement, touch drag, and mobile tilt with dynamic specular sheen.
- **Drop-In DIY Studio & Standalone Export** — drag your own Nano Banana 3 PNG layers into the browser, tune Z-depths, and export a **< 6KB self-contained `.html` 3D card** or a PR-ready `scene.json`.

<p align="center">
  <a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">
    <img src="assets/breakdown-workflow.png" alt="Nano Banana 3 1+4 Multi-Layer RGBA Decomposition Workflow" width="780" />
  </a>
</p>

---

## 🖼️ Interactive 3D Showcase (20 Real `gemini-nano-banana-3` Masterpieces)

> **All 20 artworks across 9 creative genres were generated and peel-back decomposed directly with `gemini-nano-banana-3` into 4 pixel-aligned full-canvas RGBA PNG layers** (with complete inpainted backdrops behind occluded subjects!). Click any card to launch it exploded in 3D on **[neonbanana.xyz/nano-banana-3d-layers](https://neonbanana.xyz/nano-banana-3d-layers)**.

<p align="center">
  <a href="https://neonbanana.xyz/nano-banana-3d-layers">
    <img src="assets/gallery-20-mosaic.jpg" alt="20 Real Nano Banana 3 Multi-Layer 3D Masterpieces — Awesome NeonBanana 3D" width="780" />
  </a>
</p>

<table>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1"><img src="scenes/kyoto-lantern-bridge/preview.png" alt="Kyoto Lantern River" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">Kyoto Lantern River</a></b><br/><code>anime</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1"><img src="scenes/dunhuang-flying-apsara/preview.png" alt="Dunhuang Silk Apsara" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1">Dunhuang Silk Apsara</a></b><br/><code>fantasy</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1"><img src="scenes/obsidian-chronograph-float/preview.png" alt="Obsidian Tourbillon" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1">Obsidian Tourbillon</a></b><br/><code>product</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1"><img src="scenes/abyssal-whale-cathedral/preview.png" alt="Abyssal Whale Cathedral" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1">Abyssal Whale Cathedral</a></b><br/><code>scifi</code> · <sub>4 RGBA layers</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1"><img src="scenes/cyber-shibuya-samurai/preview.png" alt="Cyber Shibuya Ronin" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1">Cyber Shibuya Ronin</a></b><br/><code>cyberpunk</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1"><img src="scenes/neon-sneaker-portal/preview.png" alt="Hyper-Volt Sneaker" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1">Hyper-Volt Sneaker</a></b><br/><code>product</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1"><img src="scenes/nordic-papercut-aurora/preview.png" alt="Aurora Shadowbox" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1">Aurora Shadowbox</a></b><br/><code>papercut</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1"><img src="scenes/orbital-crystal-astronaut/preview.png" alt="Orbital Crystal Drift" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1">Orbital Crystal Drift</a></b><br/><code>scifi</code> · <sub>4 RGBA layers</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1"><img src="scenes/ghibli-sea-train-station/preview.png" alt="Shallow Sea Express" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1">Shallow Sea Express</a></b><br/><code>anime</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1"><img src="scenes/swiss-vinyl-kinetic/preview.png" alt="Kinetic Vinyl 07" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1">Kinetic Vinyl 07</a></b><br/><code>editorial</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1"><img src="scenes/jade-dragon-sanctuary/preview.png" alt="Jade Dragon Sanctuary" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1">Jade Dragon Sanctuary</a></b><br/><code>fantasy</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1"><img src="scenes/tokyo-mecha-hangar/preview.png" alt="Unit-09 Mecha Bay" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1">Unit-09 Mecha Bay</a></b><br/><code>cyberpunk</code> · <sub>4 RGBA layers</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1"><img src="scenes/baroque-perfume-garden/preview.png" alt="Velvet Rose Elixir" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1">Velvet Rose Elixir</a></b><br/><code>product</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1"><img src="scenes/origami-koi-waterfall/preview.png" alt="Origami Koi Cascade" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1">Origami Koi Cascade</a></b><br/><code>papercut</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=venice-floating-library&explode=1"><img src="scenes/venice-floating-library/preview.png" alt="Venice Sky Library" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=venice-floating-library&explode=1">Venice Sky Library</a></b><br/><code>architecture</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1"><img src="scenes/celestial-clockwork-owl/preview.png" alt="Clockwork Astral Owl" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1">Clockwork Astral Owl</a></b><br/><code>fantasy</code> · <sub>4 RGBA layers</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1"><img src="scenes/brutalist-desert-monolith/preview.png" alt="Solar Desert Monolith" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1">Solar Desert Monolith</a></b><br/><code>architecture</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1"><img src="scenes/mars-glass-greenhouse/preview.png" alt="Olympus Glass Dome" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1">Olympus Glass Dome</a></b><br/><code>scifi</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1"><img src="scenes/miniature-bonsai-terrarium/preview.png" alt="Cloud Bonsai Jar" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1">Cloud Bonsai Jar</a></b><br/><code>diorama</code> · <sub>4 RGBA layers</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1"><img src="scenes/midnight-sakura-ramen-cat/preview.png" alt="Midnight Sakura Ramen" width="190" /></a><br/><b><a href="https://neonbanana.xyz/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1">Midnight Sakura Ramen</a></b><br/><code>diorama</code> · <sub>4 RGBA layers</sub></td>
  </tr>
</table>

<details>
<summary><b>📐 Full Depth Stack Anatomy (20 Scenes × 4 Layers)</b></summary>

- **Kyoto Lantern River** — [`scenes/kyoto-lantern-bridge/scene.json`](scenes/kyoto-lantern-bridge/scene.json)
  - Depth stack: `L0: Milky Way & Sky Lanterns (-115px)` → `L1: Lantern River & Bathhouses (-42px)` → `L2: Wooden Bridge Railing (+46px)` → `L3: Girl in Crimson Kimono (+122px)`
- **Dunhuang Silk Apsara** — [`scenes/dunhuang-flying-apsara/scene.json`](scenes/dunhuang-flying-apsara/scene.json)
  - Depth stack: `L0: Lapis & Gold-Leaf Moon Sky (-115px)` → `L1: Sunlit Mogao Cliff Grottoes (-42px)` → `L2: Tang Crimson Eaves & Lotuses (+46px)` → `L3: Silk Apsara & Gilded Pipa (+122px)`
- **Obsidian Tourbillon** — [`scenes/obsidian-chronograph-float/scene.json`](scenes/obsidian-chronograph-float/scene.json)
  - Depth stack: `L0: Champagne Studio Cyclorama (-115px)` → `L1: Obsidian Pedestal & Mist (-42px)` → `L2: Black Titanium Chronograph (+46px)` → `L3: Exploded Gold Gear Ring (+122px)`
- **Abyssal Whale Cathedral** — [`scenes/abyssal-whale-cathedral/scene.json`](scenes/abyssal-whale-cathedral/scene.json)
  - Depth stack: `L0: Abyssal Sunbeam Trench (-115px)` → `L1: Bioluminescent Whale & Pillars (-42px)` → `L2: Sunken Gothic Archway (+46px)` → `L3: Deep-Sea Brass Diver (+122px)`
- **Cyber Shibuya Ronin** — [`scenes/cyber-shibuya-samurai/scene.json`](scenes/cyber-shibuya-samurai/scene.json)
  - Depth stack: `L0: Lightning Megatower Sky (-116px)` → `L1: Holographic Koi Canyon (-44px)` → `L2: Wet Rooftop Parapet (+48px)` → `L3: Cyber Ronin & Katana (+124px)`
- **Hyper-Volt Sneaker** — [`scenes/neon-sneaker-portal/scene.json`](scenes/neon-sneaker-portal/scene.json)
  - Depth stack: `L0: Obsidian Ultraviolet Studio (-115px)` → `L1: Acid-Lime Laser Portal & Floor (-42px)` → `L2: Sculpted Hyper-Volt Sneaker (+46px)` → `L3: Flying Crystal Shards & Chrome (+122px)`
- **Aurora Shadowbox** — [`scenes/nordic-papercut-aurora/scene.json`](scenes/nordic-papercut-aurora/scene.json)
  - Depth stack: `L0: Backlit Aurora Paper Sky (-115px)` → `L1: Tiered Indigo Paper Peaks (-42px)` → `L2: Warm Backlit Nordic Cabin (+46px)` → `L3: Die-Cut Stag & Pine Frame (+122px)`
- **Orbital Crystal Drift** — [`scenes/orbital-crystal-astronaut/scene.json`](scenes/orbital-crystal-astronaut/scene.json)
  - Depth stack: `L0: Emerald & Gold Nebula (-120px)` → `L1: Ringed Turquoise Planet (-48px)` → `L2: Crystal Asteroid Ring (+48px)` → `L3: Gold-Visor Astronaut (+126px)`
- **Shallow Sea Express** — [`scenes/ghibli-sea-train-station/scene.json`](scenes/ghibli-sea-train-station/scene.json)
  - Depth stack: `L0: Giant Summer Cloud Sky (-115px)` → `L1: Sea Shelter & Island Lighthouse (-42px)` → `L2: Crimson Coastal Sea Train (+46px)` → `L3: Traveler on Stone Platform (+122px)`
- **Kinetic Vinyl 07** — [`scenes/swiss-vinyl-kinetic/scene.json`](scenes/swiss-vinyl-kinetic/scene.json)
  - Depth stack: `L0: Archival Sunlit Gallery Wall (-115px)` → `L1: Vermilion Sculptural Ribbon (-42px)` → `L2: Floating 12-Inch Vinyl Disc (+46px)` → `L3: Chrome "07" & Glass Prism (+122px)`
- **Jade Dragon Sanctuary** — [`scenes/jade-dragon-sanctuary/scene.json`](scenes/jade-dragon-sanctuary/scene.json)
  - Depth stack: `L0: Full Moon & Cloud Sea (-118px)` → `L1: Cliffside Celestial Palace (-44px)` → `L2: White-Jade Eastern Dragon (+46px)` → `L3: Crimson Pine & Talismans (+124px)`
- **Unit-09 Mecha Bay** — [`scenes/tokyo-mecha-hangar/scene.json`](scenes/tokyo-mecha-hangar/scene.json)
  - Depth stack: `L0: Sunlit Hangar Concrete Bay (-115px)` → `L1: Colossal Unit-09 Mecha (-42px)` → `L2: Yellow Steel Gantry & Cables (+46px)` → `L3: Orange-Suited Mechanic (+122px)`
- **Velvet Rose Elixir** — [`scenes/baroque-perfume-garden/scene.json`](scenes/baroque-perfume-garden/scene.json)
  - Depth stack: `L0: Nocturnal Burgundy Conservatory (-115px)` → `L1: Baroque Marble Rose Arch (-42px)` → `L2: Emerald & Gold Crystal Flacon (+46px)` → `L3: Drifting Rose Petals & Dew (+122px)`
- **Origami Koi Cascade** — [`scenes/origami-koi-waterfall/scene.json`](scenes/origami-koi-waterfall/scene.json)
  - Depth stack: `L0: Backlit Washi Sun Parchment (-115px)` → `L1: Paper-Cut Maple & Red Bridge (-42px)` → `L2: Sculpted Paper Waterfall Waves (+46px)` → `L3: Leaping Origami Koi Pair (+122px)`
- **Venice Sky Library** — [`scenes/venice-floating-library/scene.json`](scenes/venice-floating-library/scene.json)
  - Depth stack: `L0: Golden Hour Italian Sky (-115px)` → `L1: Impossible Canal Book Palace (-42px)` → `L2: Ivory Marble Bridge & Ivy (+46px)` → `L3: Crimson Gondola & Lantern (+122px)`
- **Clockwork Astral Owl** — [`scenes/celestial-clockwork-owl/scene.json`](scenes/celestial-clockwork-owl/scene.json)
  - Depth stack: `L0: Constellation Velvet Sky (-115px)` → `L1: Gothic Observatory & Orrery (-42px)` → `L2: Engraved Brass Astrolabe Rings (+46px)` → `L3: Filigree Sapphire Mechanical Owl (+122px)`
- **Solar Desert Monolith** — [`scenes/brutalist-desert-monolith/scene.json`](scenes/brutalist-desert-monolith/scene.json)
  - Depth stack: `L0: Blazing Amber Solar Sky (-115px)` → `L1: Triangular Obsidian Monolith (-42px)` → `L2: Brutalist Concrete Archway (+46px)` → `L3: Ivory-Cloaked Dune Nomad (+122px)`
- **Olympus Glass Dome** — [`scenes/mars-glass-greenhouse/scene.json`](scenes/mars-glass-greenhouse/scene.json)
  - Depth stack: `L0: Martian Canyon & Twin Moons (-115px)` → `L1: Lush Hydroponic Terraces (-42px)` → `L2: Hexagonal Geodesic Glass Ribs (+46px)` → `L3: Mars Botanist & Emerald Ferns (+122px)`
- **Cloud Bonsai Jar** — [`scenes/miniature-bonsai-terrarium/scene.json`](scenes/miniature-bonsai-terrarium/scene.json)
  - Depth stack: `L0: Golden Studio Window Bokeh (-115px)` → `L1: Blown Glass Apothecary Shell (-42px)` → `L2: Miniature Sakura Bonsai Shrine (+46px)` → `L3: Mossy Desk & Lantern Spirit (+122px)`
- **Midnight Sakura Ramen** — [`scenes/midnight-sakura-ramen-cat/scene.json`](scenes/midnight-sakura-ramen-cat/scene.json)
  - Depth stack: `L0: Starry Midnight Alley (-114px)` → `L1: Lantern Ramen Facade (-44px)` → `L2: Counter & Steaming Ramen (+46px)` → `L3: Calico Cat & Sakura (+124px)`

</details>

---

## 🚀 Live 3D Gallery & DIY Studio

Try the interactive museum gallery & drag-and-drop DIY studio live at **[neonbanana.xyz/nano-banana-3d-layers](https://neonbanana.xyz/nano-banana-3d-layers)** (powered by [NeonBanana.xyz](https://neonbanana.xyz)), or run it locally in 10 seconds:

```bash
git clone https://github.com/NeoXue-ai/awesome-neonbanana-3d.git
cd awesome-neonbanana-3d
npm install
npm run dev
```

### Turn Any Image into a Multi-Layer 3D Scene (Nano Banana 3 Peel-Back CLI)

```bash
# Peel-back decompose a local image via gemini-nano-banana-3 into 4 clean RGBA layers
GEMINI_API_KEY=your_api_key npm run decompose -- \
  --slug cyber-lantern-street \
  --title "Cyber Lantern Street" \
  --category cyberpunk \
  --input ./my-artwork.png \
  --l3 "foreground cyberpunk samurai" \
  --l2 "wet bridge railing" \
  --l1 "neon canal storefronts"

# Validate assets & sync READMEs
npm run validate && npm run build-readme
```

*(Also supports OpenAI/Gemini-compatible gateways via `TUZI_BASE_URL` + `TUZI_API_KEY`. Pass `--dry-run` to inspect the exact peel-back & semantic alpha matte pipeline without spending quota.)*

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
