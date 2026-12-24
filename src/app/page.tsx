"use client";

import React, { useMemo } from "react";
import { useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { useTalefootRuntime } from "@/components/AppProviders";
import { LandingPageClient } from "@/components/LandingPageClient";

function ConnectedLanding() {
  const liveTrails = useQuery(talefootApi.trails.listPublished, {}) as
    | TrailDetailDTO[]
    | undefined;
  const fallback = useMemo(() => buildSeedTrailDTOs(), []);

  if (liveTrails && liveTrails.length > 0) {
    return <LandingPageClient trails={liveTrails} usingDemoPreview={false} />;
  }
  return <LandingPageClient trails={fallback} usingDemoPreview={liveTrails === undefined} />;
}

export default function HomePage() {
  const { convexReady } = useTalefootRuntime();
  const fallback = useMemo(() => buildSeedTrailDTOs(), []);

  if (!convexReady) {
    return <LandingPageClient trails={fallback} usingDemoPreview />;
  }
  return <ConnectedLanding />;
}
