// ===== Scene Graph Types =====
export type SceneNodeType =
  | 'group' | 'mesh' | 'text3d' | 'light' | 'environment'
  | 'particles' | 'model' | 'video' | 'image' | 'button';

export type SectionType =
  | 'hero' | 'features' | 'case-study' | 'marquee' | 'pill-tags'
  | 'gallery' | 'stats' | 'pricing' | 'cta' | 'footer' | 'custom';

export interface AnimationPreset {
  type: AnimationType;
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  params?: Record<string, number>;
}

export type AnimationType =
  | 'fadeInUp' | 'fadeInScale' | 'slideInLeft' | 'slideInRight'
  | 'rotateReveal' | 'staggerChildren' | 'parallaxScroll'
  | 'hoverLift' | 'floating' | 'pulse' | 'textReveal'
  | 'marquee' | 'countUp' | 'pageTransition';

export interface SceneNode {
  id: string;
  type: SceneNodeType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  properties: Record<string, unknown>;
  animations: AnimationPreset[];
  children: SceneNode[];
}

export interface SectionConfig {
  id: string;
  type: SectionType;
  label?: string;
  heading?: string;
  subtitle?: string;
  cta?: { text: string; url: string };
  backgroundType?: 'solid' | 'gradient' | 'video' | '3dScene' | 'particles';
  nodes: SceneNode[];
  animations?: AnimationPreset[];
}

export interface SceneConfig {
  nodes: SceneNode[];
  sections: SectionConfig[];
  settings: {
    background: string;
    environment: 'studio' | 'sunset' | 'night' | 'city';
    fog?: { color: string; near: number; far: number };
    postProcessing: PostFX[];
  };
}

export type PostFX = 'bloom' | 'toneMapping' | 'vignette' | 'depthOfField';

// ===== User & Project Types =====
export type Plan = 'free' | 'pro' | 'business';

export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  plan: Plan;
  stripeCustomerId: string | null;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  sceneConfig: SceneConfig;
  publishedSlug: string | null;
  publishedUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// ===== AI Generation Types =====
export interface AIGenerationRequest {
  prompt: string;
  seed?: number;
  referenceUrl?: string;
  existingScene?: SceneConfig;
  editCommand?: string;
}

export interface AIGenerationResponse {
  scene: SceneConfig;
  metadata: {
    suggestedTitle: string;
    colorPalette: string[];
    fonts: { heading: string; mono: string };
    seed: number;
  };
}

// ===== API Types =====
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
