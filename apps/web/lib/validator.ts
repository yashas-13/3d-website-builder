// Zod validation schemas for all API inputs
import { z } from 'zod';

// Auth schemas
export const signupSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(30).regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
});

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Username or email required'),
  password: z.string().min(1, 'Password required'),
});

// AI schemas
export const aiGenerateSchema = z.object({
  prompt: z.string().min(3, 'Prompt must be at least 3 characters').max(2000, 'Prompt too long'),
  seed: z.number().int().optional(),
});

export const aiEditSchema = z.object({
  scene: z.record(z.unknown()),
  command: z.string().min(1, 'Edit command required').max(500),
});

// Project schemas
export const createProjectSchema = z.object({
  title: z.string().max(100).optional().default('Untitled Project'),
  sceneConfig: z.record(z.unknown()).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().max(100).optional(),
  sceneConfig: z.record(z.unknown()).optional(),
  publishedSlug: z.string().optional(),
  publishedUrl: z.string().url().optional().nullable(),
});

// Stripe schemas
export const stripeCheckoutSchema = z.object({
  priceId: z.string().min(1, 'Price ID required'),
});

// Learning engine schemas
export const recordStepSchema = z.object({
  prompt: z.string(),
  result: z.unknown().optional(),
  success: z.boolean(),
  error: z.string().optional(),
  latency: z.number().optional(),
});

// Scene config validation (prevent injection)
const sceneNodeSchema: z.ZodObject<any> = z.object({
  id: z.string(),
  type: z.enum(['group', 'mesh', 'text3d', 'light', 'environment', 'particles', 'model', 'video', 'image', 'button']),
  position: z.tuple([z.number(), z.number(), z.number()]).optional(),
  rotation: z.tuple([z.number(), z.number(), z.number()]).optional(),
  scale: z.tuple([z.number(), z.number(), z.number()]).optional(),
  properties: z.record(z.unknown()).optional(),
  animations: z.array(z.unknown()).optional(),
  children: z.array(z.lazy(() => sceneNodeSchema)).optional(),
});

export const sceneConfigSchema = z.object({
  nodes: z.array(sceneNodeSchema),
  sections: z.array(z.object({
    id: z.string(),
    type: z.string(),
    label: z.string().optional(),
    heading: z.string().optional(),
    subtitle: z.string().optional(),
    nodes: z.array(z.unknown()).optional(),
  })),
  settings: z.object({
    background: z.string(),
    environment: z.enum(['studio', 'sunset', 'night', 'city']),
    postProcessing: z.array(z.string()),
  }),
});
