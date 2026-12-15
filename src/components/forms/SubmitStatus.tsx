"use client";

import { AlertCircle, CheckCircle2, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import type { SubmitState } from "./useEnquirySubmit";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import type { EnquiryContext } from "@/types/travel";

/** Confirmation / dev-mode / error messaging after an enquiry attempt. */
export function SubmitStatus({ state, context, onReset, successTitle = "Thank you — your enquiry is on its way." }: { state: SubmitState; context?: EnquiryContext; onReset?: () => void; successTitle?: ReactNode }) {
  if (state.phase === "delivered") {
    return (
      <div role="status" aria-live="polite" className="rounded-card border border-olive/30 bg-sage/60 p-6">
        <CheckCircle2 className="h-7 w-7 text-olive" aria-hidden="true" />
        <h3 className="mt-3 font-display text-2xl text-forest">{successTitle}</h3>
        <p className="mt-2 text-[0.9375rem] text-charcoal">
          We&rsquo;ve received your details and will reply by email{" "}
          {/* No response time promised until confirmed by the business */}
          as soon as we can. Your reference is <strong>{state.reference}</strong>.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <WhatsAppButton context={context} size="sm" label="Prefer WhatsApp? Message us" fallback="hide" />
          {onReset && (
            <button type="button" onClick={onReset} className="text-[0.875rem] font-semibold text-olive underline underline-offset-4">
              Send another enquiry
            </button>
          )}
        </div>
      </div>
    );
  }

  if (state.phase === "dev-mode") {
    return (
      <div role="status" aria-live="polite" className="rounded-card border border-dashed border-notice/60 bg-[#fbf3dc] p-6 text-notice">
        <Wrench className="h-6 w-6" aria-hidden="true" />
        <h3 className="mt-3 font-display text-2xl">Not delivered — development mode</h3>
        <p className="mt-2 text-[0.9375rem]">{state.message}</p>
        <p className="mt-2 text-[0.8125rem]">Reference: {state.reference}. Configure RESEND_API_KEY, ENQUIRY_TO_EMAIL and ENQUIRY_FROM_EMAIL (or CRM_WEBHOOK_URL) to enable delivery.</p>
        {onReset && (
          <button type="button" onClick={onReset} className="mt-4 text-[0.875rem] font-semibold underline underline-offset-4">
            Back to the form
          </button>
        )}
      </div>
    );
  }

  if (state.phase === "error") {
    return (
      <div role="alert" className="flex gap-3 rounded-card border border-alert/30 bg-[#f8ebe7] p-4 text-[0.9375rem] text-alert">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p>{state.message}</p>
          <WhatsAppButton context={context} variant="text" size="sm" label="Message us on WhatsApp instead" fallback="hide" className="mt-2 h-auto" />
        </div>
      </div>
    );
  }

  return null;
}
