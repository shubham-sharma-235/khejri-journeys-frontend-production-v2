/**
 * Central site configuration.
 * Business details that are not yet confirmed live in `config/contact.ts`
 * and are read from environment variables.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Khejri Journeys",
  shortName: "Khejri",
  tagline: "Thoughtfully Curated. Authentically Indian.",
  description:
    "Khejri Journeys is a Jaipur-based travel agency creating private, personalised journeys through Rajasthan and India for international and domestic travellers.",
  url: resolveSiteUrl(),
  locale: "en_GB",
  /** Languages the site is published in. Add codes here when translations are introduced. */
  languages: ["en"] as const,
  defaultOgImage: "/images/og/og-default.jpg",
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  countryCode: "IN",
  keywords: [
    "Rajasthan tour packages",
    "India tours for international travellers",
    "private Rajasthan tours",
    "Golden Triangle India tours",
    "luxury Rajasthan travel",
    "Jaipur travel agency",
    "customised India tours",
    "private India travel experiences",
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Packages",
    href: "/packages",
    children: [
      { label: "All journeys", href: "/packages" },
      { label: "Rajasthan Tours", href: "/packages?category=rajasthan-tours" },
      { label: "Golden Triangle", href: "/packages?category=golden-triangle-tours" },
      { label: "Luxury Journeys", href: "/packages?category=luxury-journeys" },
      { label: "Wildlife and Nature", href: "/packages?category=wildlife-and-nature" },
      { label: "Spiritual Journeys", href: "/packages?category=spiritual-journeys" },
    ],
  },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "All destinations", href: "/destinations" },
      { label: "Jaipur", href: "/destinations/jaipur" },
      { label: "Udaipur", href: "/destinations/udaipur" },
      { label: "Jodhpur", href: "/destinations/jodhpur" },
      { label: "Jaisalmer", href: "/destinations/jaisalmer" },
      { label: "Agra", href: "/destinations/agra" },
      { label: "Kerala", href: "/destinations/kerala" },
    ],
  },
  {
    label: "Experiences",
    href: "/experiences",
    children: [
      { label: "All experiences", href: "/experiences" },
      { label: "Travel services", href: "/services" },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our story", href: "/about" },
      { label: "Travel services", href: "/services" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  explore: [
    { label: "Travel Packages", href: "/packages" },
    { label: "Destinations", href: "/destinations" },
    { label: "Experiences", href: "/experiences" },
    { label: "Travel Services", href: "/services" },
    { label: "Plan Your Trip", href: "/plan-your-trip" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQs", href: "/faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
    { label: "Cancellation Policy", href: "/cancellation-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};

/**
 * Routes whose first section is a full-bleed photograph. The header sits
 * transparently over these until the visitor scrolls.
 */
export const overlayHeaderRoutes = [
  /^\/$/,
  /^\/packages(\/[^/]+)?$/,
  /^\/destinations(\/[^/]+)?$/,
  /^\/experiences$/,
  /^\/services$/,
  /^\/about$/,
];
