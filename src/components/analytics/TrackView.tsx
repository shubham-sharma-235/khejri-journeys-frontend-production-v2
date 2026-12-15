"use client";

import { useEffect } from "react";
import { trackPackageView } from "@/lib/analytics";

/** Fires a Package View event once when a package page is shown. */
export function TrackPackageView({ slug }: { slug: string }) {
  useEffect(() => {
    trackPackageView(slug);
  }, [slug]);
  return null;
}
