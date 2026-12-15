/**
 * Shared content types. These mirror the shape a headless CMS (Sanity,
 * Strapi, Contentful…) would return, so the `data/` files can later be
 * swapped for CMS queries without touching UI components.
 */

export type ImageAsset = {
  /** Path under /public, e.g. /images/destinations/jaipur.jpg */
  src: string;
  /** Descriptive alt text for screen readers and SEO */
  alt: string;
  /** Intrinsic dimensions — used to prevent layout shift */
  width: number;
  height: number;
  /**
   * True while the file is a generated development placeholder.
   * Replace the file with licensed photography and set to false.
   */
  placeholder?: boolean;
  /** Art-direction brief for the photographer / stock search */
  brief?: string;
  credit?: string;
};

export type PackageCategory =
  | "rajasthan-tours"
  | "golden-triangle-tours"
  | "heritage-and-culture"
  | "luxury-journeys"
  | "wildlife-and-nature"
  | "spiritual-journeys"
  | "customised-tours";

export type TravelStyle = "private" | "luxury" | "cultural" | "family" | "slow-travel" | "adventure";

export type DurationBand = "short" | "medium" | "long";

export type ItineraryDay = {
  day: number;
  title: string;
  location: string;
  description: string;
  highlights?: string[];
  overnight?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type TravelPackage = {
  slug: string;
  name: string;
  tagline: string;
  /** Number of days, used for filtering */
  days: number;
  nights: number;
  /** Destination slugs that exist in data/destinations.ts */
  destinationSlugs: string[];
  /** Display names in travel order (may include places without their own page) */
  route: string[];
  categories: PackageCategory[];
  primaryCategory: PackageCategory;
  styles: TravelStyle[];
  summary: string;
  overview: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  travelInfo: { label: string; value: string }[];
  customisation: string[];
  faqs: FaqItem[];
  heroImage: ImageAsset;
  gallery: ImageAsset[];
  featured?: boolean;
  /** Sample packages are editable examples, not confirmed offers */
  isSample: boolean;
};

export type Destination = {
  slug: string;
  name: string;
  region: string;
  state: string;
  tagline: string;
  intro: string;
  description: string[];
  keyExperiences: { title: string; description: string }[];
  attractions: string[];
  suggestedDuration: string;
  bestTime: string;
  travelInfo: { label: string; value: string }[];
  image: ImageAsset;
  /** Optional secondary image for editorial layouts */
  detailImage?: ImageAsset;
};

export type Experience = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  moments: string[];
  whereToFind: string[];
  image: ImageAsset;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  points: string[];
  icon: ServiceIcon;
  image: ImageAsset;
};

export type ServiceIcon =
  | "map"
  | "landmark"
  | "car"
  | "plane"
  | "bed"
  | "compass"
  | "users"
  | "crown"
  | "palette"
  | "sparkles"
  | "trees";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  country?: string;
  journey?: string;
  /** Must be true before a testimonial is ever rendered */
  verified: boolean;
  source?: string;
};

export type EnquiryContext =
  | { kind: "general" }
  | { kind: "package"; name: string; slug: string }
  | { kind: "destination"; name: string; slug: string }
  | { kind: "experience"; name: string }
  | { kind: "service"; name: string };
