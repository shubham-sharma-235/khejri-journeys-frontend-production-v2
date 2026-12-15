import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

/** Compact, image-led tile used on the homepage. */
export function ExperienceCard({ title, href, image, className }: { title: string; href: string; image: ImageAsset; className?: string }) {
  return (
    <article className={cn("group relative aspect-[4/5] overflow-hidden rounded-card bg-sand", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw"
        className="object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.05] motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" aria-hidden="true" />
      <h3 className="absolute inset-x-0 bottom-0 p-5 font-display text-[1.6rem] leading-tight text-ivory">
        <Link href={href} className="on-dark after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
    </article>
  );
}
