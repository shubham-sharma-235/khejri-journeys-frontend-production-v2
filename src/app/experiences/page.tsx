import Image from "next/image";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { experiences } from "@/data/experiences";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Curated India Experiences — Heritage, Desert, Wildlife & Food",
  description:
    "Royal heritage, desert adventures, tiger safaris, home cooking, artisan workshops and heritage stays — curated experiences to add to your private India journey.",
  path: "/experiences",
  image: img("page-experiences"),
});

export default function ExperiencesPage() {
  return (
    <>
      <HeroBanner
        size="medium"
        image={img("page-experiences")}
        top={<Breadcrumbs items={[{ name: "Experiences", href: "/experiences" }]} tone="light" />}
        eyebrow="Experiences"
        title="Travel With Meaning."
        intro="The moments travellers remember most — chosen and arranged around your interests."
      />

      <nav aria-label="Experiences on this page" className="sticky top-[4.75rem] z-30 border-b border-line bg-ivory/95 backdrop-blur lg:top-[5.5rem]">
        <ul className="container-site scrollbar-none flex gap-6 overflow-x-auto py-4 text-[0.875rem] font-medium whitespace-nowrap">
          {experiences.map((e) => (
            <li key={e.slug}>
              <a href={`#${e.slug}`} className="text-stone transition-colors hover:text-olive">
                {e.shortName}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-20 lg:py-28">
        {experiences.map((e, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={e.slug} id={e.slug} className="scroll-mt-40 py-12 lg:py-16" aria-labelledby={`${e.slug}-heading`}>
              <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal className={cn("relative aspect-[4/3] overflow-hidden rounded-card bg-sand lg:col-span-7", flip && "lg:order-2")}>
                  <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                </Reveal>
                <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")} delay={0.08}>
                  <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`${e.slug}-heading`} className="mt-3 font-display text-5xl text-forest">
                    {e.name}
                  </h2>
                  <p className="mt-3 font-display text-2xl text-olive italic">{e.summary}</p>
                  <p className="mt-4 text-stone">{e.description}</p>
                  <ul className="mt-5 space-y-1.5 text-[0.9375rem]">
                    {e.moments.map((mo) => (
                      <li key={mo} className="flex gap-2">
                        <span className="text-olive" aria-hidden="true">
                          —
                        </span>
                        {mo}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[0.875rem] text-stone">
                    <span className="font-semibold text-charcoal">Where:</span> {e.whereToFind.join(", ")}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href={`/plan-your-trip?interest=${encodeURIComponent(e.slug)}`} size="sm">
                      Add to my journey
                    </ButtonLink>
                    <WhatsAppButton context={{ kind: "experience", name: e.name }} size="sm" label="Ask on WhatsApp" />
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CTABanner
        title="Discover India at Your Own Pace."
        text="Mix and match experiences — we'll weave them into a journey that flows."
        actions={
          <ButtonLink href="/plan-your-trip" variant="light" size="lg">
            Plan Your Trip
          </ButtonLink>
        }
      />
    </>
  );
}
