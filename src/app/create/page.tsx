import React from "react";
import type { Metadata } from "next";
import { CreatePageLoader } from "@/components/pages/CreatePageLoader";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Create an Audio Walking Trail",
  description:
    "Drop pins on the map, record voice stories from your microphone or upload audio files, add optional mini challenges, and publish trails with automatic subtitles.",
  alternates: {
    canonical: "/create",
  },
  openGraph: {
    title: "Create an Audio Walking Trail · Talefoot",
    description:
      "Build and share interactive audio walking trails with map checkpoints and automatic subtitles.",
    url: absoluteUrl("/create"),
  },
};

export default function CreatePage() {
  return <CreatePageLoader />;
}
