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

  // Order real Nano Banana 3 flagship film masterpieces first
  const priority = [
    'kyoto-lantern-bridge',
    'cyber-shibuya-samurai',
    'orbital-crystal-astronaut',
    'jade-dragon-sanctuary',
    'midnight-sakura-ramen-cat',
  ];
  scenes.sort((a, b) => {
    const ia = priority.indexOf(a.id);
    const ib = priority.indexOf(b.id);
    if (ia === -1 && ib === -1) return a.id.localeCompare(b.id);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return { scenes, resources };
}
