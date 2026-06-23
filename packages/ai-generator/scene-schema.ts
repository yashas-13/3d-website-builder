import { z } from 'zod';

export const SceneNodeSchema = z.object({
  id: z.string(),
  type: z.enum(['group', 'mesh', 'text3d', 'light', 'environment', 'particles', 'model', 'video', 'image', 'button']),
  position: z.tuple([z.number(), z.number(), z.number()]),
  rotation: z.tuple([z.number(), z.number(), z.number()]),
  scale: z.tuple([z.number(), z.number(), z.number()]),
  properties: z.record(z.unknown()),
  animations: z.array(z.object({
    type: z.string(),
    delay: z.number().optional(),
    duration: z.number().optional(),
  })),
  children: z.array(z.lazy(() => SceneNodeSchema)),
});

export const SectionConfigSchema = z.object({
  id: z.string(),
  type: z.string(),
  label: z.string().optional(),
  heading: z.string().optional(),
  subtitle: z.string().optional(),
  cta: z.object({ text: z.string(), url: z.string() }).optional(),
  backgroundType: z.string().optional(),
  nodes: z.array(SceneNodeSchema),
  animations: z.array(z.any()).optional(),
});

export const SceneConfigSchema = z.object({
  nodes: z.array(SceneNodeSchema),
  sections: z.array(SectionConfigSchema),
  settings: z.object({
    background: z.string(),
    environment: z.enum(['studio', 'sunset', 'night', 'city']),
    fog: z.object({ color: z.string(), near: z.number(), far: z.number() }).optional(),
    postProcessing: z.array(z.string()),
  }),
});

export const AIGenerationResponseSchema = z.object({
  scene: SceneConfigSchema,
  metadata: z.object({
    suggestedTitle: z.string(),
    colorPalette: z.array(z.string()),
    fonts: z.object({ heading: z.string(), mono: z.string() }),
    seed: z.number(),
  }),
});
