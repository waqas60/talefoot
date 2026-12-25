import type { MetadataRoute } from "next";
import { SEED_TRAILS } from "@/lib/seed-data";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

interface ConvexTrailItem {
  slug: string;
  coverImageUrl?: string;
}

async function fetchPublishedSlugs(): Promise<ConvexTrailItem[]> {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL?.replace(/\/$/, "");
  if (!convexUrl) {
    return SEED_TRAILS.map((t) => ({ slug: t.slug, coverImageUrl: t.coverImageUrl }));
  }

  try {
    const res = await fetch(`${convexUrl}/api/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: "trails:listPublished", args: {} }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = (await res.json()) as { value?: ConvexTrailItem[] };
    if (Array.isArray(payload.value) && payload.value.length > 0) {
      return payload.value;
    }
  } catch {
    // Fall back cleanly to built-in seed trails if Convex is unreachable at build time
  }

  return SEED_TRAILS.map((t) => ({ slug: t.slug, coverImageUrl: t.coverImageUrl }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const trails = await fetchPublishedSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/explore`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/create`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const trailRoutes: MetadataRoute.Sitemap = trails.map((trail) => ({
    url: `${baseUrl}/trails/${trail.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
    ...(trail.coverImageUrl ? { images: [absoluteUrl(trail.coverImageUrl)] } : {}),
  }));

  return [...staticRoutes, ...trailRoutes];
}
