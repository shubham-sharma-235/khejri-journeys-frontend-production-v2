import manifest from "./image-manifest.json";
import type { ImageAsset } from "@/types/travel";

type ManifestEntry = {
  src: string;
  width: number;
  height: number;
  alt: string;
  brief?: string;
  placeholder?: boolean;
  credit?: string;
};

const entries = manifest.images as Record<string, ManifestEntry>;

export type ImageKey = keyof typeof manifest.images;

/**
 * Look up an image slot by key. All site imagery is registered in
 * `image-manifest.json`, so swapping a placeholder for licensed photography
 * is a file replacement plus `placeholder: false` — no component changes.
 */
export function img(key: ImageKey): ImageAsset {
  const e = entries[key];
  if (!e) throw new Error(`Unknown image key: ${String(key)}`);
  return {
    src: e.src,
    alt: e.alt,
    width: e.width,
    height: e.height,
    brief: e.brief,
    credit: e.credit,
    placeholder: e.placeholder !== false,
  };
}
