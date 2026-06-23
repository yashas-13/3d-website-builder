// Background job queue for AI generation
// In production, swap for BullMQ with Redis

import { generateScene, editScene } from './ai';
import { getCached, setCache } from './cache';

type JobStatus = 'pending' | 'processing' | 'completed' | 'failed';

interface Job {
  id: string;
  type: 'generate' | 'edit';
  status: JobStatus;
  input: unknown;
  output?: unknown;
  error?: string;
  createdAt: number;
  completedAt?: number;
}

const jobs = new Map<string, Job>();

export function createJob(type: 'generate' | 'edit', input: unknown): string {
  const id = `job_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  jobs.set(id, { id, type, status: 'pending', input, createdAt: Date.now() });
  
  // Process asynchronously
  processJob(id).catch(console.error);
  
  return id;
}

export function getJob(id: string): Job | undefined {
  return jobs.get(id);
}

async function processJob(jobId: string) {
  const job = jobs.get(jobId);
  if (!job) return;

  job.status = 'processing';

  try {
    let result;
    
    if (job.type === 'generate') {
      const { prompt, seed } = job.input as { prompt: string; seed?: number };
      
      // Check cache first
      const cacheKey = `ai-gen:${Buffer.from(prompt).toString('base64').slice(0, 32)}:${seed || 0}`;
      const cached = await getCached(cacheKey);
      
      if (cached) {
        result = cached;
      } else {
        result = await generateScene({ prompt, seed });
        await setCache(cacheKey, result, 3600);
      }
    } else {
      const { scene, command } = job.input as { scene: unknown; command: string };
      result = await editScene(scene, command);
    }

    job.output = result;
    job.status = 'completed';
    job.completedAt = Date.now();
  } catch (error) {
    job.status = 'failed';
    job.error = error instanceof Error ? error.message : String(error);
  }
}

// Clean up old jobs every 10 minutes
setInterval(() => {
  const now = Date.now();
  const maxAge = 30 * 60 * 1000; // 30 minutes
  for (const [id, job] of jobs) {
    if (now - job.createdAt > maxAge) jobs.delete(id);
  }
}, 600000);
