import { contactConfig } from "@/config/contact";
import type { EnquiryContext } from "@/types/travel";

/**
 * Builds a contextual, prefilled WhatsApp message for the click-to-chat link.
 */
export function whatsappMessage(context: EnquiryContext = { kind: "general" }): string {
  switch (context.kind) {
    case "package":
      return `Hello Khejri Journeys, I am interested in the ${context.name} package. I would like to know more about the itinerary, pricing and availability.`;
    case "destination":
      return `Hello Khejri Journeys, I am planning a trip that includes ${context.name}. Could you help me with ideas and a suggested itinerary?`;
    case "experience":
      return `Hello Khejri Journeys, I would love to include ${context.name} in my India trip. Could you tell me more?`;
    case "service":
      return `Hello Khejri Journeys, I would like to know more about your ${context.name} service.`;
    default:
      return "Hello Khejri Journeys, I am planning a trip to India and would like some help with my itinerary.";
  }
}

/**
 * Returns an official click-to-chat URL (https://wa.me/NUMBER?text=…)
 * or `null` when no WhatsApp number has been configured. Callers must
 * handle `null` so that broken links are never rendered in production.
 */
export function whatsappUrl(context?: EnquiryContext | string): string | null {
  const number = contactConfig.whatsappNumber;
  if (!number) return null;
  const text = typeof context === "string" ? context : whatsappMessage(context);
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function isWhatsappConfigured(): boolean {
  return Boolean(contactConfig.whatsappNumber);
}
