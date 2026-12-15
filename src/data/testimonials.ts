import type { Testimonial } from "@/types/travel";

/**
 * Add ONLY genuine, verified traveller reviews here, with permission from the
 * traveller to publish their name and words. Set `verified: true` for each.
 *
 * The testimonials section stays hidden until at least one verified entry
 * exists AND NEXT_PUBLIC_SHOW_TESTIMONIALS=true (or you are in development,
 * where an empty-state preview is shown instead).
 *
 * Example shape:
 * {
 *   id: "2026-03-smith",
 *   quote: "…",
 *   name: "First name, initial",
 *   country: "United Kingdom",
 *   journey: "Royal Rajasthan Journey",
 *   verified: true,
 *   source: "Email, March 2026",
 * }
 */
export const testimonials: Testimonial[] = [];

export function verifiedTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.verified);
}
