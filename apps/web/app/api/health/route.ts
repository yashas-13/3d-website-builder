import { NextResponse } from 'next/server';
import { withSecurityHeaders } from '@/lib/security';

export async function GET() {
  return withSecurityHeaders(NextResponse.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '0.1.0',
    environment: process.env.NODE_ENV || 'development',
    mongodb: process.env.MONGODB_URI ? 'configured' : 'file-based',
    redis: process.env.REDIS_URL ? 'configured' : 'not configured',
  }));
}
