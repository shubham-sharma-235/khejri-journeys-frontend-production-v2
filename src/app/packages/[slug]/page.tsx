import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, MapPin, Minus, Users } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { PackageCard } from "@/components/cards/PackageCard";
import { ImageGallery } from "@/components/packages/ImageGallery";
import { ItineraryAccordion } from "@/components/packages/ItineraryAccordion";
import { StickyEnquiryBar } from "@/components/packages/StickyEnquiryBar";
import { QuoteLink } from "@/components/packages/QuoteLink";
import { PackageEnquiryForm } from "@/components/forms/PackageEnquiryForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SetWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { TrackPackageView } from "@/components/analytics/TrackView";
import { JsonLd } from "@/components/seo/JsonLd";
import { categoryLabels, durationLabel, getPackage, getRelatedPackages, packages } from "@/data/packages";
import { buildMetadata, touristTripJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return buildMetadata({ title: "Journey not found", description: "This journey could not be found.", path: `/packages/${slug}`, noIndex: true });
  return buildMetadata({
    title: `${pkg.name} — ${durationLabel(pkg)} Private Tour`,
    description: `${pkg.summary} ${pkg.route.join(", ")}. Customisable private itinerary — request a personalised quote.`,
    path: `/packages/${pkg.slug}`,
    image: pkg.heroImage,
  });
}

export default async function PackageDetailPage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const related = getRelatedPackages(pkg, 3);
  const context = { kind: "package" as const, name: pkg.name, slug: pkg.slug };

  const facts = [
    { icon: Clock, label: "Duration", value: durationLabel(pkg) },
    { icon: MapPin, label: "Destinations", value: pkg.route.join(" · ") },
    { icon: Users, label: "Style", value: "Private journey" },
    { icon: CalendarDays, label: "Itinerary", value: "Customisable" },
  ];

  return (
    <>
      <SetWhatsAppContext context={context} hasStickyBar />
      <TrackPackageView slug={pkg.slug} />
      <JsonLd data={touristTripJsonLd(pkg)} />

      <HeroBanner
        size="large"
        image={pkg.heroImage}
        top={
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Packages", href: "/packages" },
              { name: pkg.name, href: `/packages/${pkg.slug}` },
            ]}
          />
        }
        eyebrow={categoryLabels[pkg.primaryCategory]}
        title={pkg.name}
        intro={pkg.tagline}
        footer={
          <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-ivory/25 pt-6 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="flex items-center gap-1.5 text-[0.75rem] font-semibold tracking-[0.04em] text-sage">
                  <f.icon className="h-3.5 w-3.5" aria-hidden="true" /> {f.label}
                </dt>
                <dd className="mt-1 text-[0.9375rem] text-ivory">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="container-site grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Main column */}
        <div className="space-y-20 lg:col-span-7 xl:col-span-8">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="font-display text-4xl text-forest sm:text-5xl">
              Overview
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-charcoal">
              {pkg.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-6 rounded-md border border-line bg-white/70 px-4 py-3 text-[0.875rem] text-stone">
              Sample itinerary — not a fixed departure. Pricing depends on your dates, hotels and group size and is shared in a personalised quotation.
            </p>
          </section>

          <section aria-label="Photo gallery">
            <ImageGallery images={pkg.gallery} title={pkg.name} />
          </section>

          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="font-display text-4xl text-forest sm:text-5xl">
              Journey highlights
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-card border border-line bg-white/70 p-5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="itinerary-heading">
            <SectionHeading id="itinerary-heading" title="Day-by-day itinerary" intro="A suggested pace. We adjust every day to suit you." />
            <div className="mt-8">
              <ItineraryAccordion days={pkg.itinerary} />
            </div>
          </section>

          <section aria-labelledby="inclusions-heading" className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 id="inclusions-heading" className="font-display text-3xl text-forest">
                Typically included
              </h2>
              <ul className="mt-5 space-y-3">
                {pkg.inclusions.map((i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl text-forest">Not included</h2>
              <ul className="mt-5 space-y-3 text-stone">
                {pkg.exclusions.map((i) => (
                  <li key={i} className="flex gap-3">
                    <Minus className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[0.8125rem] text-stone sm:col-span-2">Final inclusions are confirmed in writing in your quotation.</p>
          </section>

          <section aria-labelledby="info-heading" className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 id="info-heading" className="font-display text-3xl text-forest">
                Travel information
              </h2>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {pkg.travelInfo.map((t) => (
                  <div key={t.label} className="flex justify-between gap-6 py-3 text-[0.9375rem]">
                    <dt className="text-stone">{t.label}</dt>
                    <dd className="text-right text-charcoal">{t.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="font-display text-3xl text-forest">Make it yours</h2>
              <ul className="mt-5 space-y-3">
                {pkg.customisation.map((c) => (
                  <li key={c} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
              <QuoteLink slug={pkg.slug} variant="secondary" className="mt-7">
                Request a Quote
              </QuoteLink>
            </div>
          </section>
        </div>

        {/* Sticky enquiry card */}
        <aside id="enquire" className="scroll-mt-28 lg:col-span-5 xl:col-span-4" aria-labelledby="enquire-heading">
          <div className="rounded-card border border-line bg-white p-6 shadow-soft sm:p-8 lg:sticky lg:top-28">
            <h2 id="enquire-heading" className="font-display text-3xl text-forest">
              Request a Quote
            </h2>
            <p className="mt-2 text-[0.9375rem] text-stone">Customisable itinerary · Reply by email</p>
            <div className="mt-6">
              <PackageEnquiryForm packageName={pkg.name} packageSlug={pkg.slug} />
            </div>
            <div className="mt-6 border-t border-line pt-6">
              <WhatsAppButton context={context} label="Ask on WhatsApp" variant="secondary" className="w-full" />
            </div>
          </div>
        </aside>
      </div>

      <FaqSection items={pkg.faqs} title="About this journey" eyebrow="Questions" className="bg-sand/45" />

      {related.length > 0 && (
        <section className="py-24 lg:py-32" aria-labelledby="related-heading">
          <div className="container-site">
            <SectionHeading
              id="related-heading"
              eyebrow="You may also like"
              title="Related journeys"
              action={
                <Link href="/packages" className="font-semibold text-olive hover:underline">
                  View all journeys →
                </Link>
              }
            />
            <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PackageCard pkg={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="h-20 lg:hidden" aria-hidden="true" />
      <StickyEnquiryBar context={context} label={pkg.name} />
    </>
  );
}
