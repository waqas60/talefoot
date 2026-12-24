"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Compass, List, Map as MapIcon, Navigation, Search, X } from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import { formatDistance, haversineDistanceMeters } from "@/lib/geo";
import { TRAIL_CATEGORIES, type TrailCategory, type TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { SafetyNote } from "./SafetyNote";
import { AudioOriginBadge } from "./AudioOriginBadge";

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

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      filteredTrails.map((trail, idx) => ({
        id: trail.id,
        lat: trail.centerLat,
        lng: trail.centerLng,
        label: trail.title,
        sublabel: `${trail.locationName} · ${trail.checkpointCount} stops`,
        order: idx + 1,
        color:
          trail.stickerColor === "pink"
            ? "pink"
            : trail.stickerColor === "lavender"
              ? "lavender"
              : trail.stickerColor === "butter"
                ? "butter"
                : trail.stickerColor === "forest"
                  ? "forest"
                  : "coral",
        active: trail.id === activeTrail?.id,
        href: `/trails/${trail.slug}`,
      })),
    [filteredTrails, activeTrail?.id]
  );

  const handleRequestLocation = () => {
    setLocationNotice(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationNotice("Geolocation isn't supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocationNotice("Sorting trails by approximate distance from your browser location (never stored or tracked).");
        setLocating(false);
      },
      (err) => {
        setLocationNotice(
          err.code === err.PERMISSION_DENIED
            ? "Location permission was declined. You can still browse and search every trail below."
            : "Could not read your location right now. Try searching by city instead."
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#09090B]">
            Discover
          </p>
          <h1 className="mt-1.5 font-sans font-semibold tracking-[-0.025em] text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-tight text-[#09090B]">
            Explore audio trails
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52525B]">
            Search by city, theme, or story mood. No account needed to browse, listen, and try sample challenges.
          </p>
        </div>

        {/* View switcher */}
        <div
          className="inline-flex self-start rounded-full border border-[#09090B]/15 bg-[#FFFFFF] p-1 shadow-sm sm:self-auto"
          role="group"
          aria-label="Toggle map or list view"
        >
          <button
            type="button"
            onClick={() => setView("map")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
              view === "map" ? "bg-[#09090B] text-[#FFFFFF]" : "text-[#52525B] hover:text-[#09090B]"
            )}
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Map
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
              view === "list" ? "bg-[#09090B] text-[#FFFFFF]" : "text-[#52525B] hover:text-[#09090B]"
            )}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            List
          </button>
        </div>
      </div>

      {usingDemoPreview && (
        <div className="mt-5 rounded-xl border border-[#D4D4D8]/35 bg-[#F4F4F5]/40 px-4 py-2.5 text-xs text-[#09090B]">
          Previewing Talefoot&apos;s three built-in sample trails (no Convex URL configured in this environment yet).
        </div>
      )}

      {/* Search + near me bar */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by trail name, city, or keyword..."
            aria-label="Search trails"
            className="w-full rounded-full border border-[#09090B]/18 bg-[#FFFFFF] py-2.5 pl-11 pr-10 text-sm text-[#09090B] placeholder:text-[#71717A] focus:border-[#09090B] focus:outline-none"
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
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#09090B]/30 bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#09090B] hover:bg-[#F0FDF4]/45 disabled:opacity-60 transition-colors"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
          {locating ? "Checking…" : userLocation ? "Update near me" : "Near me (one-time)"}
        </button>
      </div>

      {locationNotice && (
        <p className="mt-2.5 text-xs text-[#09090B]">{locationNotice}</p>
      )}

      {/* Category filters */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter trails by category">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
            selectedCategory === "All"
              ? "border-[#09090B] bg-[#09090B] text-[#FFFFFF]"
              : "border-[#09090B]/15 bg-[#FFFFFF] text-[#52525B] hover:bg-[#F4F4F5]"
          )}
        >
          All stories
        </button>
        {TRAIL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              selectedCategory === category
                ? "border-[#09090B] bg-[#09090B] text-[#FFFFFF]"
                : "border-[#09090B]/15 bg-[#FFFFFF] text-[#52525B] hover:bg-[#F4F4F5]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredTrails.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-solid border-[#09090B]/20 bg-[#FFFFFF] px-6 py-16 text-center">
          <Compass className="mx-auto h-9 w-9 text-[#71717A]" aria-hidden="true" />
          <h2 className="mt-4 font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
            No trails match that search yet
          </h2>
          <p className="mt-2 text-sm text-[#52525B]">
            Clear your filters to browse all trails, or create the first story for this spot.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="rounded-full border border-[#09090B]/20 px-5 py-2 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
            >
              Reset filters
            </button>
            <Link
              href="/create"
              className="rounded-full bg-[#E14D2A] px-5 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#C93D1D]"
            >
              Create a trail
            </Link>
          </div>
        </div>
      ) : view === "map" ? (
        <div className="mt-8 grid gap-7 lg:grid-cols-[1.25fr_0.9fr]">
          <div>
            <InteractiveMap
              markers={mapMarkers}
              selectedId={activeTrail?.id}
              onMarkerClick={(id) => setSelectedTrailId(id)}
              userLocation={userLocation}
              heightClassName="h-[440px] lg:h-[560px]"
            />
            <SafetyNote compact className="mt-3" />
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              {filteredTrails.length} {filteredTrails.length === 1 ? "trail" : "trails"} shown
            </p>
            <div className="space-y-3.5 max-h-[540px] overflow-y-auto pr-1">
              {filteredTrails.map((trail, idx) => {
                const selected = trail.id === activeTrail?.id;
                const dist = userLocation
                  ? haversineDistanceMeters(userLocation, {
                      lat: trail.centerLat,
                      lng: trail.centerLng,
                    })
                  : null;
                return (
                  <div
                    key={trail.id}
                    onClick={() => setSelectedTrailId(trail.id)}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-3.5 transition-all",
                      selected
                        ? "border-[#09090B] bg-[#FFFFFF] shadow-[0_12px_26px_-14px_rgba(32,40,32,0.28)]"
                        : "border-[#09090B]/14 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF]"
                    )}
                  >
                    <div className="flex gap-3.5">
                      <img
                        src={trail.coverImageUrl}
                        alt={trail.coverAlt}
                        className="h-24 w-24 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#09090B]">
                            #{idx + 1} · {trail.category}
                          </span>
                          {dist !== null && (
                            <span className="font-mono text-[10px] text-[#71717A]">
                              {formatDistance(dist)}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 font-sans font-semibold tracking-[-0.025em] text-lg font-semibold leading-snug text-[#09090B] truncate">
                          {trail.title}
                        </h3>
                        <p className="text-xs text-[#52525B] truncate">
                          {trail.locationName} · {trail.checkpointCount} stops ·{" "}
                          {formatDurationMinutes(trail.estimatedMinutes)}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          <AudioOriginBadge origin={trail.audioOrigin} compact />
                          <Link
                            href={`/trails/${trail.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs font-semibold text-[#09090B] underline underline-offset-2 hover:text-[#E14D2A]"
                          >
                            Open trail →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTrails.map((trail) => (
            <TrailCard key={trail.id} trail={trail} />
          ))}
        </div>
      )}
    </main>
  );
}
