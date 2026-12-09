# Contributing to `awesome-nano-banana-3d` 🍌🧊

We love community multi-layer 3D artworks, Nano Banana 3 Layer Decomposition recipes, and open-source parallax tools!

Contributing a new interactive 3D scene takes **3 simple steps** — once merged, your scene automatically appears in both the **Live 3D Gallery** and the **English & Chinese READMEs**.

---

## Option A: Submit a Multi-Layer 3D Scene (Recommended)

### Step 1 — Create your scene folder

Add a kebab-case folder under `scenes/<your-scene-slug>/`:

```text
scenes/my-cyber-garden/
├── scene.json          # Metadata + layer Z-depth recipe
├── preview.png         # Flat composited thumbnail (for README & cards)
├── layer-0.png         # Background (inpainted full-bleed backdrop)
├── layer-1.png         # Far midground (transparent RGBA PNG)
├── layer-2.png         # Midground (transparent RGBA PNG)
├── layer-3.png         # Hero foreground (transparent RGBA PNG)
└── layer-4.png         # Foreground FX / bokeh / frame (transparent RGBA PNG)
```

> **Tip:** You can generate this folder automatically from Nano Banana 3 via:
> ```bash
> GEMINI_API_KEY=your_key npm run decompose -- \
>   --slug my-cyber-garden \
>   --title "Cyber Zen Garden" \
>   --category cyberpunk \
>   --input ./source.png
> ```
> Or drag your transparent PNGs into the **DIY Studio** on the live gallery, tune depths interactively, and click **Export `scene.json` PR Kit**!

### Step 2 — Validate & preview locally

```bash
npm install
npm run validate       # Checks scene.json schema, files, and < 3MB budget
npm run build-readme   # Auto-syncs README.md & README.zh-CN.md
npm run dev            # Inspect your 3D tilt, exploded view & scroll parallax locally
```

### Step 3 — Open a Pull Request

Open a PR with a short note (and optional GIF/screenshot of your exploded view!). Our GitHub Action (`validate-pr.yml`) will automatically verify your scene schema, image budgets, and build health.

---

## Option B: Suggest a Tool, Skill, or Prompt Recipe

Edit [`data/resources.json`](./data/resources.json), run `npm run build-readme`, and open a PR!

## Asset Guidelines

- **Layer count:** 2 to 8 full-canvas registered PNG/WebP files (all layers in a scene should share the same pixel dimensions, e.g., `800×1000` for `4/5`).
- **Budget:** Keep each image under **3 MB** (ideally `< 500 KB` via PNG compression) so the gallery loads instantaneously on mobile.
- **Originality & License:** Only submit assets you created or have the right to share under MIT / CC-BY.
