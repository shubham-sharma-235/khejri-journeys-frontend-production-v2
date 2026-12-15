import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DevNote } from "@/components/ui/DevNote";
import { verifiedTestimonials } from "@/data/testimonials";

/**
 * Traveller testimonials. Hidden in production unless at least one VERIFIED
 * testimonial exists in data/testimonials.ts AND NEXT_PUBLIC_SHOW_TESTIMONIALS
 * is "true". Nothing here is invented.
 */
export function TestimonialsSection() {
  const items = verifiedTestimonials();
  const enabled = process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === "true";
  const isProd = process.env.NODE_ENV === "production";

  if (isProd && (!enabled || items.length === 0)) return null;

  return (
    <section className="bg-sage/60 py-24 lg:py-32" aria-labelledby="testimonials-heading">
      <div className="container-site">
        <SectionHeading id="testimonials-heading" eyebrow="Traveller stories" title="In their words" align="center" />
        {items.length === 0 ? (
          <div className="mx-auto mt-10 max-w-xl text-center">
            <DevNote>
              Testimonials section preview. It is hidden in production until genuine, verified reviews are added to
              <code className="mx-1">src/data/testimonials.ts</code> and NEXT_PUBLIC_SHOW_TESTIMONIALS=true.
            </DevNote>
          </div>
        ) : (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((t) => (
              <li key={t.id} className="flex flex-col rounded-card bg-ivory p-8">
                <Quote className="h-6 w-6 text-olive" strokeWidth={1.4} aria-hidden="true" />
                <blockquote className="mt-5 flex-1 font-display text-[1.45rem] leading-snug text-forest">“{t.quote}”</blockquote>
                <p className="mt-6 text-[0.9rem] font-semibold text-charcoal">
                  {t.name}
                  {t.country && <span className="font-normal text-stone"> · {t.country}</span>}
                </p>
                {t.journey && <p className="text-[0.8125rem] text-stone">{t.journey}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
