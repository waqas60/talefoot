import React from "react";
import type { Metadata } from "next";
import { TrailPlayPageLoader } from "@/components/pages/TrailPlayPageLoader";
import { buildSeedTrailDTOs } from "@/lib/seed-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const seed = buildSeedTrailDTOs().find((t) => t.slug === slug);

  return {
    title: seed ? `Play: ${seed.title}` : "Trail Audio Player",
    description: seed
      ? `Listen to ${seed.title} in ${seed.locationName}, ${seed.country} with readable subtitles and mini discovery challenges.`
      : "Interactive audio trail player with subtitles and discovery challenges.",
    alternates: {
      canonical: `/trails/${slug}`,
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function TrailPlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TrailPlayPageLoader slug={slug} />;
}
