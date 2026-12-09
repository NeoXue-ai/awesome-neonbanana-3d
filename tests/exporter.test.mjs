import { describe, expect, it } from 'vitest';
import { generatePrSceneJson, generateStandaloneHtml } from '../web/src/core/exporter.ts';
import { validateSceneData } from '../scripts/lib/scene-schema.mjs';

describe('standalone HTML & PR scene exporter', () => {
  it('generates valid escaped standalone HTML containing every layer and runtime controls', () => {
    const html = generateStandaloneHtml({
      title: 'Cyber <Test> "Alley"',
      aspectRatio: '4/5',
      accent: '#eaff4a',
      maxTilt: 16,
      explodeSpread: 68,
      perspective: 1200,
      layers: [
        { label: 'Backdrop', src: 'data:image/png;base64,AAA', depth: -100, scale: 1.15, opacity: 1, blendMode: 'normal' },
        { label: 'Foreground', src: 'data:image/png;base64,BBB', depth: 100, scale: 1.02, opacity: 0.9, blendMode: 'screen' },
      ],
    });

    expect(html).toContain('<!doctype html>');
    expect(html).toContain('Cyber &lt;Test&gt; &quot;Alley&quot;');
    expect(html).not.toContain('Cyber <Test>');
    expect(html).toContain('data:image/png;base64,AAA');
    expect(html).toContain('data:image/png;base64,BBB');
    expect(html).toContain('toggleExplode');
    expect(html).toContain('aspect-ratio: 4 / 5');
  });

  it('produces PR scene.json that passes schema validation cleanly', () => {
    const jsonStr = generatePrSceneJson({
      id: 'Neon Garden 2026!',
      title: 'Neon Garden',
      titleZh: '霓虹花园',
      category: 'cyberpunk',
      aspectRatio: '4/5',
      layers: [
        { file: 'layer-0.png', label: 'Sky', depth: -100, scale: 1.15, opacity: 1, blendMode: 'normal' },
        { file: 'layer-1.png', label: 'Lanterns', depth: 80, scale: 1.01, opacity: 1, blendMode: 'screen' },
      ],
    });
    const parsed = JSON.parse(jsonStr);
    expect(parsed.id).toBe('neon-garden-2026');
    const check = validateSceneData(parsed, parsed.id);
    expect(check.valid).toBe(true);
  });
});
