export type Lang = 'en' | 'zh';

export type StageMode = 'tilt' | 'explode' | 'reel' | 'scroll';

export interface LayerSpec {
  file: string;
  /** Resolved runtime URL (relative path or blob/data URL in Studio) */
  src?: string;
  label: string;
  labelZh?: string;
  depth: number;
  scale: number;
  opacity: number;
  blendMode: string;
  visible?: boolean;
}

export interface SceneAuthor {
  name: string;
  github?: string;
}

export interface SceneSpec {
  id: string;
  title: string;
  titleZh?: string;
  category: string;
  accent: string;
  ambientGlow: string;
  aspectRatio: string;
  maxTilt: number;
  explodeSpread: number;
  perspective: number;
  author: SceneAuthor;
  model: string;
  sourceType: string;
  prompt: string;
  decompositionNotes?: string;
  layers: LayerSpec[];
}

export interface ScenesManifest {
  generatedAt: string;
  count: number;
  scenes: SceneSpec[];
}

export interface ResourceItem {
  name: string;
  url: string;
  tag: string;
  description: string;
  descriptionZh: string;
}

export interface ResourceCategory {
  id: string;
  title: string;
  titleZh: string;
  items: ResourceItem[];
}

export interface PromptRecipe {
  id: string;
  title: string;
  titleZh: string;
  badge: string;
  prompt: string;
}

export interface AwesomeResources {
  categories: ResourceCategory[];
  promptRecipes: PromptRecipe[];
}
