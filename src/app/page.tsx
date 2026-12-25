import React from "react";
import type { Metadata } from "next";
import { HomePageLoader } from "@/components/pages/HomePageLoader";
import {
  buildHomeFaqJsonLd,
  buildOrganizationJsonLd,
  buildTrailListJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function HomePage() {
  const schemas = [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    buildHomeFaqJsonLd(),
    buildTrailListJsonLd(),
  ];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}
      <HomePageLoader />
    </>
  );
}
