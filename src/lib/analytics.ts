/**
 * Conversion tracking helpers (client-side).
 *
 * Events are only sent when the visitor has consented AND the relevant
 * script has loaded — before that, `window.gtag`, `window.dataLayer` and
 * `window.fbq` do not exist and every call is a no-op.
 */

export type AnalyticsEvent =
  | "whatsapp_click"
  | "package_view"
  | "request_quote_click"
  | "enquiry_form_started"
  | "enquiry_form_submitted"
  | "plan_trip_started"
  | "phone_click"
  | "email_click";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    __kjConsent?: { analytics: boolean; marketing: boolean };
  }
}

/** Meta standard events for the conversions that matter most */
const metaStandard: Partial<Record<AnalyticsEvent, string>> = {
  enquiry_form_submitted: "Lead",
  whatsapp_click: "Contact",
  phone_click: "Contact",
  email_click: "Contact",
  package_view: "ViewContent",
};

export function track(event: AnalyticsEvent, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const consent = window.__kjConsent;

  if (process.env.NODE_ENV !== "production") {
    console.debug(`[analytics] ${event}`, params, consent ? "" : "(no consent — not sent)");
  }
  if (!consent) return;

  if (consent.analytics) {
    window.gtag?.("event", event, params);
    if (window.dataLayer && !window.gtag) window.dataLayer.push({ event, ...params });
  }
  if (consent.marketing && window.fbq) {
    const standard = metaStandard[event];
    if (standard) window.fbq("track", standard, params);
    else window.fbq("trackCustom", event, params);
  }
}

export const trackWhatsAppClick = (context: string) => track("whatsapp_click", { context });
export const trackPackageView = (pkg: string) => track("package_view", { package: pkg });
export const trackRequestQuoteClick = (pkg?: string) => track("request_quote_click", { package: pkg });
export const trackEnquiryStarted = (form: string) => track("enquiry_form_started", { form });
export const trackEnquirySubmitted = (form: string, detail?: string) => track("enquiry_form_submitted", { form, detail });
export const trackPlanTripStarted = () => track("plan_trip_started");
export const trackPhoneClick = () => track("phone_click");
export const trackEmailClick = () => track("email_click");

/** Analytics IDs, validated so malformed or placeholder IDs never load a script */
export const analyticsConfig = {
  ga4Id: /^G-[A-Z0-9]{4,}$/.test(process.env.NEXT_PUBLIC_GA4_ID ?? "") ? process.env.NEXT_PUBLIC_GA4_ID! : null,
  gtmId: /^GTM-[A-Z0-9]{4,}$/.test(process.env.NEXT_PUBLIC_GTM_ID ?? "") ? process.env.NEXT_PUBLIC_GTM_ID! : null,
  metaPixelId: /^\d{10,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "") ? process.env.NEXT_PUBLIC_META_PIXEL_ID! : null,
};

export const trackingConfigured = Boolean(analyticsConfig.ga4Id || analyticsConfig.gtmId || analyticsConfig.metaPixelId);
