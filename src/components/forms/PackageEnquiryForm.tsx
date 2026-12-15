"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/States";
import { CountrySelect, Field, Honeypot, Input, Textarea, describedBy } from "./fields";
import { SubmitStatus } from "./SubmitStatus";
import { useEnquirySubmit } from "./useEnquirySubmit";
import { packageEnquirySchema, type PackageEnquiry } from "@/lib/validation/enquiry";

type Props = { packageName: string; packageSlug: string; idPrefix?: string };

/** Enquiry card form on package pages. The selected package is attached automatically. */
export function PackageEnquiryForm({ packageName, packageSlug, idPrefix = "pkg" }: Props) {
  const { state, submit, reset, markStarted } = useEnquirySubmit("package_enquiry");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm,
    setValue,
  } = useForm<PackageEnquiry>({
    resolver: zodResolver(packageEnquirySchema),
    defaultValues: { type: "package", packageName, packageSlug, travellers: 2, website: "", startedAt: 0, whatsapp: "", travelDate: "", message: "" },
    mode: "onTouched",
  });

  // Timestamp used by the server to reject instant (bot) submissions
  useEffect(() => setValue("startedAt", Date.now()), [setValue]);

  const id = (n: string) => `${idPrefix}-${n}`;
  const context = { kind: "package" as const, name: packageName, slug: packageSlug };

  if (state.phase === "delivered" || state.phase === "dev-mode") {
    return (
      <SubmitStatus
        state={state}
        context={context}
        onReset={() => {
          reset();
          resetForm();
        }}
      />
    );
  }

  return (
    <form
      noValidate
      onFocus={markStarted}
      onSubmit={handleSubmit((values) => submit(values, packageSlug))}
      className="relative space-y-4"
      aria-label={`Enquire about ${packageName}`}
    >
      <input type="hidden" {...register("type")} />
      <input type="hidden" {...register("packageName")} />
      <input type="hidden" {...register("packageSlug")} />
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />
      <Honeypot {...register("website")} />

      <p className="rounded-md bg-sand/60 px-3 py-2 text-[0.8125rem] text-charcoal">
        Enquiring about: <strong className="font-semibold">{packageName}</strong>
      </p>

      <Field id={id("name")} label="Full name" error={errors.fullName?.message}>
        <Input id={id("name")} autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy(id("name"), errors.fullName?.message)} {...register("fullName")} />
      </Field>
      <Field id={id("email")} label="Email address" error={errors.email?.message}>
        <Input id={id("email")} type="email" autoComplete="email" inputMode="email" invalid={!!errors.email} aria-describedby={describedBy(id("email"), errors.email?.message)} {...register("email")} />
      </Field>
      <Field id={id("country")} label="Country" error={errors.country?.message}>
        <CountrySelect id={id("country")} invalid={!!errors.country} aria-describedby={describedBy(id("country"), errors.country?.message)} {...register("country")} />
      </Field>
      <Field id={id("wa")} label="WhatsApp number" optional hint="Include your country code, e.g. +44" error={errors.whatsapp?.message}>
        <Input id={id("wa")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+44 7700 900123" invalid={!!errors.whatsapp} aria-describedby={describedBy(id("wa"), errors.whatsapp?.message, true)} {...register("whatsapp")} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field id={id("date")} label="Travel date" optional error={errors.travelDate?.message}>
          <Input id={id("date")} type="date" invalid={!!errors.travelDate} aria-describedby={describedBy(id("date"), errors.travelDate?.message)} {...register("travelDate")} />
        </Field>
        <Field id={id("travellers")} label="Travellers" error={errors.travellers?.message}>
          <Input id={id("travellers")} type="number" min={1} max={50} inputMode="numeric" invalid={!!errors.travellers} aria-describedby={describedBy(id("travellers"), errors.travellers?.message)} {...register("travellers", { valueAsNumber: true })} />
        </Field>
      </div>
      <Field id={id("msg")} label="Additional requirements" optional error={errors.message?.message}>
        <Textarea id={id("msg")} rows={3} placeholder="Hotel style, special occasions, accessibility needs…" invalid={!!errors.message} {...register("message")} />
      </Field>

      <SubmitStatus state={state} context={context} />

      <Button type="submit" size="lg" className="w-full" disabled={state.phase === "submitting"}>
        {state.phase === "submitting" ? (
          <>
            <Spinner label="Sending your enquiry" /> Sending…
          </>
        ) : (
          "Request a Quote"
        )}
      </Button>
      <p className="text-center text-[0.75rem] text-stone">No payment or account needed. We&rsquo;ll reply with ideas and a personalised quotation.</p>
    </form>
  );
}
