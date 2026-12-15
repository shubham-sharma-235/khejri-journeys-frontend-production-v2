import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  image: ImageAsset;
  title: ReactNode;
  eyebrow?: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** Content above the title, e.g. breadcrumbs */
  top?: ReactNode;
  /** Extra content under the actions */
  footer?: ReactNode;
  size?: "full" | "large" | "medium";
  align?: "left" | "center";
  className?: string;
};

/**
 * Full-bleed photographic hero. The image is preloaded (LCP) and fills a
 * fixed-ratio box, so nothing shifts while it loads.
 */
export function HeroBanner({ image, title, eyebrow, intro, actions, top, footer, size = "large", align = "left", className }: Props) {
  return (
    <section
      className={cn(
        "on-dark relative isolate flex overflow-hidden bg-forest text-ivory",
        size === "full" && "min-h-[100svh] items-end",
        size === "large" && "min-h-[78svh] items-end lg:min-h-[86svh]",
        size === "medium" && "min-h-[62svh] items-end",
        className,
      )}
    >
      <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-charcoal/35" aria-hidden="true" />
      <div className={cn("container-site w-full pt-36 pb-16 sm:pb-20 lg:pb-24", align === "center" && "text-center")}>
        {top && <div className="mb-8">{top}</div>}
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          {eyebrow && <p className="mb-5 text-[0.875rem] font-semibold tracking-[0.04em] text-sage">{eyebrow}</p>}
          <h1 className="font-display text-[3.1rem] leading-[0.98] font-medium text-ivory sm:text-7xl lg:text-[5.75rem]">{title}</h1>
          {intro && <div className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ivory/90 sm:text-lg">{intro}</div>}
          {actions && <div className={cn("mt-9 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div>}
        </div>
        {footer}
      </div>
    </section>
  );
}
