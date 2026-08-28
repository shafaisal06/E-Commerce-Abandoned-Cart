'use client';

const SESSION_KEY = 'novaluxe_session_id';
const CUSTOMER_KEY = 'novaluxe_customer';

export interface CustomerSessionData {
  id?: string;
  name: string;
  email: string;
  phone?: string;
}

export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'server_session';

  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now().toString(36);
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

export function getStoredCustomer(): CustomerSessionData | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(CUSTOMER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredCustomer(customer: CustomerSessionData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
  window.dispatchEvent(new Event('novaluxe_customer_updated'));
}

export function clearStoredCustomer(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CUSTOMER_KEY);
  window.dispatchEvent(new Event('novaluxe_customer_updated'));
}
