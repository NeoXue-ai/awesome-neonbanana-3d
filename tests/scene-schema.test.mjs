import { describe, expect, it } from 'vitest';
import { validateSceneData } from '../scripts/lib/scene-schema.mjs';

const validScene = {
  id: 'neon-tokyo-alley',
  title: 'Neon Tokyo Rain Alley',
  titleZh: '雨夜新东京霓虹巷',
  category: 'cyberpunk',
  aspectRatio: '4/5',
  maxTilt: 16,
  explodeSpread: 68,
  perspective: 1200,
  author: { name: 'Creator', github: 'creator' },
  prompt: 'Rain-slicked Neo-Tokyo alley split into 5 clean RGBA layers.',
  layers: [
    { file: 'layer-0.png', label: 'Skyline', depth: -100, scale: 1.15, opacity: 1, blendMode: 'normal' },
    { file: 'layer-1.png', label: 'Neon', depth: 40, scale: 1.02, opacity: 1, blendMode: 'screen' },
  ],
};

describe('validateSceneData', () => {
  it('accepts a valid scene and normalizes optional fields', () => {
    const res = validateSceneData(validScene, 'neon-tokyo-alley');
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
    expect(res.normalized.layers).toHaveLength(2);
    expect(res.normalized.layers[0].labelZh).toBe('Skyline');
  });

  it('rejects slug mismatch against expected folder name', () => {
    const res = validateSceneData(validScene, 'different-folder');
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('must match folder name'))).toBe(true);
  });

  it('rejects out-of-bounds depth and duplicate layer filenames', () => {
    const bad = {
      ...validScene,
      layers: [
        { file: 'layer-0.png', label: 'A', depth: -500 },
        { file: 'layer-0.png', label: 'B', depth: 50, blendMode: 'invalid-mode' },
      ],
    };
    const res = validateSceneData(bad);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('depth'))).toBe(true);
    expect(res.errors.some((e) => e.includes('duplicated'))).toBe(true);
    expect(res.errors.some((e) => e.includes('blendMode'))).toBe(true);
  });

  it('rejects scenes with fewer than 2 layers', () => {
    const single = { ...validScene, layers: [validScene.layers[0]] };
    const res = validateSceneData(single);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('2 to 8'))).toBe(true);
  });
});
