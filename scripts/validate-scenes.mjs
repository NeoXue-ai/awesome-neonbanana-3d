#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSceneData } from './lib/scene-schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SCENES_DIR = path.join(ROOT, 'scenes');
const MAX_ASSET_BYTES = 3 * 1024 * 1024; // 3 MB per layer file

function main() {
  if (!fs.existsSync(SCENES_DIR)) {
    console.error('Error: scenes/ directory does not exist.');
    process.exit(1);
  }

  const CURATED_ORDER = [
    'kyoto-lantern-bridge',
    'dunhuang-flying-apsara',
    'obsidian-chronograph-float',
    'abyssal-whale-cathedral',
    'cyber-shibuya-samurai',
    'neon-sneaker-portal',
    'nordic-papercut-aurora',
    'orbital-crystal-astronaut',
    'ghibli-sea-train-station',
    'swiss-vinyl-kinetic',
    'jade-dragon-sanctuary',
    'tokyo-mecha-hangar',
    'baroque-perfume-garden',
    'origami-koi-waterfall',
    'venice-floating-library',
    'celestial-clockwork-owl',
    'brutalist-desert-monolith',
    'mars-glass-greenhouse',
    'miniature-bonsai-terrarium',
    'midnight-sakura-ramen-cat',
  ];

  const slugs = fs
    .readdirSync(SCENES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort((a, b) => {
      const ia = CURATED_ORDER.indexOf(a);
      const ib = CURATED_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

  if (slugs.length === 0) {
    console.error('Error: No scene folders found in scenes/.');
    process.exit(1);
  }

  let hasError = false;
  const manifest = [];

  for (const slug of slugs) {
    const sceneDir = path.join(SCENES_DIR, slug);
    const jsonPath = path.join(sceneDir, 'scene.json');
    const previewPath = path.join(sceneDir, 'preview.png');
    const sceneErrors = [];

    if (!fs.existsSync(jsonPath)) {
      sceneErrors.push('Missing scene.json');
    } else {
      let parsed;
      try {
        parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      } catch (err) {
        sceneErrors.push(`Invalid JSON in scene.json: ${err.message}`);
      }

      if (parsed) {
        const result = validateSceneData(parsed, slug);
        if (!result.valid) {
          sceneErrors.push(...result.errors);
        } else {
          for (const layer of result.normalized.layers) {
            const filePath = path.join(sceneDir, layer.file);
            if (!fs.existsSync(filePath)) {
              sceneErrors.push(`Missing layer image: ${layer.file}`);
            } else {
              const stats = fs.statSync(filePath);
              if (stats.size === 0) {
                sceneErrors.push(`Layer image is empty: ${layer.file}`);
              } else if (stats.size > MAX_ASSET_BYTES) {
                sceneErrors.push(
                  `Layer image "${layer.file}" exceeds 3MB budget (${(stats.size / 1024 / 1024).toFixed(2)}MB)`,
                );
              }
            }
          }

          if (!fs.existsSync(previewPath)) {
            sceneErrors.push('Missing preview.png thumbnail');
          } else {
            const pStats = fs.statSync(previewPath);
            if (pStats.size > MAX_ASSET_BYTES) {
              sceneErrors.push(
                `preview.png exceeds 3MB budget (${(pStats.size / 1024 / 1024).toFixed(2)}MB)`,
              );
            }
          }

          if (sceneErrors.length === 0) {
            manifest.push(result.normalized);
          }
        }
      }
    }

    if (sceneErrors.length > 0) {
      hasError = true;
      console.error(`✖ scenes/${slug}:`);
      for (const e of sceneErrors) {
        console.error(`  - ${e}`);
      }
    } else {
      const layerCount = manifest[manifest.length - 1].layers.length;
      console.log(`✔ scenes/${slug} (${layerCount} layers verified)`);
    }
  }

  if (hasError) {
    process.exit(1);
  }

  const manifestOut = path.join(ROOT, 'data', 'scenes-manifest.json');
  fs.mkdirSync(path.dirname(manifestOut), { recursive: true });
  fs.writeFileSync(
    manifestOut,
    JSON.stringify({ generatedAt: new Date().toISOString(), count: manifest.length, scenes: manifest }, null, 2) + '\n',
    'utf8',
  );
  console.log(`\n✨ Validated ${manifest.length} scenes and updated data/scenes-manifest.json`);
}

main();
