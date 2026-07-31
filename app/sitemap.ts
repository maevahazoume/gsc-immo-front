import type { MetadataRoute } from "next";
import { PROPERTIES, CITIES, BLOG_POSTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gsc-immo.bj";
  const now = new Date();

  const staticPages = [
    "", "/acheter", "/louer", "/terrains", "/carte",
    "/agences", "/blog", "/contact", "/a-propos",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const propertyPages = PROPERTIES.map((p) => ({
    url: `${baseUrl}/biens/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const cityPages = CITIES.map((c) => ({
    url: `${baseUrl}/recherche?location=${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogPages = BLOG_POSTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...propertyPages, ...cityPages, ...blogPages];
}
