"use client";

import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { useTalefootRuntime } from "@/components/AppProviders";
import { TrailDetailClient } from "@/components/TrailDetailClient";

function ConnectedTrailDetail({ slug }: { slug: string }) {
  const trail = useQuery(talefootApi.trails.getBySlug, { slug }) as
    | TrailDetailDTO
    | null
    | undefined;
  const user = useQuery(talefootApi.users.getCurrentUser) as { _id: string } | null | undefined;
  const toggleBookmark = useMutation(talefootApi.progress.toggleBookmark);
  const toggleReaction = useMutation(talefootApi.progress.toggleReaction);
  const submitReport = useMutation(talefootApi.reports.submitReport);

  const fallback = useMemo(
    () => buildSeedTrailDTOs().find((t) => t.slug === slug) ?? null,
    [slug]
  );

  const activeTrail = trail === undefined ? fallback : trail ?? fallback;
  const isLiveDoc = Boolean(trail && !trail.isDemoSeed);

  if (!activeTrail) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#202820]">Trail not found</h1>
        <p className="mt-2 text-sm text-[#525D50]">
          This trail may be private, still in draft, or removed.
        </p>
        <Link href="/explore" className="mt-6 inline-block rounded-full bg-[#202820] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0]">
          Explore all trails
        </Link>
      </main>
    );
  }

  return (
    <TrailDetailClient
      trail={activeTrail}
      isAuthenticated={Boolean(user)}
      onToggleBookmark={
        isLiveDoc && user
          ? async () => {
              await toggleBookmark({ trailId: activeTrail.id });
            }
          : undefined
      }
      onToggleReaction={
        isLiveDoc && user
          ? async () => {
              await toggleReaction({ trailId: activeTrail.id });
            }
          : undefined
      }
      onSubmitReport={
        trail && user
          ? async (payload) => {
              await submitReport({
                trailId: activeTrail.id,
                reason: payload.reason,
                details: payload.details,
              });
            }
          : undefined
      }
    />
  );
}

export default function TrailDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { convexReady } = useTalefootRuntime();
  const fallback = useMemo(
    () => buildSeedTrailDTOs().find((t) => t.slug === slug) ?? null,
    [slug]
  );

  if (!convexReady) {
    if (!fallback) {
      return (
        <main className="mx-auto max-w-2xl px-5 py-20 text-center">
          <h1 className="font-serif text-3xl font-semibold text-[#202820]">Trail not found</h1>
          <Link href="/explore" className="mt-6 inline-block rounded-full bg-[#202820] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0]">
            Explore all trails
          </Link>
        </main>
      );
    }
    return <TrailDetailClient trail={fallback} isAuthenticated={false} />;
  }

  return <ConnectedTrailDetail slug={slug} />;
}
