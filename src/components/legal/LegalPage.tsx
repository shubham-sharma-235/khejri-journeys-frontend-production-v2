import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { PageIntro } from "@/components/sections/PageIntro";
import { legalConfig } from "@/config/legal";

/** Shared layout for legal templates. */
export function LegalPage({ title, path, intro, children }: { title: string; path: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageIntro crumbs={[{ name: title, href: path }]} title={title} intro={intro}>
        {legalConfig.lastUpdated && <p className="mt-6 text-[0.875rem] text-stone">Last updated: {legalConfig.lastUpdated}</p>}
      </PageIntro>
      <div className="container-site pb-24 lg:pb-32">
        {!legalConfig.approved && (
          <div role="note" className="mb-12 flex max-w-3xl gap-3 rounded-card border border-notice/40 bg-[#fbf3dc] p-5 text-[0.9375rem] text-notice">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              This page is a starter template and has not yet been reviewed. Final terms will be confirmed by Khejri Journeys and provided in
              writing with every booking.
            </p>
          </div>
        )}
        <article className="prose-kj">{children}</article>
      </div>
    </>
  );
}

/** Marks a passage the business owner must review/complete. Highlighted until approved. */
export function Review({ children }: { children: ReactNode }) {
  if (legalConfig.approved) return <>{children}</>;
  return (
    <mark className="rounded-sm bg-[#fbf3dc] px-1 text-notice" title="Requires review by the business owner">
      {children}
    </mark>
  );
}
