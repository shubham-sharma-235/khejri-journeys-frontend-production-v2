"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowLeft, ArrowRight, Check, Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/States";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { CountrySelect, Field, Honeypot, Input, Select, Textarea, describedBy } from "./fields";
import { SubmitStatus } from "./SubmitStatus";
import { useEnquirySubmit } from "./useEnquirySubmit";
import { BUDGET_OPTIONS, CURRENCIES, INTERESTS, TRAVEL_STYLES, tripPlannerSchema, type TripPlannerEnquiry } from "@/lib/validation/enquiry";
import { trackPlanTripStarted } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

const STEPS: { title: string; short: string; fields: FieldPath<TripPlannerEnquiry>[] }[] = [
  { title: "Travel preferences", short: "Preferences", fields: ["destinations", "interests", "travelStyle"] },
  { title: "Travel details", short: "Details", fields: ["arrivalDate", "departureDate", "adults", "children", "budget", "currency"] },
  { title: "Contact information", short: "Contact", fields: ["fullName", "country", "email", "whatsapp", "requirements"] },
  { title: "Review and submit", short: "Review", fields: [] },
];

function ChipGroup({ name, legend, options, value, onChange, error, hint }: { name: string; legend: string; options: Option[]; value: string[]; onChange: (v: string[]) => void; error?: string; hint?: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-[0.875rem] font-semibold text-charcoal">{legend}</legend>
      {hint && <p className="mt-1 text-[0.8125rem] text-stone">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value.includes(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                "relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[0.875rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive",
                checked ? "border-olive bg-olive text-white" : "border-line bg-white hover:border-olive",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                name={name}
                value={o.value}
                checked={checked}
                onChange={(e) => onChange(e.target.checked ? [...value, o.value] : value.filter((v) => v !== o.value))}
              />
              {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              {o.label}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-[0.8125rem] font-medium text-alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function TripPlanner({ destinationOptions }: { destinationOptions: Option[] }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [minDate, setMinDate] = useState<string>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { state, submit, reset, markStarted } = useEnquirySubmit("plan_your_trip");
  const startedTracked = useRef(false);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    getValues,
    reset: resetForm,
    formState: { errors },
  } = useForm<TripPlannerEnquiry>({
    resolver: zodResolver(tripPlannerSchema),
    mode: "onTouched",
    defaultValues: {
      type: "trip-planner",
      destinations: [],
      interests: [],
      travelStyle: "",
      arrivalDate: "",
      departureDate: "",
      adults: 2,
      children: 0,
      budget: "",
      currency: "USD",
      fullName: "",
      country: "",
      email: "",
      whatsapp: "",
      requirements: "",
      website: "",
      startedAt: 0,
    },
  });

  // Prefill from links such as /plan-your-trip?destination=jaipur&package=…
  useEffect(() => {
    setValue("startedAt", Date.now());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the current date is only known on the client
    setMinDate(new Date().toISOString().slice(0, 10));
    const dest = params.get("destination");
    const match = destinationOptions.find((d) => d.value === dest);
    if (match) setValue("destinations", [match.value]);
    const notes: string[] = [];
    const interest = params.get("interest");
    if (interest && INTERESTS.some((i) => i.value === interest)) setValue("interests", [interest]);
    else if (interest) notes.push(`Interested in the ${interest.replace(/-/g, " ")} experience.`);
    const pkg = params.get("package");
    if (pkg) notes.push(`Interested in the ${pkg.replace(/-/g, " ")} package.`);
    const service = params.get("service");
    if (service) notes.push(`Interested in: ${service.replace(/-/g, " ")}.`);
    if (notes.length) setValue("requirements", notes.join(" "));
  }, [params, destinationOptions, setValue]);

  const values = useWatch({ control });

  const onFirstInteraction = () => {
    markStarted();
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackPlanTripStarted();
    }
  };

  const goTo = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = async () => {
    const ok = await trigger(STEPS[step].fields, { shouldFocus: true });
    if (ok) goTo(Math.min(step + 1, STEPS.length - 1));
  };

  if (state.phase === "delivered" || state.phase === "dev-mode") {
    return (
      <SubmitStatus
        state={state}
        successTitle="Thank you — we've received your trip details."
        onReset={() => {
          reset();
          resetForm();
          goTo(0);
        }}
      />
    );
  }

  const destLabel = (v: string) => destinationOptions.find((d) => d.value === v)?.label ?? v;
  const label = (list: readonly Option[], v?: string) => list.find((o) => o.value === v)?.label ?? v ?? "—";

  return (
    <form noValidate onFocus={onFirstInteraction} onSubmit={(e) => {
        // Enter key on an earlier step advances instead of submitting
        if (step < STEPS.length - 1) {
          e.preventDefault();
          void next();
          return;
        }
        return handleSubmit((v) => submit(v, v.destinations.join(",")))(e);
      }} aria-label="Plan your trip" className="relative">
      <Honeypot {...register("website")} />

      {/* Progress indicator */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Form progress">
        {STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === step ? "step" : undefined}>
            <div className={cn("h-1 rounded-full transition-colors duration-500", i <= step ? "bg-olive" : "bg-line")} />
            <p className={cn("mt-2 text-[0.75rem] font-semibold sm:text-[0.8125rem]", i === step ? "text-forest" : "text-stone")}>
              <span className="sr-only">Step {i + 1} of 4: </span>
              <span aria-hidden="true">{i + 1}. </span>
              {s.short}
              {i < step && <span className="sr-only"> (completed)</span>}
            </p>
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className="font-display text-[2.1rem] text-forest focus:outline-none sm:text-4xl">
        {STEPS[step].title}
      </h2>

      <AnimatePresence mode="wait" initial={false}>
        <m.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="mt-8 space-y-8">
          {step === 0 && (
            <>
              <ChipGroup
                name="destinations"
                legend="Where would you like to go?"
                hint="Choose as many as you like."
                options={[...destinationOptions, { value: "not-sure", label: "Not sure yet" }]}
                value={values.destinations ?? []}
                onChange={(v) => setValue("destinations", v, { shouldValidate: true })}
                error={errors.destinations?.message}
              />
              <ChipGroup
                name="interests"
                legend="What interests you?"
                options={[...INTERESTS]}
                value={values.interests ?? []}
                onChange={(v) => setValue("interests", v, { shouldValidate: true })}
              />
              <fieldset aria-describedby={errors.travelStyle ? "travelStyle-error" : undefined}>
                <legend className="text-[0.875rem] font-semibold text-charcoal">Preferred travel style</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {TRAVEL_STYLES.map((s) => (
                    <label
                      key={s.value}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-soft border px-4 py-3.5 text-[0.9375rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive",
                        values.travelStyle === s.value ? "border-olive bg-sage/50" : "border-line bg-white hover:border-olive",
                      )}
                    >
                      <input type="radio" value={s.value} className="h-4 w-4 accent-olive" {...register("travelStyle")} />
                      {s.label}
                    </label>
                  ))}
                </div>
                {errors.travelStyle && (
                  <p id="travelStyle-error" role="alert" className="mt-2 text-[0.8125rem] font-medium text-alert">
                    {errors.travelStyle.message}
                  </p>
                )}
              </fieldset>
            </>
          )}

          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="tp-arrival" label="Arrival date" error={errors.arrivalDate?.message}>
                <Input id="tp-arrival" type="date" min={minDate} invalid={!!errors.arrivalDate} aria-describedby={describedBy("tp-arrival", errors.arrivalDate?.message)} {...register("arrivalDate")} />
              </Field>
              <Field id="tp-departure" label="Departure date" error={errors.departureDate?.message}>
                <Input id="tp-departure" type="date" min={values.arrivalDate || minDate} invalid={!!errors.departureDate} aria-describedby={describedBy("tp-departure", errors.departureDate?.message)} {...register("departureDate")} />
              </Field>
              <Field id="tp-adults" label="Adults" error={errors.adults?.message}>
                <Input id="tp-adults" type="number" min={1} max={50} inputMode="numeric" invalid={!!errors.adults} {...register("adults", { valueAsNumber: true })} />
              </Field>
              <Field id="tp-children" label="Children" hint="Under 12" error={errors.children?.message}>
                <Input id="tp-children" type="number" min={0} max={20} inputMode="numeric" invalid={!!errors.children} aria-describedby="tp-children-hint" {...register("children", { valueAsNumber: true })} />
              </Field>
              <Field id="tp-budget" label="Approximate budget" hint="Per person, excluding international flights" error={errors.budget?.message}>
                <Select id="tp-budget" invalid={!!errors.budget} aria-describedby={describedBy("tp-budget", errors.budget?.message, true)} {...register("budget")}>
                  <option value="">Choose an option</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field id="tp-currency" label="Preferred currency" error={errors.currency?.message}>
                <Select id="tp-currency" {...register("currency")}>
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="tp-name" label="Full name" error={errors.fullName?.message}>
                <Input id="tp-name" autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy("tp-name", errors.fullName?.message)} {...register("fullName")} />
              </Field>
              <Field id="tp-country" label="Country of residence" error={errors.country?.message}>
                <CountrySelect id="tp-country" invalid={!!errors.country} aria-describedby={describedBy("tp-country", errors.country?.message)} {...register("country")} />
              </Field>
              <Field id="tp-email" label="Email address" error={errors.email?.message}>
                <Input id="tp-email" type="email" autoComplete="email" inputMode="email" invalid={!!errors.email} aria-describedby={describedBy("tp-email", errors.email?.message)} {...register("email")} />
              </Field>
              <Field id="tp-wa" label="WhatsApp number" optional hint="Include your international country code, e.g. +61" error={errors.whatsapp?.message}>
                <Input id="tp-wa" type="tel" autoComplete="tel" inputMode="tel" placeholder="+61 400 000 000" invalid={!!errors.whatsapp} aria-describedby={describedBy("tp-wa", errors.whatsapp?.message, true)} {...register("whatsapp")} />
              </Field>
              <Field id="tp-req" label="Special requirements" optional className="sm:col-span-2" error={errors.requirements?.message}>
                <Textarea id="tp-req" rows={4} placeholder="Celebrations, dietary needs, mobility, hotel preferences…" {...register("requirements")} />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <p className="text-stone">Please check your details. You can edit any section before sending.</p>
              {[
                {
                  step: 0,
                  rows: [
                    ["Destinations", (getValues("destinations") ?? []).map(destLabel).join(", ") || "—"],
                    ["Interests", (getValues("interests") ?? []).map((i) => label(INTERESTS, i)).join(", ") || "—"],
                    ["Travel style", label(TRAVEL_STYLES, getValues("travelStyle"))],
                  ],
                },
                {
                  step: 1,
                  rows: [
                    ["Dates", `${getValues("arrivalDate")} → ${getValues("departureDate")}`],
                    ["Travellers", `${getValues("adults")} adult(s), ${getValues("children")} child(ren)`],
                    ["Budget", `${label(BUDGET_OPTIONS, getValues("budget"))} · ${getValues("currency")}`],
                  ],
                },
                {
                  step: 2,
                  rows: [
                    ["Name", getValues("fullName")],
                    ["Country", getValues("country")],
                    ["Email", getValues("email")],
                    ["WhatsApp", getValues("whatsapp") || "—"],
                    ["Requirements", getValues("requirements") || "—"],
                  ],
                },
              ].map((section) => (
                <div key={section.step} className="rounded-card border border-line bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl text-forest">{STEPS[section.step].title}</h3>
                    <button type="button" onClick={() => goTo(section.step)} className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-olive hover:underline">
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit<span className="sr-only"> {STEPS[section.step].title}</span>
                    </button>
                  </div>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-[10rem_1fr]">
                    {section.rows.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-stone">{k}</dt>
                        <dd className="break-words text-charcoal">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              <SubmitStatus state={state} />
            </div>
          )}
        </m.div>
      </AnimatePresence>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? (
          <Button key="prev" variant="secondary" onClick={() => goTo(step - 1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
          </Button>
        ) : (
          <WhatsAppButton variant="text" size="sm" label="Prefer to chat? WhatsApp us" fallback="hide" />
        )}
        {step < STEPS.length - 1 ? (
          // Distinct keys: React must not reuse this element as the submit button,
          // or the click that advances to "Review" would also submit the form.
          <Button key="next" onClick={next}>
            Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button key="submit" type="submit" size="lg" disabled={state.phase === "submitting"}>
            {state.phase === "submitting" ? (
              <>
                <Spinner label="Sending your trip details" /> Sending…
              </>
            ) : (
              "Send my trip details"
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
