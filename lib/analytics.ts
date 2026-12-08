export type AnalyticsEvent = "rfq_submit" | "click_phone" | "click_whatsapp" | "click_email" | "download_brochure" | "contact_submit";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}
