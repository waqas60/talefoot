"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Compass,
  Headphones,
  MapPin,
  Mic,
  Sparkles,
  FileText,
  ShieldCheck,
  Shuffle,
  Volume2,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import type { TrailCategory, TrailDetailDTO } from "@/lib/types";
import {
  CompassSticker,
  LeafDoodle,
  PostageStamp,
} from "./IllustratedStickers";
import { TrailCard } from "./TrailCard";
import { AudioStoryPlayer } from "./SampleStoryPlayer";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { SafetyNote } from "./SafetyNote";

const STICKER_POSITIONS = [
  "left-[6%] top-[10%]",
  "right-[6%] top-[28%]",
  "right-[8%] bottom-[16%] hidden sm:flex",
];

const STICKER_ROTATIONS = [-4, 3, -3];

const STICKER_COLORS = {
  coral: "bg-[#EAC6BD] text-[#202820]",
  butter: "bg-[#E9D894] text-[#202820]",
  lavender: "bg-[#C9C1D9] text-[#202820]",
  pink: "bg-[#F3DDE0] text-[#202820]",
  forest: "bg-[#D2DEC8] text-[#202820]",
} as const;

const MARQUEE_ITEMS = [
  { label: "Alfama, Lisbon", glyph: "✦" },
  { label: "Higashiyama, Kyoto", glyph: "◉" },
  { label: "Lands End, San Francisco", glyph: "✿" },
  { label: "Old Medina, Marrakech", glyph: "❋" },
  { label: "Bryggen Wharf, Bergen", glyph: "◈" },
  { label: "El Retiro Park, Madrid", glyph: "◎" },
  { label: "Hidden places", glyph: "✦" },
  { label: "Local stories", glyph: "◉" },
  { label: "Food & culture", glyph: "❋" },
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

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const backCardY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const backCardRotate = useTransform(scrollYProgress, [0, 1], [2, 6]);
  const compassY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const stickerTrails = trails.slice(0, 3);
  const activeHeroTrail = trails[activeHeroIdx] ?? trails[0];
  const activeHeroCheckpoint = activeHeroTrail?.checkpoints[0];

  const availableCategories = useMemo(() => {
    const set = new Set<TrailCategory>();
    trails.forEach((t) => set.add(t.category));
    return Array.from(set);
  }, [trails]);

  const filteredPostcards = useMemo(() => {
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

  const handleSurpriseMe = () => {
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
      <main className="overflow-x-clip">
        {/* HERO — Bold editorial typography + animated interactive sticker collage */}
        <section
          ref={heroSectionRef}
          className="relative mx-auto max-w-6xl overflow-x-clip px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24"
        >
          {/* Ambient soft pastel color orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#E9D894]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-[#EAC6BD]/38 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#C9C1D9]/32 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.06fr_1fr] lg:gap-10">
            {/* Editorial copy column */}
            <div className="relative z-10 min-w-0 w-full">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <motion.div
                  whileHover={{ rotate: 2, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                >
                  <PostageStamp
                    label="Field Notes"
                    sublabel="Audio Atlas"
                    tone="butter"
                    className="-rotate-2 cursor-default"
                  />
                </motion.div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#202820]/14 bg-[#FAF7F0] px-3.5 py-1 text-xs font-semibold text-[#435C46] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#D97F66] animate-pulse" />
                  {trails.length} sample trails ready to play
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-serif text-[clamp(2.9rem,6.3vw,5.3rem)] font-semibold leading-[0.96] tracking-[-0.028em] text-[#202820]"
              >
                Every place has a story.{" "}
                <span className="relative inline-block italic font-normal text-[#435C46]">
                  Find yours.
                  <svg
                    viewBox="0 0 260 20"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full text-[#D97F66]"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M3 13C66 2 162 5 257 12"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="mt-6 max-w-lg text-lg leading-relaxed text-[#434E41]"
              >
                Discover the voices, memories, and little discoveries hidden in the places around you.
              </motion.p>

              {/* CTAs + fun Surprise Me shuffle */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/explore"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#202820] px-6 py-3.5 text-sm font-semibold text-[#FAF7F0] shadow-[0_12px_28px_-10px_rgba(32,40,32,0.52)] transition-colors hover:bg-[#435C46]"
                  >
                    Explore stories
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/create"
                    className="inline-flex items-center gap-2 rounded-full border border-[#202820]/25 bg-[#FAF7F0] px-5 py-3.5 text-sm font-semibold text-[#202820] shadow-sm transition-colors hover:bg-[#EDE7D9]"
                  >
                    <Mic className="h-4 w-4 text-[#D97F66]" aria-hidden="true" />
                    Create a trail
                  </Link>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={handleSurpriseMe}
                  whileHover={{ rotate: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.95, rotate: 6 }}
                  transition={{ type: "spring", stiffness: 360, damping: 16 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B8A24A]/50 bg-[#E9D894] px-4 py-3 text-xs font-bold text-[#202820] shadow-sm hover:bg-[#f2e4a7]"
                  title="Pick a random sample trail to preview"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Surprise me
                </motion.button>
              </motion.div>

              {/* Live interactive audio story preview synced to hero stickers */}
              {activeHeroTrail && activeHeroCheckpoint && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.28 }}
                  className="mt-8 max-w-lg"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#525D50]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Volume2 className="h-3.5 w-3.5 text-[#D97F66]" aria-hidden="true" />
                      Now previewing · tap stickers or shuffle to switch
                    </span>
                    <Link
                      href={`/trails/${activeHeroTrail.slug}`}
                      className="shrink-0 font-semibold text-[#435C46] underline underline-offset-4 hover:text-[#D97F66]"
                    >
                      Open trail
                    </Link>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroTrail.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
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
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            {/* Layered photographic journal + animated interactive map stickers */}
            <div className="relative min-w-0 w-full">
              {/* Handwritten annotation pointing to the sticker map */}
              <motion.p
                initial={{ opacity: 0, rotate: -6, y: 6 }}
                animate={{ opacity: 1, rotate: -8, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                style={{ fontFamily: "var(--font-hand)" }}
                className="pointer-events-none absolute -top-8 left-4 z-20 hidden text-2xl font-semibold text-[#D97F66] sm:block"
              >
                tap a pin to listen! ⤵
              </motion.p>

              {/* Scroll-linked tilted scrapbook backing card */}
              <motion.div
                aria-hidden="true"
                style={{ y: backCardY, rotate: backCardRotate }}
                className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full rounded-[28px] border border-dashed border-[#435C46]/35 bg-[#E9D894]/45 sm:block"
              />

              {/* Main polaroid journal frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[26px] border-2 border-[#FAF7F0] bg-[#FAF7F0] p-2.5 shadow-[0_26px_65px_-22px_rgba(32,40,32,0.36)]"
              >
                <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-[20px]">
                  <img
                    src="/images/hero-trail.jpg"
                    alt="Sunlit hillside cobblestone lane descending toward terracotta rooftops and sea mist at golden hour"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202820]/60 via-[#202820]/10 to-transparent" />

                  {/* Animated hand-drawn dashed route */}
                  <svg
                    viewBox="0 0 400 320"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M72 58 C 180 42, 260 88, 326 112 C 350 156, 332 204, 306 232"
                      stroke="#FAF7F0"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="4 9"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.92 }}
                      transition={{ duration: 1.5, delay: 0.35, ease: "easeInOut" }}
                    />
                  </svg>

                  {/* Spring-animated floating interactive story stickers */}
                  {stickerTrails.map((trail, idx) => {
                    const selected = trail.id === activeHeroTrail?.id;
                    const rot = STICKER_ROTATIONS[idx] ?? 0;
                    return (
                      <motion.button
                        key={trail.id}
                        type="button"
                        onClick={() => setActiveHeroIdx(idx)}
                        initial={{ opacity: 0, scale: 0.6, rotate: rot * 2 }}
                        animate={{
                          opacity: 1,
                          scale: selected ? 1.07 : 1,
                          rotate: rot,
                        }}
                        whileHover={{ scale: 1.12, rotate: 0, y: -4 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 18,
                          delay: 0.25 + idx * 0.12,
                        }}
                        className={cn(
                          "sticker-badge absolute z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#202820]",
                          STICKER_POSITIONS[idx] ?? STICKER_POSITIONS[0],
                          STICKER_COLORS[trail.stickerColor],
                          selected ? "ring-2 ring-[#202820] shadow-xl" : "opacity-95"
                        )}
                        aria-pressed={selected}
                      >
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold",
                            selected
                              ? "bg-[#202820] text-[#FAF7F0]"
                              : "bg-[#FAF7F0] text-[#202820]"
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
                      </motion.button>
                    );
                  })}

                  {/* Active mini postcard inside hero photo */}
                  {activeHeroTrail && (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeHeroTrail.id}
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.26 }}
                        className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#202820]/10 bg-[#FAF7F0]/95 p-3 backdrop-blur-md shadow-xl sm:left-4 sm:right-auto sm:max-w-[270px]"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-[#D97F66]"
                            aria-hidden="true"
                          />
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
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              </motion.div>

              {/* Scroll-parallax slowly spinning compass sticker */}
              <motion.div
                style={{ y: compassY }}
                className="pointer-events-none absolute -bottom-7 -right-4 hidden sm:block drop-shadow-lg"
              >
                <CompassSticker className="spin-slow" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* MARQUEE RIBBON — Playful warm butter-yellow ticker */}
        <section
          aria-label="Featured trail locations and categories"
          className="relative overflow-hidden border-y border-[#202820]/14 bg-[#E9D894] py-3.5 text-[#202820]"
        >
          <div className="marquee-track flex items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-3 whitespace-nowrap font-serif text-lg font-medium tracking-tight"
              >
                <span className="text-[#D97F66]" aria-hidden="true">
                  {item.glyph}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </section>

        {/* EXPLORE — Interactive category-filtered travel postcard gallery */}
        <section className="relative bg-[#F5F1E8] py-18 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p
                  style={{ fontFamily: "var(--font-hand)" }}
                  className="text-2xl font-semibold text-[#D97F66]"
                >
                  Fresh from the atlas
                </p>
                <h2 className="mt-0.5 font-serif text-[clamp(2.1rem,4.3vw,3.35rem)] font-semibold leading-[1.06] tracking-tight text-[#202820]">
                  Postcards waiting to be heard
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#525D50]">
                  Every card opens an interactive route with audio preview, transcripts, and small discovery challenges. Browse with zero account required.
                </p>
              </div>
              <Link
                href="/explore"
                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#435C46] px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] shadow-sm hover:bg-[#2f4331] transition-colors sm:self-auto"
              >
                See all on map
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {/* Quick interactive category pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all",
                  selectedCategory === "All"
                    ? "border-[#202820] bg-[#202820] text-[#FAF7F0] shadow-sm scale-[1.02]"
                    : "border-[#202820]/18 bg-[#FAF7F0] text-[#3E493C] hover:bg-[#EDE7D9]"
                )}
              >
                All {trails.length} trails
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all",
                    selectedCategory === cat
                      ? "border-[#202820] bg-[#202820] text-[#FAF7F0] shadow-sm scale-[1.02]"
                      : "border-[#202820]/18 bg-[#FAF7F0] text-[#3E493C] hover:bg-[#EDE7D9]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {usingDemoPreview && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8A24A]/40 bg-[#E9D894]/50 px-3.5 py-1.5 text-xs text-[#202820]">
                <Sparkles className="h-3.5 w-3.5 text-[#435C46]" aria-hidden="true" />
                Showing {trails.length} clearly labelled sample preview trails. Connect Convex to publish live community trails.
              </p>
            )}

            <motion.div
              layout
              className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredPostcards.map((trail, idx) => (
                  <motion.div
                    key={trail.id}
                    layout
                    initial={{ opacity: 0, y: 22, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.06, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TrailCard
                      trail={trail}
                      tilt={idx % 3 === 0 ? "left" : idx % 3 === 2 ? "right" : "none"}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* HOW IT WORKS — Sage-mist band with animated self-drawing SVG route */}
        <section className="relative border-y border-[#202820]/12 bg-[#DCE5D4]/80 py-18 sm:py-24 overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
                How Talefoot works
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,4.2vw,3.15rem)] font-semibold leading-tight text-[#202820]">
                Built for wandering slowly, not staring at a screen
              </h2>
              <svg
                viewBox="0 0 360 44"
                fill="none"
                className="mx-auto mt-5 w-full max-w-sm text-[#435C46]"
                aria-hidden="true"
              >
                <motion.path
                  d="M12 30 C 70 4, 130 42, 182 20 C 234 -2, 294 38, 348 14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="4 9"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.35, ease: "easeInOut" }}
                />
                <circle cx="12" cy="30" r="6" fill="#D97F66" stroke="#FAF7F0" strokeWidth="2" />
                <circle cx="182" cy="20" r="5.5" fill="#E9D894" stroke="#202820" strokeWidth="1.5" />
                <circle cx="348" cy="14" r="6" fill="#435C46" stroke="#FAF7F0" strokeWidth="2" />
              </svg>
            </motion.div>

            <div className="mt-12 grid gap-7 md:grid-cols-3">
              {[
                {
                  step: "01",
                  note: "no login needed!",
                  title: "Discover a trail",
                  body: "Search by city, theme, or nearby location when you choose to share it. Inspect postcards and honest audio labels before heading out.",
                  icon: Compass,
                  tone: "bg-[#E9D894]",
                  tilt: "-rotate-1",
                },
                {
                  step: "02",
                  note: "always you press play",
                  title: "Listen and explore",
                  body: "Pause at each public checkpoint, press play when safely stopped, read the synced transcript, and try an optional observation prompt.",
                  icon: Headphones,
                  tone: "bg-[#EAC6BD]",
                  tilt: "md:translate-y-4 rotate-1",
                },
                {
                  step: "03",
                  note: "your voice, real captions",
                  title: "Create and share",
                  body: "Drop pins on the map, record in your browser or upload audio, generate synced captions with AssemblyAI, and publish to the atlas.",
                  icon: Mic,
                  tone: "bg-[#C9C1D9]",
                  tilt: "-rotate-1",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -6, rotate: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 20,
                      delay: idx * 0.1,
                    }}
                    className={cn(
                      "relative rounded-2xl border border-[#202820]/15 bg-[#FAF7F0] p-6 shadow-[0_16px_32px_-16px_rgba(32,40,32,0.2)]",
                      item.tilt
                    )}
                  >
                    <span
                      style={{ fontFamily: "var(--font-hand)" }}
                      className="absolute -top-3.5 right-4 rounded-full bg-[#202820] px-3 py-0.5 text-base font-medium text-[#E9D894] shadow-sm"
                    >
                      {item.note}
                    </span>
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl border border-[#202820]/12 shadow-sm",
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
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* INTERACTIVE ATLAS SECTION — Topographic dot grid + live map */}
        <section className="atlas-grid relative py-18 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
              <div>
                <p
                  style={{ fontFamily: "var(--font-hand)" }}
                  className="text-2xl font-semibold text-[#435C46]"
                >
                  Interactive world atlas
                </p>
                <h2 className="mt-0.5 font-serif text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-tight text-[#202820]">
                  Click any pin to preview its story
                </h2>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#525D50]">
                  All {trails.length} sample trails sit live on the map. Select a marker or destination pill to inspect its postcard and jump into the player.
                </p>

                <div className="mt-6">
                  <InteractiveMap
                    markers={mapMarkers}
                    selectedId={activeMapTrail?.id}
                    onMarkerClick={(id) => setActiveMapTrailId(id)}
                    heightClassName="h-[390px] sm:h-[450px]"
                  />
                  <SafetyNote compact className="mt-3" />
                </div>
              </div>

              <div className="lg:pt-14 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {trails.map((trail, idx) => (
                    <motion.button
                      key={trail.id}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveMapTrailId(trail.id)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                        trail.id === activeMapTrail?.id
                          ? "border-[#202820] bg-[#202820] text-[#FAF7F0] shadow-sm"
                          : "border-[#202820]/18 bg-[#FAF7F0] text-[#3E493C] hover:bg-[#EDE7D9]"
                      )}
                    >
                      {idx + 1}. {trail.locationName.split(",")[0]}
                    </motion.button>
                  ))}
                </div>

                {activeMapTrail && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMapTrail.id}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="postcard overflow-hidden rounded-2xl"
                    >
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
                          <span className="font-semibold text-[#202820]">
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
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CREATOR SECTION — Deep forest editorial poster block */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-[32px] bg-[#435C46] px-7 py-14 text-[#FAF7F0] shadow-[0_28px_60px_-28px_rgba(32,40,32,0.5)] sm:px-12 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full bg-[#E9D894]/22 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 left-10 h-64 w-64 rounded-full bg-[#D97F66]/24 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <PostageStamp label="Open Creator Studio" tone="butter" className="-rotate-2" />
                <h2 className="mt-5 font-serif text-[clamp(2rem,4.1vw,3.2rem)] font-semibold leading-[1.06] tracking-tight">
                  Know a corner everyone walks right past? Record it.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E9E4D8]">
                  Build a trail in minutes. Drop pins on the map, record straight from your microphone or upload audio files, persist assets in Convex File Storage, and generate synced captions with AssemblyAI.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                    <Link
                      href="/create"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E9D894] px-6 py-3 text-sm font-semibold text-[#202820] shadow-md hover:bg-[#f2e4a7] transition-colors"
                    >
                      Build a trail
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </motion.div>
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
                    dot: "bg-[#EAC6BD]",
                  },
                  {
                    icon: FileText,
                    title: "Synced transcripts",
                    text: "Server-side AssemblyAI transcription tracks waiting, processing, and retry.",
                    dot: "bg-[#E9D894]",
                  },
                  {
                    icon: MapPin,
                    title: "Pin-by-pin builder",
                    text: "Click the map to place stops, reorder sequence, and attach mini challenges.",
                    dot: "bg-[#C9C1D9]",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Trust by default",
                    text: "Real community audio stays clearly labelled apart from sample previews.",
                    dot: "bg-[#D2DEC8]",
                  },
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="rounded-2xl border border-[#FAF7F0]/18 bg-[#2F4331]/80 p-4"
                    >
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#202820]",
                          card.dot
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-serif text-lg font-semibold text-[#FAF7F0]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D8D3C6]">
                        {card.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>

        {/* COMMUNITY & HONESTY SECTION */}
        <section className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-22">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:items-center">
            <div>
              <LeafDoodle className="mb-3" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#435C46]">
                Community principles
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.5vw,2.75rem)] font-semibold leading-tight text-[#202820]">
                Real voices deserve honest labels
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525D50]">
                Talefoot launches with six clearly labelled editorial sample trails so you can test discovery, playback, mini challenges, and map routes right away — without fabricated reviews, fake user counts, or invented testimonials.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div
                whileHover={{ y: -4, rotate: -0.5 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="rounded-2xl border border-[#435C46]/25 bg-[#D2DEC8]/38 p-5"
              >
                <AudioOriginBadge origin="human_recording" />
                <p className="mt-3 font-serif text-lg font-semibold text-[#202820]">
                  Community recordings
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3E493C]">
                  Voices captured by real contributors through browser recording or uploaded audio files are stored in Convex and marked as authentic contributions.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ y: -4, rotate: 0.5 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="rounded-2xl border border-[#B8A24A]/35 bg-[#E9D894]/38 p-5"
              >
                <AudioOriginBadge origin="sample_narration" />
                <p className="mt-3 font-serif text-lg font-semibold text-[#202820]">
                  Sample narration previews
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3E493C]">
                  Demo trails use clearly disclosed browser-read preview audio so anyone can experience a full route before recording their own neighborhood story.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative mx-auto max-w-4xl px-5 pb-14 pt-6 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="rounded-[32px] border border-[#202820]/12 bg-[#EAC6BD]/45 px-6 py-14 sm:px-12 shadow-[0_22px_50px_-28px_rgba(32,40,32,0.28)]"
          >
            <PostageStamp label="Ready when you are" tone="butter" className="rotate-2" />
            <h2 className="mt-5 font-serif text-[clamp(2.25rem,5vw,3.85rem)] font-semibold leading-[1.04] tracking-tight text-[#202820]">
              Your next discovery is closer than you think.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#3E493C]">
              Pick a trail to preview right now, or map two corners of your own neighborhood and leave a story behind.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202820] px-7 py-3.5 text-sm font-semibold text-[#FAF7F0] shadow-md hover:bg-[#435C46] transition-colors"
                >
                  Explore stories
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
              <Link
                href="/create"
                className="rounded-full border border-[#202820]/25 bg-[#FAF7F0] px-7 py-3.5 text-sm font-semibold text-[#202820] hover:bg-[#EDE7D9] transition-colors"
              >
                Create a trail
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
