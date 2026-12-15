import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, MapPinned, Route, ShieldCheck, Sparkles } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PackageCard } from "@/components/cards/PackageCard";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { ExperienceCard } from "@/components/cards/ExperienceCard";
import { ServiceIconGlyph } from "@/components/icons/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { KhejriMark } from "@/components/brand/Logo";
import { img } from "@/data/images";
import { getFeaturedPackages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { homeExperiences } from "@/data/experiences";
import { homeServices } from "@/data/services";
import { homeFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Khejri Journeys — Private Rajasthan & India Tours from Jaipur",
  absoluteTitle: true,
  description:
    "Private, customised India tours for international travellers, planned by a Jaipur-based travel agency. Rajasthan tour packages, Golden Triangle journeys, heritage stays and local experiences.",
  path: "/",
});

/** Editorial grid placement for the ten destinations (large screens). */
const destinationLayout: Record<string, string> = {
  jaipur: "lg:col-span-4 lg:row-span-2",
  udaipur: "lg:col-span-8",
  jodhpur: "lg:col-span-4",
  jaisalmer: "lg:col-span-4",
  pushkar: "lg:col-span-3",
  agra: "lg:col-span-5 lg:row-span-2",
  delhi: "lg:col-span-4",
  ranthambore: "lg:col-span-3",
  varanasi: "lg:col-span-4",
  kerala: "lg:col-span-12",
};

const advantages = [
  { icon: MapPinned, title: "Local destination knowledge", text: "We live in Rajasthan. Our suggestions come from first-hand experience, not a brochure." },
  { icon: Route, title: "Personalised itineraries", text: "Every route, hotel and experience is chosen around your interests and pace." },
  { icon: ShieldCheck, title: "Private travel experiences", text: "Your own car, driver and guides — no group tours, no fixed departures." },
  { icon: HeartHandshake, title: "Authentic cultural encounters", text: "Time with artisans, cooks and hosts who are glad to share their world." },
  { icon: Compass, title: "Dedicated travel assistance", text: "One point of contact from first message to final farewell, reachable on WhatsApp." },
  { icon: Sparkles, title: "Flexible travel planning", text: "Change of plans? We adapt your journey as it unfolds." },
];

