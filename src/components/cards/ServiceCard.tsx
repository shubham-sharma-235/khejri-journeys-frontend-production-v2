import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceIconGlyph } from "@/components/icons/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";
import type { Service } from "@/types/travel";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, className, reverse = false }: { service: Service; className?: string; reverse?: boolean }) {
  return (
    <article id={service.slug} className={cn("grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14", className)}>
      <div className={cn("relative aspect-[7/5] overflow-hidden rounded-card bg-sand", reverse && "md:order-2")}>
        <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
      </div>
      <div>
        <ServiceIconGlyph icon={service.icon} className="h-7 w-7 text-olive" />
        <h2 className="mt-4 font-display text-[2.1rem] text-forest sm:text-[2.5rem]">{service.name}</h2>
        <p className="mt-3 text-[1.0625rem] text-charcoal">{service.summary}</p>
        <p className="mt-3 text-stone">{service.description}</p>
        <ul className="mt-5 space-y-2 text-[0.9375rem]">
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <ButtonLink href={`/plan-your-trip?service=${service.slug}`} variant="secondary" size="sm" className="mt-7">
          Enquire about {service.name.toLowerCase().startsWith("tailor") ? "a tailor-made tour" : "this service"}
        </ButtonLink>
      </div>
    </article>
  );
}
