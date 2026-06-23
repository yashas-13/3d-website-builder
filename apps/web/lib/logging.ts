// Structured logging and error tracking
// Drop-in for Sentry/Datadog — swap the transport in production

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  requestId?: string;
  userId?: string;
  duration?: number;
  metadata?: Record<string, unknown>;
}

let requestCounter = 0;

export function generateRequestId(): string {
  requestCounter++;
  return `req_${Date.now()}_${requestCounter}`;
}

class Logger {
  private level: LogLevel = process.env.NODE_ENV === 'production' ? LogLevel.INFO : LogLevel.DEBUG;
  private buffer: LogEntry[] = [];
  private flushInterval: NodeJS.Timeout | null = null;

  constructor() {
    if (process.env.NODE_ENV === 'production') {
      this.flushInterval = setInterval(() => this.flush(), 5000);
    }
  }

  debug(message: string, meta?: Record<string, unknown>) {
    this.log(LogLevel.DEBUG, message, meta);
  }

  info(message: string, meta?: Record<string, unknown>) {
    this.log(LogLevel.INFO, message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>) {
    this.log(LogLevel.WARN, message, meta);
  }

  error(message: string, meta?: Record<string, unknown>) {
    this.log(LogLevel.ERROR, message, meta);
    // In production, also send to Sentry
    if (process.env.SENTRY_DSN) {
      // import * as Sentry from '@sentry/nextjs';
      // Sentry.captureMessage(message, { extra: meta, level: 'error' });
    }
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>) {
    if (level < this.level) return;

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      metadata: meta,
    };

    if (process.env.NODE_ENV === 'production') {
      this.buffer.push(entry);
      if (this.buffer.length >= 100) this.flush();
    } else {
      const prefix = LogLevel[level].padEnd(5);
      const metaStr = meta ? JSON.stringify(meta) : '';
      console.log(`[${prefix}] ${message} ${metaStr}`);
    }
  }

  private flush() {
    if (this.buffer.length === 0) return;
    const batch = this.buffer.splice(0);
    
    // In production, POST to logging endpoint
    // fetch(process.env.LOG_ENDPOINT!, { method: 'POST', body: JSON.stringify(batch) });
    
    for (const entry of batch) {
      const prefix = LogLevel[entry.level].padEnd(5);
      console.log(`[${prefix}] ${entry.message}`);
    }
  }

  cleanup() {
    if (this.flushInterval) clearInterval(this.flushInterval);
    this.flush();
  }
}

export const logger = new Logger();

// API route wrapper for consistent error handling
export async function apiHandler(
  handler: () => Promise<NextResponse>,
  options?: { rateLimit?: boolean; auth?: boolean }
): Promise<NextResponse> {
  const requestId = generateRequestId();
  
  try {
    const startTime = Date.now();
    const response = await handler();
    const duration = Date.now() - startTime;
    
    logger.info(`API ${response.status}`, { requestId, duration });
    
    // Add security headers
    for (const [key, val] of Object.entries(SECURITY_HEADERS)) {
      response.headers.set(key, val);
    }
    response.headers.set('X-Request-Id', requestId);
    
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    logger.error(message, { requestId, error: String(error) });
    
    return NextResponse.json(
      { success: false, error: 'Internal server error', requestId },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { SECURITY_HEADERS } from './security';
