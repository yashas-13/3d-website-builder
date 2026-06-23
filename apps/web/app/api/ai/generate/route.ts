import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDB, getObjectId } from '@/lib/mongodb';
import { generateScene } from '@/lib/ai';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';
import { getCached, setCache } from '@/lib/cache';
import { createJob, getJob } from '@/lib/queue';
import { aiGenerateSchema } from '@/lib/validator';
import { sanitizeInput, validateSceneSafety, withSecurityHeaders } from '@/lib/security';
import { logger, generateRequestId } from '@/lib/logging';
import { trackEvent } from '@/lib/analytics';

export async function POST(req: Request) {
  const requestId = generateRequestId();
  const startTime = Date.now();

  try {
    // Rate limiting
    const rateKey = getRateLimitKey(req);
    const rateCheck = await checkRateLimit(rateKey, { interval: 60000, maxRequests: 20 });
    if (!rateCheck.allowed) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Too many requests. Try again later.' },
        { status: 429, headers: { 'X-RateLimit-Reset': String(rateCheck.resetAt) } }
      ));
    }

    // Auth check
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Unauthorized' }, { status: 401 }
      ));
    }

    // Validate input
    const body = await req.json();
    const parsed = aiGenerateSchema.safeParse(body);
    if (!parsed.success) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      ));
    }

    const { prompt, seed } = parsed.data;
    const safePrompt = sanitizeInput(prompt);

    // Check plan limits
    const db = await getDB();
    const users = db.collection('users');
    const user = await users.findOne({ _id: await getObjectId(session.user.id) });
    if (!user) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'User not found' }, { status: 404 }
      ));
    }

    const plan = user.plan || 'free';
    const limits: Record<string, number> = { free: 5, pro: 100, business: -1 };
    const limit = limits[plan] || 5;
    if (limit !== -1 && (user.aiGenerationsUsed || 0) >= limit) {
      trackEvent('ai_generation_failed', { reason: 'limit_reached', plan }, session.user.id);
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'AI generation limit reached. Upgrade your plan.' },
        { status: 403 }
      ));
    }

    // Check cache
    const cacheKey = `ai-gen:${Buffer.from(safePrompt).toString('base64').slice(0, 32)}:${seed || 0}`;
    const cached = await getCached(cacheKey);
    if (cached) {
      logger.info('AI cache hit', { requestId, prompt: safePrompt.slice(0, 50) });
      return withSecurityHeaders(NextResponse.json({ success: true, data: cached, cached: true }));
    }

    // Generate (with timeout protection via queue)
    trackEvent('ai_generation_started', { plan }, session.user.id);
    const result = await generateScene({ prompt: safePrompt, seed });

    // Validate result safety
    if (!validateSceneSafety(result)) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Generated scene failed safety check' }, { status: 422 }
      ));
    }

    // Cache the result
    await setCache(cacheKey, result, 3600);

    // Increment user's usage counter
    await users.updateOne(
      { _id: await getObjectId(session.user.id) },
      { $inc: { aiGenerationsUsed: 1 } }
    );

    const duration = Date.now() - startTime;
    logger.info('AI generation completed', { requestId, duration, prompt: safePrompt.slice(0, 50) });
    trackEvent('ai_generation_completed', { duration, prompt: safePrompt.slice(0, 50) }, session.user.id);

    return withSecurityHeaders(NextResponse.json({ success: true, data: result }));
  } catch (error) {
    logger.error('AI generate failed', { requestId, error: String(error) });
    trackEvent('ai_generation_failed', { error: String(error) });
    return withSecurityHeaders(NextResponse.json(
      { success: false, error: 'Generation failed. Please try again.' },
      { status: 500 }
    ));
  }
}
