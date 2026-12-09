/**
 * Pure math & damped physics helpers for multi-layer 3D parallax,
 * isometric exploded view, and scroll-driven storytelling.
 */

export interface TiltAngles {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  glareOpacity: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * clamp(factor, 0, 1);
}

/**
 * Converts normalized pointer coordinates nx, ny in [-1, 1] into
 * natural 3D rotation angles and specular glare coordinates.
 */
export function computeTiltFromPointer(
  nx: number,
  ny: number,
  maxTiltDeg: number,
  active: boolean,
): TiltAngles {
  const cx = clamp(nx, -1, 1);
  const cy = clamp(ny, -1, 1);
  const clampedMax = clamp(maxTiltDeg, 0, 45);
  return {
    rotateX: Number((-cy * clampedMax).toFixed(3)),
    rotateY: Number((cx * clampedMax).toFixed(3)),
    glareX: Number(((cx * 0.5 + 0.5) * 100).toFixed(2)),
    glareY: Number(((cy * 0.5 + 0.5) * 100).toFixed(2)),
    glareOpacity: active ? Number((0.18 + Math.hypot(cx, cy) * 0.14).toFixed(3)) : 0,
  };
}

/**
 * Computes CSS translateZ (px), translateX/Y parallax shift (px), and scale
 * for an individual layer depending on mode (tilt, explode, scroll).
 */
export interface LayerTransformInput {
  index: number;
  totalLayers: number;
  depth: number;
  scale: number;
  mode: 'tilt' | 'explode' | 'reel' | 'scroll';
  explodeAmount: number; // 0..1
  explodeSpread: number; // px per step
  pointerX: number; // -1..1
  pointerY: number; // -1..1
  scrollProgress: number; // -1..1
  reelTime?: number;
  spotlightIndex: number | null;
}

export interface LayerTransformResult {
  translateX: number;
  translateY: number;
  translateZ: number;
  scale: number;
  dimmed: boolean;
}

export function computeLayerTransform(input: LayerTransformInput): LayerTransformResult {
  const {
    index,
    totalLayers,
    depth,
    scale,
    mode,
    explodeAmount,
    explodeSpread,
    pointerX,
    pointerY,
    scrollProgress,
    reelTime = 0,
    spotlightIndex,
  } = input;

  const centeredIndex = index - (totalLayers - 1) / 2;
  const focused = spotlightIndex !== null && spotlightIndex === index;
  const dimmed = spotlightIndex !== null && spotlightIndex !== index;

  if (mode === 'reel') {
    // Zero-AI-morphing 2.5D theatrical camera dolly + figure-8 parallax pan
    const depthRatio = depth / 115;
    const panX = Math.sin(reelTime * 0.72) * 26 * depthRatio;
    const panY = Math.sin(reelTime * 1.44) * 11 * depthRatio;
    const dolly = (Math.sin(reelTime * 0.55 - 0.6) * 0.5 + 0.5) * 0.085;
    const layerZoom = scale + dolly * (0.45 + Math.max(0, depthRatio + 1) * 0.45);
    const translateZ = depth * 0.45 + (focused ? 24 : 0);
    return {
      translateX: Number(panX.toFixed(2)),
      translateY: Number(panY.toFixed(2)),
      translateZ: Number(translateZ.toFixed(2)),
      scale: Number(layerZoom.toFixed(4)),
      dimmed,
    };
  }

  if (mode === 'explode' || explodeAmount > 0.001) {
    const t = mode === 'explode' ? clamp(explodeAmount, 0, 1) : clamp(explodeAmount, 0, 1);
    const assembledZ = depth * 0.42;
    const explodedZ = centeredIndex * explodeSpread + (focused ? 24 : 0);
    const z = lerp(assembledZ, explodedZ, t);
    const s = lerp(scale, 0.94 + (focused ? 0.03 : 0), t);
    const px = lerp((depth / 110) * pointerX * 14, 0, t);
    const py = lerp((depth / 110) * pointerY * 14, 0, t);
    return {
      translateX: Number(px.toFixed(2)),
      translateY: Number(py.toFixed(2)),
      translateZ: Number(z.toFixed(2)),
      scale: Number(s.toFixed(4)),
      dimmed,
    };
  }

  if (mode === 'scroll') {
    const p = clamp(scrollProgress, -1, 1);
    // Foreground moves faster against scroll; background drifts subtly
    const depthRatio = depth / 120;
    const translateY = -p * depthRatio * 68;
    const translateZ = depth * 0.36 + (focused ? 20 : 0);
    const dynamicScale = scale + Math.abs(p) * Math.max(0, depthRatio) * 0.04;
    return {
      translateX: 0,
      translateY: Number(translateY.toFixed(2)),
      translateZ: Number(translateZ.toFixed(2)),
      scale: Number(dynamicScale.toFixed(4)),
      dimmed,
    };
  }

  // Default: Tilt 3D mode (combines real translateZ + subtle X/Y stereo offset)
  const depthFactor = depth / 110;
  const translateX = pointerX * depthFactor * 18;
  const translateY = pointerY * depthFactor * 18;
  const translateZ = depth * 0.45 + (focused ? 26 : 0);
  return {
    translateX: Number(translateX.toFixed(2)),
    translateY: Number(translateY.toFixed(2)),
    translateZ: Number(translateZ.toFixed(2)),
    scale: Number((scale + (focused ? 0.025 : 0)).toFixed(4)),
    dimmed,
  };
}

/**
 * Generates smooth idle breathing rotation so hero artworks feel alive
 * even before the pointer interacts.
 */
export function computeAmbientBreathing(timeSec: number, amplitudeDeg = 5.5): { rx: number; ry: number } {
  return {
    rx: Number((Math.sin(timeSec * 0.85) * (amplitudeDeg * 0.65)).toFixed(3)),
    ry: Number((Math.cos(timeSec * 0.62) * amplitudeDeg).toFixed(3)),
  };
}
