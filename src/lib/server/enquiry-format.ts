import "server-only";
import type { Enquiry } from "@/lib/validation/enquiry";
import { BUDGET_OPTIONS, INTERESTS, TRAVEL_STYLES } from "@/lib/validation/enquiry";
import { escapeHtml } from "./sanitize";

type Row = [label: string, value: string | undefined | null];

const labelOf = (list: readonly { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v;

export function enquiryRows(e: Enquiry): Row[] {
  switch (e.type) {
    case "package":
      return [
        ["Enquiry type", "Package enquiry"],
        ["Package", e.packageName],
        ["Full name", e.fullName],
        ["Email", e.email],
        ["Country", e.country],
        ["WhatsApp", e.whatsapp],
        ["Preferred travel date", e.travelDate],
        ["Travellers", String(e.travellers)],
        ["Additional requirements", e.message],
      ];
    case "trip-planner":
      return [
        ["Enquiry type", "Plan Your Trip"],
        ["Destinations", e.destinations.join(", ")],
        ["Interests", e.interests.map((i) => labelOf(INTERESTS, i)).join(", ")],
        ["Travel style", labelOf(TRAVEL_STYLES, e.travelStyle)],
        ["Arrival", e.arrivalDate],
        ["Departure", e.departureDate],
        ["Adults", String(e.adults)],
        ["Children", String(e.children)],
        ["Budget", `${labelOf(BUDGET_OPTIONS, e.budget)} (${e.currency})`],
        ["Full name", e.fullName],
        ["Country of residence", e.country],
        ["Email", e.email],
        ["WhatsApp", e.whatsapp],
        ["Special requirements", e.requirements],
      ];
    case "contact":
      return [
        ["Enquiry type", "General enquiry"],
        ["Full name", e.fullName],
        ["Email", e.email],
        ["Country", e.country],
        ["WhatsApp", e.whatsapp],
        ["Subject", e.subject],
        ["Message", e.message],
      ];
  }
}

export function enquirySubject(e: Enquiry, reference: string): string {
  const who = e.fullName;
  switch (e.type) {
    case "package":
      return `New enquiry: ${e.packageName} — ${who} [${reference}]`;
    case "trip-planner":
      return `New trip plan: ${e.destinations.slice(0, 3).join(", ")} — ${who} [${reference}]`;
    default:
      return `New contact enquiry — ${who} [${reference}]`;
  }
}

export function enquiryText(e: Enquiry, reference: string): string {
  return [
    `Reference: ${reference}`,
    ...enquiryRows(e)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
  ].join("\n");
}

export function enquiryHtml(e: Enquiry, reference: string): string {
  const rows = enquiryRows(e)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#575b54;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 12px;color:#292d28;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#faf8f2;padding:24px">
<h2 style="font-family:Georgia,serif;color:#344536;font-weight:normal">New enquiry — Khejri Journeys</h2>
<p style="color:#575b54">Reference ${escapeHtml(reference)}</p>
<table style="border-collapse:collapse;background:#fff;border:1px solid #d8d1c2">${rows}</table>
<p style="color:#575b54;font-size:12px;margin-top:16px">Reply directly to this email to respond to the traveller.</p>
</body></html>`;
}
