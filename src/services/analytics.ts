import { ANALYTICS_EVENTS, type QuoteClickLocation } from "@/config/analytics";

type UmamiTracker = {
  track: (event: string, data?: Record<string, string>) => void;
};

declare global {
  interface Window {
    umami?: UmamiTracker;
  }
}

/**
 * Browser-side helpers for the two Umami events. They do nothing when the
 * Umami script is not loaded (local, deploy previews, script blocked).
 */
export function trackQuoteSent(): void {
  window.umami?.track(ANALYTICS_EVENTS.quoteSent);
}

export function trackQuoteClick(location: QuoteClickLocation): void {
  window.umami?.track(ANALYTICS_EVENTS.quoteClick, { emplacement: location });
}
