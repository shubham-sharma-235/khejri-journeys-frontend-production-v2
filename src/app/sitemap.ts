import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { packages } from "@/data/packages";
import { destinations } from "@/data/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/packages", priority: 0.9, changeFrequency: "weekly" },
    { path: "/destinations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/experiences", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services", priority: 0.7, changeFrequency: "monthly" },
    { path: "/plan-your-trip", priority: 0.8, changeFrequency: "yearly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cancellation-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r.path === "/" ? "" : r.path}`, priority: r.priority, changeFrequency: r.changeFrequency })),
    ...packages.map((p) => ({
      url: `${base}/packages/${p.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      images: [`${base}${p.heroImage.src}`],
    })),
    ...destinations.map((d) => ({
      url: `${base}/destinations/${d.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
      images: [`${base}${d.image.src}`],
    })),
  ];
}
