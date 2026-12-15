import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarRange, Clock, Landmark } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { PackageCard } from "@/components/cards/PackageCard";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SetWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { JsonLd } from "@/components/seo/JsonLd";
import { destinations, getDestination } from "@/data/destinations";
import { getPackagesForDestination } from "@/data/packages";
import { buildMetadata, destinationJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return buildMetadata({ title: "Destination not found", description: "This destination could not be found.", path: `/destinations/${slug}`, noIndex: true });
  return buildMetadata({
    title: `${d.name} Travel Guide & Private Tours`,
    description: `${d.intro} Plan a private, customised trip to ${d.name} with Khejri Journeys.`,
    path: `/destinations/${d.slug}`,
    image: d.image,
  });
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  const related = getPackagesForDestination(d.slug).slice(0, 3);
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 3);
  const context = { kind: "destination" as const, name: d.name, slug: d.slug };

  return (
    <>
      <SetWhatsAppContext context={context} />
      <JsonLd data={destinationJsonLd(d)} />

      <HeroBanner
        image={d.image}
        top={
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Destinations", href: "/destinations" },
              { name: d.name, href: `/destinations/${d.slug}` },
            ]}
          />
        }
        eyebrow={`${d.region}, India`}
        title={d.name}
        intro={d.tagline}
      />

      <section className="py-20 lg:py-32" aria-labelledby="intro-heading">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="intro-heading" className="font-display text-[2.2rem] leading-[1.15] text-forest sm:text-[2.75rem]">
              {d.intro}
            </h2>
            <div className="mt-8 space-y-4 text-[1.0625rem] leading-relaxed text-stone">
              {d.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9" aria-label={`${d.name} at a glance`}>
            <dl className="space-y-6 rounded-card bg-sand/60 p-7">
              <div>
                <dt className="flex items-center gap-2 text-[0.8125rem] font-semibold text-olive">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Suggested stay
                </dt>
                <dd className="mt-1 font-display text-2xl text-forest">{d.suggestedDuration}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.8125rem] font-semibold text-olive">
                  <CalendarRange className="h-4 w-4" aria-hidden="true" /> Best time to visit
                </dt>
                <dd className="mt-1 text-charcoal">{d.bestTime}</dd>
              </div>
              {d.travelInfo.map((t) => (
                <div key={t.label}>
                  <dt className="text-[0.8125rem] font-semibold text-olive">{t.label}</dt>
                  <dd className="mt-1 text-charcoal">{t.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.75rem] text-stone">General guidance — we confirm current details when planning your trip.</p>
          </aside>
        </div>
      </section>

      <section className="on-dark bg-forest py-20 text-ivory lg:py-28" aria-labelledby="experiences-heading">
        <div className="container-site">
          <SectionHeading id="experiences-heading" tone="light" eyebrow="Key experiences" title={`Experience ${d.name}`} />
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {d.keyExperiences.map((k, i) => (
              <Reveal as="li" key={k.title} delay={i * 0.08} className="border-t border-ivory/25 pt-6">
                <p className="font-display text-xl text-sage">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-3xl text-ivory">{k.title}</h3>
                <p className="mt-2 text-ivory/85">{k.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28" aria-labelledby="attractions-heading">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="attractions-heading" eyebrow="Popular attractions" title="Places to see" />
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:col-span-8">
            {d.attractions.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-3 text-[0.9375rem]">
                <Landmark className="h-4 w-4 text-olive" strokeWidth={1.5} aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sand/45 py-20 lg:py-28" aria-labelledby="related-heading">
          <div className="container-site">
            <SectionHeading id="related-heading" eyebrow="Journeys" title={`Journeys including ${d.name}`} />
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

      <CTABanner
        image={undefined}
        title={`Plan a journey to ${d.name}`}
        text="Tell us your dates and interests — we'll suggest a route, hotels and experiences that suit you."
        actions={
          <>
            <ButtonLink href={`/plan-your-trip?destination=${d.slug}`} variant="light" size="lg">
              Customise My Trip
            </ButtonLink>
            <WhatsAppButton context={context} variant="outline-light" size="lg" />
          </>
        }
      />

      <section className="py-20 lg:py-28" aria-labelledby="more-heading">
        <div className="container-site">
          <SectionHeading
            id="more-heading"
            title="More destinations"
            action={
              <Link href="/destinations" className="font-semibold text-olive hover:underline">
                All destinations →
              </Link>
            }
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <DestinationCard destination={o} aspect="aspect-[4/5]" showTagline={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
