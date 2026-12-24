"use client";

import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAction, useMutation, useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { useTalefootRuntime } from "@/components/AppProviders";
import { TrailPlayerClient } from "@/components/TrailPlayerClient";

function ConnectedPlayer({ slug }: { slug: string }) {
  const trail = useQuery(talefootApi.trails.getBySlug, { slug }) as
    | TrailDetailDTO
    | null
    | undefined;
  const user = useQuery(talefootApi.users.getCurrentUser) as
    | { _id: string; role?: string }
    | null
    | undefined;
  const markComplete = useMutation(talefootApi.progress.markCheckpointCompleted);
  const saveNote = useMutation(talefootApi.progress.saveChallengeNote);
  const transcribe = useAction(talefootApi.transcription.transcribeCheckpointAudio);

  const fallback = useMemo(
    () => buildSeedTrailDTOs().find((t) => t.slug === slug) ?? null,
    [slug]
  );

  const activeTrail = trail === undefined ? fallback : trail ?? fallback;
  if (!activeTrail) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#202820]">Trail not found</h1>
        <Link href="/explore" className="mt-6 inline-block rounded-full bg-[#202820] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0]">
          Back to explore
        </Link>
      </main>
    );
  }

  const isLive = Boolean(trail && !activeTrail.id.startsWith("seed:"));
  const canRetry = Boolean(
    isLive &&
      user &&
      (user.role === "admin" || activeTrail.creatorId === user._id)
  );

  return (
    <TrailPlayerClient
      trail={activeTrail}
      canRetryTranscription={canRetry}
      onCompleteCheckpoint={
        isLive && user
          ? async (checkpointId) => {
              await markComplete({ trailId: activeTrail.id, checkpointId });
            }
          : undefined
      }
      onSaveChallengeNote={
        isLive && user
          ? async (checkpointId, note) => {
              await saveNote({ trailId: activeTrail.id, checkpointId, note });
            }
          : undefined
      }
      onRetryTranscription={
        canRetry
          ? async (checkpointId) => {
              await transcribe({ checkpointId });
            }
          : undefined
      }
    />
  );
}

export default function TrailPlayPage() {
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
            Back to explore
          </Link>
        </main>
      );
    }
    return <TrailPlayerClient trail={fallback} />;
  }

  return <ConnectedPlayer slug={slug} />;
}
