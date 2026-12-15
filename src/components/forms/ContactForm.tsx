"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/States";
import { CountrySelect, Field, Honeypot, Input, Textarea, describedBy } from "./fields";
import { SubmitStatus } from "./SubmitStatus";
import { useEnquirySubmit } from "./useEnquirySubmit";
import { contactEnquirySchema, type ContactEnquiry } from "@/lib/validation/enquiry";

/** General enquiry form (Contact page). */
export function ContactForm() {
  const { state, submit, reset, markStarted } = useEnquirySubmit("contact");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm,
    setValue,
  } = useForm<ContactEnquiry>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: { type: "contact", website: "", startedAt: 0, country: "", whatsapp: "", subject: "" },
    mode: "onTouched",
  });

  // Timestamp used by the server to reject instant (bot) submissions
  useEffect(() => setValue("startedAt", Date.now()), [setValue]);

  if (state.phase === "delivered" || state.phase === "dev-mode") {
    return (
      <SubmitStatus
        state={state}
        onReset={() => {
          reset();
          resetForm();
        }}
        successTitle="Thank you — we've received your message."
      />
    );
  }

  return (
    <form noValidate onFocus={markStarted} onSubmit={handleSubmit((v) => submit(v))} className="relative grid gap-5 sm:grid-cols-2" aria-label="Contact Khejri Journeys">
      <input type="hidden" {...register("type")} />
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />
      <Honeypot {...register("website")} />

      <Field id="c-name" label="Full name" error={errors.fullName?.message}>
        <Input id="c-name" autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy("c-name", errors.fullName?.message)} {...register("fullName")} />
      </Field>
      <Field id="c-email" label="Email address" error={errors.email?.message}>
        <Input id="c-email" type="email" autoComplete="email" invalid={!!errors.email} aria-describedby={describedBy("c-email", errors.email?.message)} {...register("email")} />
      </Field>
      <Field id="c-country" label="Country" optional error={errors.country?.message}>
        <CountrySelect id="c-country" {...register("country")} />
      </Field>
      <Field id="c-wa" label="WhatsApp number" optional hint="With country code, e.g. +1 415…" error={errors.whatsapp?.message}>
        <Input id="c-wa" type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 415 555 0100" invalid={!!errors.whatsapp} aria-describedby={describedBy("c-wa", errors.whatsapp?.message, true)} {...register("whatsapp")} />
      </Field>
      <Field id="c-subject" label="Subject" optional className="sm:col-span-2" error={errors.subject?.message}>
        <Input id="c-subject" {...register("subject")} />
      </Field>
      <Field id="c-message" label="Your message" className="sm:col-span-2" error={errors.message?.message}>
        <Textarea id="c-message" rows={6} invalid={!!errors.message} aria-describedby={describedBy("c-message", errors.message?.message)} {...register("message")} />
      </Field>

      <div className="sm:col-span-2">
        <SubmitStatus state={state} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={state.phase === "submitting"}>
          {state.phase === "submitting" ? (
            <>
              <Spinner label="Sending" /> Sending…
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}
