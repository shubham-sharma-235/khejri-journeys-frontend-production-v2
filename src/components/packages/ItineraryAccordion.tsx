"use client";

import { useState } from "react";
import { BedDouble, MapPin } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import type { ItineraryDay } from "@/types/travel";

/** Expandable day-by-day sample itinerary. */
export function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [expandAll, setExpandAll] = useState(false);
  return (
    <div>
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={() => setExpandAll((v) => !v)} className="text-[0.875rem] font-semibold text-olive underline-offset-4 hover:underline">
          {expandAll ? "Collapse all days" : "Expand all days"}
        </button>
      </div>
      <Accordion
        key={expandAll ? "all" : "one"}
        multiple
        defaultOpen={expandAll ? days.map((_, i) => i) : [0]}
        headingLevel="h3"
        items={days.map((d) => ({
          id: `day-${d.day}`,
          label: `Day ${d.day}`,
          title: d.title,
          meta: (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {d.location}
            </span>
          ),
          content: (
            <div className="space-y-3">
              <p className="text-charcoal">{d.description}</p>
              {d.highlights && d.highlights.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {d.highlights.map((h) => (
                    <li key={h} className="rounded-full bg-sand/70 px-3 py-1 text-[0.8125rem] text-charcoal">
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {d.overnight && (
                <p className="inline-flex items-center gap-1.5 text-[0.8125rem]">
                  <BedDouble className="h-3.5 w-3.5 text-olive" aria-hidden="true" /> Overnight: {d.overnight}
                </p>
              )}
            </div>
          ),
        }))}
      />
    </div>
  );
}
