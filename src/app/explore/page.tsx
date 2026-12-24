"use client";

import React, { useMemo } from "react";
import { useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { useTalefootRuntime } from "@/components/AppProviders";
import { ExploreClient } from "@/components/ExploreClient";

function ConnectedExplore() {
  const liveTrails = useQuery(talefootApi.trails.listPublished, {}) as
    | TrailDetailDTO[]
    | undefined;
  const fallback = useMemo(() => buildSeedTrailDTOs(), []);

  if (liveTrails && liveTrails.length > 0) {
    return <ExploreClient trails={liveTrails} usingDemoPreview={false} />;
  }
  return <ExploreClient trails={fallback} usingDemoPreview={liveTrails === undefined} />;
}

export default function ExplorePage() {
  const { convexReady } = useTalefootRuntime();
  const fallback = useMemo(() => buildSeedTrailDTOs(), []);

  if (!convexReady) {
    return <ExploreClient trails={fallback} usingDemoPreview />;
  }
  return <ConnectedExplore />;
}
