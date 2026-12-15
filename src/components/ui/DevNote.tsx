import { Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Development-only notice for missing configuration or placeholder content.
 * Renders nothing in production builds.
 */
export function DevNote({ children, className }: { children: ReactNode; className?: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <p
      className={cn(
        "inline-flex items-start gap-2 rounded-md border border-dashed border-notice/60 bg-[#fbf3dc] px-3 py-2 text-[0.8125rem] leading-snug text-notice",
        className,
      )}
    >
      <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Dev:</strong> {children}
      </span>
    </p>
  );
}
