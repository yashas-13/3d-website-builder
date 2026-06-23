import { NextResponse } from 'next/server';
import { createUser } from '@/lib/mongodb-auth';
import { signupSchema } from '@/lib/validator';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';
import { withSecurityHeaders } from '@/lib/security';
import { logger } from '@/lib/logging';
import { trackEvent } from '@/lib/analytics';

export async function POST(req: Request) {
  try {
    // Rate limiting
    const rateKey = getRateLimitKey(req);
    const rateCheck = await checkRateLimit(rateKey, { interval: 60000, maxRequests: 5 });
    if (!rateCheck.allowed) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: 'Too many signup attempts. Try again later.' },
        { status: 429 }
      ));
    }

    // Validate
    const body = await req.json();
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return withSecurityHeaders(NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      ));
    }

    const { username, email, password } = parsed.data;
    const user = await createUser(username, email, password);

    logger.info('User signed up', { username, email });
    trackEvent('user_signed_up', { username });

    return withSecurityHeaders(NextResponse.json({
      success: true,
      data: { id: user.id, username: user.username, email: user.email }
    }));
  } catch (error: any) {
    logger.error('Signup failed', { error: error.message });
    return withSecurityHeaders(NextResponse.json(
      { success: false, error: error.message || 'Signup failed' },
      { status: 400 }
    ));
  }
}
