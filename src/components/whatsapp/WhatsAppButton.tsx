"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { trackWhatsAppClick } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { EnquiryContext } from "@/types/travel";

type Props = {
  context?: EnquiryContext;
  label?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** What to render if no WhatsApp number is configured in production */
  fallback?: "contact" | "hide";
  iconOnly?: boolean;
  ariaLabel?: string;
};

/**
 * WhatsApp click-to-chat button. Uses the central number from config and a
 * contextual prefilled message. When the number is missing it never renders a
 * broken link: development shows a labelled placeholder, production falls back
 * to the contact page (or renders nothing).
 */
export function WhatsAppButton({
  context = { kind: "general" },
  label = "Chat on WhatsApp",
  variant = "secondary",
  size = "md",
  className,
  fallback = "contact",
  iconOnly = false,
  ariaLabel,
}: Props) {
  const href = whatsappUrl(context);
  const content = (
    <>
      <WhatsAppIcon className={iconOnly ? "h-5 w-5" : "h-[1.1em] w-[1.1em]"} />
      {iconOnly ? <span className="sr-only">{ariaLabel ?? "Chat with us on WhatsApp"}</span> : label}
    </>
  );
  const classes = iconOnly ? className : buttonClasses(variant, size, className);

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={iconOnly ? undefined : ariaLabel ? `${ariaLabel} (opens WhatsApp in a new tab)` : undefined}
        onClick={() => trackWhatsAppClick(context.kind === "general" ? "general" : `${context.kind}:${"name" in context ? context.name : ""}`)}
      >
        {content}
        {!iconOnly && !ariaLabel && <span className="sr-only">(opens WhatsApp in a new tab)</span>}
      </a>
    );
  }

  if (process.env.NODE_ENV !== "production") {
    return (
      <span
        className={cn(classes, "cursor-not-allowed outline-2 outline-dashed outline-notice/70")}
        title="WhatsApp is not configured. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local"
        aria-disabled="true"
      >
        {content}
        {!iconOnly && <span className="text-[0.7rem] font-medium opacity-75">(not configured)</span>}
      </span>
    );
  }

  if (fallback === "hide") return null;
  return (
    <Link href="/contact" className={classes}>
      {iconOnly ? <span className="sr-only">Contact us</span> : "Contact us"}
    </Link>
  );
}
