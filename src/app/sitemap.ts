import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";
import { CATEGORIES } from "@/lib/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/products",
    "/quality-compliance",
    "/manufacturing",
    "/sourcing",
    "/global-markets",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const categoryPaths = CATEGORIES.map((c) => ({
    url: `${SITE_URL}/products/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticPaths, ...categoryPaths];
}
