import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  className?: string;
  action?: ReactNode;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", tone = "dark", className, action, id }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className={cn("eyebrow mb-4", tone === "light" && "text-sage")}>{eyebrow}</p>}
        <Tag
          id={id}
          className={cn(
            "font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem]",
            tone === "light" ? "text-ivory" : "text-forest",
          )}
        >
          {title}
        </Tag>
        {intro && (
          <div className={cn("mt-5 text-[1.0625rem] leading-relaxed", tone === "light" ? "text-ivory/85" : "text-stone")}>{intro}</div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
