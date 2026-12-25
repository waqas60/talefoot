"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  Check,
  ChevronDown,
  Compass,
  FileText,
  Headphones,
  MapPin,
  Mic,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import type { TrailCategory, TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";
import { AudioStoryPlayer } from "./SampleStoryPlayer";
import { InteractiveMap, type MapMarkerItem } from "./InteractiveMap";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { SafetyNote } from "./SafetyNote";
import {
  FloatingCloud,
  FloatingCompassDot,
  FloatingHeart,
  FloatingMusicNote,
  LeafNoteMascot,
  MicCloudMascot,
  PinPalMascot,
  SunPinMascot,
  ZenPinMascot,
} from "./TalefootCartoons";

const FAQS = [
  {
    q: "Do I need an account to explore Talefoot?",
    a: "No. Anyone can browse the map, filter trails, listen to all 6 sample audio previews, read transcripts, and try optional discovery challenges without signing in. You only need an account to create trails, upload recordings, or sync bookmarks across devices.",
  },
  {
    q: "Are the sample trails real human recordings?",
    a: "No — we keep labels strictly honest. Built-in demo trails use clearly badged browser-read Sample narration previews. Real voice recordings captured or uploaded by contributors are stored in Convex File Storage and badged as Community recordings.",
  },
  {
    q: "Does Talefoot track my GPS location?",
    a: "Never in the background, and never saved to our database. Location access is requested only when you explicitly click “Near me” or “Check arrival near pin”, and playback is always user-initiated for your safety.",
  },
  {
    q: "How does AssemblyAI transcription work?",
    a: "When a creator records or uploads audio, it is stored via Convex File Storage and sent server-side from a Convex Node action to the official AssemblyAI SDK. Status tracks waiting, uploading, processing, completed, or failed with one-click retry.",
  },
];

export function LandingPageClient({
  trails,
  usingDemoPreview,
}: {
  trails: TrailDetailDTO[];
  usingDemoPreview: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeMapTrailId, setActiveMapTrailId] = useState<string>(
    trails[0]?.id ?? ""
  );
  const [selectedCategory, setSelectedCategory] = useState<TrailCategory | "All">("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [bentoStopIdx, setBentoStopIdx] = useState(0);
  const [bentoPlaying, setBentoPlaying] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);
  const bentoAudioRef = useRef<HTMLAudioElement | null>(null);

  const showcaseTrail = trails[0];
  const showcaseStops = showcaseTrail?.checkpoints ?? [];
  const activeBentoStop = showcaseStops[bentoStopIdx] ?? showcaseStops[0];

  useEffect(() => {
    const audio = bentoAudioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    const t = window.setTimeout(() => setBentoPlaying(false), 0);
    return () => window.clearTimeout(t);
  }, [bentoStopIdx]);

  const toggleBentoAudio = () => {
    const audio = bentoAudioRef.current;
    if (!audio) return;
    if (bentoPlaying) {
      audio.pause();
      setBentoPlaying(false);
    } else {
      audio
        .play()
        .then(() => setBentoPlaying(true))
        .catch(() => setBentoPlaying(false));
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const activeTrail = trails[activeIdx] ?? trails[0];
  const activeCheckpoint = activeTrail?.checkpoints[0];
  const activeMapTrail =
    trails.find((t) => t.id === activeMapTrailId) ?? trails[0];

  const availableCategories = useMemo(() => {
    const set = new Set<TrailCategory>();
    trails.forEach((t) => set.add(t.category));
    return Array.from(set);
  }, [trails]);

  const filteredTrails = useMemo(() => {
    if (selectedCategory === "All") return trails;
    return trails.filter((t) => t.category === selectedCategory);
  }, [trails, selectedCategory]);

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

  return (
    <MotionConfig reducedMotion="user">
      {/* Crisp scroll progress hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-[#60B8FF]"
        aria-hidden="true"
      />

      <main className="bg-white text-[#09090B] overflow-x-clip">
        {/* 1. HERO — Pure white canvas framed left & right by joyful Talefoot cartoons */}
        <section className="relative mx-auto max-w-[1380px] overflow-hidden px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="relative mx-auto flex min-h-[340px] max-w-6xl items-center justify-center">
            {/* Left playful cartoon cluster (desktop/tablet) */}
            <div className="pointer-events-none hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px]">
              <FloatingCloud className="absolute left-6 top-0" />
              <FloatingCompassDot className="absolute left-2 bottom-10" />
              <PinPalMascot size={186} className="absolute left-12 top-10" />
              <FloatingHeart className="absolute right-4 top-8 rotate-12" />
            </div>

            {/* Center crisp headline & CTAs */}
            <div className="relative z-10 mx-auto max-w-xl text-center">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.65rem,5.6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#09090B]"
              >
                Every place has a story.{" "}
                <span className="font-serif italic font-normal text-[#09090B]">
                  Find yours.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12 }}
                className="mx-auto mt-4 max-w-md text-[15.5px] leading-relaxed text-[#52525B]"
              >
                Discover voices, memories, and mini challenges hidden across real-world trails, or record your own in minutes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18 }}
                className="mt-7 flex flex-wrap items-center justify-center gap-3"
              >
                <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/explore"
                    className="inline-flex items-center justify-center rounded-full bg-[#09090B] px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_22px_-8px_rgba(9,9,11,0.45)] transition-colors hover:bg-[#27272A]"
                  >
                    Explore stories
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/create"
                    className="inline-flex items-center justify-center rounded-full border border-[#E4E4E7] bg-white px-6 py-2.5 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#FAFAFA]"
                  >
                    Create a trail
                  </Link>
                </motion.div>
              </motion.div>

              {/* Mobile / tablet adorable cartoon trio */}
              <div className="mt-10 flex items-end justify-center gap-2 sm:gap-4 lg:hidden">
                <LeafNoteMascot size={78} />
                <PinPalMascot size={112} />
                <MicCloudMascot size={86} />
              </div>
            </div>

            {/* Right playful cartoon cluster (desktop) */}
            <div className="pointer-events-none hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[310px] h-[300px]">
              <FloatingMusicNote className="absolute left-6 top-2" color="#4ADE80" />
              <LeafNoteMascot size={102} className="absolute left-2 top-14" />
              <MicCloudMascot size={122} className="absolute right-10 top-6" />
              <SunPinMascot size={96} className="absolute right-20 bottom-2" />
              <FloatingCloud className="absolute right-0 bottom-14" />
            </div>
          </div>
        </section>

        {/* 2. SIX-CARD INTERACTIVE BENTO — "Explore places in a whole new way." */}
        <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          {activeBentoStop?.audioUrl && (
            <audio
              ref={bentoAudioRef}
              src={activeBentoStop.audioUrl}
              preload="none"
              onEnded={() => setBentoPlaying(false)}
            />
          )}

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="text-center text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.03em] text-[#09090B]"
          >
            Explore places in a whole new way.
          </motion.h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Tile 1: Interactive stop picker */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#09090B] p-5 text-white"
            >
              <div className="space-y-2">
                {showcaseStops.slice(0, 3).map((stop, i) => {
                  const selected = i === bentoStopIdx;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => setBentoStopIdx(i)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-all",
                        selected
                          ? "bg-white text-[#09090B] font-semibold shadow-sm"
                          : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
                      )}
                    >
                      <span className="truncate pr-2">
                        <span className="font-mono text-[10px] opacity-60 mr-2">
                          0{i + 1}
                        </span>
                        {stop.title}
                      </span>
                      <span className="font-mono text-[10px] shrink-0">
                        {formatDurationMinutes(Math.max(1, stop.audioDurationSeconds / 60)).replace(" min", "m")}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6">
                <p className="text-sm font-semibold">Pick a stop</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  Tap any stop above to preview its story and subtitles right next door.
                </p>
              </div>
            </motion.div>

            {/* Tile 2: Real working Play/Pause button */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
            >
              <div className="flex h-36 flex-col items-center justify-center gap-3 rounded-xl border border-[#E4E4E7] bg-white px-4">
                <motion.button
                  type="button"
                  onClick={toggleBentoAudio}
                  whileTap={{ scale: 0.94 }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-sm transition-colors",
                    bentoPlaying
                      ? "bg-[#09090B] text-white"
                      : "bg-[#4ADE80] text-[#052E16] hover:bg-[#22C55E]"
                  )}
                >
                  {bentoPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                  {bentoPlaying ? `PAUSE · STOP 0${bentoStopIdx + 1}` : `PLAY · STOP 0${bentoStopIdx + 1}`}
                </motion.button>
                <p className="max-w-full truncate text-[11px] font-medium text-[#71717A]">
                  {activeBentoStop?.title ?? "Portas do Sol Morning Ledge"}
                </p>
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-[#09090B]">Press play</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  Hear the story right here, and pause anytime to look around.
                </p>
              </div>
            </motion.div>

            {/* Tile 3: Synced story quote (zero tech jargon) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
            >
              <div className="flex h-36 flex-col justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-white p-4 text-xs text-[#52525B]">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#0284C7]">
                  <FileText className="h-3 w-3" aria-hidden="true" />
                  Subtitles · Stop 0{bentoStopIdx + 1}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeBentoStop?.id ?? "fallback"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="line-clamp-3 leading-relaxed text-[#3F3F46]"
                  >
                    &ldquo;{activeBentoStop?.transcript || activeBentoStop?.narrationScript}&rdquo;
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-[#09090B]">Read along</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  Every story includes clear subtitles so you never miss a detail in busy streets.
                </p>
              </div>
            </motion.div>

            {/* Tile 4: Honest origin labels */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
            >
              <div className="flex h-32 flex-col items-center justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-white">
                <AudioOriginBadge origin="human_recording" />
                <AudioOriginBadge origin="sample_narration" />
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-[#09090B]">Honest voices</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  Always know when a story is a real neighbor recording or a sample preview.
                </p>
              </div>
            </motion.div>

            {/* Tile 5: Interactive mini challenge */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
            >
              <div className="flex h-32 flex-col items-center justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-4 text-center">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF08A] px-2.5 py-0.5 text-[10px] font-bold text-[#713F12]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" /> Mini challenge
                </span>
                <p className="line-clamp-2 text-xs font-medium text-[#09090B]">
                  {activeBentoStop?.challenge?.prompt ?? "Spot three shades of blue tile on the nearest archway."}
                </p>
                <button
                  type="button"
                  onClick={() => setChallengeDone((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all",
                    challengeDone
                      ? "bg-[#DCFCE7] text-[#15803D]"
                      : "bg-[#F4F4F5] text-[#09090B] hover:bg-[#E4E4E7]"
                  )}
                >
                  {challengeDone && <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />}
                  {challengeDone ? "Spotted!" : "Mark spotted"}
                </button>
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-[#09090B]">Playful</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  Optional little prompts turn an ordinary walk into a treasure hunt.
                </p>
              </div>
            </motion.div>

            {/* Tile 6: Jump into the full trail */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
            >
              <div className="flex h-32 items-center justify-center gap-3 rounded-xl border border-[#E4E4E7] bg-white">
                {[
                  { num: "01", bg: "bg-[#5CB8FF] text-white" },
                  { num: "02", bg: "bg-[#FF6B4A] text-white" },
                  { num: "03", bg: "bg-[#4ADE80] text-[#052E16]" },
                ].map((dot, idx) => (
                  <motion.button
                    key={dot.num}
                    type="button"
                    whileHover={{ scale: 1.12, y: -3 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setBentoStopIdx(idx)}
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl font-bold shadow-sm transition-all",
                      dot.bg,
                      bentoStopIdx === idx && "ring-2 ring-[#09090B] ring-offset-2"
                    )}
                    aria-label={`Select stop ${dot.num}`}
                  >
                    {dot.num}
                  </motion.button>
                ))}
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-[#09090B]">Six worlds</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  Explore Lisbon, Kyoto, San Francisco, Marrakech, Bergen &amp; Madrid today.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. THREE-UP FEATURE ROW — "Discover, listen, create. All in one place." */}
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-22">
          <div className="max-w-lg">
            <h2 className="text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#09090B]">
              Discover, listen, create.{" "}
              <span className="text-[#71717A] font-normal">All in one place.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "Discover",
                tagColor: "text-[#0284C7] bg-[#E0F2FE]",
                title: "Explore trails near any city",
                img: "/images/trail-lisbon.jpg",
                alt: "Alfama stone steps in Lisbon",
                href: "/explore",
                icon: Compass,
              },
              {
                tag: "Listen",
                tagColor: "text-[#15803D] bg-[#DCFCE7]",
                title: "Play stops & read transcripts",
                img: "/images/trail-kyoto.jpg",
                alt: "Kyoto Higashiyama morning lane",
                href: "/trails/higashiyama-lantern-walk/play",
                icon: Headphones,
              },
              {
                tag: "Create",
                tagColor: "text-[#C2410C] bg-[#FFEDD5]",
                title: "Record audio & drop pins",
                img: "/images/hero-trail.jpg",
                alt: "Golden hillside lane",
                href: "/create",
                icon: Mic,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.tag}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: idx * 0.08 }}
                  className="flex flex-col items-center"
                >
                  <Link
                    href={card.href}
                    className="group w-full overflow-hidden rounded-[26px] border-4 border-[#09090B] bg-white shadow-[0_24px_50px_-24px_rgba(9,9,11,0.28)]"
                  >
                    <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F4F4F5]">
                      <img
                        src={card.img}
                        alt={card.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="text-base font-semibold leading-snug">{card.title}</p>
                        <span className="mt-1 inline-flex items-center gap-1 text-xs text-white/80">
                          Try it now <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                  <span
                    className={cn(
                      "mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                      card.tagColor
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {card.tag}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 4. ALTERNATING 50/50 SPLITS (Family.co signature rhythm) */}
        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 space-y-20 sm:space-y-28">
          {/* Split A: Live Trail Preview Switcher (left) + Copy (right) */}
          {activeTrail && activeCheckpoint && (
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="overflow-hidden rounded-3xl border border-[#E4E4E7] bg-white shadow-[0_22px_50px_-28px_rgba(9,9,11,0.2)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F4F5]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeTrail.id}
                      src={activeTrail.coverImageUrl}
                      alt={activeTrail.coverAlt}
                      initial={{ opacity: 0.2, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.35 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#09090B]">
                    {activeTrail.locationName}
                  </span>
                </div>
                <div className="p-4 space-y-3">
                  <AudioStoryPlayer
                    compact
                    title={activeCheckpoint.title}
                    subtitle={activeTrail.title}
                    audioUrl={activeCheckpoint.audioUrl}
                    audioOrigin={activeCheckpoint.audioOrigin}
                    narrationScript={activeCheckpoint.narrationScript}
                    durationSeconds={activeCheckpoint.audioDurationSeconds}
                    className="shadow-none border-[#E4E4E7]"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {trails.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                          idx === activeIdx
                            ? "bg-[#09090B] text-white"
                            : "bg-[#F4F4F5] text-[#52525B] hover:text-[#09090B]"
                        )}
                      >
                        {t.locationName.split(",")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B4A]">
                  Interactive previews
                </span>
                <h2 className="mt-2.5 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#09090B]">
                  The best way to hear a new place.
                </h2>
                <p className="mt-3.5 text-[15px] leading-relaxed text-[#52525B]">
                  Tap any destination to switch the story, hit play right inside the card, and jump into the full walking trail when you are ready.
                </p>
                <ul className="mt-5 grid gap-2.5 text-sm text-[#52525B]">
                  {[
                    "Working sample narration preview before you travel",
                    "Human recordings always clearly distinguished",
                    "Synced transcripts for quiet reading anywhere",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7]">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Split B: Live World Map (copy left, map right) */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="order-2 lg:order-1">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
                Live Atlas
              </span>
              <h2 className="mt-2.5 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#09090B]">
                Six destinations pinned live on the map.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#52525B]">
                Click any numbered pin to inspect its story card, search by city or mood, and start listening right away.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {trails.map((trail, idx) => (
                  <button
                    key={trail.id}
                    type="button"
                    onClick={() => setActiveMapTrailId(trail.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      trail.id === activeMapTrail?.id
                        ? "border-[#09090B] bg-[#09090B] text-white"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B]"
                    )}
                  >
                    {idx + 1}. {trail.locationName.split(",")[0]}
                  </button>
                ))}
              </div>

              {activeMapTrail && (
                <div className="mt-5 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    {activeMapTrail.locationName} · {activeMapTrail.checkpointCount} stops ·{" "}
                    {formatDurationMinutes(activeMapTrail.estimatedMinutes)}
                  </p>
                  <p className="mt-1 font-semibold text-[#09090B]">
                    {activeMapTrail.title}
                  </p>
                  <Link
                    href={`/trails/${activeMapTrail.slug}/play`}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#E14D2A] hover:underline"
                  >
                    Open trail player <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>

            <div className="order-1 lg:order-2">
              <InteractiveMap
                markers={mapMarkers}
                selectedId={activeMapTrail?.id}
                onMarkerClick={(id) => setActiveMapTrailId(id)}
                heightClassName="h-[360px] sm:h-[400px]"
              />
              <SafetyNote compact className="mt-3" />
            </div>
          </div>

          {/* Split C: Meditating Cartoon Mascot (left) + Privacy & Safety (right) */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex items-center justify-center rounded-3xl border border-[#E4E4E7] bg-[#F8FAFC] py-10">
              <ZenPinMascot size={230} />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                Privacy &amp; Safety
              </span>
              <h2 className="mt-2.5 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#09090B]">
                Private by default.{" "}
                <span className="block">Safe on every walk.</span>
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#52525B]">
                Built for calm, attentive exploring. No invasive GPS logs, no surprise auto-play while crossing roads, and strict backend role guards on every mutation.
              </p>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#52525B]">
                {[
                  "One-time location check only",
                  "Zero background GPS tracking",
                  "User-initiated audio playback",
                  "Backend-enforced ownership",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. FULL TRAIL GALLERY — Clean #FAFAFA band with gliding category pills */}
        <section className="mt-16 border-y border-[#E4E4E7] bg-[#FAFAFA] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                  Atlas index
                </p>
                <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-[#09090B]">
                  All featured audio trails
                </h2>
              </div>
              <Link
                href="/explore"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] underline underline-offset-4"
              >
                Open full explorer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedCategory === "All"
                    ? "text-white"
                    : "border border-[#E4E4E7] bg-white text-[#52525B]"
                )}
              >
                {selectedCategory === "All" && (
                  <motion.span
                    layoutId="family-cat-pill"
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
                        : "border border-[#E4E4E7] bg-white text-[#52525B]"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="family-cat-pill"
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
                Previewing {trails.length} clearly labelled sample trails.
              </p>
            )}

            <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredTrails.map((trail) => (
                  <motion.div
                    key={trail.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                  >
                    <TrailCard trail={trail} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 6. DETAILS THAT MATTER — Clean asymmetric list */}
        <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#09090B]">
                Details that matter.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                Thoughtful engineering under the hood for both listeners and storytellers.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: RefreshCw,
                  accent: "bg-[#E0F2FE] text-[#0284C7]",
                  title: "Automatic captions with retry",
                  desc: "Every uploaded story gets clean readable subtitles automatically, with a simple retry button if anything hiccups.",
                },
                {
                  icon: MapPin,
                  accent: "bg-[#FFEDD5] text-[#C2410C]",
                  title: "Explore from anywhere",
                  desc: "Unlock stops and preview full trails from your couch or on the street with zero friction.",
                },
                {
                  icon: Mic,
                  accent: "bg-[#DCFCE7] text-[#15803D]",
                  title: "Browser recording + file uploads",
                  desc: "Capture straight from your microphone with live timer and waveform, re-record takes, or upload MP3, WAV, M4A, and WebM files.",
                },
                {
                  icon: ShieldCheck,
                  accent: "bg-[#F4F4F5] text-[#09090B]",
                  title: "Community safety tools",
                  desc: "Flag unsafe stops or misleading stories in seconds so trails stay welcoming and accurate.",
                },
              ].map((detail) => {
                const Icon = detail.icon;
                return (
                  <motion.div
                    key={detail.title}
                    whileHover={{ x: 4 }}
                    className="flex gap-4 rounded-2xl border border-[#E4E4E7] bg-white p-5 transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(9,9,11,0.16)]"
                  >
                    <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", detail.accent)}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#09090B]">
                        {detail.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                        {detail.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. FAQ ACCORDION */}
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 border-t border-[#E4E4E7]">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] text-[#09090B]">
              Frequently Asked
              <br />
              Questions
            </h2>

            <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[#09090B] hover:text-[#E14D2A] transition-colors"
                      aria-expanded={open}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-200",
                          open && "rotate-180 text-[#09090B]"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-sm leading-relaxed text-[#52525B]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. CLOSING CARTOON BANNER ("Explore Talefoot") */}
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#E4E4E7] bg-[#FAFAFA] px-7 pt-12 pb-6 sm:px-12 sm:pt-14 sm:pb-0">
            <div className="grid items-end gap-8 md:grid-cols-[1.1fr_1fr]">
              <div className="pb-6 sm:pb-12">
                <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#09090B]">
                  Explore Talefoot
                </h2>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#52525B]">
                  Start listening to a sample trail today, or record two favorite corners in your own city.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/explore"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#E14D2A] transition-colors"
                  >
                    Explore trails <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/create"
                    className="rounded-full border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-medium text-[#09090B] hover:bg-[#F4F4F5] transition-colors"
                  >
                    Create a trail
                  </Link>
                </div>
              </div>

              <div className="flex items-end justify-center md:justify-end gap-2 sm:gap-4 -mb-2">
                <LeafNoteMascot size={108} />
                <SunPinMascot size={92} />
                <PinPalMascot size={146} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
