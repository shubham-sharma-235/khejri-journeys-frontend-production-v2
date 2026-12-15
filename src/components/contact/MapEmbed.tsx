"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { contactConfig } from "@/config/contact";

/**
 * Google Maps embed, loaded only when the visitor clicks (Google sets
 * cookies, so nothing loads without an explicit action). Shows a neutral
 * placeholder until NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL is configured.
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  const { mapsEmbedUrl, mapsLink } = contactConfig;

  if (mapsEmbedUrl && loaded) {
    return (
      <div className="aspect-[4/3] overflow-hidden rounded-card border border-line">
        <iframe src={mapsEmbedUrl} title="Khejri Journeys location on Google Maps" className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-card border border-line bg-sage/50 p-6 text-center">
      <MapPin className="h-7 w-7 text-olive" strokeWidth={1.4} aria-hidden="true" />
      <p className="mt-3 font-display text-2xl text-forest">Jaipur, Rajasthan</p>
      {mapsEmbedUrl ? (
        <button type="button" onClick={() => setLoaded(true)} className="mt-4 text-[0.875rem] font-semibold text-olive underline underline-offset-4">
          Load Google Map
          <span className="sr-only"> (loads content from Google)</span>
        </button>
      ) : process.env.NODE_ENV !== "production" ? (
        <p className="mt-3 text-[0.8125rem] text-notice">Dev: map placeholder — set NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL.</p>
      ) : null}
      {mapsLink && (
        <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-2 text-[0.8125rem] text-stone underline underline-offset-4">
          Open in Google Maps
        </a>
      )}
    </div>
  );
}
