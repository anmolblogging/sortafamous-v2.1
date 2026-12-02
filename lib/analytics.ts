// GA4 events. Never pass personal data (names, emails, phone numbers or
// free-text answers) as parameters: Google's terms forbid it.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}
