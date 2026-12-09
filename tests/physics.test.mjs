import { describe, expect, it } from 'vitest';
import {
  clamp,
  computeAmbientBreathing,
  computeLayerTransform,
  computeTiltFromPointer,
} from '../web/src/core/physics.ts';

describe('3D stage physics math', () => {
  it('clamps pointer tilt cleanly within maxTilt bounds', () => {
    const tilt = computeTiltFromPointer(2.5, -2.5, 16, true);
    expect(tilt.rotateX).toBe(16);
    expect(tilt.rotateY).toBe(16);
    expect(tilt.glareX).toBe(100);
    expect(tilt.glareY).toBe(0);
    expect(tilt.glareOpacity).toBeGreaterThan(0.2);
  });

  it('separates layers symmetrically along Z in explode mode', () => {
    const back = computeLayerTransform({
      index: 0,
      totalLayers: 5,
      depth: -110,
      scale: 1.15,
      mode: 'explode',
      explodeAmount: 1,
      explodeSpread: 70,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      spotlightIndex: null,
    });
    const front = computeLayerTransform({
      index: 4,
      totalLayers: 5,
      depth: 120,
      scale: 1.01,
      mode: 'explode',
      explodeAmount: 1,
      explodeSpread: 70,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      spotlightIndex: null,
    });
    expect(back.translateZ).toBe(-140);
    expect(front.translateZ).toBe(140);
    expect(front.dimmed).toBe(false);
  });

  it('dims sibling layers and boosts focused layer when spotlighted', () => {
    const sibling = computeLayerTransform({
      index: 1,
      totalLayers: 5,
      depth: -40,
      scale: 1.08,
      mode: 'explode',
      explodeAmount: 1,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      spotlightIndex: 3,
    });
    const focused = computeLayerTransform({
      index: 3,
      totalLayers: 5,
      depth: 60,
      scale: 1.01,
      mode: 'explode',
      explodeAmount: 1,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      spotlightIndex: 3,
    });
    expect(sibling.dimmed).toBe(true);
    expect(focused.dimmed).toBe(false);
    expect(focused.translateZ).toBe(84); // (3 - 2) * 60 + 24 spotlight pop
  });

  it('moves foreground and background in opposite vertical parallax in scroll mode', () => {
    const bg = computeLayerTransform({
      index: 0,
      totalLayers: 5,
      depth: -120,
      scale: 1.15,
      mode: 'scroll',
      explodeAmount: 0,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 1,
      spotlightIndex: null,
    });
    const fg = computeLayerTransform({
      index: 4,
      totalLayers: 5,
      depth: 120,
      scale: 1.02,
      mode: 'scroll',
      explodeAmount: 0,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 1,
      spotlightIndex: null,
    });
    expect(bg.translateY).toBeGreaterThan(0);
    expect(fg.translateY).toBeLessThan(0);
  });

  it('drives opposite-depth parallax pan and theatrical dolly zoom in reel mode', () => {
    const bg = computeLayerTransform({
      index: 0,
      totalLayers: 4,
      depth: -115,
      scale: 1.12,
      mode: 'reel',
      explodeAmount: 0,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      reelTime: 1.8,
      spotlightIndex: 3,
    });
    const fg = computeLayerTransform({
      index: 3,
      totalLayers: 4,
      depth: 122,
      scale: 1.04,
      mode: 'reel',
      explodeAmount: 0,
      explodeSpread: 60,
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
      reelTime: 1.8,
      spotlightIndex: 3,
    });
    expect(bg.translateX).toBeLessThan(0);
    expect(fg.translateX).toBeGreaterThan(0);
    expect(fg.scale).toBeGreaterThan(1.04);
    expect(bg.dimmed).toBe(true);
    expect(fg.dimmed).toBe(false);
    expect(fg.translateZ).toBeCloseTo(122 * 0.45 + 24, 1);
  });

  it('handles non-finite clamps and ambient breathing gracefully', () => {
    expect(clamp(Number.NaN, -1, 1)).toBe(-1);
    const breath = computeAmbientBreathing(2.5, 6);
    expect(Math.abs(breath.rx)).toBeLessThanOrEqual(6);
    expect(Math.abs(breath.ry)).toBeLessThanOrEqual(6);
  });
});
