/** Joins class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Builds a responsive `sizes` attribute from a simple breakpoint map. */
export function sizes(map: { base: string; md?: string; lg?: string; xl?: string }): string {
  const parts: string[] = [];
  if (map.xl) parts.push(`(min-width: 1280px) ${map.xl}`);
  if (map.lg) parts.push(`(min-width: 1024px) ${map.lg}`);
  if (map.md) parts.push(`(min-width: 768px) ${map.md}`);
  parts.push(map.base);
  return parts.join(", ");
}
