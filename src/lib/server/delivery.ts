import "server-only";
import type { Enquiry } from "@/lib/validation/enquiry";
import { enquiryHtml, enquirySubject, enquiryText } from "./enquiry-format";

/**
 * Enquiry delivery. Two independent channels, both optional:
 *
 *  1. Email via Resend's REST API (no SDK dependency).
 *     RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 *  2. CRM / automation webhook (HubSpot, Zoho, Make, Zapier, n8n …).
 *     CRM_WEBHOOK_URL, optional CRM_WEBHOOK_SECRET sent as a Bearer token.
 *
 * An enquiry counts as delivered only if at least one channel confirms it.
 * Swap `sendEmail` for another provider (Postmark, SES, SendGrid) by keeping
 * the same return shape.
 */

export type ChannelResult = { channel: "email" | "crm"; ok: boolean; detail?: string };

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL);
}

export function crmConfigured(): boolean {
  return Boolean(process.env.CRM_WEBHOOK_URL);
}

export function anyChannelConfigured(): boolean {
  return emailConfigured() || crmConfigured();
}

async function sendEmail(enquiry: Enquiry, reference: string): Promise<ChannelResult> {
  const to = process.env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()).filter(Boolean);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL,
        to,
        reply_to: enquiry.email,
        subject: enquirySubject(enquiry, reference),
        text: enquiryText(enquiry, reference),
        html: enquiryHtml(enquiry, reference),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { channel: "email", ok: false, detail: `Resend ${res.status}: ${body.slice(0, 200)}` };
    }
    return { channel: "email", ok: true };
  } catch (err) {
    return { channel: "email", ok: false, detail: err instanceof Error ? err.message : "unknown error" };
  }
}

async function sendToCrm(enquiry: Enquiry, reference: string): Promise<ChannelResult> {
  try {
    const { website: _hp, startedAt: _t, ...payload } = enquiry;
    void _hp;
    void _t;
    const res = await fetch(process.env.CRM_WEBHOOK_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.CRM_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({ source: "khejri-journeys-website", reference, receivedAt: new Date().toISOString(), enquiry: payload }),
      signal: AbortSignal.timeout(10_000),
    });
    return { channel: "crm", ok: res.ok, detail: res.ok ? undefined : `Webhook ${res.status}` };
  } catch (err) {
    return { channel: "crm", ok: false, detail: err instanceof Error ? err.message : "unknown error" };
  }
}

export async function deliverEnquiry(enquiry: Enquiry, reference: string): Promise<ChannelResult[]> {
  const jobs: Promise<ChannelResult>[] = [];
  if (emailConfigured()) jobs.push(sendEmail(enquiry, reference));
  if (crmConfigured()) jobs.push(sendToCrm(enquiry, reference));
  return Promise.all(jobs);
}
