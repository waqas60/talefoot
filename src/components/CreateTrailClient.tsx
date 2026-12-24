"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import { formatCoordinate } from "@/lib/geo";
import {
  DIFFICULTY_LEVELS,
  TRAIL_CATEGORIES,
  type DifficultyLevel,
  type TrailCategory,
  type TrailStatus,
} from "@/lib/types";
import { createTrailSchema } from "@/lib/validation";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { AudioRecorderPanel, type SelectedAudioAsset } from "./AudioRecorderPanel";
import { SafetyNote } from "./SafetyNote";

const COVER_PRESETS = [
  { url: "/images/hero-trail.jpg", label: "Golden hillside lane", alt: "Sunlit cobblestone alley overlooking rooftops and sea mist" },
  { url: "/images/trail-lisbon.jpg", label: "Tiled morning steps", alt: "Limestone steps lined with pastel tiles and bougainvillea" },
  { url: "/images/trail-kyoto.jpg", label: "Lantern timber path", alt: "Wooden street at dawn with paper lantern and mossy stones" },
  { url: "/images/postcard-market.svg", label: "Courtyard market (poster)", alt: "Vintage travel postcard of a warm Moroccan keyhole archway and spice market" },
  { url: "/images/postcard-harbor.svg", label: "Painted wharf (poster)", alt: "Vintage travel postcard of pastel wooden boathouses along a calm fjord" },
  { url: "/images/postcard-park.svg", label: "Golden arches (poster)", alt: "Vintage travel postcard of curved park arches overlooking a reflecting pond" },
];

export interface DraftCheckpointItem {
  localId: string;
  title: string;
  description: string;
  locationLabel: string;
  lat: number;
  lng: number;
  narrationScript: string;
  challengePrompt: string;
  challengeHint: string;
  challengeKind: "observation" | "question";
  audio: SelectedAudioAsset | null;
}

export interface CreateTrailSubmission {
  title: string;
  subtitle: string;
  description: string;
  category: TrailCategory;
  locationName: string;
  country: string;
  estimatedMinutes: number;
  difficulty: DifficultyLevel;
  coverImageUrl: string;
  coverAlt: string;
  status: TrailStatus;
  checkpoints: DraftCheckpointItem[];
}

function makeDefaultCheckpoint(index: number, lat: number, lng: number): DraftCheckpointItem {
  return {
    localId: `cp-${Date.now()}-${index}`,
    title: "",
    description: "",
    locationLabel: "",
    lat,
    lng,
    narrationScript: "",
    challengePrompt: "",
    challengeHint: "",
    challengeKind: "observation",
    audio: null,
  };
}

