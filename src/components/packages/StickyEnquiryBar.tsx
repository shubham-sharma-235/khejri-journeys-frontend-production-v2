"use client";

import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { buttonClasses } from "@/components/ui/Button";
import { trackRequestQuoteClick } from "@/lib/analytics";
import type { EnquiryContext } from "@/types/travel";

/** Mobile-only bottom bar on package pages: Request Quote + WhatsApp. */
export function StickyEnquiryBar({ context, targetId = "enquire", label }: { context: EnquiryContext; targetId?: string; label: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden print:hidden">
      <p className="sr-only">Quick enquiry for {label}</p>
      <div className="flex gap-3">
        <a
          href={`#${targetId}`}
          onClick={() => trackRequestQuoteClick(context.kind === "package" ? context.slug : undefined)}
          className={buttonClasses("primary", "md", "flex-1")}
        >
          Request Quote
        </a>
        <WhatsAppButton context={context} label="WhatsApp" variant="secondary" size="md" className="flex-1" />
      </div>
    </div>
  );
}
