import { Suspense } from "react";
import { Check } from "lucide-react";
import { PageIntro } from "@/components/sections/PageIntro";
import { TripPlanner } from "@/components/forms/TripPlanner";
import { Skeleton } from "@/components/ui/States";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Plan Your Trip — Request a Customised India Itinerary",
  description:
    "Tell us your dates, interests and travel style. We'll design a private, customised India itinerary with a personalised quotation. No account or payment needed.",
  path: "/plan-your-trip",
});

const destinationOptions = destinations.map((d) => ({ value: d.slug, label: d.name }));

function PlannerFallback() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading the trip planner">
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export default function PlanYourTripPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Plan Your Trip", href: "/plan-your-trip" }]}
        eyebrow="Plan your trip"
        title="Your Journey. Your Story."
        intro="Four short steps. We'll reply with a suggested itinerary and personalised quotation — no account, no payment, no obligation."
      />
      <section className="pb-24 lg:pb-32" aria-label="Trip planner">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="rounded-card border border-line bg-white p-6 sm:p-10 lg:col-span-8">
            <Suspense fallback={<PlannerFallback />}>
              <TripPlanner destinationOptions={destinationOptions} />
            </Suspense>
          </div>
          <aside className="lg:col-span-4" aria-labelledby="next-heading">
            <div className="rounded-card bg-sage/60 p-7 lg:sticky lg:top-28">
              <h2 id="next-heading" className="font-display text-3xl text-forest">
                What happens next
              </h2>
              <ol className="mt-5 space-y-4 text-[0.9375rem]">
                {[
                  "We read your details carefully and may ask a question or two.",
                  "We send a suggested itinerary with a personalised quotation.",
                  "We refine it together until it's right for you.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ol>
              <div className="mt-8 border-t border-forest/15 pt-6">
                <p className="text-[0.9375rem] text-charcoal">Prefer to talk it through?</p>
                <WhatsAppButton className="mt-3 w-full" variant="primary" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
