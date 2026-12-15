import type { ReactNode } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import type { FaqItem } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  items: FaqItem[];
  title?: ReactNode;
  eyebrow?: string;
  intro?: ReactNode;
  action?: ReactNode;
  className?: string;
  /** Emit FAQPage structured data (use on one section per page) */
  structuredData?: boolean;
};

/** FAQ accordion with a sticky heading column on large screens. */
export function FaqSection({ items, title = "Questions, answered", eyebrow = "Good to know", intro, action, className, structuredData = false }: Props) {
  return (
    <section className={cn("py-24 lg:py-32", className)} aria-labelledby="faq-heading">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="faq-heading" eyebrow={eyebrow} title={title} intro={intro} />
            {action && <div className="mt-8">{action}</div>}
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={items.map((f) => ({ title: f.question, content: <p>{f.answer}</p> }))} />
        </div>
      </div>
      {structuredData && <JsonLd data={faqJsonLd(items)} />}
    </section>
  );
}
