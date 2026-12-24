"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Compass,
  FileText,
  Headphones,
  MapPin,
  Mic,
  ShieldCheck,
  Shuffle,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import type { TrailCategory, TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";
import { AudioStoryPlayer } from "./SampleStoryPlayer";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { SafetyNote } from "./SafetyNote";

const MARQUEE_LOCATIONS = [
  "Alfama, Lisbon",
  "Higashiyama, Kyoto",
  "Lands End, San Francisco",
  "Old Medina, Marrakech",
  "Bryggen Wharf, Bergen",
  "El Retiro Park, Madrid",
];

export function LandingPageClient({
  trails,
  usingDemoPreview,
}: {
  trails: TrailDetailDTO[];
  usingDemoPreview: boolean;
}) {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [activeMapTrailId, setActiveMapTrailId] = useState<string>(
    trails[0]?.id ?? ""
  );
  const [selectedCategory, setSelectedCategory] = useState<TrailCategory | "All">("All");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const activeHeroTrail = trails[activeHeroIdx] ?? trails[0];
  const activeHeroCheckpoint = activeHeroTrail?.checkpoints[0];

  const availableCategories = useMemo(() => {
    const set = new Set<TrailCategory>();
    trails.forEach((t) => set.add(t.category));
    return Array.from(set);
  }, [trails]);

  const filteredTrails = useMemo(() => {
    if (selectedCategory === "All") return trails;
    return trails.filter((t) => t.category === selectedCategory);
  }, [trails, selectedCategory]);

  const activeMapTrail =
    trails.find((t) => t.id === activeMapTrailId) ?? trails[0];

  const mapMarkers: MapMarkerItem[] = useMemo(
    () =>
      trails.map((trail, idx) => ({
        id: trail.id,
        lat: trail.centerLat,
        lng: trail.centerLng,
        label: trail.title,
        sublabel: `${trail.locationName} · ${trail.checkpointCount} stops`,
        order: idx + 1,
        color: trail.id === activeMapTrail?.id ? "coral" : "forest",
        active: trail.id === activeMapTrail?.id,
        href: `/trails/${trail.slug}`,
      })),
    [trails, activeMapTrail?.id]
  );

  const handleShuffle = () => {
    if (trails.length < 2) return;
    let next = activeHeroIdx;
    while (next === activeHeroIdx) {
      next = Math.floor(Math.random() * trails.length);
    }
    setActiveHeroIdx(next);
    setActiveMapTrailId(trails[next].id);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Crisp scroll progress hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-[#E14D2A]"
        aria-hidden="true"
      />

      <main className="bg-white text-[#09090B] overflow-x-clip">
        {/* HERO — Pure white, airy landings.dev / editorial gallery composition */}
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-1 text-xs font-medium text-[#52525B]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E14D2A]" />
              <span>{trails.length} interactive audio trails · Open atlas</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[clamp(2.8rem,6.8vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#09090B]"
            >
              Every place has a story.{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em] text-[#09090B]">
                Find yours.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#52525B]"
            >
              Discover the voices, memories, and little discoveries hidden in the places around you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/explore"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(9,9,11,0.45)] transition-colors hover:bg-[#27272A]"
                >
                  Explore stories
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-5 py-3 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#FAFAFA] hover:border-[#D4D4D8]"
                >
                  <Mic className="h-4 w-4 text-[#E14D2A]" aria-hidden="true" />
                  Create a trail
                </Link>
              </motion.div>

              <motion.button
                type="button"
                onClick={handleShuffle}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3 text-xs font-medium text-[#52525B] transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Shuffle
              </motion.button>
            </motion.div>
          </div>

          {/* Interactive full-width showcase frame */}
          {activeHeroTrail && activeHeroCheckpoint && (
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 overflow-hidden rounded-[24px] border border-[#E4E4E7] bg-white shadow-[0_30px_70px_-34px_rgba(9,9,11,0.2)]"
            >
              {/* Clean photo showcase with floating interactive player on desktop, stacked cleanly on mobile */}
              <div className="relative aspect-[16/10] sm:aspect-[16/8.2] w-full overflow-hidden bg-[#F4F4F5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeHeroTrail.id}
                    src={activeHeroTrail.coverImageUrl}
                    alt={activeHeroTrail.coverAlt}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 0.99 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                {/* Top clean metadata badges */}
                <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:left-6 sm:right-6 sm:top-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#09090B] backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-[#E14D2A]" aria-hidden="true" />
                    {activeHeroTrail.locationName}, {activeHeroTrail.country}
                  </span>
                  <Link
                    href={`/trails/${activeHeroTrail.slug}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#09090B]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-[#E14D2A]"
                  >
                    Open trail
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                {/* Bottom overlay: story title + desktop-only floating audio player */}
                <div className="absolute bottom-4 left-4 right-4 grid gap-4 sm:bottom-6 sm:left-6 sm:right-6 lg:grid-cols-[1fr_minmax(320px,430px)] lg:items-end">
                  <div className="min-w-0 text-white">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                      Stop 01 / 0{activeHeroTrail.checkpointCount} · {activeHeroTrail.category}
                    </p>
                    <h2 className="mt-1 text-xl sm:text-3xl font-semibold tracking-[-0.025em] leading-tight truncate">
                      {activeHeroTrail.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-white/80 line-clamp-1">
                      {activeHeroTrail.subtitle}
                    </p>
                  </div>

                  <div className="hidden min-w-0 w-full sm:block">
                    <AudioStoryPlayer
                      compact
                      title={activeHeroCheckpoint.title}
                      subtitle={`${activeHeroTrail.locationName}`}
                      audioUrl={activeHeroCheckpoint.audioUrl}
                      audioOrigin={activeHeroCheckpoint.audioOrigin}
                      narrationScript={activeHeroCheckpoint.narrationScript}
                      durationSeconds={activeHeroCheckpoint.audioDurationSeconds}
                      className="border-white/25 bg-white/95 backdrop-blur-md"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile-only stacked player below the photo so the artwork breathes */}
              <div className="border-t border-[#E4E4E7] bg-white p-3.5 sm:hidden">
                <AudioStoryPlayer
                  compact
                  title={activeHeroCheckpoint.title}
                  subtitle={`${activeHeroTrail.locationName}`}
                  audioUrl={activeHeroCheckpoint.audioUrl}
                  audioOrigin={activeHeroCheckpoint.audioOrigin}
                  narrationScript={activeHeroCheckpoint.narrationScript}
                  durationSeconds={activeHeroCheckpoint.audioDurationSeconds}
                  className="border-[#E4E4E7] shadow-none"
                />
              </div>

              {/* Clean bottom destination switcher bar with gliding layoutId highlight */}
              <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2.5 sm:px-4">
                {trails.map((trail, idx) => {
                  const selected = idx === activeHeroIdx;
                  return (
                    <button
                      key={trail.id}
                      type="button"
                      onClick={() => setActiveHeroIdx(idx)}
                      className={cn(
                        "relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                        selected ? "text-white" : "text-[#52525B] hover:text-[#09090B]"
                      )}
                      aria-pressed={selected}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-destination-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#09090B]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span className="font-mono text-[10px] opacity-65">0{idx + 1}</span>
                        {trail.locationName.split(",")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </section>

        {/* SUBTLE MONOCHROME DESTINATION MARQUEE */}
        <section
          aria-label="Preview trail destinations"
          className="overflow-hidden border-y border-[#E4E4E7] bg-[#FAFAFA] py-3.5"
        >
          <div className="marquee-track flex items-center gap-10 text-[#71717A]">
            {[...MARQUEE_LOCATIONS, ...MARQUEE_LOCATIONS, ...MARQUEE_LOCATIONS].map(
              (place, idx) => (
                <span
                  key={`${place}-${idx}`}
                  className="inline-flex items-center gap-10 whitespace-nowrap text-xs font-medium uppercase tracking-[0.14em]"
                >
                  <span>{place}</span>
                  <span className="h-1 w-1 rounded-full bg-[#D4D4D8]" aria-hidden="true" />
                </span>
              )
            )}
          </div>
        </section>

        {/* HOW IT WORKS — Clean editorial 3-column index on pure white */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:items-start">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                How it works
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#09090B]">
                Designed for listening,{" "}
                <span className="font-serif italic font-normal">not scrolling.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                No forced auto-play, no invasive background tracking, and no account needed to explore every sample route.
              </p>
            </div>

            <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
              {[
                {
                  num: "01",
                  icon: Compass,
                  title: "Discover a trail",
                  body: "Browse on the interactive map, filter by mood, or sort by one-time distance from your browser location.",
                },
                {
                  num: "02",
                  icon: Headphones,
                  title: "Listen and unlock",
                  body: "Press play manually at each public checkpoint, read synced transcripts, and try optional observation prompts.",
                },
                {
                  num: "03",
                  icon: Mic,
                  title: "Record and share",
                  body: "Drop pins on the map, capture audio in your browser or upload clips, store via Convex, and transcribe with AssemblyAI.",
                },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="group grid gap-4 py-6 sm:grid-cols-[48px_1fr_32px] sm:items-center transition-colors"
                  >
                    <span className="font-mono text-xs text-[#A1A1AA]">{step.num}</span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#09090B] group-hover:text-[#E14D2A] transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                        {step.body}
                      </p>
                    </div>
                    <Icon
                      className="hidden h-5 w-5 text-[#A1A1AA] transition-colors group-hover:text-[#09090B] sm:block"
                      aria-hidden="true"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURED TRAILS GALLERY — Crisp #FAFAFA band with gliding category pills */}
        <section className="border-y border-[#E4E4E7] bg-[#FAFAFA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                  Atlas index
                </p>
                <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#09090B]">
                  Featured audio trails
                </h2>
              </div>
              <Link
                href="/explore"
                className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-[#09090B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#09090B] sm:self-auto"
              >
                Open full explorer
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Gliding active category filter */}
            <div className="mt-8 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedCategory === "All"
                    ? "text-white"
                    : "border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B]"
                )}
              >
                {selectedCategory === "All" && (
                  <motion.span
                    layoutId="gallery-cat-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#09090B]"
                  />
                )}
                <span className="relative z-10">All ({trails.length})</span>
              </button>

              {availableCategories.map((cat) => {
                const selected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      selected
                        ? "text-white"
                        : "border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B]"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="gallery-cat-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#09090B]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {usingDemoPreview && (
              <p className="mt-4 text-xs text-[#71717A]">
                Previewing {trails.length} clearly labelled sample trails. Connect Convex to save and publish community trails live.
              </p>
            )}

            <motion.div
              layout
              className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredTrails.map((trail, idx) => (
                  <motion.div
                    key={trail.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(idx * 0.05, 0.25),
                    }}
                  >
                    <TrailCard trail={trail} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* INTERACTIVE WORLD MAP — Pure white architectural grid */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                Interactive map
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-[#09090B]">
                Explore every pin live
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#52525B]">
                Select a marker on the map or choose a city to preview its story and jump straight into playback.
              </p>

              <div className="mt-6">
                <InteractiveMap
                  markers={mapMarkers}
                  selectedId={activeMapTrail?.id}
                  onMarkerClick={(id) => setActiveMapTrailId(id)}
                  heightClassName="h-[380px] sm:h-[440px]"
                />
                <SafetyNote compact className="mt-3" />
              </div>
            </div>

            <div className="lg:pt-14 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {trails.map((trail, idx) => (
                  <button
                    key={trail.id}
                    type="button"
                    onClick={() => setActiveMapTrailId(trail.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      trail.id === activeMapTrail?.id
                        ? "border-[#09090B] bg-[#09090B] text-white"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#D4D4D8] hover:text-[#09090B]"
                    )}
                  >
                    {idx + 1}. {trail.locationName.split(",")[0]}
                  </button>
                ))}
              </div>

              {activeMapTrail && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMapTrail.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_14px_34px_-22px_rgba(9,9,11,0.18)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F4F5]">
                      <img
                        src={activeMapTrail.coverImageUrl}
                        alt={activeMapTrail.coverAlt}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3 top-3">
                        <AudioOriginBadge origin={activeMapTrail.audioOrigin} />
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                        {activeMapTrail.locationName} · {activeMapTrail.country}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#09090B]">
                        {activeMapTrail.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                        {activeMapTrail.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs text-[#71717A]">
                        <span className="font-medium text-[#09090B]">
                          {activeMapTrail.checkpointCount} checkpoints
                        </span>
                        <span>·</span>
                        <span>{formatDurationMinutes(activeMapTrail.estimatedMinutes)}</span>
                        <span>·</span>
                        <span>{activeMapTrail.difficulty}</span>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <Link
                          href={`/trails/${activeMapTrail.slug}/play`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-4 py-2 text-xs font-medium text-white hover:bg-[#E14D2A] transition-colors"
                        >
                          Start player
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/trails/${activeMapTrail.slug}`}
                          className="rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-medium text-[#09090B] hover:bg-[#FAFAFA] transition-colors"
                        >
                          View details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </section>

        {/* CREATOR STUDIO — Crisp high-contrast obsidian section */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[28px] bg-[#09090B] px-7 py-14 text-white sm:px-12 sm:py-16"
          >
            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Creator studio
                </p>
                <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                  Record the places people{" "}
                  <span className="font-serif italic font-normal text-[#E14D2A]">
                    walk right past.
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#A1A1AA]">
                  Drop map pins, capture audio in your browser or upload recordings, store assets in Convex File Storage, and generate synced captions with AssemblyAI.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/create"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#F4F4F5]"
                  >
                    Create a trail
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/explore"
                    className="rounded-full border border-[#27272A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#18181B]"
                  >
                    Browse examples
                  </Link>
                </div>
              </div>

              <div className="grid gap-px overflow-hidden rounded-2xl border border-[#27272A] bg-[#27272A] sm:grid-cols-2">
                {[
                  {
                    icon: Mic,
                    title: "Browser recording",
                    text: "Record, preview, re-take, or upload MP3, WAV, M4A, and WebM clips.",
                  },
                  {
                    icon: FileText,
                    title: "AssemblyAI captions",
                    text: "Server-side transcription with status tracking and one-click retry.",
                  },
                  {
                    icon: MapPin,
                    title: "Pin-by-pin builder",
                    text: "Place stops directly on the map, reorder flow, add mini challenges.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Honest labelling",
                    text: "Human recordings are always clearly distinct from sample previews.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="bg-[#09090B] p-5">
                      <Icon className="h-4 w-4 text-[#E14D2A]" aria-hidden="true" />
                      <h3 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>

        {/* HONESTY PRINCIPLES + FINAL CTA */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 border-y border-[#E4E4E7] py-10">
            <div className="flex flex-col gap-2">
              <AudioOriginBadge origin="human_recording" className="self-start" />
              <h3 className="mt-1 text-lg font-semibold tracking-[-0.015em] text-[#09090B]">
                Community recordings
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Audio recorded directly in the browser or uploaded by real contributors is stored in Convex and labelled as authentic human audio.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <AudioOriginBadge origin="sample_narration" className="self-start" />
              <h3 className="mt-1 text-lg font-semibold tracking-[-0.015em] text-[#09090B]">
                Sample narration previews
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Built-in demo trails use clearly disclosed browser-read preview narration so you can test the full experience without fake testimonials or stats.
              </p>
            </div>
          </div>

          <div className="pt-20 pb-6 text-center">
            <h2 className="mx-auto max-w-2xl text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#09090B]">
              Your next discovery is{" "}
              <span className="font-serif italic font-normal">closer than you think.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#52525B]">
              Listen to a sample trail right now, or map two spots in your own neighborhood.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E14D2A]"
              >
                Explore stories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/create"
                className="rounded-full border border-[#E4E4E7] bg-white px-7 py-3 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#FAFAFA]"
              >
                Create a trail
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
