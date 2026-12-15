"use client";

import { useCallback, useRef, useState } from "react";
import type { EnquiryResponse } from "@/lib/validation/enquiry";
import { trackEnquiryStarted, trackEnquirySubmitted } from "@/lib/analytics";

export type SubmitState =
  | { phase: "idle" }
  | { phase: "submitting" }
  | { phase: "delivered"; reference: string }
  | { phase: "dev-mode"; reference: string; message: string }
  | { phase: "error"; message: string; fieldErrors?: Record<string, string[]> };

/**
 * Posts an enquiry to /api/enquiry and maps the response to UI state.
 * Success is shown ONLY when the server confirms delivery.
 */
export function useEnquirySubmit(formName: string) {
  const [state, setState] = useState<SubmitState>({ phase: "idle" });
  const started = useRef(false);

  const markStarted = useCallback(() => {
    if (started.current) return;
    started.current = true;
    trackEnquiryStarted(formName);
  }, [formName]);

  const submit = useCallback(
    async (payload: object, detail?: string) => {
      setState({ phase: "submitting" });
      try {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
        if (!data) throw new Error("bad response");

        if (data.ok) {
          setState({ phase: "delivered", reference: data.reference });
          trackEnquirySubmitted(formName, detail);
          return;
        }
        if (data.status === "dev-mode") {
          setState({ phase: "dev-mode", reference: data.reference, message: data.message });
          return;
        }
        setState({ phase: "error", message: data.message, fieldErrors: data.status === "invalid" ? data.fieldErrors : undefined });
      } catch {
        setState({
          phase: "error",
          message: "We couldn't reach our server. Please check your connection and try again, or message us on WhatsApp.",
        });
      }
    },
    [formName],
  );

  const reset = useCallback(() => setState({ phase: "idle" }), []);

  return { state, submit, reset, markStarted };
}
