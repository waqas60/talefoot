import React from "react";
import type { Metadata } from "next";
import { TrailDetailPageLoader } from "@/components/pages/TrailDetailPageLoader";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { absoluteUrl, buildTrailDetailJsonLd } from "@/lib/seo";

async function getTrailForSeo(slug: string): Promise<TrailDetailDTO | null> {
  const seedMatch = buildSeedTrailDTOs().find((t) => t.slug === slug) ?? null;
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL?.replace(/\/$/, "");
  if (!convexUrl) return seedMatch;

  try {
    const res = await fetch(`${convexUrl}/api/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: "trails:getBySlug", args: { slug } }),
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const payload = (await res.json()) as { value?: TrailDetailDTO | null };
      if (payload.value) return payload.value;
    }
  } catch {
    // Fallback to seed data if Convex is unreachable
  }

  return seedMatch;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trail = await getTrailForSeo(slug);

  if (!trail) {
    return {
      title: "Trail not found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${trail.title} — ${trail.locationName}, ${trail.country} Audio Trail`;
  const description = `${trail.subtitle} ${trail.checkpointCount} interactive stops (~${trail.estimatedMinutes} min) with audio stories and readable subtitles.`;
  const canonicalPath = `/trails/${trail.slug}`;

  return {
    title,
    description,
    keywords: [
      trail.title,
      `${trail.locationName} audio walk`,
      `${trail.country} walking trail`,
      `${trail.category} audio guide`,
      "Talefoot",
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      title: `${title} · Talefoot`,
      description,
      url: absoluteUrl(canonicalPath),
      images: [
        {
          url: absoluteUrl(trail.coverImageUrl),
          alt: trail.coverAlt || trail.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Talefoot`,
      description,
      images: [absoluteUrl(trail.coverImageUrl)],
    },
  };
}

export default async function TrailDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trail = await getTrailForSeo(slug);
  const schemas = trail ? buildTrailDetailJsonLd(trail) : [];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <TrailDetailPageLoader slug={slug} />
    </>
  );
}
