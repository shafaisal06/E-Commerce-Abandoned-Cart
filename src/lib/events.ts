import { EventType } from '@/types';
import { getOrCreateSessionId, getStoredCustomer } from './session';

export async function trackEvent(
  type: EventType,
  metadata: Record<string, any> = {},
  cartId?: string | null
): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    const sessionId = getOrCreateSessionId();
    const customer = getStoredCustomer();

    await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type,
        sessionId,
        customerId: customer?.id || null,
        cartId: cartId || null,
        metadata: {
          ...metadata,
          url: window.location.pathname + window.location.search,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
        },
      }),
    });
  } catch (err) {
    console.warn('[EventTracking] Failed to record event:', type, err);
  }
}
