import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  text?: ReactNode;
  actions: ReactNode;
  image?: ImageAsset;
  align?: "left" | "center";
  className?: string;
  headingLevel?: "h2" | "h3";
};

/** Full-width photographic banner with overlay typography and CTAs. Falls back to deep forest green without an image. */
export function CTABanner({ title, text, actions, image, align = "center", className, headingLevel: H = "h2" }: Props) {
  return (
    <section className={cn("on-dark relative isolate overflow-hidden bg-forest text-ivory", className)}>
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-charcoal/45" aria-hidden="true" />
        </>
      )}
      <div className={cn("container-site py-28 sm:py-36 lg:py-44", align === "center" && "text-center")}>
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          <H className="font-display text-[2.75rem] leading-[1.02] text-ivory sm:text-6xl lg:text-7xl">{title}</H>
          {text && <p className={cn("mt-6 max-w-xl text-lg text-ivory/90", align === "center" && "mx-auto")}>{text}</p>}
          <div className={cn("mt-10 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div>
        </div>
      </div>
    </section>
  );
}
