import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Travel Services — Private Car & Driver, Guides, Hotels",
  description:
    "Tailor-made India tours, private car and driver, airport transfers, hotel booking, English-speaking guides and family travel — arranged by a Jaipur-based team.",
  path: "/services",
  image: img("page-services"),
});

export default function ServicesPage() {
  return (
    <>
      <HeroBanner
        size="medium"
        image={img("page-services")}
        top={<Breadcrumbs items={[{ name: "Travel Services", href: "/services" }]} tone="light" />}
        eyebrow="Travel services"
        title="Every Detail, Considered."
        intro="Everything you need for a smooth journey through India — arranged by one local team."
      />

      <nav aria-label="Services on this page" className="border-b border-line">
        <ul className="container-site flex flex-wrap gap-x-6 gap-y-2 py-6 text-[0.875rem]">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="text-stone hover:text-olive">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site space-y-24 py-20 lg:space-y-32 lg:py-28">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <ServiceCard service={s} reverse={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <CTABanner
        title="Not sure what you need?"
        text="Share a few details about your trip and we'll recommend the right mix of services."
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
