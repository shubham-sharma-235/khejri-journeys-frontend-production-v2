"use client";

import { WhatsAppButton } from "./WhatsAppButton";
import { useWhatsAppContext } from "./WhatsAppContext";
import { cn } from "@/lib/utils";

/** Fixed bottom-right WhatsApp button, present on every page. No pop-ups. */
export function FloatingWhatsApp() {
  const { context, hasStickyBar } = useWhatsAppContext();
  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6 print:hidden",
        hasStickyBar && "max-lg:hidden",
      )}
    >
      <WhatsAppButton
        context={context}
        iconOnly
        fallback="hide"
        ariaLabel="Chat with Khejri Journeys on WhatsApp (opens in a new tab)"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-soft ring-4 ring-ivory/70 transition-transform duration-300 ease-(--ease-premium) hover:-translate-y-0.5 hover:bg-[#19673f] focus-visible:outline-offset-4"
      />
    </div>
  );
}
