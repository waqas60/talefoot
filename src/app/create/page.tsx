"use client";

import React from "react";
import { useAction, useMutation, useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { useTalefootRuntime } from "@/components/AppProviders";
import {
  CreateTrailClient,
  type CreateTrailSubmission,
} from "@/components/CreateTrailClient";

function ConnectedCreate() {
  const user = useQuery(talefootApi.users.getCurrentUser) as { _id: string } | null | undefined;
  const generateUploadUrl = useMutation(talefootApi.trails.generateAudioUploadUrl);
  const createTrail = useMutation(talefootApi.trails.createTrailWithCheckpoints);
  const transcribe = useAction(talefootApi.transcription.transcribeCheckpointAudio);

  const handleSave = async (
    data: CreateTrailSubmission,
    onStatus?: (msg: string) => void
  ) => {
    const warnings: string[] = [];
    const preparedCheckpoints = [];

    for (let i = 0; i < data.checkpoints.length; i++) {
      const cp = data.checkpoints[i];
      let audioStorageId: string | undefined;

      if (cp.audio) {
        onStatus?.(`Uploading audio for stop ${i + 1} to Convex File Storage…`);
        const uploadUrl = (await generateUploadUrl({})) as string;
        const uploadResp = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": cp.audio.mimeType || "audio/webm" },
          body: cp.audio.blob,
        });
        if (!uploadResp.ok) {
          throw new Error(`Audio upload failed for stop ${i + 1}.`);
        }
        const json = (await uploadResp.json()) as { storageId: string };
        audioStorageId = json.storageId;
      }

      preparedCheckpoints.push({
        title: cp.title,
        description: cp.description,
        locationLabel: cp.locationLabel,
        lat: cp.lat,
        lng: cp.lng,
        audioStorageId,
        audioDurationSeconds: cp.audio?.durationSeconds ?? 45,
        audioOrigin: cp.audio ? cp.audio.origin : "sample_narration",
        narrationScript: cp.narrationScript || cp.description,
        challenge: cp.challengePrompt.trim()
          ? {
              kind: cp.challengeKind,
              prompt: cp.challengePrompt.trim(),
              hint: cp.challengeHint.trim() || undefined,
            }
          : undefined,
      });
    }

    onStatus?.("Saving trail and checkpoints…");
    const created = (await createTrail({
      title: data.title,
      subtitle: data.subtitle,
      description: data.description,
      category: data.category,
      locationName: data.locationName,
      country: data.country,
      coverImageUrl: data.coverImageUrl,
      coverAlt: data.coverAlt,
      estimatedMinutes: data.estimatedMinutes,
      difficulty: data.difficulty,
      status: data.status === "published" ? "published" : "draft",
      checkpoints: preparedCheckpoints,
    })) as {
      slug: string;
      checkpoints: Array<{ id: string; hasAudio: boolean }>;
    };

    for (let i = 0; i < created.checkpoints.length; i++) {
      const cp = created.checkpoints[i];
      if (!cp.hasAudio) continue;
      onStatus?.(`Requesting AssemblyAI transcription for stop ${i + 1}…`);
      try {
        const res = (await transcribe({ checkpointId: cp.id })) as {
          status: "completed" | "failed";
          error?: string;
        };
        if (res.status === "failed" && res.error) {
          warnings.push(`Stop ${i + 1} transcript: ${res.error}`);
        }
      } catch (err) {
        warnings.push(
          `Stop ${i + 1} transcript could not start: ${err instanceof Error ? err.message : "unknown error"}`
        );
      }
    }

    return { slug: created.slug, warnings };
  };

  return (
    <CreateTrailClient
      convexReady
      isAuthenticated={Boolean(user)}
      onSaveTrail={handleSave}
    />
  );
}

export default function CreatePage() {
  const { convexReady } = useTalefootRuntime();
  if (!convexReady) {
    return <CreateTrailClient convexReady={false} isAuthenticated={false} />;
  }
  return <ConnectedCreate />;
}
