export const ALLOWED_CATEGORIES = [
  'anime',
  'cyberpunk',
  'diorama',
  'scifi',
  'editorial',
  'papercut',
  'architecture',
  'fantasy',
  'product',
];

export const ALLOWED_ASPECT_RATIOS = ['4/5', '3/4', '1/1', '16/10', '16/9'];

export const ALLOWED_BLEND_MODES = [
  'normal',
  'screen',
  'multiply',
  'overlay',
  'lighten',
  'plus-lighter',
  'soft-light',
];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+\.(png|webp|jpg|jpeg|svg)$/;

/**
 * Pure schema validator for a scene.json object.
 * Does not touch the filesystem so it can run in unit tests and browser Studio.
 *
 * @param {unknown} input
 * @param {string} [expectedSlug]
 * @returns {{ valid: boolean; errors: string[]; normalized?: object }}
 */
export function validateSceneData(input, expectedSlug) {
  const errors = [];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, errors: ['scene.json must be a JSON object'] };
  }

  const s = /** @type {Record<string, any>} */ (input);

  if (typeof s.id !== 'string' || !SLUG_RE.test(s.id)) {
    errors.push('id must be a kebab-case slug (e.g. "neon-tokyo-alley")');
  } else if (expectedSlug && s.id !== expectedSlug) {
    errors.push(`id "${s.id}" must match folder name "${expectedSlug}"`);
  }

  if (typeof s.title !== 'string' || s.title.trim().length < 2 || s.title.trim().length > 80) {
    errors.push('title must be a non-empty string (2-80 chars)');
  }

  if (s.titleZh !== undefined && (typeof s.titleZh !== 'string' || s.titleZh.trim().length > 80)) {
    errors.push('titleZh must be a string up to 80 chars');
  }

  if (!ALLOWED_CATEGORIES.includes(s.category)) {
    errors.push(`category must be one of: ${ALLOWED_CATEGORIES.join(', ')}`);
  }

  if (!ALLOWED_ASPECT_RATIOS.includes(s.aspectRatio)) {
    errors.push(`aspectRatio must be one of: ${ALLOWED_ASPECT_RATIOS.join(', ')}`);
  }

  if (typeof s.prompt !== 'string' || s.prompt.trim().length < 10) {
    errors.push('prompt must be a string with at least 10 characters');
  }

  const maxTilt = s.maxTilt ?? 16;
  if (typeof maxTilt !== 'number' || !Number.isFinite(maxTilt) || maxTilt < 2 || maxTilt > 35) {
    errors.push('maxTilt must be a number between 2 and 35');
  }

  const explodeSpread = s.explodeSpread ?? 65;
  if (
    typeof explodeSpread !== 'number' ||
    !Number.isFinite(explodeSpread) ||
    explodeSpread < 20 ||
    explodeSpread > 160
  ) {
    errors.push('explodeSpread must be a number between 20 and 160');
  }

  const perspective = s.perspective ?? 1200;
  if (
    typeof perspective !== 'number' ||
    !Number.isFinite(perspective) ||
    perspective < 500 ||
    perspective > 3000
  ) {
    errors.push('perspective must be a number between 500 and 3000');
  }

  if (!s.author || typeof s.author !== 'object' || typeof s.author.name !== 'string' || !s.author.name.trim()) {
    errors.push('author.name is required');
  }

  if (!Array.isArray(s.layers) || s.layers.length < 2 || s.layers.length > 8) {
    errors.push('layers must be an array with 2 to 8 layer definitions');
  } else {
    const seenFiles = new Set();
    s.layers.forEach((layer, idx) => {
      const prefix = `layers[${idx}]`;
      if (!layer || typeof layer !== 'object') {
        errors.push(`${prefix} must be an object`);
        return;
      }
      if (typeof layer.file !== 'string' || !SAFE_FILENAME_RE.test(layer.file)) {
        errors.push(`${prefix}.file must be a safe image filename (png/webp/jpg/svg)`);
      } else if (seenFiles.has(layer.file)) {
        errors.push(`${prefix}.file "${layer.file}" is duplicated`);
      } else {
        seenFiles.add(layer.file);
      }

      if (typeof layer.label !== 'string' || !layer.label.trim()) {
        errors.push(`${prefix}.label is required`);
      }

      if (typeof layer.depth !== 'number' || !Number.isFinite(layer.depth) || layer.depth < -300 || layer.depth > 300) {
        errors.push(`${prefix}.depth must be a number between -300 and 300`);
      }

      const scale = layer.scale ?? 1;
      if (typeof scale !== 'number' || !Number.isFinite(scale) || scale < 0.5 || scale > 2.0) {
        errors.push(`${prefix}.scale must be a number between 0.5 and 2.0`);
      }

      const opacity = layer.opacity ?? 1;
      if (typeof opacity !== 'number' || !Number.isFinite(opacity) || opacity < 0 || opacity > 1) {
        errors.push(`${prefix}.opacity must be a number between 0 and 1`);
      }

      const blendMode = layer.blendMode ?? 'normal';
      if (!ALLOWED_BLEND_MODES.includes(blendMode)) {
        errors.push(`${prefix}.blendMode must be one of: ${ALLOWED_BLEND_MODES.join(', ')}`);
      }
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    normalized: {
      id: s.id,
      title: s.title.trim(),
      titleZh: typeof s.titleZh === 'string' ? s.titleZh.trim() : s.title.trim(),
      category: s.category,
      accent: typeof s.accent === 'string' ? s.accent : '#eaff4a',
      ambientGlow: typeof s.ambientGlow === 'string' ? s.ambientGlow : 'rgba(234, 255, 74, 0.22)',
      aspectRatio: s.aspectRatio,
      maxTilt,
      explodeSpread,
      perspective,
      author: {
        name: s.author.name.trim(),
        github: typeof s.author.github === 'string' ? s.author.github.trim() : '',
      },
      model: typeof s.model === 'string' ? s.model.trim() : 'gemini-nano-banana-3',
      sourceType: typeof s.sourceType === 'string' ? s.sourceType : 'community',
      prompt: s.prompt.trim(),
      decompositionNotes: typeof s.decompositionNotes === 'string' ? s.decompositionNotes.trim() : '',
      layers: s.layers.map((layer) => ({
        file: layer.file,
        label: layer.label.trim(),
        labelZh: typeof layer.labelZh === 'string' ? layer.labelZh.trim() : layer.label.trim(),
        depth: layer.depth,
        scale: layer.scale ?? 1,
        opacity: layer.opacity ?? 1,
        blendMode: layer.blendMode ?? 'normal',
      })),
    },
  };
}
