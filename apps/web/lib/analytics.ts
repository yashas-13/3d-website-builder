// Analytics event tracking
// Drop-in for PostHog, Segment, or custom analytics

type EventName =
  | 'page_viewed'
  | 'user_signed_up'
  | 'user_logged_in'
  | 'project_created'
  | 'project_deleted'
  | 'site_published'
  | 'ai_generation_started'
  | 'ai_generation_completed'
  | 'ai_generation_failed'
  | 'ai_edit_performed'
  | 'pricing_page_viewed'
  | 'checkout_started'
  | 'checkout_completed'
  | 'plan_upgraded'
  | 'plan_downgraded'
  | 'learning_cycle_completed'
  | 'builder_opened'
  | 'section_added'
  | 'section_deleted';

interface AnalyticsEvent {
  event: EventName;
  userId?: string;
  properties?: Record<string, unknown>;
  timestamp: string;
}

const eventBuffer: AnalyticsEvent[] = [];
let flushTimer: NodeJS.Timeout | null = null;

export function trackEvent(
  event: EventName,
  properties?: Record<string, unknown>,
  userId?: string
): void {
  const entry: AnalyticsEvent = {
    event,
    userId,
    properties,
    timestamp: new Date().toISOString(),
  };

  eventBuffer.push(entry);

  // Log to console in development
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[Analytics] ${event}`, properties || '');
  }

  // Flush every 10 events or 30 seconds
  if (eventBuffer.length >= 10) {
    flush();
  } else if (!flushTimer) {
    flushTimer = setTimeout(flush, 30000);
  }
}

function flush(): void {
  if (flushTimer) {
    clearTimeout(flushTimer);
    flushTimer = null;
  }

  if (eventBuffer.length === 0) return;

  const batch = eventBuffer.splice(0);

  // In production, POST to analytics endpoint
  // if (process.env.ANALYTICS_ENDPOINT) {
  //   fetch(process.env.ANALYTICS_ENDPOINT, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ events: batch }),
  //   }).catch(() => {});
  // }

  // Also send to PostHog if configured
  // if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
  //   const posthog = new PostHog(process.env.POSTHOG_API_KEY);
  //   batch.forEach(e => posthog.capture({ ...e }));
  // }
}

// Auto-flush on process exit
process.on('beforeExit', flush);
process.on('SIGINT', () => { flush(); process.exit(0); });
