import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { destinations } from "@/data/destinations";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "India Destinations — Rajasthan, Agra, Varanasi & Kerala",
  description:
    "Explore Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar, Ranthambore, Agra, Delhi, Varanasi and Kerala — and plan a private journey that brings them together.",
  path: "/destinations",
  image: img("page-destinations"),
});

export default function DestinationsPage() {
  return (
    <>
      <HeroBanner
        size="medium"
        image={img("page-destinations")}
        top={<Breadcrumbs items={[{ name: "Destinations", href: "/destinations" }]} tone="light" />}
        eyebrow="Destinations"
        title="Where Culture Meets Discovery."
        intro="From desert forts to sacred rivers and green backwaters — places we know and love."
      />

      <section className="py-20 lg:py-32" aria-label="All destinations">
        <ul className="container-site space-y-24 lg:space-y-36">
          {destinations.map((d, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={d.slug}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <Reveal className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                    <Link href={`/destinations/${d.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-card bg-sand" tabIndex={-1} aria-hidden="true">
                      <Image
                        src={d.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </Link>
                  </Reveal>
                  <Reveal className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")} delay={0.08}>
                    <p className="eyebrow">
                      {String(i + 1).padStart(2, "0")} · {d.region}
                    </p>
                    <h2 className="mt-3 font-display text-5xl text-forest sm:text-6xl">
                      <Link href={`/destinations/${d.slug}`} className="hover:text-olive">
                        {d.name}
                      </Link>
                    </h2>
                    <p className="mt-3 font-display text-2xl text-olive italic">{d.tagline}</p>
                    <p className="mt-4 text-stone">{d.intro}</p>
                    <p className="mt-5 text-[0.875rem] text-charcoal">
                      <span className="font-semibold">Suggested stay:</span> {d.suggestedDuration}
                    </p>
                    <Link href={`/destinations/${d.slug}`} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-olive hover:underline">
                      Discover {d.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <CTABanner
        title="Combine your favourite places."
        text="Most journeys link three to five destinations. We'll suggest a route that flows."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg">
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" />
          </>
        }
      />
    </>
  );
}
