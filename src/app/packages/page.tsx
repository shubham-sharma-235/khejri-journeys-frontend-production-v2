import { Suspense } from "react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { PackageFilters } from "@/components/packages/PackageFilters";
import { PackageCard } from "@/components/cards/PackageCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { packages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Rajasthan & India Tour Packages",
  description:
    "Browse sample private tour packages across Rajasthan, the Golden Triangle, Varanasi and Kerala. Every itinerary is customisable — request a personalised quote.",
  path: "/packages",
  image: img("page-packages"),
});

const destinationOptions = destinations.map((d) => ({ value: d.slug, label: d.name }));

/** Server-rendered grid shown until the interactive filters hydrate (and for crawlers). */
function StaticPackageGrid() {
  return (
    <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((p) => (
        <li key={p.slug}>
          <PackageCard pkg={p} headingLevel="h2" />
        </li>
      ))}
    </ul>
  );
}

export default function PackagesPage() {
  return (
    <>
      <HeroBanner
        size="medium"
        image={img("page-packages")}
        top={<Breadcrumbs items={[{ name: "Packages", href: "/packages" }]} tone="light" />}
        eyebrow="Travel packages"
        title="Journeys Worth Remembering."
        intro="Sample itineraries across Rajasthan and India. Private, flexible and planned around you — prices on request."
      />

      <section className="py-16 lg:py-24" aria-label="Find a journey">
        <div className="container-site">
          <Suspense fallback={<StaticPackageGrid />}>
            <PackageFilters packages={packages} destinationOptions={destinationOptions} />
          </Suspense>
          <p className="mt-16 max-w-2xl text-[0.875rem] text-stone">
            These are sample journeys to inspire your planning, not fixed departures. Routes, hotels and inclusions are confirmed in your personalised quotation.
          </p>
        </div>
      </section>

      <CTABanner
        title="Don't see your perfect journey?"
        text="Tell us your dates and interests, and we'll design a route just for you."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg">
              Customise a Journey
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" />
          </>
        }
      />
    </>
  );
}
