"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistance, haversineDistanceMeters, isWithinCheckpointRadius } from "@/lib/geo";
import type { TrailDetailDTO } from "@/lib/types";
import { loadLocalProgress, saveLocalProgress } from "@/lib/local-progress";
import { AudioStoryPlayer } from "./SampleStoryPlayer";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { SafetyNote } from "./SafetyNote";
import { TranscriptionStatusBadge } from "./TranscriptionStatusBadge";

export function TrailPlayerClient({
  trail,
  initialCompletedIds,
  initialNotes,
  canRetryTranscription = false,
  onCompleteCheckpoint,
  onSaveChallengeNote,
  onRetryTranscription,
}: {
  trail: TrailDetailDTO;
  initialCompletedIds?: string[];
  initialNotes?: Record<string, string>;
  canRetryTranscription?: boolean;
  onCompleteCheckpoint?: (checkpointId: string) => Promise<void>;
  onSaveChallengeNote?: (checkpointId: string, note: string) => Promise<void>;
  onRetryTranscription?: (checkpointId: string) => Promise<void>;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>(initialCompletedIds ?? []);
  const [unlockedIds, setUnlockedIds] = useState<string[]>(
    trail.checkpoints[0] ? [trail.checkpoints[0].id] : []
  );
  const [challengeNotes, setChallengeNotes] = useState<Record<string, string>>(
    initialNotes ?? {}
  );
  const [showTranscript, setShowTranscript] = useState(true);
  const [demoArrivalMode, setDemoArrivalMode] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [proximityMessage, setProximityMessage] = useState<string | null>(null);
  const [checkingGps, setCheckingGps] = useState(false);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const checkpoint = trail.checkpoints[currentIndex] ?? trail.checkpoints[0];

  useEffect(() => {
    const id = window.setTimeout(() => {
      const local = loadLocalProgress(trail.slug);
      setCompletedIds((prev) =>
        prev.length > 0 ? prev : local.completedCheckpointIds
      );
      setChallengeNotes((prev) =>
        Object.keys(prev).length > 0 ? prev : local.challengeNotes
      );
      if (local.unlockedCheckpointIds.length > 0) {
        setUnlockedIds(local.unlockedCheckpointIds);
      }
      if (
        local.currentCheckpointIndex >= 0 &&
        local.currentCheckpointIndex < trail.checkpoints.length
      ) {
        setCurrentIndex(local.currentCheckpointIndex);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [trail.slug, trail.checkpoints.length]);

  const persistLocal = (next: {
    completedCheckpointIds?: string[];
    challengeNotes?: Record<string, string>;
    unlockedCheckpointIds?: string[];
    currentCheckpointIndex?: number;
  }) => {
    const mergedCompleted = next.completedCheckpointIds ?? completedIds;
    const allDone =
      trail.checkpoints.length > 0 &&
      mergedCompleted.length >= trail.checkpoints.length;
    saveLocalProgress({
      trailSlug: trail.slug,
      completedCheckpointIds: mergedCompleted,
      challengeNotes: next.challengeNotes ?? challengeNotes,
      unlockedCheckpointIds: next.unlockedCheckpointIds ?? unlockedIds,
      currentCheckpointIndex: next.currentCheckpointIndex ?? currentIndex,
      updatedAt: Date.now(),
      completedAt: allDone ? Date.now() : undefined,
    });
  };

  const progressPercent = trail.checkpoints.length
    ? Math.round((completedIds.length / trail.checkpoints.length) * 100)
    : 0;

  const isCurrentCompleted = checkpoint ? completedIds.includes(checkpoint.id) : false;
  const isCurrentUnlocked =
    demoArrivalMode || (checkpoint ? unlockedIds.includes(checkpoint.id) : true);

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      trail.checkpoints.map((cp, idx) => ({
        id: cp.id,
        lat: cp.lat,
        lng: cp.lng,
        label: `Stop ${cp.order}: ${cp.title}`,
        sublabel: cp.locationLabel,
        order: cp.order,
        color: idx === currentIndex ? "coral" : "forest",
        active: idx === currentIndex,
        completed: completedIds.includes(cp.id),
      })),
    [trail.checkpoints, currentIndex, completedIds]
  );

  const handleSelectCheckpoint = (index: number) => {
    if (index < 0 || index >= trail.checkpoints.length) return;
    setCurrentIndex(index);
    setProximityMessage(null);
    persistLocal({ currentCheckpointIndex: index });
  };

  const handleComplete = async () => {
    if (!checkpoint) return;
    const nextCompleted = Array.from(new Set([...completedIds, checkpoint.id]));
    const nextCp = trail.checkpoints[currentIndex + 1];
    const nextUnlocked = nextCp
      ? Array.from(new Set([...unlockedIds, nextCp.id]))
      : unlockedIds;

    setCompletedIds(nextCompleted);
    setUnlockedIds(nextUnlocked);
    persistLocal({
      completedCheckpointIds: nextCompleted,
      unlockedCheckpointIds: nextUnlocked,
    });

    if (onCompleteCheckpoint) {
      try {
        await onCompleteCheckpoint(checkpoint.id);
      } catch {
        // Keep local progress intact
      }
    }

    if (nextCompleted.length === trail.checkpoints.length) {
      setStatusNotice("Trail completed! You listened to every checkpoint on this route.");
    } else {
      setStatusNotice(`Stop ${checkpoint.order} marked completed.`);
    }
  };

  const handleNoteChange = (value: string) => {
    if (!checkpoint) return;
    const nextNotes = { ...challengeNotes, [checkpoint.id]: value };
    setChallengeNotes(nextNotes);
    persistLocal({ challengeNotes: nextNotes });
  };

  const handleSaveNote = async () => {
    if (!checkpoint) return;
    const note = challengeNotes[checkpoint.id] ?? "";
    persistLocal({ challengeNotes });
    if (onSaveChallengeNote) {
      try {
        await onSaveChallengeNote(checkpoint.id, note);
      } catch {
        // Local note already saved
      }
    }
    setStatusNotice("Discovery note saved.");
  };

  const handleCheckArrival = () => {
    if (!checkpoint) return;
    setProximityMessage(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setProximityMessage("Location checks aren't available in this browser. Switch on Demo arrival mode to explore manually.");
      return;
    }
    setCheckingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(here);
        const meters = haversineDistanceMeters(here, {
          lat: checkpoint.lat,
          lng: checkpoint.lng,
        });
        if (isWithinCheckpointRadius(here, { lat: checkpoint.lat, lng: checkpoint.lng }, 100)) {
          const nextUnlocked = Array.from(new Set([...unlockedIds, checkpoint.id]));
          setUnlockedIds(nextUnlocked);
          persistLocal({ unlockedCheckpointIds: nextUnlocked });
          setProximityMessage(`You're within ${formatDistance(meters)} — checkpoint unlocked!`);
        } else {
          setProximityMessage(
            `You're about ${formatDistance(meters)} from this checkpoint. Use Demo arrival mode to listen remotely anytime.`
          );
        }
        setCheckingGps(false);
      },
      () => {
        setProximityMessage("Could not access location. Your coordinates are never stored — use Demo arrival mode to listen now.");
        setCheckingGps(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleRetry = async () => {
    if (!checkpoint || !onRetryTranscription) return;
    setRetryingId(checkpoint.id);
    try {
      await onRetryTranscription(checkpoint.id);
    } finally {
      setRetryingId(null);
    }
  };

  if (!checkpoint) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16 text-center">
        <p className="font-sans font-semibold tracking-[-0.025em] text-2xl text-[#09090B]">No checkpoints found on this trail.</p>
        <Link href="/explore" className="mt-4 inline-block underline text-[#09090B]">
          Return to explore
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
      {/* Top trail progress bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={`/trails/${trail.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] hover:text-[#09090B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to trail overview
        </Link>

        <div className="flex items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#09090B]/15 bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#09090B]">
            <input
              type="checkbox"
              checked={demoArrivalMode}
              onChange={(e) => setDemoArrivalMode(e.target.checked)}
              className="accent-[#09090B]"
            />
            Demo arrival mode (listen anywhere)
          </label>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-[#09090B]/14 bg-[#FFFFFF] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#09090B]">
              Now exploring · {trail.locationName}
            </p>
            <h1 className="font-sans font-semibold tracking-[-0.025em] text-xl sm:text-2xl font-semibold text-[#09090B]">
              {trail.title}
            </h1>
          </div>
          <span className="font-mono text-xs font-semibold text-[#09090B]">
            {completedIds.length} / {trail.checkpoints.length} stops ({progressPercent}%)
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F4F4F5]">
          <div
            className="h-full rounded-full bg-[#09090B] transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main split layout: player & story + route map */}
      <div className="mt-7 grid gap-7 lg:grid-cols-[1.15fr_0.95fr]">
        <div className="space-y-5">
          {/* Checkpoint header card */}
          <div className="postcard rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#09090B]">
                Stop {checkpoint.order} of {trail.checkpoints.length}
              </span>
              {isCurrentCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#09090B]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#09090B]" aria-hidden="true" />
                  Completed
                </span>
              )}
            </div>

            <div>
              <h2 className="font-sans font-semibold tracking-[-0.025em] text-3xl font-semibold leading-tight text-[#09090B]">
                {checkpoint.title}
              </h2>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B]">
                <MapPin className="h-4 w-4 text-[#E14D2A]" aria-hidden="true" />
                {checkpoint.locationLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                {checkpoint.description}
              </p>
            </div>

            {/* Optional arrival check */}
            <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-solid border-[#09090B]/30 bg-[#FAFAFA] px-3.5 py-2.5">
              <button
                type="button"
                onClick={handleCheckArrival}
                disabled={checkingGps}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] disabled:opacity-60"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                {checkingGps ? "Checking GPS…" : "Check arrival near pin"}
              </button>
              <span className="text-xs text-[#52525B]">
                {proximityMessage ??
                  (demoArrivalMode
                    ? "Demo mode unlocked — no travel required."
                    : "One-time location check; coordinates are never stored.")}
              </span>
            </div>

            {/* Audio story player (always user-initiated) */}
            {isCurrentUnlocked ? (
              <AudioStoryPlayer
                title={checkpoint.title}
                subtitle={checkpoint.locationLabel}
                audioUrl={checkpoint.audioUrl}
                audioOrigin={checkpoint.audioOrigin}
                narrationScript={checkpoint.narrationScript}
                durationSeconds={checkpoint.audioDurationSeconds}
              />
            ) : (
              <div className="rounded-2xl border border-solid border-[#09090B]/20 bg-[#F4F4F5]/70 p-5 text-center">
                <p className="font-sans font-semibold tracking-[-0.025em] text-lg text-[#09090B]">
                  Arrive at this checkpoint to unlock audio
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  Or turn on Demo arrival mode above to listen remotely right now.
                </p>
              </div>
            )}

            {/* Transcript panel */}
            <div className="rounded-xl border border-[#09090B]/12 bg-[#FAFAFA] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09090B]"
                >
                  Transcript
                  {showTranscript ? (
                    <ChevronUp className="h-4 w-4 text-[#52525B]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#52525B]" />
                  )}
                </button>
                <TranscriptionStatusBadge
                  status={checkpoint.transcriptionStatus}
                  error={checkpoint.transcriptionError}
                  onRetry={canRetryTranscription ? handleRetry : undefined}
                  retrying={retryingId === checkpoint.id}
                />
              </div>
              {showTranscript && (
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {checkpoint.transcript ||
                    checkpoint.narrationScript ||
                    "No transcript is available yet for this checkpoint."}
                </p>
              )}
            </div>

            {/* Optional discovery challenge */}
            {checkpoint.challenge && (
              <div className="rounded-2xl border border-[#D4D4D8]/45 bg-[#F4F4F5]/28 p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#09090B]">
                  <Sparkles className="h-4 w-4 text-[#E14D2A]" aria-hidden="true" />
                  Optional discovery challenge
                </div>
                <p className="font-sans font-semibold tracking-[-0.025em] text-lg leading-snug text-[#09090B]">
                  {checkpoint.challenge.prompt}
                </p>
                {checkpoint.challenge.hint && (
                  <p className="text-xs text-[#52525B]">
                    Hint: {checkpoint.challenge.hint}
                  </p>
                )}
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={challengeNotes[checkpoint.id] ?? ""}
                    onChange={(e) => handleNoteChange(e.target.value)}
                    placeholder="Jot down what you noticed (optional)..."
                    className="flex-1 rounded-xl border border-[#09090B]/18 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#09090B] placeholder:text-[#71717A] focus:border-[#09090B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveNote}
                    className="rounded-xl border border-[#09090B]/20 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
                  >
                    Save note
                  </button>
                </div>
              </div>
            )}

            {statusNotice && (
              <p className="rounded-xl bg-[#F0FDF4]/55 px-3.5 py-2 text-xs font-medium text-[#09090B]">
                {statusNotice}
              </p>
            )}

            {/* Navigation & completion controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-solid border-[#09090B]/15 pt-4">
              <button
                type="button"
                onClick={() => handleSelectCheckpoint(currentIndex - 1)}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/20 px-4 py-2.5 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5] disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous stop
              </button>

              <button
                type="button"
                onClick={handleComplete}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors",
                  isCurrentCompleted
                    ? "bg-[#F0FDF4] text-[#09090B]"
                    : "bg-[#09090B] text-[#FFFFFF] hover:bg-[#27272A]"
                )}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {isCurrentCompleted ? "Stop completed" : "Mark stop complete"}
              </button>

              <button
                type="button"
                onClick={() => handleSelectCheckpoint(currentIndex + 1)}
                disabled={currentIndex >= trail.checkpoints.length - 1}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E14D2A] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#C93D1D] disabled:opacity-40"
              >
                Next stop
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Route Map & Stop selector */}
        <div className="space-y-4">
          <InteractiveMap
            markers={mapMarkers}
            showRouteLine
            selectedId={checkpoint.id}
            userLocation={userLocation}
            onMarkerClick={(id) => {
              const idx = trail.checkpoints.findIndex((c) => c.id === id);
              if (idx !== -1) handleSelectCheckpoint(idx);
            }}
            heightClassName="h-[340px] lg:h-[400px]"
          />
          <SafetyNote compact />

          <div className="rounded-2xl border border-[#09090B]/14 bg-[#FFFFFF] p-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090B]">
              Trail checkpoints
            </p>
            <div className="mt-3 space-y-2">
              {trail.checkpoints.map((cp, idx) => {
                const done = completedIds.includes(cp.id);
                const active = idx === currentIndex;
                return (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => handleSelectCheckpoint(idx)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      active
                        ? "bg-[#09090B] text-[#FFFFFF]"
                        : "bg-[#FAFAFA] text-[#09090B] hover:bg-[#F4F4F5]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                        done
                          ? "bg-[#09090B] text-[#FFFFFF]"
                          : active
                            ? "bg-[#E14D2A] text-[#FFFFFF]"
                            : "bg-[#FFFFFF] text-[#09090B]"
                      )}
                    >
                      {done ? "✓" : cp.order}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {cp.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
