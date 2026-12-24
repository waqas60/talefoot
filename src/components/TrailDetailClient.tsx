"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Clock,
  Flag,
  Heart,
  MapPin,
  Mountain,
  Play,
  Share2,
  Sparkles,
  Check,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import { formatCoordinate, formatDistance, totalRouteDistanceMeters } from "@/lib/geo";
import { CATEGORY_STICKER_STYLES, type TrailDetailDTO } from "@/lib/types";
import {
  loadLocalBookmarks,
  loadLocalProgress,
  loadLocalReactions,
  toggleLocalBookmark,
  toggleLocalReaction,
} from "@/lib/local-progress";
import type { ReportReason } from "@/lib/validation";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { SafetyNote } from "./SafetyNote";
import { ReportModal } from "./ReportModal";
import { TranscriptionStatusBadge } from "./TranscriptionStatusBadge";

export function TrailDetailClient({
  trail,
  isAuthenticated,
  initialBookmarked = false,
  initialReacted = false,
  onToggleBookmark,
  onToggleReaction,
  onSubmitReport,
}: {
  trail: TrailDetailDTO;
  isAuthenticated: boolean;
  initialBookmarked?: boolean;
  initialReacted?: boolean;
  onToggleBookmark?: () => Promise<void>;
  onToggleReaction?: () => Promise<void>;
  onSubmitReport?: (payload: { reason: ReportReason; details: string }) => Promise<void>;
}) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [reacted, setReacted] = useState(initialReacted);
  const [reactionDelta, setReactionDelta] = useState(0);
  const [copied, setCopied] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [activeCheckpointId, setActiveCheckpointId] = useState<string | null>(
    trail.checkpoints[0]?.id ?? null
  );

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!isAuthenticated) {
        setBookmarked(loadLocalBookmarks().includes(trail.slug));
        setReacted(loadLocalReactions().includes(trail.slug));
      } else {
        setBookmarked(initialBookmarked);
        setReacted(initialReacted);
      }
      const local = loadLocalProgress(trail.slug);
      setCompletedIds(local.completedCheckpointIds);
    }, 0);
    return () => window.clearTimeout(id);
  }, [isAuthenticated, initialBookmarked, initialReacted, trail.slug]);

  const catStyle = CATEGORY_STICKER_STYLES[trail.category];

  const routeDistance = useMemo(
    () =>
      totalRouteDistanceMeters(
        trail.checkpoints.map((c) => ({ lat: c.lat, lng: c.lng }))
      ),
    [trail.checkpoints]
  );

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      trail.checkpoints.map((cp) => ({
        id: cp.id,
        lat: cp.lat,
        lng: cp.lng,
        label: `Stop ${cp.order}: ${cp.title}`,
        sublabel: cp.locationLabel,
        order: cp.order,
        color: cp.id === activeCheckpointId ? "coral" : "forest",
        active: cp.id === activeCheckpointId,
        completed: completedIds.includes(cp.id),
      })),
    [trail.checkpoints, activeCheckpointId, completedIds]
  );

  const handleBookmark = async () => {
    if (onToggleBookmark && isAuthenticated) {
      await onToggleBookmark();
      setBookmarked((prev) => !prev);
      return;
    }
    const next = toggleLocalBookmark(trail.slug);
    setBookmarked(next.includes(trail.slug));
  };

  const handleReaction = async () => {
    if (onToggleReaction && isAuthenticated) {
      await onToggleReaction();
      setReacted((prev) => {
        setReactionDelta((d) => (prev ? d - 1 : d + 1));
        return !prev;
      });
      return;
    }
    const next = toggleLocalReaction(trail.slug);
    const nowReacted = next.includes(trail.slug);
    setReacted(nowReacted);
    setReactionDelta(nowReacted ? 1 : 0);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReportSubmit = async (payload: { reason: ReportReason; details: string }) => {
    if (onSubmitReport) {
      await onSubmitReport(payload);
      setReportFeedback("Report received and sent to the moderation queue. Thank you.");
    } else {
      setReportFeedback(
        "Connect Convex and sign in to store moderation reports on the server."
      );
    }
  };

  const displayReactions = Math.max(0, trail.reactionCount + reactionDelta);
  const progressCount = completedIds.length;

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] hover:text-[#09090B] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to explore
      </Link>

      {/* Hero postcard */}
      <section className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div className="relative overflow-hidden rounded-[26px] border border-[#09090B]/14 bg-[#FFFFFF] p-2.5 shadow-[0_18px_46px_-22px_rgba(32,40,32,0.28)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
            <img
              src={trail.coverImageUrl}
              alt={trail.coverAlt}
              className="h-full w-full object-cover"
            />
            <span
              className={cn(
                "sticker-badge absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                catStyle.bg,
                catStyle.text
              )}
            >
              <span aria-hidden="true">{catStyle.emoji}</span>
              {trail.category}
            </span>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <AudioOriginBadge origin={trail.audioOrigin} />
            {trail.status !== "published" && (
              <span className="rounded-full border border-[#D4D4D8]/45 bg-[#F4F4F5]/70 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#09090B]">
                {trail.status.replace("_", " ")}
              </span>
            )}
          </div>

          <h1 className="font-sans font-semibold tracking-[-0.025em] text-[clamp(2.1rem,4.3vw,3.3rem)] font-semibold leading-[1.06] tracking-tight text-[#09090B]">
            {trail.title}
          </h1>

          <p className="text-base leading-relaxed text-[#3F3F46]">
            {trail.description}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/14 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#09090B]">
              <MapPin className="h-3.5 w-3.5 text-[#E14D2A]" aria-hidden="true" />
              {trail.locationName}, {trail.country}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/14 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#09090B]">
              <Clock className="h-3.5 w-3.5 text-[#09090B]" aria-hidden="true" />
              {formatDurationMinutes(trail.estimatedMinutes)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/14 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#09090B]">
              <Mountain className="h-3.5 w-3.5 text-[#09090B]" aria-hidden="true" />
              {trail.difficulty}
            </span>
            {routeDistance > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/14 bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#52525B]">
                ~{formatDistance(routeDistance)} straight-line span
              </span>
            )}
          </div>

          {/* Creator attribution */}
          <div className="flex items-center gap-3 rounded-xl border border-solid border-[#09090B]/18 bg-[#F4F4F5]/55 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#09090B] font-sans font-semibold tracking-[-0.025em] text-base font-semibold text-[#FFFFFF]">
              {trail.creatorName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#09090B]">{trail.creatorName}</p>
              <p className="text-xs text-[#52525B]">{trail.creatorRoleLabel}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/trails/${trail.slug}/play`}
              className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-md hover:bg-[#09090B] transition-colors"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              {progressCount > 0 ? `Resume trail (${progressCount}/${trail.checkpoints.length})` : "Start trail"}
            </Link>

            <button
              type="button"
              onClick={handleBookmark}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold transition-colors",
                bookmarked
                  ? "border-[#09090B] bg-[#F0FDF4]/60 text-[#09090B]"
                  : "border-[#09090B]/20 bg-[#FFFFFF] text-[#09090B] hover:bg-[#F4F4F5]"
              )}
              aria-pressed={bookmarked}
            >
              <Bookmark className={cn("h-4 w-4", bookmarked && "fill-current")} aria-hidden="true" />
              {bookmarked ? "Saved" : "Save"}
            </button>

            <button
              type="button"
              onClick={handleReaction}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold transition-colors",
                reacted
                  ? "border-[#E14D2A] bg-[#FFF2EE]/65 text-[#09090B]"
                  : "border-[#09090B]/20 bg-[#FFFFFF] text-[#09090B] hover:bg-[#F4F4F5]"
              )}
              aria-pressed={reacted}
            >
              <Heart className={cn("h-4 w-4", reacted && "fill-[#E14D2A] text-[#E14D2A]")} aria-hidden="true" />
              {displayReactions > 0 ? displayReactions : "Appreciate"}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/15 bg-[#FFFFFF] px-3.5 py-3 text-sm font-medium text-[#52525B] hover:bg-[#F4F4F5]"
              aria-label="Copy shareable trail link"
            >
              {copied ? <Check className="h-4 w-4 text-[#09090B]" /> : <Share2 className="h-4 w-4" />}
              {copied ? "Copied" : "Share"}
            </button>

            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-[#71717A] hover:bg-[#FFF2EE]/40 hover:text-[#B91C1C] transition-colors"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              Report
            </button>
          </div>

          {reportFeedback && (
            <p className="rounded-xl border border-[#09090B]/25 bg-[#F0FDF4]/45 px-4 py-2.5 text-xs text-[#09090B]">
              {reportFeedback}
            </p>
          )}
        </div>
      </section>

      {/* Route Map + Ordered Checkpoint List */}
      <section className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 className="font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
            Route overview
          </h2>
          <p className="mt-1 text-sm text-[#52525B]">
            Select any pin or stop below to preview its story details.
          </p>

          <div className="mt-4">
            <InteractiveMap
              markers={mapMarkers}
              showRouteLine
              selectedId={activeCheckpointId}
              onMarkerClick={(id) => setActiveCheckpointId(id)}
              heightClassName="h-[400px] lg:h-[460px]"
            />
            <SafetyNote className="mt-4" />
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <h2 className="font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
              {trail.checkpoints.length} checkpoints
            </h2>
            <Link
              href={`/trails/${trail.slug}/play`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#09090B] underline underline-offset-4 hover:text-[#E14D2A]"
            >
              Open player
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-4 space-y-3.5">
            {trail.checkpoints.map((cp) => {
              const isActive = cp.id === activeCheckpointId;
              const isDone = completedIds.includes(cp.id);
              return (
                <li
                  key={cp.id}
                  onClick={() => setActiveCheckpointId(cp.id)}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-4 transition-all",
                    isActive
                      ? "border-[#09090B] bg-[#FFFFFF] shadow-[0_12px_26px_-14px_rgba(32,40,32,0.22)]"
                      : "border-[#09090B]/14 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF]"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        isDone
                          ? "bg-[#09090B] text-[#FFFFFF]"
                          : isActive
                            ? "bg-[#E14D2A] text-[#FFFFFF]"
                            : "bg-[#F4F4F5] text-[#09090B]"
                      )}
                    >
                      {isDone ? "✓" : cp.order}
                    </span>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-sans font-semibold tracking-[-0.025em] text-lg font-semibold text-[#09090B]">
                          {cp.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#71717A]">
                          {formatCoordinate({ lat: cp.lat, lng: cp.lng })}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#09090B]">
                        {cp.locationLabel}
                      </p>
                      <p className="text-sm leading-relaxed text-[#52525B]">
                        {cp.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <AudioOriginBadge origin={cp.audioOrigin} compact />
                        <TranscriptionStatusBadge status={cp.transcriptionStatus} />
                        {cp.challenge && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#D4D4D8]/35 bg-[#F4F4F5]/50 px-2.5 py-1 text-[11px] font-medium text-[#09090B]">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            Mini challenge
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <ReportModal
        trailTitle={trail.title}
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={handleReportSubmit}
      />
    </main>
  );
}
