import type { AwesomeResources, SceneSpec, ScenesManifest } from '../types';

export function resolveLayerSrc(sceneId: string, file: string, customSrc?: string): string {
  if (customSrc) return customSrc;
  return `./scenes/${encodeURIComponent(sceneId)}/${encodeURIComponent(file)}`;
}

export async function loadGalleryData(): Promise<{
  scenes: SceneSpec[];
  resources: AwesomeResources;
}> {
  const [manifestRes, resourcesRes] = await Promise.all([
    fetch('./data/scenes-manifest.json'),
    fetch('./data/resources.json'),
  ]);

  if (!manifestRes.ok) {
    throw new Error(`Failed to load scenes manifest (${manifestRes.status})`);
  }
  if (!resourcesRes.ok) {
    throw new Error(`Failed to load awesome resources (${resourcesRes.status})`);
  }

  const manifest = (await manifestRes.json()) as ScenesManifest;
  const resources = (await resourcesRes.json()) as AwesomeResources;

  const scenes: SceneSpec[] = manifest.scenes.map((scene) => ({
    ...scene,
    layers: scene.layers.map((layer) => ({
      ...layer,
      visible: true,
      src: resolveLayerSrc(scene.id, layer.file, layer.src),
    })),
  }));

  // Preserve the curated flagship order from data/scenes-manifest.json
  return { scenes, resources };
}
