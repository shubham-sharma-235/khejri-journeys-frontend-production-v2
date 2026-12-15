"use client";

import type { ReactNode } from "react";
import { trackEmailClick, trackPhoneClick } from "@/lib/analytics";

/** tel: / mailto: link that records a Phone Number Click or Email Click event. */
export function TrackedContactLink({ kind, href, className, children }: { kind: "phone" | "email"; href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => (kind === "phone" ? trackPhoneClick() : trackEmailClick())}>
      {children}
    </a>
  );
}