export function CreateTrailClient({
  isAuthenticated,
  convexReady,
  onSaveTrail,
}: {
  isAuthenticated: boolean;
  convexReady: boolean;
  onSaveTrail?: (
    data: CreateTrailSubmission,
    onStatus?: (msg: string) => void
  ) => Promise<{ slug: string; warnings?: string[] }>;
}) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 fields
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TrailCategory>("Hidden places");
  const [locationName, setLocationName] = useState("");
  const [country, setCountry] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("Easy stroll");
  const [coverImageUrl, setCoverImageUrl] = useState(COVER_PRESETS[0].url);
  const [coverAlt, setCoverAlt] = useState(COVER_PRESETS[0].alt);

  // Step 2 fields
  const [checkpoints, setCheckpoints] = useState<DraftCheckpointItem[]>([
    makeDefaultCheckpoint(1, 38.7118, -9.1301),
    makeDefaultCheckpoint(2, 38.7124, -9.1288),
  ]);
  const [selectedCpId, setSelectedCpId] = useState<string>(() => checkpoints[0]?.localId ?? "");

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [progressMsg, setProgressMsg] = useState<string | null>(null);
  const [resultInfo, setResultInfo] = useState<{ slug: string; warnings?: string[] } | null>(null);

  const selectedIndex = Math.max(
    0,
    checkpoints.findIndex((c) => c.localId === selectedCpId)
  );
  const selectedCheckpoint = checkpoints[selectedIndex];

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      checkpoints.map((cp, idx) => ({
        id: cp.localId,
        lat: cp.lat,
        lng: cp.lng,
        label: cp.title || `Stop ${idx + 1}`,
        sublabel: cp.locationLabel || "Click map to reposition",
        order: idx + 1,
        color: cp.localId === selectedCpId ? "coral" : "forest",
        active: cp.localId === selectedCpId,
      })),
    [checkpoints, selectedCpId]
  );

  const updateCheckpoint = (
    localId: string,
    patch: Partial<DraftCheckpointItem>
  ) => {
    setCheckpoints((prev) =>
      prev.map((cp) => (cp.localId === localId ? { ...cp, ...patch } : cp))
    );
  };

  const handleMapClick = (coords: { lat: number; lng: number }) => {
    if (!selectedCheckpoint) return;
    updateCheckpoint(selectedCheckpoint.localId, {
      lat: coords.lat,
      lng: coords.lng,
    });
  };

  const handleAddCheckpoint = () => {
    const last = checkpoints[checkpoints.length - 1];
    const next = makeDefaultCheckpoint(
      checkpoints.length + 1,
      last ? Number((last.lat + 0.0008).toFixed(6)) : 38.712,
      last ? Number((last.lng + 0.0008).toFixed(6)) : -9.129
    );
    setCheckpoints((prev) => [...prev, next]);
    setSelectedCpId(next.localId);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= checkpoints.length) return;
    setCheckpoints((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const handleRemove = (localId: string) => {
    if (checkpoints.length <= 2) {
      setError("A trail needs at least 2 checkpoints.");
      return;
    }
    setCheckpoints((prev) => {
      const next = prev.filter((c) => c.localId !== localId);
      if (selectedCpId === localId && next[0]) {
        setSelectedCpId(next[0].localId);
      }
      return next;
    });
  };

  const handleSubmit = async (targetStatus: TrailStatus) => {
    setError(null);
    const parsed = createTrailSchema.safeParse({
      title,
      subtitle,
      description,
      category,
      locationName,
      country,
      estimatedMinutes: Number(estimatedMinutes),
      difficulty,
      coverImageUrl,
      coverAlt,
      status: targetStatus,
      checkpoints: checkpoints.map((cp) => ({
        title: cp.title,
        description: cp.description,
        locationLabel: cp.locationLabel,
        lat: cp.lat,
        lng: cp.lng,
        narrationScript: cp.narrationScript,
        audioDurationSeconds: cp.audio?.durationSeconds ?? 0,
        challengePrompt: cp.challengePrompt || undefined,
        challengeHint: cp.challengeHint || undefined,
        challengeKind: cp.challengePrompt ? cp.challengeKind : undefined,
      })),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please review all required fields.");
      return;
    }

    if (!convexReady || !onSaveTrail) {
      setError(
        "Connect your Convex deployment (NEXT_PUBLIC_CONVEX_URL) and sign in to save trails persistently."
      );
      return;
    }
    if (!isAuthenticated) {
      router.push("/auth?next=/create");
      return;
    }

    setSubmitting(true);
    setProgressMsg("Saving trail and checkpoints…");
    try {
      const result = await onSaveTrail(
        {
          title,
          subtitle,
          description,
          category,
          locationName,
          country,
          estimatedMinutes: Number(estimatedMinutes),
          difficulty,
          coverImageUrl,
          coverAlt,
          status: targetStatus,
          checkpoints,
        },
        (msg) => setProgressMsg(msg)
      );
      setResultInfo(result);
      setProgressMsg(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save trail.");
      setProgressMsg(null);
    } finally {
      setSubmitting(false);
    }
  };

  if (resultInfo) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D2DEC8] text-[#435C46]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-[#202820]">
          Your trail is saved!
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#525D50]">
          Any uploaded audio clips are stored in Convex File Storage and queued for AssemblyAI transcription on the backend.
        </p>
        {resultInfo.warnings && resultInfo.warnings.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#B8A24A]/40 bg-[#E9D894]/40 px-4 py-3 text-left text-xs text-[#202820]">
            {resultInfo.warnings.map((w, i) => (
              <p key={i}>{w}</p>
            ))}
          </div>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={`/trails/${resultInfo.slug}`}
            className="rounded-full bg-[#202820] px-6 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#435C46]"
          >
            Open trail page
          </Link>
          <Link
            href="/profile"
            className="rounded-full border border-[#202820]/20 px-6 py-3 text-sm font-semibold text-[#202820] hover:bg-[#EDE7D9]"
          >
            Manage in profile
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
            Creator Studio
          </p>
          <h1 className="mt-1.5 font-serif text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-tight text-[#202820]">
            Create a story trail
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#525D50]">
            Three short steps: describe your walk, drop stops with audio on the map, preview, and publish.
          </p>
        </div>

        {/* Stepper pills */}
        <div className="flex items-center gap-2">
          {[
            { num: 1 as const, label: "1. Details" },
            { num: 2 as const, label: "2. Stops & Audio" },
            { num: 3 as const, label: "3. Preview" },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                step === item.num
                  ? "bg-[#202820] text-[#FAF7F0]"
                  : "border border-[#202820]/15 bg-[#FAF7F0] text-[#525D50] hover:bg-[#EDE7D9]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {!isAuthenticated && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#B8A24A]/45 bg-[#E9D894]/40 px-4 py-3 text-xs text-[#202820]">
          <span>
            {convexReady
              ? "You can draft here right now — sign in before saving or publishing your trail."
              : "Convex is not connected in this environment yet. You can explore the full builder workflow below."}
          </span>
          {convexReady && (
            <Link
              href="/auth?next=/create"
              className="rounded-full bg-[#202820] px-3.5 py-1.5 font-semibold text-[#FAF7F0]"
            >
              Sign in
            </Link>
          )}
        </div>
      )}

      {error && (
        <div role="alert" className="mt-5 rounded-xl border border-[#B95F47]/40 bg-[#EAC6BD]/70 px-4 py-3 text-sm text-[#7A2D1D]">
          {error}
        </div>
      )}

      {/* STEP 1: Trail Basics */}
      {step === 1 && (
        <section className="mt-8 postcard rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="trail-title" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Trail title
              </label>
              <input
                id="trail-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Sunday Morning Along the Old Canal"
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="trail-subtitle" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Short postcard tagline
              </label>
              <input
                id="trail-subtitle"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="One warm line that invites people to press play."
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="trail-description" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Description
              </label>
              <textarea
                id="trail-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share what makes this place memorable and where it's best to start."
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="trail-category" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Category
              </label>
              <select
                id="trail-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TrailCategory)}
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              >
                {TRAIL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="trail-difficulty" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Walking effort
              </label>
              <select
                id="trail-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              >
                {DIFFICULTY_LEVELS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="trail-location" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Neighborhood / City
              </label>
              <input
                id="trail-location"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g., Jordaan, Amsterdam"
                className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="trail-country" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                  Country
                </label>
                <input
                  id="trail-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Netherlands"
                  className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="trail-duration" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                  Est. minutes
                </label>
                <input
                  id="trail-duration"
                  type="number"
                  min={5}
                  max={360}
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Cover photo picker */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#435C46]">
              Cover photo
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {COVER_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => {
                    setCoverImageUrl(preset.url);
                    setCoverAlt(preset.alt);
                  }}
                  className={cn(
                    "overflow-hidden rounded-xl border-2 text-left transition-all",
                    coverImageUrl === preset.url
                      ? "border-[#202820] shadow-md"
                      : "border-transparent opacity-80 hover:opacity-100"
                  )}
                >
                  <img src={preset.url} alt={preset.alt} className="h-24 w-full object-cover" />
                  <p className="bg-[#F5F1E8] px-2.5 py-1.5 text-xs font-medium text-[#202820]">
                    {preset.label}
                  </p>
                </button>
              ))}
            </div>
            <input
              type="url"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="Or paste an image URL"
              aria-label="Cover image URL"
              className="mt-3 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-4 py-2 text-xs text-[#202820]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full bg-[#202820] px-6 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#435C46]"
            >
              Next: Add checkpoints
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: Checkpoints & Audio */}
      {step === 2 && (
        <section className="mt-8 grid gap-7 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#202820]/14 bg-[#FAF7F0] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#202820]">
                  Click the map to place Stop {selectedIndex + 1}
                </p>
                <span className="font-mono text-[10px] text-[#435C46]">
                  {selectedCheckpoint
                    ? formatCoordinate({ lat: selectedCheckpoint.lat, lng: selectedCheckpoint.lng })
                    : ""}
                </span>
              </div>
              <div className="mt-3">
                <InteractiveMap
                  markers={mapMarkers}
                  showRouteLine
                  selectedId={selectedCpId}
                  onMarkerClick={(id) => setSelectedCpId(id)}
                  onMapClick={handleMapClick}
                  heightClassName="h-[320px]"
                />
              </div>
              <SafetyNote compact className="mt-3" />
            </div>

            <div className="rounded-2xl border border-[#202820]/14 bg-[#FAF7F0] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#435C46]">
                  Stop order ({checkpoints.length})
                </p>
                <button
                  type="button"
                  onClick={handleAddCheckpoint}
                  className="inline-flex items-center gap-1 rounded-full bg-[#435C46] px-3 py-1 text-xs font-semibold text-[#FAF7F0] hover:bg-[#2f4331]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add stop
                </button>
              </div>
              {checkpoints.map((cp, idx) => (
                <div
                  key={cp.localId}
                  onClick={() => setSelectedCpId(cp.localId)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2",
                    cp.localId === selectedCpId
                      ? "border-[#202820] bg-[#EDE7D9]"
                      : "border-[#202820]/12 bg-[#F5F1E8]"
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D97F66] text-[11px] font-bold text-[#FAF7F0]">
                    {idx + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#202820]">
                    {cp.title || `Untitled stop ${idx + 1}`}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMove(idx, -1);
                    }}
                    disabled={idx === 0}
                    className="rounded p-1 text-[#525D50] hover:bg-[#FAF7F0] disabled:opacity-30"
                    aria-label="Move stop earlier"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMove(idx, 1);
                    }}
                    disabled={idx === checkpoints.length - 1}
                    className="rounded p-1 text-[#525D50] hover:bg-[#FAF7F0] disabled:opacity-30"
                    aria-label="Move stop later"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(cp.localId);
                    }}
                    className="rounded p-1 text-[#7A2D1D] hover:bg-[#EAC6BD]/60"
                    aria-label="Remove stop"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {selectedCheckpoint && (
            <div className="postcard rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D97F66]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-[#202820]">
                  Editing Stop {selectedIndex + 1}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                    Stop title
                  </label>
                  <input
                    value={selectedCheckpoint.title}
                    onChange={(e) => updateCheckpoint(selectedCheckpoint.localId, { title: e.target.value })}
                    placeholder="e.g., The Old Bookshop Door"
                    className="mt-1 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-3.5 py-2 text-sm text-[#202820]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                    Place label
                  </label>
                  <input
                    value={selectedCheckpoint.locationLabel}
                    onChange={(e) =>
                      updateCheckpoint(selectedCheckpoint.localId, { locationLabel: e.target.value })
                    }
                    placeholder="Public corner or landmark"
                    className="mt-1 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-3.5 py-2 text-sm text-[#202820]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={selectedCheckpoint.description}
                  onChange={(e) =>
                    updateCheckpoint(selectedCheckpoint.localId, { description: e.target.value })
                  }
                  placeholder="Tell walkers where to pause safely and what this stop is about."
                  className="mt-1 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-3.5 py-2 text-sm text-[#202820]"
                />
              </div>

              <AudioRecorderPanel
                value={selectedCheckpoint.audio}
                onChange={(asset) =>
                  updateCheckpoint(selectedCheckpoint.localId, { audio: asset })
                }
              />

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                  Fallback story notes / transcript draft (optional)
                </label>
                <textarea
                  rows={2}
                  value={selectedCheckpoint.narrationScript}
                  onChange={(e) =>
                    updateCheckpoint(selectedCheckpoint.localId, { narrationScript: e.target.value })
                  }
                  placeholder="If you upload audio, AssemblyAI will generate a transcript automatically on the server."
                  className="mt-1 w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] px-3.5 py-2 text-sm text-[#202820]"
                />
              </div>

              <div className="rounded-xl border border-[#B8A24A]/35 bg-[#E9D894]/22 p-3.5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                  Optional discovery challenge
                </p>
                <input
                  value={selectedCheckpoint.challengePrompt}
                  onChange={(e) =>
                    updateCheckpoint(selectedCheckpoint.localId, { challengePrompt: e.target.value })
                  }
                  placeholder="e.g., Look up above the blue awning — what animal is carved into the stone?"
                  className="w-full rounded-xl border border-[#202820]/18 bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#202820]"
                />
                <input
                  value={selectedCheckpoint.challengeHint}
                  onChange={(e) =>
                    updateCheckpoint(selectedCheckpoint.localId, { challengeHint: e.target.value })
                  }
                  placeholder="Optional hint"
                  className="w-full rounded-xl border border-[#202820]/15 bg-[#FAF7F0] px-3.5 py-1.5 text-xs text-[#525D50]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#202820]/20 px-4 py-2.5 text-xs font-semibold text-[#202820]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#202820] px-5 py-2.5 text-xs font-semibold text-[#FAF7F0] hover:bg-[#435C46]"
                >
                  Preview trail
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* STEP 3: Preview & Save */}
      {step === 3 && (
        <section className="mt-8 postcard rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-2xl border border-[#202820]/14">
              <img src={coverImageUrl} alt={coverAlt} className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-[#E9D894] px-3 py-1 text-xs font-semibold text-[#202820]">
                {category}
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#202820]">
                {title || "Untitled trail"}
              </h2>
              <p className="text-sm font-medium text-[#435C46]">
                {locationName || "Location pending"}, {country || "Country"} · {formatDurationMinutes(estimatedMinutes)} · {difficulty}
              </p>
              <p className="text-sm leading-relaxed text-[#525D50]">
                {description || "No description entered yet."}
              </p>
              <div className="pt-2 space-y-1.5 text-xs text-[#3E493C]">
                {checkpoints.map((cp, idx) => (
                  <div key={cp.localId} className="flex items-center justify-between rounded-lg bg-[#F5F1E8] px-3 py-2">
                    <span className="font-medium">
                      {idx + 1}. {cp.title || "Untitled stop"}
                    </span>
                    <span className="font-mono text-[10px] text-[#525D50]">
                      {cp.audio ? "Audio attached" : "Text / preview"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {progressMsg && (
            <p className="rounded-xl bg-[#E9D894]/45 px-4 py-2.5 text-xs font-medium text-[#202820]">
              {progressMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#202820]/15 pt-5">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#202820]/20 px-5 py-2.5 text-sm font-semibold text-[#202820]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Edit stops
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSubmit("draft")}
                className="rounded-full border border-[#202820]/22 bg-[#FAF7F0] px-5 py-2.5 text-sm font-semibold text-[#202820] hover:bg-[#EDE7D9] disabled:opacity-50"
              >
                Save draft
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSubmit("published")}
                className="rounded-full bg-[#D97F66] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0] hover:bg-[#b95f47] disabled:opacity-50"
              >
                {submitting ? "Publishing…" : "Publish trail"}
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