export default function HomePage() {
  const featured = getFeaturedPackages(6);

  return (
    <>
      {/* 1 — Cinematic hero */}
      <HeroBanner
        size="full"
        image={img("home-hero")}
        eyebrow="Curated journeys from Jaipur"
        title={
          <>
            India, Beyond <span className="italic">the</span> Ordinary.
          </>
        }
        intro="Discover the colours, cultures and timeless stories of India through thoughtfully curated journeys."
        actions={
          <>
            <ButtonLink href="/packages" variant="light" size="lg">
              Explore Journeys
            </ButtonLink>
            <ButtonLink href="/plan-your-trip" variant="outline-light" size="lg">
              Plan Your Trip
            </ButtonLink>
          </>
        }
        footer={
          <a href="#discover" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.75rem] font-medium tracking-[0.06em] text-ivory/80 sm:flex">
            Scroll
            <span className="relative block h-12 w-px overflow-hidden bg-ivory/30" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-ivory motion-reduce:animate-none" />
            </span>
            <span className="sr-only">to the next section</span>
          </a>
        }
      />

      {/* 2 — Brand introduction */}
      <section id="discover" className="scroll-mt-20 py-24 lg:py-36" aria-labelledby="intro-heading">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand sm:mr-16">
              <Image src={img("home-intro").src} alt={img("home-intro").alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-10 right-0 hidden aspect-[9/11] w-[42%] overflow-hidden rounded-card border-8 border-ivory bg-sand sm:block">
              <Image src={img("home-intro-detail").src} alt={img("home-intro-detail").alt} fill sizes="20vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <KhejriMark className="h-10 w-10 text-olive" />
            <p className="eyebrow mt-6">Rooted in Jaipur</p>
            <h2 id="intro-heading" className="mt-4 font-display text-[2.6rem] leading-[1.02] text-forest sm:text-6xl">
              Journeys Rooted in Discovery
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-stone">
              <p>
                Khejri Journeys is a Jaipur-based travel agency creating authentic, personalised journeys through Rajasthan and
                beyond.
              </p>
              <p>
                Like the khejri tree that thrives in the desert, our journeys are rooted in local knowledge — and shaped around
                the way you want to travel.
              </p>
            </div>
            <ButtonLink href="/about" variant="secondary" className="mt-9">
              Discover Our Story
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* 3 — Signature packages */}
      <section className="bg-sand/45 py-24 lg:py-32" aria-labelledby="packages-heading">
        <div className="container-site">
          <SectionHeading
            id="packages-heading"
            eyebrow="Signature journeys"
            title="Find Your Next Journey"
            intro="Sample itineraries to inspire you. Every one can be shaped around your dates, pace and style."
            action={
              <ButtonLink href="/packages" variant="secondary">
                View All Journeys
              </ButtonLink>
            }
          />
          <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08} className={cn(i % 3 === 1 && "lg:translate-y-12")}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 — Destinations */}
      <section className="py-24 lg:py-36" aria-labelledby="destinations-heading">
        <div className="container-site">
          <SectionHeading
            id="destinations-heading"
            eyebrow="Destinations"
            title="Places That Stay With You"
            action={
              <Link href="/destinations" className="inline-flex items-center gap-1.5 font-semibold text-olive hover:underline">
                All destinations <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:auto-rows-[15.5rem] lg:grid-cols-12">
            {destinations.map((d) => (
              <li key={d.slug} className={cn(destinationLayout[d.slug], d.slug === "kerala" && "sm:col-span-2")}>
                <DestinationCard
                  destination={d}
                  aspect={cn("aspect-[4/3] h-full lg:aspect-auto", d.slug === "kerala" && "sm:aspect-[21/9]")}
                  sizes={d.slug === "kerala" ? "100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
                  showTagline={["jaipur", "udaipur", "agra", "kerala"].includes(d.slug)}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Experiences */}
      <section className="on-dark bg-forest py-24 text-ivory lg:py-32" aria-labelledby="experiences-heading">
        <div className="container-site">
          <SectionHeading
            id="experiences-heading"
            tone="light"
            eyebrow="Curated experiences"
            title="Experience India Differently"
            intro="Moments that turn a trip into a journey."
            action={
              <ButtonLink href="/experiences" variant="outline-light">
                Explore Experiences
              </ButtonLink>
            }
          />
        </div>
        <ul className="container-site scrollbar-none mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {homeExperiences.map((e) => (
            <li key={e.title} className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-auto">
              <ExperienceCard {...e} />
            </li>
          ))}
        </ul>
      </section>

      {/* 6 — Why Khejri Journeys */}
      <section className="py-24 lg:py-36" aria-labelledby="why-heading">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="why-heading" eyebrow="Why Khejri Journeys" title="Travel With a Local Perspective" intro="What travelling with a small, Jaipur-based team means for your journey." />
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {advantages.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 0.08} className="border-t border-line pt-6">
                <a.icon className="h-7 w-7 text-olive" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.7rem] text-forest">{a.title}</h3>
                <p className="mt-2 text-stone">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 — Customised travel banner */}
      <CTABanner
        image={img("banner-custom")}
        title="Your Journey. Your Way."
        text="From peaceful escapes to extraordinary adventures, let us create an Indian journey that feels uniquely yours."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg">
              Create My Journey
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" label="Chat on WhatsApp" />
          </>
        }
      />

      {/* 8 — Services */}
      <section className="py-24 lg:py-32" aria-labelledby="services-heading">
        <div className="container-site">
          <SectionHeading
            id="services-heading"
            eyebrow="How we help"
            title="Our Travel Services"
            action={
              <ButtonLink href="/services" variant="secondary">
                Explore Our Services
              </ButtonLink>
            }
          />
          <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((s) => (
              <li key={s.name} className="border-b border-line sm:odd:border-r lg:border-r lg:odd:border-r lg:[&:nth-child(4n)]:border-r-0">
                <Link href={s.href} className="group flex h-full flex-col justify-between gap-10 p-6 transition-colors hover:bg-sand/40 lg:p-8">
                  <ServiceIconGlyph icon={s.icon} className="h-7 w-7 text-olive" />
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-[1.5rem] leading-tight text-forest">{s.name}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-olive transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9 — Testimonials (hidden in production until verified reviews exist) */}
      <TestimonialsSection />

      {/* 10 — FAQ */}
      <FaqSection
        className="bg-sand/45"
        items={homeFaqs}
        title="Planning a trip to India?"
        intro="A few answers to get you started."
        structuredData
        action={
          <Link href="/faq" className="inline-flex items-center gap-1.5 font-semibold text-olive hover:underline">
            More questions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* 11 — Final conversion */}
      <CTABanner
        image={img("banner-final")}
        title="India Is Waiting to Be Explored."
        text="Tell us where you dream of going. We'll help you plan the journey."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg">
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" label="Connect on WhatsApp" />
          </>
        }
      />
    </>
  );
}
