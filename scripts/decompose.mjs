#!/usr/bin/env node
/**
 * Nano Banana 3 Multi-Layer Decomposition CLI
 *
 * Calls Google's Gemini API (`gemini-nano-banana-3`) to split an input image
 * or generated artwork into 3-6 full-canvas transparent RGBA PNG layers, then
 * scaffolds a ready-to-preview `scenes/<slug>/` folder with `scene.json`.
 *
 * Usage:
 *   GEMINI_API_KEY=xxx node scripts/decompose.mjs \
 *     --slug my-cyber-alley \
 *     --title "Cyber Alley" \
 *     --category cyberpunk \
 *     --input ./photo.png
 *
 *   # Or generate from a text prompt + inspect request payload in dry-run mode:
 *   node scripts/decompose.mjs --slug neon-garden --title "Neon Garden" \
 *     --prompt "Bioluminescent zen garden with distinct foreground lantern..." --dry-run
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ALLOWED_CATEGORIES, ALLOWED_ASPECT_RATIOS } from './lib/scene-schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function printHelp() {
  console.log(`
🍌 Nano Banana 3 Multi-Layer 3D Scene Scaffolder

Options:
  --slug <kebab-case>       Scene folder & ID (required)
  --title <string>          Display title (default: formatted slug)
  --title-zh <string>       Optional Chinese title
  --category <name>         One of: ${ALLOWED_CATEGORIES.join(', ')} (default: diorama)
  --aspect <ratio>          One of: ${ALLOWED_ASPECT_RATIOS.join(', ')} (default: 4/5)
  --layers <3..6>           Target RGBA layer count (default: 5)
  --input <path>            Local source image to decompose into layers
  --prompt <string>         Text prompt describing the scene & depth planes
  --author <name>           Your name (default: Community Creator)
  --github <handle>         Your GitHub username
  --model <model-id>        Gemini model ID (default: gemini-nano-banana-3)
  --dry-run                 Print API request payload without calling network
  --help                    Show this message

Environment:
  GEMINI_API_KEY            Required unless --dry-run is set
`);
}

function buildDepthCurve(count) {
  if (count <= 1) return [0];
  const minDepth = -110;
  const maxDepth = 120;
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return Math.round(minDepth + (maxDepth - minDepth) * t);
  });
}

function buildScaleCurve(count) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / Math.max(1, count - 1);
    return Number((1.15 - 0.14 * t).toFixed(2));
  });
}

function defaultLayerLabels(count) {
  const presets = [
    ['Inpainted Backdrop', '背景层（自动补全）'],
    ['Far Midground', '远景中层'],
    ['Core Midground', '中景主体'],
    ['Hero Foreground', '前景主角'],
    ['Atmospheric FX', '前景光影与氛围'],
    ['Front Accent', '最前景点缀'],
  ];
  return Array.from({ length: count }, (_, i) => presets[i] || [`Layer ${i}`, `图层 ${i}`]);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.slug) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }

  const slug = String(args.slug).trim();
  const title = args.title ? String(args.title) : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const titleZh = args['title-zh'] ? String(args['title-zh']) : title;
  const category = ALLOWED_CATEGORIES.includes(args.category) ? args.category : 'diorama';
  const aspectRatio = ALLOWED_ASPECT_RATIOS.includes(args.aspect) ? args.aspect : '4/5';
  const layerCount = Math.min(6, Math.max(3, Number(args.layers || 5)));
  const model = String(args.model || process.env.NANO_BANANA_MODEL || 'gemini-nano-banana-3');
  const prompt = String(
    args.prompt ||
      `Decompose this scene into ${layerCount} clean, full-canvas registered RGBA PNG layers ordered from Layer 0 (completely inpainted background) to Layer ${layerCount - 1} (foreground atmosphere & depth accent). Preserve consistent lighting, crisp edges, and transparent alpha backgrounds on foreground layers.`,
  );

  const parts = [{ text: prompt }];
  if (args.input) {
    const absInput = path.resolve(String(args.input));
    if (!fs.existsSync(absInput)) {
      console.error(`Error: input image not found: ${absInput}`);
      process.exit(1);
    }
    const ext = path.extname(absInput).toLowerCase();
    const mimeType = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : 'image/png';
    parts.push({
      inlineData: {
        mimeType,
        data: fs.readFileSync(absInput).toString('base64'),
      },
    });
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const requestBody = {
    contents: [{ role: 'user', parts }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: {
        aspectRatio: aspectRatio.replace('/', ':'),
        outputMimeType: 'image/png',
        layerDecomposition: {
          enabled: true,
          targetLayerCount: layerCount,
          inpaintBackground: true,
          alphaTransparency: true,
        },
      },
    },
  };

  if (args['dry-run']) {
    console.log('--- DRY RUN: Gemini Nano Banana 3 Layer Decomposition Request ---');
    console.log('Endpoint:', endpoint);
    const sanitized = structuredClone(requestBody);
    for (const part of sanitized.contents[0].parts) {
      if (part.inlineData) {
        part.inlineData.data = `<base64 ${part.inlineData.data.length} chars>`;
      }
    }
    console.log(JSON.stringify(sanitized, null, 2));
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY environment variable is required (or pass --dry-run).');
    process.exit(1);
  }

  console.log(`🍌 Requesting ${layerCount}-layer RGBA decomposition from ${model}...`);
  const res = await fetch(`${endpoint}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`API request failed (${res.status}):\n${body}`);
    process.exit(1);
  }

  const payload = await res.json();
  const imageParts = [];
  for (const candidate of payload.candidates || []) {
    for (const part of candidate.content?.parts || []) {
      const inline = part.inlineData || part.inline_data;
      if (inline?.data && String(inline.mimeType || inline.mime_type || '').startsWith('image/')) {
        imageParts.push(Buffer.from(inline.data, 'base64'));
      }
    }
  }

  if (imageParts.length < 2) {
    console.error(`Expected at least 2 RGBA layer images in API response, received ${imageParts.length}.`);
    process.exit(1);
  }

  const outDir = path.join(ROOT, 'scenes', slug);
  fs.mkdirSync(outDir, { recursive: true });

  const depths = buildDepthCurve(imageParts.length);
  const scales = buildScaleCurve(imageParts.length);
  const labels = defaultLayerLabels(imageParts.length);
  const layers = [];

  for (let i = 0; i < imageParts.length; i++) {
    const filename = `layer-${i}.png`;
    await sharp(imageParts[i]).png({ compressionLevel: 9 }).toFile(path.join(outDir, filename));
    layers.push({
      file: filename,
      label: labels[i][0],
      labelZh: labels[i][1],
      depth: depths[i],
      scale: scales[i],
      opacity: 1,
      blendMode: 'normal',
    });
  }

  // Composite flat preview.png from Layer 0..N
  const baseMeta = await sharp(path.join(outDir, 'layer-0.png')).metadata();
  const compositeInputs = layers.slice(1).map((l) => ({ input: path.join(outDir, l.file) }));
  await sharp(path.join(outDir, 'layer-0.png'))
    .resize(baseMeta.width, baseMeta.height)
    .composite(compositeInputs)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, 'preview.png'));

  const sceneConfig = {
    id: slug,
    title,
    titleZh,
    category,
    accent: '#eaff4a',
    ambientGlow: 'rgba(234, 255, 74, 0.22)',
    aspectRatio,
    maxTilt: 16,
    explodeSpread: 68,
    perspective: 1200,
    author: {
      name: String(args.author || 'Community Creator'),
      github: String(args.github || ''),
    },
    model,
    sourceType: 'nano-banana-3-api',
    prompt,
    decompositionNotes: `Decomposed into ${layers.length} full-canvas RGBA layers using ${model}.`,
    layers,
  };

  fs.writeFileSync(path.join(outDir, 'scene.json'), JSON.stringify(sceneConfig, null, 2) + '\n', 'utf8');
  console.log(`\n✨ Created scenes/${slug}/ with ${layers.length} layers + preview.png!`);
  console.log('Next steps:\n  1. npm run validate\n  2. npm run build-readme\n  3. npm run dev');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
