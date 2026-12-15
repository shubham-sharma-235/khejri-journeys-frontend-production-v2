import { Compass, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Spinner({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <span role="status" className="inline-flex items-center">
      <Loader2 className={cn("h-4 w-4 animate-spin motion-reduce:animate-none", className)} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Skeleton block for loading layouts */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-card bg-sand/70 motion-reduce:animate-none", className)} aria-hidden="true" />;
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading journeys">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action, className }: { title: string; description?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center rounded-card border border-line bg-white/60 px-6 py-16 text-center", className)}>
      <Compass className="h-8 w-8 text-olive" strokeWidth={1.4} aria-hidden="true" />
      <h3 className="mt-5 font-display text-3xl text-forest">{title}</h3>
      {description && <div className="mt-3 max-w-md text-stone">{description}</div>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
