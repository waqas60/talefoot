"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  List,
  Map as MapIcon,
  Navigation,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import { formatDistance, haversineDistanceMeters } from "@/lib/geo";
import { TRAIL_CATEGORIES, type TrailCategory, type TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { SafetyNote } from "./SafetyNote";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { PinPalMascot, SunPinMascot } from "./TalefootCartoons";

const CATEGORY_DOTS: Record<TrailCategory, string> = {
  "Hidden places": "bg-[#FF6B4A]",
  "Local stories": "bg-[#FFD23F]",
  "Food and culture": "bg-[#FF8FAB]",
  Nature: "bg-[#4ADE80]",
  History: "bg-[#A78BFA]",
  "Personal memories": "bg-[#F472B6]",
  "Photography spots": "bg-[#5CB8FF]",
};

export function ExploreClient({
  trails,
  usingDemoPreview,
}: {
  trails: TrailDetailDTO[];
  usingDemoPreview: boolean;
}) {
  const [view, setView] = useState<"map" | "list">("map");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TrailCategory | "All">("All");
  const [selectedTrailId, setSelectedTrailId] = useState<string | null>(trails[0]?.id ?? null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  // Quick inline audio preview inside /explore!
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingTrailId, setPlayingTrailId] = useState<string | null>(null);

  const filteredTrails = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = trails.filter((trail) => {
      const catMatch = selectedCategory === "All" || trail.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        trail.title.toLowerCase().includes(q) ||
        trail.locationName.toLowerCase().includes(q) ||
        trail.country.toLowerCase().includes(q) ||
        trail.subtitle.toLowerCase().includes(q) ||
        trail.description.toLowerCase().includes(q) ||
        trail.category.toLowerCase().includes(q)
      );
    });

    if (userLocation) {
      return [...list].sort(
        (a, b) =>
          haversineDistanceMeters(userLocation, { lat: a.centerLat, lng: a.centerLng }) -
          haversineDistanceMeters(userLocation, { lat: b.centerLat, lng: b.centerLng })
      );
    }
    return list;
  }, [trails, query, selectedCategory, userLocation]);

  const activeTrail =
    filteredTrails.find((t) => t.id === selectedTrailId) ?? filteredTrails[0] ?? null;
  const activeAudioUrl = activeTrail?.checkpoints[0]?.audioUrl ?? null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    const t = window.setTimeout(() => setPlayingTrailId(null), 0);
    return () => window.clearTimeout(t);
  }, [activeTrail?.id]);

  const toggleQuickPlay = (trail: TrailDetailDTO) => {
    const url = trail.checkpoints[0]?.audioUrl;
    if (!url || !audioRef.current) return;
    setSelectedTrailId(trail.id);
    if (playingTrailId === trail.id) {
      audioRef.current.pause();
      setPlayingTrailId(null);
      return;
    }
    audioRef.current.src = url;
    audioRef.current
      .play()
      .then(() => setPlayingTrailId(trail.id))
      .catch(() => setPlayingTrailId(null));
  };

  const handleSurprisePick = () => {
    if (filteredTrails.length === 0) return;
    if (filteredTrails.length === 1) {
      setSelectedTrailId(filteredTrails[0].id);
      return;
    }
    let next = activeTrail?.id ?? "";
    while (next === activeTrail?.id) {
      next = filteredTrails[Math.floor(Math.random() * filteredTrails.length)].id;
    }
    setSelectedTrailId(next);
  };

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      filteredTrails.map((trail, idx) => ({
        id: trail.id,
        lat: trail.centerLat,
        lng: trail.centerLng,
        label: trail.title,
        sublabel: `${trail.locationName} · ${trail.checkpointCount} stops`,
        order: idx + 1,
        color: trail.id === activeTrail?.id ? "coral" : "forest",
        active: trail.id === activeTrail?.id,
        href: `/trails/${trail.slug}`,
      })),
    [filteredTrails, activeTrail?.id]
  );

  const handleRequestLocation = () => {
    setLocationNotice(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationNotice("Location check isn't supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocationNotice("Sorted by approximate distance from you (never stored or tracked).");
        setLocating(false);
      },
      (err) => {
        setLocationNotice(
          err.code === err.PERMISSION_DENIED
            ? "Location access declined. Browse or search any city below."
            : "Could not read your location right now. Try searching by city."
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio
        ref={audioRef}
        src={activeAudioUrl ?? undefined}
        preload="none"
        onEnded={() => setPlayingTrailId(null)}
      />

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        {/* Playful cartoon-accented header */}
        <div className="flex flex-col gap-6 rounded-[28px] border border-[#E4E4E7] bg-[#FAFAFA] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <div className="hidden shrink-0 sm:block">
              <PinPalMascot size={92} />
            </div>
            <div>
              <h1 className="text-[clamp(2rem,4vw,2.9rem)] font-semibold leading-tight tracking-[-0.03em] text-[#09090B]">
                Explore{" "}
                <span className="font-serif italic font-normal">stories.</span>
              </h1>
              <p className="mt-1 max-w-lg text-sm text-[#52525B]">
                Click any pin on the map, press play to sample its voice instantly, or jump straight into a surprise walk.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              onClick={handleSurprisePick}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD23F] px-4 py-2 text-xs font-bold text-[#09090B] shadow-sm hover:bg-[#facc15] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Surprise pick
            </motion.button>

            <div
              className="inline-flex rounded-full border border-[#E4E4E7] bg-white p-1 shadow-sm"
              role="group"
              aria-label="Toggle map or list view"
            >
              <button
                type="button"
                onClick={() => setView("map")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                  view === "map" ? "bg-[#09090B] text-white" : "text-[#52525B] hover:text-[#09090B]"
                )}
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Map
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                  view === "list" ? "bg-[#09090B] text-white" : "text-[#52525B] hover:text-[#09090B]"
                )}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Grid
              </button>
            </div>
          </div>
        </div>

        {usingDemoPreview && (
          <div className="mt-4 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2 text-xs text-[#52525B]">
            Showing built-in sample preview trails while connecting.
          </div>
        )}

        {/* Search + Near Me row */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cities, neighborhoods, or themes..."
              aria-label="Search trails"
              className="w-full rounded-full border border-[#E4E4E7] bg-white py-2.5 pl-11 pr-10 text-sm text-[#09090B] placeholder:text-[#71717A] focus:border-[#09090B] focus:outline-none shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#71717A] hover:bg-[#F4F4F5]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleRequestLocation}
            disabled={locating}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-5 py-2.5 text-xs font-semibold text-[#09090B] shadow-sm hover:bg-[#FAFAFA] disabled:opacity-60 transition-colors"
          >
            <Navigation className="h-3.5 w-3.5 text-[#5CB8FF]" aria-hidden="true" />
            {locating ? "Checking…" : userLocation ? "Update near me" : "Near me"}
          </button>
        </div>

        {locationNotice && (
          <p className="mt-2.5 text-xs font-medium text-[#52525B]">{locationNotice}</p>
        )}

        {/* Gliding category pills with playful dots */}
        <div
          className="mt-5 flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter trails by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
              selectedCategory === "All"
                ? "text-white"
                : "border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B]"
            )}
          >
            {selectedCategory === "All" && (
              <motion.span
                layoutId="explore-cat-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#09090B]"
              />
            )}
            <span className="relative z-10">All ({trails.length})</span>
          </button>

          {TRAIL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "text-white"
                    : "border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="explore-cat-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#09090B]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span className={cn("h-2 w-2 rounded-full", CATEGORY_DOTS[category])} />
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty state with adorable waving SunPinMascot */}
        {filteredTrails.length === 0 ? (
          <div className="mt-12 flex flex-col items-center rounded-3xl border border-[#E4E4E7] bg-[#FAFAFA] px-6 py-14 text-center">
            <SunPinMascot size={104} />
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#09090B]">
              No trails match that search
            </h2>
            <p className="mt-1.5 max-w-sm text-sm text-[#52525B]">
              Try clearing your filters, or be the first to record a story in this neighborhood.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="rounded-full border border-[#E4E4E7] bg-white px-5 py-2 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
              >
                Reset filters
              </button>
              <Link
                href="/create"
                className="rounded-full bg-[#09090B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#E14D2A]"
              >
                Create a trail
              </Link>
            </div>
          </div>
        ) : view === "map" ? (
          <div className="mt-7 grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
            <div className="space-y-4">
              <InteractiveMap
                markers={mapMarkers}
                selectedId={activeTrail?.id}
                onMarkerClick={(id) => setSelectedTrailId(id)}
                userLocation={userLocation}
                heightClassName="h-[420px] lg:h-[520px]"
              />

              {/* Spotlight active trail bar under the map */}
              {activeTrail && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrail.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-3 rounded-2xl border border-[#E4E4E7] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={activeTrail.coverImageUrl}
                        alt={activeTrail.coverAlt}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                          {activeTrail.locationName} · {activeTrail.checkpointCount} stops
                        </p>
                        <h3 className="truncate text-base font-semibold text-[#09090B]">
                          {activeTrail.title}
                        </h3>
                        <AudioOriginBadge origin={activeTrail.audioOrigin} compact className="mt-1" />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {activeTrail.checkpoints[0]?.audioUrl && (
                        <button
                          type="button"
                          onClick={() => toggleQuickPlay(activeTrail)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                            playingTrailId === activeTrail.id
                              ? "bg-[#09090B] text-white"
                              : "bg-[#4ADE80] text-[#052E16] hover:bg-[#22C55E]"
                          )}
                        >
                          {playingTrailId === activeTrail.id ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                          {playingTrailId === activeTrail.id ? "Pause" : "Listen"}
                        </button>
                      )}
                      <Link
                        href={`/trails/${activeTrail.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#09090B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E14D2A] transition-colors"
                      >
                        Open
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}

              <SafetyNote compact />
            </div>

            {/* Interactive scrollable card rail */}
            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                {filteredTrails.length} {filteredTrails.length === 1 ? "trail" : "trails"} ready
              </p>
              <div className="space-y-3 max-h-[610px] overflow-y-auto pr-1">
                {filteredTrails.map((trail, idx) => {
                  const selected = trail.id === activeTrail?.id;
                  const playing = playingTrailId === trail.id;
                  const dist = userLocation
                    ? haversineDistanceMeters(userLocation, {
                        lat: trail.centerLat,
                        lng: trail.centerLng,
                      })
                    : null;

                  return (
                    <motion.div
                      key={trail.id}
                      layout
                      whileHover={{ y: -2 }}
                      onClick={() => setSelectedTrailId(trail.id)}
                      className={cn(
                        "cursor-pointer rounded-2xl border p-3 transition-all",
                        selected
                          ? "border-[#09090B] bg-white shadow-[0_14px_30px_-18px_rgba(9,9,11,0.22)]"
                          : "border-[#E4E4E7] bg-[#FAFAFA] hover:bg-white"
                      )}
                    >
                      <div className="flex gap-3.5">
                        <img
                          src={trail.coverImageUrl}
                          alt={trail.coverAlt}
                          className="h-24 w-24 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#52525B]">
                                <span className={cn("h-2 w-2 rounded-full", CATEGORY_DOTS[trail.category])} />
                                #{idx + 1} · {trail.category}
                              </span>
                              {dist !== null && (
                                <span className="font-mono text-[10px] text-[#71717A]">
                                  {formatDistance(dist)}
                                </span>
                              )}
                            </div>
                            <h3 className="mt-1 truncate text-[16px] font-semibold text-[#09090B]">
                              {trail.title}
                            </h3>
                            <p className="truncate text-xs text-[#71717A]">
                              {trail.locationName} · {trail.checkpointCount} stops ·{" "}
                              {formatDurationMinutes(trail.estimatedMinutes)}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleQuickPlay(trail);
                              }}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors",
                                playing
                                  ? "bg-[#09090B] text-white"
                                  : "bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]"
                              )}
                            >
                              {playing ? (
                                <Pause className="h-3 w-3 fill-current" />
                              ) : (
                                <Play className="h-3 w-3 fill-current" />
                              )}
                              {playing ? "Playing" : "Preview"}
                            </button>

                            <Link
                              href={`/trails/${trail.slug}`}
                              onClick={(e) => e.stopPropagation()}
                              className="text-xs font-semibold text-[#09090B] underline underline-offset-2 hover:text-[#E14D2A]"
                            >
                              Open trail
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredTrails.map((trail) => (
                <motion.div
                  key={trail.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                >
                  <TrailCard trail={trail} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </MotionConfig>
  );
}
