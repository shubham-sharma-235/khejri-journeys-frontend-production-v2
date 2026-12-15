import { z } from "zod";

/**
 * Enquiry schemas — shared by the client forms (React Hook Form) and the
 * server route handler, so validation rules can never drift apart.
 */

export const CURRENCIES = ["USD", "EUR", "GBP", "AUD", "INR"] as const;

export const BUDGET_OPTIONS = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "essential", label: "Comfortable — boutique and mid-range stays" },
  { value: "premium", label: "Premium — heritage hotels and special experiences" },
  { value: "luxury", label: "Luxury — palace hotels and the finest stays" },
] as const;

export const TRAVEL_STYLES = [
  { value: "relaxed", label: "Relaxed and slow" },
  { value: "balanced", label: "Balanced" },
  { value: "active", label: "Full and active" },
  { value: "luxury", label: "Luxury and pampering" },
  { value: "family", label: "Family-friendly" },
] as const;

export const INTERESTS = [
  { value: "heritage", label: "Forts and palaces" },
  { value: "culture", label: "Local culture" },
  { value: "food", label: "Food and cooking" },
  { value: "craft", label: "Art and craft" },
  { value: "wildlife", label: "Wildlife" },
  { value: "desert", label: "Desert" },
  { value: "spiritual", label: "Spiritual" },
  { value: "luxury-train", label: "Luxury trains" },
  { value: "photography", label: "Photography" },
  { value: "relaxation", label: "Rest and wellbeing" },
] as const;

const phoneRegex = /^\+[1-9][\d\s().-]{6,20}$/;

const trimmed = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, min <= 1 ? `Please enter ${label}` : `${label[0].toUpperCase()}${label.slice(1)} should be at least ${min} characters`)
    .max(max, `Please keep this under ${max} characters`);

const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`).optional().or(z.literal(""));

export const whatsappField = z
  .string()
  .trim()
  .refine((v) => v === "" || (phoneRegex.test(v) && v.replace(/\D/g, "").length >= 8 && v.replace(/\D/g, "").length <= 15), {
    message: "Use international format with country code, e.g. +44 7700 900123",
  })
  .optional();

const contactFields = {
  fullName: trimmed(2, 100, "your full name"),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address")),
  country: trimmed(1, 80, "your country"),
  whatsapp: whatsappField,
};

/** Fields added to every form to block bots without CAPTCHAs */
export const antiSpamFields = {
  /** Honeypot — hidden from humans, must stay empty */
  website: z.string().max(500).optional(),
  /** Timestamp (ms) when the form was first rendered */
  startedAt: z.number().int().positive(),
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date");

export const packageEnquirySchema = z.object({
  type: z.literal("package"),
  packageName: z.string().trim().min(1).max(120),
  packageSlug: z.string().trim().min(1).max(120),
  ...contactFields,
  travelDate: isoDate.optional().or(z.literal("")),
  travellers: z.number({ error: "Please enter a number" }).int("Whole numbers only").min(1, "At least one traveller").max(50, "For groups over 50, please contact us directly"),
  message: optionalText(2000),
  ...antiSpamFields,
});

export const tripPlannerSchema = z
  .object({
    type: z.literal("trip-planner"),
    destinations: z.array(z.string().max(60)).min(1, "Choose at least one destination, or “Not sure yet”").max(20),
    interests: z.array(z.string().max(40)).max(20),
    travelStyle: z.string().min(1, "Choose a travel style").max(40),
    arrivalDate: isoDate,
    departureDate: isoDate,
    adults: z.number({ error: "Please enter a number" }).int().min(1, "At least one adult").max(50),
    children: z.number({ error: "Please enter a number" }).int().min(0).max(20),
    budget: z.string().min(1, "Choose an option").max(40),
    currency: z.enum(CURRENCIES),
    ...contactFields,
    requirements: optionalText(2000),
    ...antiSpamFields,
  })
  .refine((v) => v.departureDate >= v.arrivalDate, {
    message: "Departure should be on or after your arrival date",
    path: ["departureDate"],
  });

export const contactEnquirySchema = z.object({
  type: z.literal("contact"),
  fullName: contactFields.fullName,
  email: contactFields.email,
  country: optionalText(80),
  whatsapp: whatsappField,
  subject: optionalText(140),
  message: trimmed(10, 3000, "a message"),
  ...antiSpamFields,
});

export const enquirySchema = z.union([packageEnquirySchema, tripPlannerSchema, contactEnquirySchema]);

export type PackageEnquiry = z.infer<typeof packageEnquirySchema>;
export type TripPlannerEnquiry = z.infer<typeof tripPlannerSchema>;
export type ContactEnquiry = z.infer<typeof contactEnquirySchema>;
export type Enquiry = z.infer<typeof enquirySchema>;

/** API response contract */
export type EnquiryResponse =
  | { ok: true; status: "delivered"; reference: string }
  | { ok: false; status: "dev-mode"; reference: string; message: string }
  | { ok: false; status: "invalid"; message: string; fieldErrors?: Record<string, string[]> }
  | { ok: false; status: "rate-limited" | "unavailable" | "error"; message: string };
