import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Crumb } from "@/lib/seo";

/** Plain (non-photographic) page header for utility pages: contact, FAQ, legal. */
export function PageIntro({ title, intro, crumbs, eyebrow, children }: { title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; eyebrow?: string; children?: ReactNode }) {
  return (
    <section className="bg-ivory pt-32 pb-12 sm:pt-40 lg:pb-16">
      <div className="container-site">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="font-display text-[3rem] leading-[1] text-forest sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg text-stone">{intro}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
