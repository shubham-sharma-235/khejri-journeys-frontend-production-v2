import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import type { Destination, TravelPackage } from "@/types/travel";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  /** Use the title exactly as given, without the brand suffix */
  absoluteTitle?: boolean;
  noIndex?: boolean;
  type?: "website" | "article";
};

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export function buildMetadata({ title, description, path, image, absoluteTitle, noIndex, type = "website" }: BuildMetadataInput): Metadata {
  const ogImage = image ?? { src: siteConfig.defaultOgImage, alt: siteConfig.name, width: 1200, height: 630 };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: fullTitle,
      description,
      images: [{ url: ogImage.src, alt: ogImage.alt, width: ogImage.width, height: ogImage.height }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.src],
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

/* ------------------------------------------------------------ JSON-LD */

function postalAddress() {
  return {
    "@type": "PostalAddress",
    addressLocality: contactConfig.locality,
    addressRegion: contactConfig.region,
    addressCountry: siteConfig.countryCode,
    ...(contactConfig.streetAddress ? { streetAddress: contactConfig.streetAddress } : {}),
    ...(contactConfig.postalCode ? { postalCode: contactConfig.postalCode } : {}),
  };
}

/**
 * TravelAgency + Organization. Only verified information is included:
 * optional fields (phone, email, social profiles, street address) are added
 * only once configured via environment variables.
 */
export function organizationJsonLd() {
  const sameAs = Object.values(contactConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "Organization"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/logo.png"),
    image: absoluteUrl(siteConfig.defaultOgImage),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "India" },
    ...(contactConfig.phone ? { telephone: contactConfig.phone } : {}),
    ...(contactConfig.email ? { email: contactConfig.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en",
  };
}

export type Crumb = { name: string; href: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

export function touristTripJsonLd(pkg: TravelPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.name,
    description: pkg.summary,
    url: absoluteUrl(`/packages/${pkg.slug}`),
    image: absoluteUrl(pkg.heroImage.src),
    touristType: pkg.styles,
    itinerary: {
      "@type": "ItemList",
      numberOfItems: pkg.route.length,
      itemListElement: pkg.route.map((place, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressCountry: "IN" } },
      })),
    },
    provider: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function destinationJsonLd(d: Destination) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: d.name,
    description: d.intro,
    url: absoluteUrl(`/destinations/${d.slug}`),
    image: absoluteUrl(d.image.src),
    containedInPlace: { "@type": "State", name: d.state, containedInPlace: { "@type": "Country", name: "India" } },
    includesAttraction: d.attractions.map((a) => ({ "@type": "TouristAttraction", name: a })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}
