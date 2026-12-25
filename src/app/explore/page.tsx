import React from "react";
import type { Metadata } from "next";
import { ExplorePageLoader } from "@/components/pages/ExplorePageLoader";
import { absoluteUrl, buildTrailListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Explore Audio Walking Trails Across 9 Countries",
  description:
    "Browse interactive community audio trails across Pakistan (Lahore, Hunza Valley), Portugal, Japan, Turkey, Mexico, Morocco, Norway, Spain, and the USA. Filter by country or category and listen with subtitles.",
  alternates: {
    canonical: "/explore",
  },
  openGraph: {
    title: "Explore Audio Walking Trails Across 9 Countries · Talefoot",
    description:
      "Browse interactive map trails, listen to place-based stories, filter by country, and discover hidden stops.",
    url: absoluteUrl("/explore"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Explore Talefoot audio trails" }],
  },
};

export default function ExplorePage() {
  const listSchema = JSON.stringify(buildTrailListJsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: listSchema }}
      />
      <ExplorePageLoader />
    </>
  );
}
