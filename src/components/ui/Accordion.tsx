"use client";

import { useId, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id?: string;
  title: ReactNode;
  /** Optional small label before the title (e.g. "Day 3") */
  label?: ReactNode;
  meta?: ReactNode;
  content: ReactNode;
};

type Props = {
  items: AccordionItem[];
  /** Allow several panels open at once */
  multiple?: boolean;
  defaultOpen?: number[];
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
  size?: "md" | "lg";
};

/**
 * Accessible accordion (WAI-ARIA pattern): heading > button[aria-expanded]
 * controlling a labelled region. Height animates with CSS grid rows and is
 * disabled for prefers-reduced-motion.
 */
export function Accordion({ items, multiple = false, defaultOpen = [], headingLevel: H = "h3", className, size = "md" }: Props) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : multiple ? [...cur, i] : [i]));

  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(i);
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.id ?? i} id={item.id}>
            <H className="m-0 font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={cn(
                  "group flex w-full items-start gap-4 text-left transition-colors hover:text-olive",
                  size === "lg" ? "py-6" : "py-5",
                )}
              >
                {item.label && <span className="mt-1 w-16 shrink-0 text-[0.8125rem] font-semibold text-olive">{item.label}</span>}
                <span className="flex-1">
                  <span className={cn("block font-display leading-snug text-forest group-hover:text-olive", size === "lg" ? "text-[1.6rem]" : "text-[1.35rem]")}>
                    {item.title}
                  </span>
                  {item.meta && <span className="mt-1 block text-[0.875rem] font-normal text-stone">{item.meta}</span>}
                </span>
                <span
                  className={cn(
                    "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-olive transition-transform duration-300 ease-(--ease-premium) motion-reduce:transition-none",
                    isOpen && "rotate-45 border-olive",
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-400 ease-(--ease-premium) motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className={cn("pb-6 text-[0.9875rem] leading-relaxed text-stone", item.label ? "sm:pl-20" : undefined)}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
