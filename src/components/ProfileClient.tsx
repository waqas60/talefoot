"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Award,
  Bookmark,
  CheckCircle2,
  Globe2,
  Heart,
  LogOut,
  Mic,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { loadLocalBookmarks, loadLocalProgress } from "@/lib/local-progress";
import type { TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";
import {
  LeafNoteMascot,
  MicCloudMascot,
  PinPalMascot,
  SunPinMascot,
} from "./TalefootCartoons";

type ProfileTab = "saved" | "created" | "completed";

export function ProfileClient({
  isAuthenticated,
  userName,
  userBio,
  userRole,
  allTrails,
  createdTrails,
  savedTrails,
  completedSlugs,
  onUpdateBio,
  onSignOut,
}: {
  isAuthenticated: boolean;
  userName?: string | null;
  userBio?: string | null;
  userRole?: string | null;
  allTrails: TrailDetailDTO[];
  createdTrails: TrailDetailDTO[];
  savedTrails: TrailDetailDTO[];
  completedSlugs: string[];
  onUpdateBio?: (name: string, bio: string) => Promise<void>;
  onSignOut?: () => Promise<void>;
}) {
  const [localSaved, setLocalSaved] = useState<TrailDetailDTO[]>([]);
  const [localCompleted, setLocalCompleted] = useState<TrailDetailDTO[]>([]);
  const [activeTab, setActiveTab] = useState<ProfileTab>("saved");
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(userName ?? "");
  const [draftBio, setDraftBio] = useState(userBio ?? "");
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) return;
    const id = window.setTimeout(() => {
      const bm = new Set(loadLocalBookmarks());
      setLocalSaved(allTrails.filter((t) => bm.has(t.slug)));
      const done = allTrails.filter((t) => {
        const p = loadLocalProgress(t.slug);
        return (
          p.completedAt ||
          (t.checkpoints.length > 0 &&
            p.completedCheckpointIds.length >= t.checkpoints.length)
        );
      });
      setLocalCompleted(done);
    }, 0);
    return () => window.clearTimeout(id);
  }, [isAuthenticated, allTrails]);

  const effectiveSaved = isAuthenticated ? savedTrails : localSaved;
  const effectiveCompleted = isAuthenticated
    ? allTrails.filter((t) => completedSlugs.includes(t.slug))
    : localCompleted;

  const stamps = [
    {
      id: "first-footprint",
      title: "First Footprint",
      desc: "Finish 1 trail",
      unlocked: effectiveCompleted.length >= 1,
      tone: "bg-[#DCFCE7] border-[#86EFAC] text-[#166534]",
      icon: CheckCircle2,
    },
    {
      id: "curators-heart",
      title: "Bookmark Keeper",
      desc: "Save 1 trail",
      unlocked: effectiveSaved.length >= 1,
      tone: "bg-[#FFE4E6] border-[#FDA4AF] text-[#BE123C]",
      icon: Heart,
    },
    {
      id: "storyteller",
      title: "Storyteller",
      desc: "Create 1 trail",
      unlocked: createdTrails.length >= 1,
      tone: "bg-[#FEF08A] border-[#FDE047] text-[#854D0E]",
      icon: Mic,
    },
    {
      id: "wanderer",
      title: "World Wanderer",
      desc: "Finish 3 trails",
      unlocked: effectiveCompleted.length >= 3,
      tone: "bg-[#E0F2FE] border-[#7DD3FC] text-[#0369A1]",
      icon: Globe2,
    },
  ];

  const unlockedCount = stamps.filter((s) => s.unlocked).length;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onUpdateBio) return;
    await onUpdateBio(draftName.trim() || "Explorer", draftBio.trim());
    setEditing(false);
    setSaveMessage("Passport updated!");
    window.setTimeout(() => setSaveMessage(null), 2500);
  };

  const tabs: Array<{ id: ProfileTab; label: string; count: number; icon: typeof Bookmark }> = [
    { id: "saved", label: "Saved", count: effectiveSaved.length, icon: Bookmark },
    { id: "created", label: "Created", count: createdTrails.length, icon: Mic },
    { id: "completed", label: "Completed", count: effectiveCompleted.length, icon: CheckCircle2 },
  ];

  const activeList =
    activeTab === "saved"
      ? effectiveSaved
      : activeTab === "created"
        ? createdTrails
        : effectiveCompleted;

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 space-y-8">
        {/* Collectible Explorer Passport Card */}
        <section className="relative overflow-hidden rounded-[30px] border border-[#E4E4E7] bg-white p-6 shadow-[0_22px_50px_-28px_rgba(9,9,11,0.16)] sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#E0F2FE]/60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 left-10 h-44 w-44 rounded-full bg-[#FEF08A]/45 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#F4F4F5] border border-[#E4E4E7]">
                {isAuthenticated ? (
                  <LeafNoteMascot size={66} />
                ) : (
                  <PinPalMascot size={68} />
                )}
              </div>

              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                  Talefoot Passport · {unlockedCount}/{stamps.length} stamps
                </p>
                <h1 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#09090B]">
                  {isAuthenticated ? userName || "Explorer" : "Guest Explorer"}
                </h1>
                <p className="mt-1 max-w-md text-sm text-[#52525B]">
                  {isAuthenticated
                    ? userBio || "Tell fellow walkers about the places and sounds you love."
                    : "Your saved trails, stamps, and progress are stored locally in this browser until you sign in."}
                </p>
                {userRole === "admin" && (
                  <Link
                    href="/admin"
                    className="mt-2 inline-block rounded-full bg-[#09090B] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                  >
                    Admin moderation queue
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editing) {
                        setDraftName(userName ?? "");
                        setDraftBio(userBio ?? "");
                      }
                      setEditing((v) => !v);
                    }}
                    className="rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#FAFAFA]"
                  >
                    {editing ? "Cancel" : "Edit passport"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSignOut?.()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#52525B] hover:bg-[#E4E4E7] hover:text-[#09090B]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  className="rounded-full bg-[#09090B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E14D2A] transition-colors"
                >
                  Sign in / Create account
                </Link>
              )}
              <Link
                href="/create"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B4A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#E14D2A] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                New trail
              </Link>
            </div>
          </div>

          {/* Live genuine progress counters (computed directly from real data) */}
          <div className="relative mt-7 grid grid-cols-3 gap-3 border-t border-[#E4E4E7] pt-6">
            {[
              { label: "Saved", value: effectiveSaved.length, accent: "bg-[#E0F2FE] text-[#0369A1]" },
              { label: "Created", value: createdTrails.length, accent: "bg-[#FFEDD5] text-[#C2410C]" },
              { label: "Completed", value: effectiveCompleted.length, accent: "bg-[#DCFCE7] text-[#15803D]" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3 text-center sm:text-left sm:flex sm:items-center sm:justify-between"
              >
                <span className="text-xs font-medium text-[#52525B]">{stat.label}</span>
                <span
                  className={cn(
                    "mt-1 inline-flex rounded-full px-3 py-0.5 font-mono text-sm font-bold sm:mt-0",
                    stat.accent
                  )}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {editing && (
            <form
              onSubmit={handleSaveProfile}
              className="relative mt-6 grid gap-3 border-t border-[#E4E4E7] pt-5 sm:grid-cols-2"
            >
              <input
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Display name"
                className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
              />
              <input
                value={draftBio}
                onChange={(e) => setDraftBio(e.target.value)}
                placeholder="Short bio"
                className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
              />
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-[#09090B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#E14D2A]"
                >
                  Save changes
                </button>
              </div>
            </form>
          )}

          {saveMessage && (
            <p className="mt-4 text-xs font-semibold text-[#15803D]">{saveMessage}</p>
          )}
        </section>

        {/* Collectible Passport Stamps Board */}
        <section>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#09090B]" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#09090B]">
              Explorer stamps
            </h2>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stamps.map((stamp) => {
              const Icon = stamp.icon;
              return (
                <motion.div
                  key={stamp.id}
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border p-4 transition-all",
                    stamp.unlocked
                      ? stamp.tone
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] opacity-75"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      stamp.unlocked ? "bg-white/80" : "bg-[#E4E4E7]/70"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{stamp.title}</p>
                    <p className="text-[11px] opacity-80">
                      {stamp.unlocked ? "Earned!" : stamp.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Gliding Tabbed Trail Journal */}
        <section>
          <div className="inline-flex rounded-full border border-[#E4E4E7] bg-[#FAFAFA] p-1">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active ? "text-white" : "text-[#52525B] hover:text-[#09090B]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="profile-journal-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#09090B]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {tab.label}
                    <span className="font-mono text-[10px] opacity-75">
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              {activeList.length === 0 ? (
                <div className="flex flex-col items-center rounded-3xl border border-[#E4E4E7] bg-[#FAFAFA] px-6 py-14 text-center">
                  {activeTab === "saved" && <PinPalMascot size={98} />}
                  {activeTab === "created" && <MicCloudMascot size={98} />}
                  {activeTab === "completed" && <SunPinMascot size={96} />}

                  <h3 className="mt-4 text-xl font-semibold text-[#09090B]">
                    {activeTab === "saved" && "No saved trails yet"}
                    {activeTab === "created" && "Ready to record your first trail?"}
                    {activeTab === "completed" && "Your listening journal is waiting"}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm text-[#52525B]">
                    {activeTab === "saved" &&
                      "Bookmark any trail you want to walk later and it will appear right here."}
                    {activeTab === "created" &&
                      (isAuthenticated
                        ? "Pick two favorite corners nearby and capture your voice straight from the browser."
                        : "Sign in to map checkpoints, record stories, and publish your own trail.")}
                    {activeTab === "completed" &&
                      "Mark all stops finished on a trail to collect your First Footprint stamp."}
                  </p>
                  <Link
                    href={activeTab === "created" ? "/create" : "/explore"}
                    className="mt-6 rounded-full bg-[#09090B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#E14D2A] transition-colors"
                  >
                    {activeTab === "created" ? "Create a trail" : "Explore trails"}
                  </Link>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {activeList.map((trail) => (
                    <TrailCard key={trail.id} trail={trail} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </MotionConfig>
  );
}
