import type { MetadataRoute } from "next";
import { SEED_TRAILS } from "@/lib/seed-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://talefoot.vercel.app";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/explore`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/create`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auth`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const trailRoutes: MetadataRoute.Sitemap = SEED_TRAILS.map((trail) => ({
    url: `${baseUrl}/trails/${trail.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...trailRoutes];
}
