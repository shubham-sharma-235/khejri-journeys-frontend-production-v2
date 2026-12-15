"use client";

import { forwardRef, type ComponentProps, type ReactNode } from "react";
import { countries, priorityCountryCodes } from "@/data/countries";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label + control + hint/error, wired up with aria-describedby. */
export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.875rem] font-semibold text-charcoal">
        {label}
        {optional && <span className="ml-1.5 font-normal text-stone">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[0.8125rem] text-stone">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[0.8125rem] font-medium text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: boolean) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input"> & { invalid?: boolean }>(function Input({ className, invalid, ...props }, ref) {
  return <input ref={ref} aria-invalid={invalid || undefined} className={cn("field-input h-12", className)} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea"> & { invalid?: boolean }>(function Textarea({ className, invalid, ...props }, ref) {
  return <textarea ref={ref} aria-invalid={invalid || undefined} className={cn("field-input min-h-28 resize-y", className)} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, ComponentProps<"select"> & { invalid?: boolean }>(function Select({ className, invalid, children, ...props }, ref) {
  return (
    <select ref={ref} aria-invalid={invalid || undefined} className={cn("field-input h-12 appearance-none bg-[url(/icons/chevron.svg)] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10", className)} {...props}>
      {children}
    </select>
  );
});

export const CountrySelect = forwardRef<HTMLSelectElement, ComponentProps<"select"> & { invalid?: boolean; placeholder?: string }>(function CountrySelect(
  { placeholder = "Select your country", ...props },
  ref,
) {
  const priority = priorityCountryCodes.map((c) => countries.find((x) => x.code === c)).filter(Boolean) as typeof countries;
  return (
    <Select ref={ref} autoComplete="country-name" {...props}>
      <option value="">{placeholder}</option>
      <optgroup label="Frequently selected">
        {priority.map((c) => (
          <option key={`p-${c.code}`} value={c.name}>
            {c.name}
          </option>
        ))}
      </optgroup>
      <optgroup label="All countries">
        {countries.map((c) => (
          <option key={c.code} value={c.name}>
            {c.name}
          </option>
        ))}
      </optgroup>
    </Select>
  );
});

/** Visually hidden honeypot field — bots fill it, people never see it. */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
