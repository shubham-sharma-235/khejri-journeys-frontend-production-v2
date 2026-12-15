"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PackageCard } from "@/components/cards/PackageCard";
import { Field, Input, Select } from "@/components/forms/fields";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/States";
import { categoryLabels, durationBandOf, durationBands, styleLabels } from "@/data/packages";
import type { DurationBand, PackageCategory, TravelPackage, TravelStyle } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  packages: TravelPackage[];
  destinationOptions: { value: string; label: string }[];
};

type FilterKey = "destination" | "duration" | "category" | "style" | "q";

/**
 * Interactive package discovery. Filters live in the URL (?category=…) so
 * filtered views are shareable, linkable from navigation and crawlable.
 */
export function PackageFilters({ packages, destinationOptions }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [showMobile, setShowMobile] = useState(false);

  const current = {
    destination: params.get("destination") ?? "",
    duration: (params.get("duration") ?? "") as DurationBand | "",
    category: (params.get("category") ?? "") as PackageCategory | "",
    style: (params.get("style") ?? "") as TravelStyle | "",
    q: query.trim().toLowerCase(),
  };

  const setParam = (key: FilterKey, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    startTransition(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  const clearAll = () => {
    setQuery("");
    startTransition(() => router.replace(pathname, { scroll: false }));
  };

  const results = useMemo(
    () =>
      packages.filter((p) => {
        if (current.destination && !p.destinationSlugs.includes(current.destination)) return false;
        if (current.duration && durationBandOf(p.days) !== current.duration) return false;
        if (current.category && !p.categories.includes(current.category)) return false;
        if (current.style && !p.styles.includes(current.style)) return false;
        if (current.q && !`${p.name} ${p.route.join(" ")} ${p.summary}`.toLowerCase().includes(current.q)) return false;
        return true;
      }),
    [packages, current.destination, current.duration, current.category, current.style, current.q],
  );

  const activeCount = [current.destination, current.duration, current.category, current.style, current.q].filter(Boolean).length;

  return (
    <div>
      {/* Category pills */}
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Travel category">
        {[["", "All journeys"] as const, ...Object.entries(categoryLabels)].map(([value, label]) => {
          const active = current.category === value;
          return (
            <button
              key={value || "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setParam("category", value)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[0.875rem] font-medium transition-colors",
                active ? "border-forest bg-forest text-ivory" : "border-line bg-white/70 text-charcoal hover:border-olive",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 lg:hidden">
        <button
          type="button"
          onClick={() => setShowMobile((s) => !s)}
          aria-expanded={showMobile}
          aria-controls="package-filter-panel"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[0.875rem] font-semibold"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters {activeCount > 0 && <span className="rounded-full bg-olive px-2 text-[0.75rem] text-white">{activeCount}</span>}
        </button>
      </div>

      <div
        id="package-filter-panel"
        className={cn("mt-6 grid gap-4 rounded-card border border-line bg-white/70 p-5 sm:grid-cols-2 lg:grid lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end", showMobile ? "grid" : "hidden")}
      >
        <Field id="f-q" label="Search by name">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden="true" />
            <Input
              id="f-q"
              type="search"
              value={query}
              placeholder="e.g. Golden Triangle"
              className="pl-10"
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => setParam("q", query.trim())}
              onKeyDown={(e) => e.key === "Enter" && setParam("q", query.trim())}
            />
          </div>
        </Field>
        <Field id="f-dest" label="Destination">
          <Select id="f-dest" value={current.destination} onChange={(e) => setParam("destination", e.target.value)}>
            <option value="">Any destination</option>
            {destinationOptions.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="f-dur" label="Duration">
          <Select id="f-dur" value={current.duration} onChange={(e) => setParam("duration", e.target.value)}>
            <option value="">Any length</option>
            {Object.entries(durationBands).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="f-style" label="Travel style">
          <Select id="f-style" value={current.style} onChange={(e) => setParam("style", e.target.value)}>
            <option value="">Any style</option>
            {Object.entries(styleLabels).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
        </Field>
        <button
          type="button"
          onClick={clearAll}
          disabled={activeCount === 0}
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-4 text-[0.875rem] font-semibold text-olive transition-opacity hover:underline disabled:opacity-40"
        >
          <X className="h-4 w-4" aria-hidden="true" /> Clear
        </button>
      </div>

      <p className="mt-8 text-[0.9375rem] text-stone" role="status" aria-live="polite">
        {results.length === packages.length ? `Showing all ${results.length} journeys` : `${results.length} of ${packages.length} journeys match your filters`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <PackageCard pkg={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          className="mt-8"
          title="No journeys match — yet"
          description="Every journey we plan is customised. Tell us what you have in mind and we'll design one around you."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/plan-your-trip">Create a custom journey</ButtonLink>
              <button type="button" onClick={clearAll} className="h-12 px-4 text-[0.9375rem] font-semibold text-olive hover:underline">
                Clear filters
              </button>
            </div>
          }
        />
      )}
    </div>
  );
}
