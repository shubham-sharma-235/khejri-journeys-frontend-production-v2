import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  destination: Destination;
  className?: string;
  /** Tailwind aspect class, e.g. aspect-[3/4] */
  aspect?: string;
  sizes?: string;
  showTagline?: boolean;
  headingLevel?: "h2" | "h3";
};

export function DestinationCard({ destination: d, className, aspect = "aspect-[3/4]", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", showTagline = true, headingLevel: H = "h3" }: Props) {
  return (
    <article className={cn("group relative overflow-hidden rounded-card bg-sand", aspect, className)}>
      <Image
        src={d.image.src}
        alt={d.image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.05] motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-6">
        <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-sage">{d.region}</p>
        <H className="mt-1 font-display text-[2rem] leading-none text-ivory sm:text-[2.25rem]">
          <Link href={`/destinations/${d.slug}`} className="on-dark after:absolute after:inset-0">
            {d.name}
          </Link>
        </H>
        {showTagline && <p className="mt-2 max-w-xs text-[0.9rem] text-ivory/85">{d.tagline}</p>}
      </div>
    </article>
  );
}
