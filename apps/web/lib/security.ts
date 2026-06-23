// Security utilities for API routes
import { NextResponse } from 'next/server';

// CORS headers for production
export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || 'https://yourdomain.com',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

// Content Security Policy
export const CSP = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://api.stripe.com https://api.openai.com wss://*.stripe.com",
    "frame-src https://js.stripe.com",
    "media-src 'self'",
  ].join('; '),
};

// Security headers (Helmet-equivalent)
export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  ...CSP,
};

// Apply security headers to any response
export function withSecurityHeaders(response: NextResponse): NextResponse {
  for (const [key, val] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(key, val);
  }
  return response;
}

// Sanitize user input (prevent XSS in AI prompts)
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

// Validate that a scene config doesn't contain malicious JS
export function validateSceneSafety(scene: unknown): boolean {
  const str = JSON.stringify(scene);
  const dangerous = ['eval(', 'Function(', 'constructor', '__proto__', 'prototype'];
  return !dangerous.some(d => str.includes(d));
}
