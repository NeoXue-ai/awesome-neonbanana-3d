# Implementation Plan: `awesome-nano-banana-3d`

**Date:** 2026-12-09
**Spec:** [2026-12-09-awesome-nano-banana-3d-design.md](../specs/2026-12-09-awesome-nano-banana-3d-design.md)

## Tasks

1. **Repo Foundation & Toolchain**
   - Create root `package.json`, `.gitignore`, `LICENSE`, `CONTRIBUTING.md`.
   - Install `vite`, `typescript`, `vitest`, `sharp` (for crisp PNG processing/compositing).
2. **High-Art 5-Scene Multi-Layer Showcase Pack (`scenes/`)**
   - Generate breathtaking Layer 0–4 transparent RGBA PNG packs (`800×1000` / crisp Retina 4:5 portrait) for all 5 signature themes (`neon-tokyo-alley`, `floating-torii-island`, `deep-sea-observatory`, `swiss-vinyl-editorial`, `alpine-paper-diorama`), combining bespoke high-craft AI backdrops (`image-generator`) with razor-sharp transparent foreground/midground/atmospheric PNG layers and composited `preview.png`.
   - Author rich `scene.json` files with real Nano Banana 3 layer-decomposition prompts and tuned Z-depth curves.
3. **Curated Awesome Resources, CLI & Automation Scripts (`data/`, `scripts/`)**
   - Write `data/resources.json` with verified Nano Banana 3 ecosystem tools, official links, ComfyUI nodes, and prompt recipes.
   - Write `scripts/lib/scene-schema.mjs`, `scripts/validate-scenes.mjs`, `scripts/build-readme.mjs`, and `scripts/decompose.mjs`.
   - Generate `README.md` and `README.zh-CN.md` from single source of truth.
4. **Interactive 3D Gallery, Exploded Stage & DIY Studio (`web/`)**
   - Build `physics.ts`, `exporter.ts`, `data.ts`.
   - Build `Stage3D.ts` (damped 3D tilt, specular glare, isometric Exploded View with floating depth tags, Layer Spotlight, Scroll Parallax Theatre, ambient breathing).
   - Build `GallerySection.ts`, `InspectorModal.ts`, `StudioModal.ts`, `ResourcesSection.ts`, and `main.css`.
   - Configure `vite.config.ts` to emit a clean GitHub Pages static bundle with relative base path support.
5. **Tests & GitHub Actions (`tests/`, `.github/workflows/`)**
   - Write comprehensive unit tests (`scene-schema`, `physics`, `exporter`) and run `vitest`.
   - Add `.github/workflows/validate-pr.yml` and `.github/workflows/deploy.yml`.
6. **Live Visual QA & Hero Demo Media (`assets/`)**
   - Launch production preview server, capture screenshots at desktop (`1440×900`) and mobile (`390×844`) across all views (Hero, Exploded, Inspector, Scroll Parallax, DIY Studio), verify zero console errors and zero layout issues.
   - Capture live 3D tilt + explode loop to `assets/hero-demo.gif` and `assets/og-preview.png` so the GitHub README looks jaw-dropping on first impression.
