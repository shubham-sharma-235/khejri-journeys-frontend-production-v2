"use client";

import type { ReactNode } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { trackRequestQuoteClick } from "@/lib/analytics";

/** In-page "Request a Quote" anchor that records a Request Quote Click event. */
export function QuoteLink({ slug, href = "#enquire", children = "Request a Quote", variant = "primary", size = "md", className }: { slug?: string; href?: string; children?: ReactNode; variant?: ButtonVariant; size?: ButtonSize; className?: string }) {
  return (
    <a href={href} onClick={() => trackRequestQuoteClick(slug)} className={buttonClasses(variant, size, className)}>
      {children}
    </a>
  );
}
