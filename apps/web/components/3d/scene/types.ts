import type { SceneConfig, SceneNode, SectionConfig, AnimationPreset, AnimationType, SectionType, PostFX } from '@/components/3d/types';

export function createDefaultScene(): SceneConfig {
  return {
    nodes: [],
    sections: [],
    settings: {
      background: '#000000',
      environment: 'studio',
      postProcessing: ['bloom', 'toneMapping'],
    },
  };
}

export function createDefaultSection(type: SectionType, label: string): SectionConfig {
  return {
    id: `${type}-${Date.now()}`,
    type,
    label,
    nodes: [],
    animations: [{ type: 'fadeInUp', duration: 0.9 }],
  };
}

export type { SceneConfig, SceneNode, SectionConfig, AnimationPreset, AnimationType, SectionType, PostFX };
