import { NextResponse } from 'next/server';
import { globalTrainingLoop } from '@/lib/learning-engine/training-loop';
import { globalExperienceDB } from '@/lib/learning-engine/experience/experience-db';
import { recordStepSchema } from '@/lib/validator';
import { withSecurityHeaders } from '@/lib/security';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = recordStepSchema.safeParse(body);
    if (!parsed.success) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Invalid data' }, { status: 400 }
      ));
    }

    const { prompt, result, success, error, latency } = parsed.data;

    globalTrainingLoop.recordStep({
      id: `step-${Date.now()}`,
      timestamp: Date.now(),
      input: { prompt, context: {} },
      output: { result, success, error },
      metrics: { latency: latency || 0, tokensUsed: 0, confidence: success ? 0.9 : 0.1 },
    });

    globalExperienceDB.record({
      type: success ? 'success' : 'failure',
      prompt,
      result: JSON.stringify(result),
      quality: success ? 0.9 : 0.1,
      tags: ['builder', success ? 'success' : 'failure'],
      lessons: error ? [error] : [],
    });

    return withSecurityHeaders(NextResponse.json({ success: true }));
  } catch (error) {
    return withSecurityHeaders(NextResponse.json(
      { success: false, error: String(error) }, { status: 500 }
    ));
  }
}
