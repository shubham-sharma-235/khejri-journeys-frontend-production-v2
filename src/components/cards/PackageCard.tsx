import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { categoryLabels, durationLabel } from "@/data/packages";
import type { TravelPackage } from "@/types/travel";
import { cn, sizes } from "@/lib/utils";

type Props = {
  pkg: TravelPackage;
  className?: string;
  /** Larger editorial format used for the first card in some grids */
  feature?: boolean;
  headingLevel?: "h2" | "h3";
};

export function PackageCard({ pkg, className, feature = false, headingLevel: H = "h3" }: Props) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className={cn("relative overflow-hidden rounded-card bg-sand", feature ? "aspect-[4/5] md:aspect-[5/4]" : "aspect-[4/5]")}>
        <Image
          src={pkg.heroImage.src}
          alt={pkg.heroImage.alt}
          fill
          sizes={feature ? sizes({ base: "100vw", lg: "58vw" }) : sizes({ base: "100vw", md: "50vw", lg: "33vw" })}
          className="object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <div className="absolute inset-x-0 top-0 flex justify-between p-4">
          <span className="rounded-full bg-ivory/92 px-3 py-1.5 text-[0.75rem] font-semibold text-forest">{categoryLabels[pkg.primaryCategory]}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
            {durationLabel(pkg)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
            {pkg.route.join(" · ")}
          </span>
        </div>
        <H className={cn("mt-3 font-display text-forest", feature ? "text-[2.1rem]" : "text-[1.75rem]")}>
          <Link href={`/packages/${pkg.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-card after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-olive">
            {pkg.name}
          </Link>
        </H>
        <p className="mt-2 line-clamp-2 text-[0.9375rem] text-stone">{pkg.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-olive" aria-hidden="true">
          Explore Journey
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
