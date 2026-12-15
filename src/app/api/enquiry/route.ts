import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema, type EnquiryResponse } from "@/lib/validation/enquiry";
import { sanitizeDeep } from "@/lib/server/sanitize";
import { checkRateLimit, clientIp } from "@/lib/server/rate-limit";
import { anyChannelConfigured, deliverEnquiry } from "@/lib/server/delivery";
import { enquiryText } from "@/lib/server/enquiry-format";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2500; // humans take longer than this to complete a form

function json(body: EnquiryResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function makeReference(): string {
  return `KJ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  // 1. Basic request checks
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, status: "error", message: "Unsupported request." }, 415);
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, status: "error", message: "Your message is too long. Please shorten it and try again." }, 413);
  }

  // 2. Rate limiting
  const limit = checkRateLimit(`enquiry:${clientIp(request.headers)}`);
  if (!limit.allowed) {
    return json(
      { ok: false, status: "rate-limited", message: "You've sent several enquiries in a short time. Please wait a few minutes, or message us on WhatsApp." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  // 3. Parse + validate (same schema as the client)
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return json({ ok: false, status: "error", message: "We couldn't read your enquiry. Please try again." }, 400);
  }
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "form";
      (fieldErrors[key] ??= []).push(issue.message);
    }
    return json({ ok: false, status: "invalid", message: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  // 4. Spam heuristics: honeypot + implausibly fast completion
  const enquiry = sanitizeDeep(parsed.data, ["message", "requirements"]);
  const elapsed = Date.now() - enquiry.startedAt;
  if (enquiry.website || elapsed < MIN_FILL_MS) {
    return json({ ok: false, status: "error", message: "We couldn't send your enquiry. Please try again, or contact us on WhatsApp." }, 400);
  }

  const reference = makeReference();

  // 5. Delivery
  if (!anyChannelConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[enquiry:dev-mode] Not delivered — no email/CRM configured.\n${enquiryText(enquiry, reference)}\n`);
      return json(
        {
          ok: false,
          status: "dev-mode",
          reference,
          message:
            "Development mode: your enquiry passed validation and was logged on the server, but it was NOT delivered because no email provider is configured.",
        },
        200,
      );
    }
    console.error("[enquiry] Received an enquiry but no delivery channel is configured.");
    return json(
      {
        ok: false,
        status: "unavailable",
        message: "Online enquiries are temporarily unavailable. Please contact us on WhatsApp or by email and we'll be glad to help.",
      },
      503,
    );
  }

  const results = await deliverEnquiry(enquiry, reference);
  const delivered = results.some((r) => r.ok);
  for (const r of results.filter((r) => !r.ok)) {
    console.error(`[enquiry] ${r.channel} delivery failed for ${reference}: ${r.detail}`);
  }

  if (!delivered) {
    return json(
      { ok: false, status: "error", message: "Something went wrong while sending your enquiry. Please try again, or contact us on WhatsApp." },
      502,
    );
  }

  return json({ ok: true, status: "delivered", reference }, 200);
}
