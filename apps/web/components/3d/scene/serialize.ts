import type { SceneConfig } from '@/components/3d/types';

export function serializeScene(scene: SceneConfig): string {
  return JSON.stringify(scene);
}

export function deserializeScene(json: string): SceneConfig {
  try {
    return JSON.parse(json);
  } catch {
    return {
      nodes: [],
      sections: [],
      settings: { background: '#000000', environment: 'studio', postProcessing: ['bloom'] },
    };
  }
}

export function validateScene(scene: SceneConfig): boolean {
  if (!scene.settings) return false;
  if (!Array.isArray(scene.nodes)) return false;
  if (!Array.isArray(scene.sections)) return false;
  return true;
}
