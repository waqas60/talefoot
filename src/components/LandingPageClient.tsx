"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Headphones,
  MapPin,
  Mic,
  Sparkles,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import type { TrailDetailDTO } from "@/lib/types";
import {
  CompassSticker,
  LeafDoodle,
  PostageStamp,
  RouteSquiggle,
} from "./IllustratedStickers";
import { TrailCard } from "./TrailCard";
import { AudioStoryPlayer } from "./SampleStoryPlayer";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { SafetyNote } from "./SafetyNote";

const STICKER_POSITIONS = [
  "left-[6%] top-[10%] -rotate-3",
  "right-[6%] top-[28%] rotate-2",
  "right-[8%] bottom-[16%] -rotate-2 hidden sm:flex",
];

const STICKER_COLORS = {
  coral: "bg-[#EAC6BD] text-[#202820]",
  butter: "bg-[#E9D894] text-[#202820]",
  lavender: "bg-[#C9C1D9] text-[#202820]",
  pink: "bg-[#F3DDE0] text-[#202820]",
  forest: "bg-[#D2DEC8] text-[#202820]",
} as const;

export function LandingPageClient({
  trails,
  usingDemoPreview,
}: {
  trails: TrailDetailDTO[];
  usingDemoPreview: boolean;
}) {
  const [activeStickerIdx, setActiveStickerIdx] = useState(0);
  const [activeMapTrailId, setActiveMapTrailId] = useState<string>(
    trails[0]?.id ?? ""
  );

  const featuredTrails = trails.slice(0, 3);
  const activeHeroTrail = featuredTrails[activeStickerIdx] ?? featuredTrails[0];
  const activeHeroCheckpoint = activeHeroTrail?.checkpoints[0];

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
        active: trail.id === activeMapTrail?.id,
        href: `/trails/${trail.slug}`,
      })),
    [trails, activeMapTrail?.id]
  );

  return (
    <main className="overflow-x-clip">
      {/* HERO — Unmapped editorial typography + My Bali Map interactive stickers */}
      <section className="relative mx-auto max-w-6xl overflow-x-clip px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_1fr] lg:gap-10">
          {/* Editorial copy */}
          <div className="relative z-10 min-w-0 w-full">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <PostageStamp label="Field Notes" sublabel="Audio Atlas" tone="butter" className="-rotate-2" />
              <span className="rounded-full border border-[#202820]/14 bg-[#FAF7F0] px-3 py-1 text-xs font-medium text-[#435C46]">
                Place-based audio storytelling
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-6 font-serif text-[clamp(2.85rem,6.1vw,5.15rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#202820]"
            >
              Every place has a story.{" "}
              <span className="relative inline-block italic font-normal text-[#435C46]">
                Find yours.
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full text-[#D97F66]"
                  aria-hidden="true"
                >
                  <path
                    d="M3 12C68 3 162 4 257 11"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[#434E41]"
            >
              Discover the voices, memories, and little discoveries hidden in the places around you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/explore"
                className="group inline-flex items-center gap-2 rounded-full bg-[#202820] px-6 py-3.5 text-sm font-semibold text-[#FAF7F0] shadow-[0_10px_24px_-10px_rgba(32,40,32,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#435C46]"
              >
                Explore stories
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full border border-[#202820]/25 bg-[#FAF7F0] px-6 py-3.5 text-sm font-semibold text-[#202820] transition-all hover:-translate-y-0.5 hover:bg-[#EDE7D9]"
              >
                <Mic className="h-4 w-4 text-[#D97F66]" aria-hidden="true" />
                Create a trail
              </Link>
            </motion.div>

            {/* Live interactive audio story preview tied to hero stickers */}
            {activeHeroTrail && activeHeroCheckpoint && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25 }}
                className="mt-8 max-w-lg"
              >
                <div className="mb-2 flex items-center justify-between text-xs text-[#525D50]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97F66]" aria-hidden="true" />
                    Tap any map sticker to switch the preview story
                  </span>
                  <Link
                    href={`/trails/${activeHeroTrail.slug}`}
                    className="font-semibold text-[#435C46] underline underline-offset-4 hover:text-[#D97F66]"
                  >
                    Open trail
                  </Link>
                </div>
                <AudioStoryPlayer
                  compact
                  title={activeHeroCheckpoint.title}
                  subtitle={`${activeHeroTrail.title} · ${activeHeroTrail.locationName}`}
                  audioUrl={activeHeroCheckpoint.audioUrl}
                  audioOrigin={activeHeroCheckpoint.audioOrigin}
                  narrationScript={activeHeroCheckpoint.narrationScript}
                  durationSeconds={activeHeroCheckpoint.audioDurationSeconds}
                />
              </motion.div>
            )}
          </div>

          {/* Layered photographic journal + interactive illustrated map stickers */}
          <div className="relative min-w-0 w-full">
            {/* Soft background scrapbook card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full rounded-[28px] border border-dashed border-[#435C46]/30 bg-[#EDE7D9]/75 sm:block rotate-2"
            />

            <div className="relative overflow-hidden rounded-[26px] border-2 border-[#FAF7F0] bg-[#FAF7F0] p-2.5 shadow-[0_24px_60px_-24px_rgba(32,40,32,0.34)]">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-[20px]">
                <img
                  src="/images/hero-trail.jpg"
                  alt="Sunlit hillside cobblestone lane descending toward terracotta rooftops and sea mist at golden hour"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202820]/55 via-[#202820]/10 to-transparent" />

                {/* Hand-drawn SVG dashed route connecting stickers */}
                <svg
                  viewBox="0 0 400 320"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M72 58 C 180 42, 260 88, 326 112 C 350 156, 332 204, 306 232"
                    stroke="#FAF7F0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="3 9"
                    opacity="0.92"
                  />
                </svg>

                {/* Clickable interactive story stickers */}
                {featuredTrails.map((trail, idx) => {
                  const selected = idx === activeStickerIdx;
                  return (
                    <button
                      key={trail.id}
                      type="button"
                      onClick={() => setActiveStickerIdx(idx)}
                      className={cn(
                        "sticker-badge absolute z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#202820]",
                        STICKER_POSITIONS[idx] ?? STICKER_POSITIONS[0],
                        STICKER_COLORS[trail.stickerColor],
                        selected
                          ? "scale-105 ring-2 ring-[#202820] shadow-xl"
                          : "opacity-92 hover:scale-105 hover:opacity-100"
                      )}
                      aria-pressed={selected}
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold",
                          selected ? "bg-[#202820] text-[#FAF7F0]" : "bg-[#FAF7F0] text-[#202820]"
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-tight">
                        <span className="block text-xs font-bold whitespace-nowrap">
                          {trail.locationName.split(",")[0]}
                        </span>
                        <span className="block text-[10px] opacity-75">
                          {trail.checkpointCount} stops
                        </span>
                      </span>
                    </button>
                  );
                })}

                {/* Active mini postcard inside hero photo */}
                {activeHeroTrail && (
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#202820]/10 bg-[#FAF7F0]/94 p-3 backdrop-blur-md shadow-lg sm:left-4 sm:right-auto sm:max-w-[270px]">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D97F66]" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#435C46] truncate">
                        {activeHeroTrail.locationName}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-sm font-semibold leading-snug text-[#202820]">
                      {activeHeroTrail.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#525D50] line-clamp-2">
                      {activeHeroTrail.subtitle}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Compass sticker overlapping corner */}
            <CompassSticker className="pointer-events-none absolute -bottom-7 -right-4 hidden sm:block rotate-6 drop-shadow-md" />
          </div>
        </div>
      </section>

      {/* EXPLORE — Travel postcard trail cards */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
              Explore trails
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-tight text-[#202820]">
              Postcards waiting to be heard
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#525D50]">
              Each trail gathers short, place-specific audio notes into an unhurried walk. Browse freely with no account required.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#202820]/20 bg-[#FAF7F0] px-5 py-2.5 text-sm font-semibold text-[#202820] hover:bg-[#EDE7D9] transition-colors sm:self-auto"
          >
            See all on map
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {usingDemoPreview && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8A24A]/35 bg-[#E9D894]/45 px-3.5 py-1.5 text-xs text-[#202820]">
            Showing clearly labelled sample preview trails. Connect Convex to store and publish community trails live.
          </p>
        )}

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredTrails.map((trail, idx) => (
            <TrailCard
              key={trail.id}
              trail={trail}
              tilt={idx === 0 ? "left" : idx === 2 ? "right" : "none"}
            />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS — 3 illustrated stops linked by a dashed route */}
      <section className="relative border-y border-[#202820]/10 bg-[#EDE7D9]/70 py-18 sm:py-22">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
              How Talefoot works
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#202820]">
              Built for wandering slowly, not staring at a screen
            </h2>
            <RouteSquiggle className="mx-auto mt-5" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Discover a trail",
                body: "Search by city, theme, or nearby location when you choose to share it. Open postcard previews and check story origin badges before you head out.",
                icon: Compass,
                tone: "bg-[#E9D894]",
              },
              {
                step: "02",
                title: "Listen and explore",
                body: "Pause at each public checkpoint, press play when ready, follow the transcript, and try an optional observation prompt inspired by the spot.",
                icon: Headphones,
                tone: "bg-[#EAC6BD]",
              },
              {
                step: "03",
                title: "Create and share",
                body: "Drop pins on the map, record straight from your browser or upload audio, generate synced transcripts with AssemblyAI, and publish for others.",
                icon: Mic,
                tone: "bg-[#C9C1D9]",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={cn(
                    "relative rounded-2xl border border-[#202820]/14 bg-[#FAF7F0] p-6 shadow-[0_12px_28px_-16px_rgba(32,40,32,0.18)]",
                    idx === 1 && "md:translate-y-4"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl border border-[#202820]/12",
                        item.tone
                      )}
                    >
                      <Icon className="h-5 w-5 text-[#202820]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#6F786C]">
                      STOP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#202820]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525D50]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MAP SECTION */}
      <section className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-22">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
              Interactive atlas
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-tight text-[#202820]">
              Explore stories directly on the map
            </h2>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#525D50]">
              Tap any numbered pin to inspect its story card and jump straight into the listening player.
            </p>

            <div className="mt-6">
              <InteractiveMap
                markers={mapMarkers}
                selectedId={activeMapTrail?.id}
                onMarkerClick={(id) => setActiveMapTrailId(id)}
                heightClassName="h-[380px] sm:h-[430px]"
              />
              <SafetyNote compact className="mt-3" />
            </div>
          </div>

          <div className="lg:pt-16 space-y-4">
            {/* Trail selector chips */}
            <div className="flex flex-wrap gap-2">
              {trails.map((trail, idx) => (
                <button
                  key={trail.id}
                  type="button"
                  onClick={() => setActiveMapTrailId(trail.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    trail.id === activeMapTrail?.id
                      ? "border-[#202820] bg-[#202820] text-[#FAF7F0]"
                      : "border-[#202820]/18 bg-[#FAF7F0] text-[#3E493C] hover:bg-[#EDE7D9]"
                  )}
                >
                  {idx + 1}. {trail.locationName.split(",")[0]}
                </button>
              ))}
            </div>

            {activeMapTrail && (
              <div className="postcard overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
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
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#435C46]">
                    {activeMapTrail.locationName} · {activeMapTrail.country}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#202820]">
                    {activeMapTrail.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525D50]">
                    {activeMapTrail.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#525D50]">
                    <span className="font-medium text-[#202820]">
                      {activeMapTrail.checkpointCount} checkpoints
                    </span>
                    <span>·</span>
                    <span>{formatDurationMinutes(activeMapTrail.estimatedMinutes)}</span>
                    <span>·</span>
                    <span>{activeMapTrail.difficulty}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      href={`/trails/${activeMapTrail.slug}/play`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#D97F66] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#b95f47] transition-colors"
                    >
                      Start trail player
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/trails/${activeMapTrail.slug}`}
                      className="rounded-full border border-[#202820]/20 bg-[#F5F1E8] px-4 py-2 text-xs font-semibold text-[#202820] hover:bg-[#EDE7D9] transition-colors"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CREATOR SECTION — Deep forest editorial contrast */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[30px] bg-[#435C46] px-7 py-14 text-[#FAF7F0] sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#E9D894]/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-10 h-60 w-60 rounded-full bg-[#D97F66]/18 blur-2xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <PostageStamp label="Open Creator Studio" tone="butter" className="-rotate-1" />
              <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-tight">
                Know a corner everyone walks right past? Record it.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E9E4D8]">
                Anyone can build a trail in a few minutes. Drop pins on the interactive map, record directly with your microphone or upload audio files, store them securely with Convex File Storage, and transcribe captions automatically via AssemblyAI.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E9D894] px-6 py-3 text-sm font-semibold text-[#202820] hover:bg-[#f2e4a7] transition-colors"
                >
                  Build a trail
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/explore"
                  className="rounded-full border border-[#FAF7F0]/35 px-6 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#FAF7F0]/10 transition-colors"
                >
                  Explore examples first
                </Link>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {[
                {
                  icon: Mic,
                  title: "Browser recording",
                  text: "Record, preview, re-take, or upload MP3, WAV, M4A, and WebM clips.",
                },
                {
                  icon: FileText,
                  title: "Synced transcripts",
                  text: "Server-side AssemblyAI transcription tracks waiting, processing, and retry.",
                },
                {
                  icon: MapPin,
                  title: "Pin-by-pin builder",
                  text: "Click the map to place stops, reorder sequence, and attach mini challenges.",
                },
                {
                  icon: ShieldCheck,
                  title: "Trust by default",
                  text: "Real community audio stays clearly labelled apart from sample previews.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#FAF7F0]/18 bg-[#2F4331]/75 p-4"
                  >
                    <Icon className="h-5 w-5 text-[#E9D894]" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-[#FAF7F0]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D8D3C6]">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY & HONESTY SECTION */}
      <section className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-22">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:items-center">
          <div>
            <LeafDoodle className="mb-3" />
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
              Community principles
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-tight text-[#202820]">
              Real voices deserve honest labels
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525D50]">
              Talefoot is launching fresh with three clearly labelled editorial sample trails so you can test the full listening, challenge, and map experience immediately — without fabricated reviews, fake user counts, or invented testimonials.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#202820]/14 bg-[#FAF7F0] p-5">
              <AudioOriginBadge origin="human_recording" />
              <p className="mt-3 font-serif text-lg font-semibold text-[#202820]">
                Community recordings
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525D50]">
                Voices captured by real contributors through browser recording or uploaded audio files are stored in Convex and marked as authentic contributions.
              </p>
            </div>
            <div className="rounded-2xl border border-[#202820]/14 bg-[#FAF7F0] p-5">
              <AudioOriginBadge origin="sample_narration" />
              <p className="mt-3 font-serif text-lg font-semibold text-[#202820]">
                Sample narration previews
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525D50]">
                Demo trails use clearly disclosed browser-read preview audio so anyone can experience a full route before recording their own neighborhood story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-4xl px-5 pb-10 pt-4 text-center sm:px-8">
        <PostageStamp label="Ready when you are" tone="pink" className="rotate-1" />
        <h2 className="mt-5 font-serif text-[clamp(2.25rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-tight text-[#202820]">
          Your next discovery is closer than you think.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#525D50]">
          Pick a trail to preview right now, or map three corners of your own neighborhood and leave a story behind.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-[#D97F66] px-7 py-3.5 text-sm font-semibold text-[#FAF7F0] shadow-md hover:bg-[#b95f47] transition-colors"
          >
            Explore stories
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/create"
            className="rounded-full border border-[#202820]/22 bg-[#FAF7F0] px-7 py-3.5 text-sm font-semibold text-[#202820] hover:bg-[#EDE7D9] transition-colors"
          >
            Create a trail
          </Link>
        </div>
      </section>
    </main>
  );
}
