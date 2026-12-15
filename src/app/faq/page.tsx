import { PageIntro } from "@/components/sections/PageIntro";
import { Accordion } from "@/components/ui/Accordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { generalFaqs } from "@/data/faqs";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: "Answers for international travellers planning a private India tour: customisation, transport, hotels, guides, visas, seasons and bookings.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ name: "FAQs", href: "/faq" }]}
        eyebrow="Help"
        title="Frequently asked questions"
        intro="Answers to common questions from travellers planning a trip to India. Can't find what you need? Just ask."
      />
      <div className="container-site space-y-20 pb-24 lg:pb-32">
        {generalFaqs.map((g) => (
          <section key={g.group} className="grid gap-8 lg:grid-cols-12" aria-labelledby={`faq-${g.group}`}>
            <h2 id={`faq-${g.group}`} className="font-display text-4xl text-forest lg:col-span-4">
              {g.group}
            </h2>
            <div className="lg:col-span-8">
              <Accordion items={g.items.map((f) => ({ title: f.question, content: <p>{f.answer}</p> }))} />
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={faqJsonLd(generalFaqs.flatMap((g) => g.items))} />
      <CTABanner
        title="Still have a question?"
        actions={
          <>
            <ButtonLink href="/contact" variant="light" size="lg">
              Contact Us
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" />
          </>
        }
      />
    </>
  );
}
