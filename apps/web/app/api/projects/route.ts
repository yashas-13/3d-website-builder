import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDB, getObjectId } from '@/lib/mongodb';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';
import { createProjectSchema, sceneConfigSchema } from '@/lib/validator';
import { withSecurityHeaders, validateSceneSafety } from '@/lib/security';
import { logger } from '@/lib/logging';
import { trackEvent } from '@/lib/analytics';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Unauthorized' }, { status: 401 }
      ));
    }

    const db = await getDB();
    const projects = await db.collection('projects')
      .find({ userId: session.user.id })
      .project({ title: 1, publishedUrl: 1, createdAt: 1, updatedAt: 1 })
      .sort({ updatedAt: -1 })
      .toArray();

    return withSecurityHeaders(NextResponse.json({ success: true, data: projects }));
  } catch (error) {
    logger.error('Failed to fetch projects', { error: String(error) });
    return withSecurityHeaders(NextResponse.json(
      { success: false, error: 'Failed to fetch projects' }, { status: 500 }
    ));
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Unauthorized' }, { status: 401 }
      ));
    }

    // Rate limiting
    const rateKey = getRateLimitKey(req);
    const rateCheck = await checkRateLimit(rateKey, { interval: 60000, maxRequests: 30 });
    if (!rateCheck.allowed) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Too many requests' }, { status: 429 }
      ));
    }

    // Validate
    const body = await req.json();
    const parsed = createProjectSchema.safeParse(body);
    if (!parsed.success) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      ));
    }

    const db = await getDB();
    const users = db.collection('users');
    const projects = db.collection('projects');

    const user = await users.findOne({ _id: await getObjectId(session.user.id) });
    const plan = user?.plan || 'free';
    const limits: Record<string, number> = { free: 1, pro: 10, business: 999 };
    const limit = limits[plan] || 1;

    const projectCount = await projects.countDocuments({ userId: session.user.id });
    if (projectCount >= limit) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Project limit reached. Upgrade your plan.' }, { status: 403 }
      ));
    }

    // Validate scene config if provided
    if (body.sceneConfig) {
      if (!validateSceneSafety(body.sceneConfig)) {
        return withSecurityHeaders(NextResponse.json(
          { success: false, error: 'Invalid scene configuration' }, { status: 422 }
        ));
      }
    }

    const { title } = parsed.data;
    const now = new Date();
    const result = await projects.insertOne({
      userId: session.user.id,
      title,
      sceneConfig: JSON.stringify({
        nodes: [], sections: [],
        settings: { background: '#000', environment: 'studio', postProcessing: [] }
      }),
      createdAt: now,
      updatedAt: now,
    });

    trackEvent('project_created', { title }, session.user.id);

    return withSecurityHeaders(NextResponse.json({
      success: true,
      data: { id: result.insertedId.toString(), title }
    }));
  } catch (error) {
    logger.error('Failed to create project', { error: String(error) });
    return withSecurityHeaders(NextResponse.json(
      { success: false, error: 'Failed to create project' }, { status: 500 }
    ));
  }
}
