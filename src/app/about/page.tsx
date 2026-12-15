import Image from "next/image";
import { HeartHandshake, Leaf, MapPinned, Route } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { KhejriMark } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us — A Jaipur-Based Travel Agency",
  description:
    "Khejri Journeys is a Jaipur-based travel agency planning private, personalised journeys through Rajasthan and India with a local perspective.",
  path: "/about",
  image: img("about-hero"),
});

/*
 * NOTE: No founder names, founding year, history or achievements are stated
 * here. Add verified details in the "Our story" section once confirmed.
 */

const principles = [
  { icon: Leaf, title: "Rooted, not rushed", text: "We'd rather you see fewer places well than many places in a hurry." },
  { icon: MapPinned, title: "Local by nature", text: "Our home is Jaipur. We plan journeys through places we know first-hand." },
  { icon: HeartHandshake, title: "Respectful travel", text: "We favour experiences that are fair to the people and places you visit." },
  { icon: Route, title: "Yours alone", text: "Every journey is private and designed for the people taking it." },
];

export default function AboutPage() {
  const story = img("about-story");
  const approach = img("about-approach");
  return (
    <>
      <HeroBanner
        image={img("about-hero")}
        top={<Breadcrumbs items={[{ name: "About Us", href: "/about" }]} tone="light" />}
        eyebrow="About Khejri Journeys"
        title="Rooted in Rajasthan. Inspired by India."
      />

      <section className="py-24 lg:py-36" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <KhejriMark className="h-10 w-10 text-olive" />
            <p className="eyebrow mt-6">Our story</p>
            <h2 id="story-heading" className="mt-4 font-display text-5xl leading-[1.04] text-forest sm:text-6xl">
              Named after a tree that holds the desert together.
            </h2>
            <div className="mt-7 space-y-4 text-[1.0625rem] leading-relaxed text-stone">
              <p>
                The khejri is Rajasthan&rsquo;s state tree. It grows where little else will, its deep roots holding the soil and its
                canopy offering shade to travellers, animals and villages alike.
              </p>
              <p>
                We chose its name because it reflects how we want to work: deeply rooted in Rajasthan, generous with what we know,
                and quietly dependable for the people who travel with us.
              </p>
              <p>
                Khejri Journeys is based in Jaipur. From here we plan private journeys across Rajasthan and India for travellers from
                around the world, as well as from within India.
              </p>
            </div>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand lg:col-span-5 lg:col-start-8">
            <Image src={story.src} alt={story.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-sage/50 py-24 lg:py-32" aria-labelledby="philosophy-heading">
        <div className="container-site">
          <SectionHeading id="philosophy-heading" eyebrow="Our philosophy" title="Travel that leaves you, and the places you visit, better." align="center" />
          <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="text-center">
                <p.icon className="mx-auto h-8 w-8 text-olive" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.75rem] text-forest">{p.title}</h3>
                <p className="mt-2 text-stone">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-36" aria-labelledby="approach-heading">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="relative aspect-[16/11] overflow-hidden rounded-card bg-sand lg:col-span-6">
            <Image src={approach.src} alt={approach.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-heading" className="mt-4 font-display text-5xl text-forest">
              How we plan your journey
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                ["Listen", "You tell us about your dates, interests, travel style and anything you'd like to avoid."],
                ["Design", "We suggest a route, hotels and experiences, explained clearly with a personalised quotation."],
                ["Refine", "We adjust the plan together until it feels right. No obligation until you confirm."],
                ["Travel", "Your driver and guides take care of the details, and we stay in touch throughout."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="font-display text-3xl text-olive">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl text-forest">{t}</h3>
                    <p className="mt-1 text-stone">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-sand/45 py-24 lg:py-32" aria-labelledby="why-heading">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="why-heading" eyebrow="Why travel with us" title="Local expertise, personal planning." />
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-[1.75rem] text-forest">Local expertise</h3>
              <p className="mt-2 text-stone">
                Being based in Jaipur means we know the roads, the seasons, the quieter hours at busy sights and the people who make a
                place special.
              </p>
            </div>
            <div>
              <h3 className="font-display text-[1.75rem] text-forest">Personalised planning</h3>
              <p className="mt-2 text-stone">
                No two journeys are the same. Your itinerary is built around you — and remains flexible once you&rsquo;re on the
                road.
              </p>
            </div>
            <div>
              <h3 className="font-display text-[1.75rem] text-forest">Private throughout</h3>
              <p className="mt-2 text-stone">Your own car, driver and guides, travelling at your own pace.</p>
            </div>
            <div>
              <h3 className="font-display text-[1.75rem] text-forest">Clear communication</h3>
              <p className="mt-2 text-stone">Simple English, transparent inclusions and an easy line to us on WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's plan something meaningful."
        text="Tell us a little about the journey you're imagining."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg">
              Plan Your Trip
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              Contact Us
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" fallback="hide" />
          </>
        }
      />
    </>
  );
}
