"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, LogOut, Mic, Plus } from "lucide-react";
import { loadLocalBookmarks, loadLocalProgress } from "@/lib/local-progress";
import type { TrailDetailDTO } from "@/lib/types";
import { TrailCard } from "./TrailCard";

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

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onUpdateBio) return;
    await onUpdateBio(draftName.trim() || "Explorer", draftBio.trim());
    setEditing(false);
    setSaveMessage("Profile updated.");
    window.setTimeout(() => setSaveMessage(null), 2500);
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 space-y-12">
      {/* Header card */}
      <section className="postcard rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#09090B] font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#FFFFFF]">
              {(userName || "E").charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="font-sans font-semibold tracking-[-0.025em] text-2xl sm:text-3xl font-semibold text-[#09090B]">
                {isAuthenticated ? userName || "Explorer" : "Guest Explorer"}
              </h1>
              <p className="mt-1 text-sm text-[#52525B]">
                {isAuthenticated
                  ? userBio || "Add a short note about the places and stories you love."
                  : "Browsing locally in demo mode. Saved trails and progress live in this browser until you sign in."}
              </p>
              {userRole === "admin" && (
                <Link
                  href="/admin"
                  className="mt-2 inline-block rounded-full bg-[#F4F4F5] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#09090B]"
                >
                  Admin · Open moderation queue →
                </Link>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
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
                  className="rounded-full border border-[#09090B]/20 bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
                >
                  {editing ? "Cancel edit" : "Edit profile"}
                </button>
                <button
                  type="button"
                  onClick={() => onSignOut?.()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#09090B]/20 px-4 py-2 text-xs font-semibold text-[#52525B] hover:bg-[#F4F4F5]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="rounded-full bg-[#09090B] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#09090B]"
              >
                Sign in / Create account
              </Link>
            )}
          </div>
        </div>

        {editing && (
          <form onSubmit={handleSaveProfile} className="mt-6 grid gap-3 border-t border-solid border-[#09090B]/15 pt-5 sm:grid-cols-2">
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Display name"
              className="rounded-xl border border-[#09090B]/18 bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#09090B]"
            />
            <input
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              placeholder="Short biography"
              className="rounded-xl border border-[#09090B]/18 bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#09090B]"
            />
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="rounded-full bg-[#09090B] px-5 py-2 text-xs font-semibold text-[#FFFFFF]"
              >
                Save profile
              </button>
            </div>
          </form>
        )}

        {saveMessage && (
          <p className="mt-4 text-xs font-medium text-[#09090B]">{saveMessage}</p>
        )}
      </section>

      {/* Created trails */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
            <Mic className="h-5 w-5 text-[#E14D2A]" aria-hidden="true" />
            Trails you created
          </h2>
          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E14D2A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#C93D1D]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New trail
          </Link>
        </div>

        {createdTrails.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-solid border-[#09090B]/18 bg-[#FFFFFF] p-8 text-center text-sm text-[#52525B]">
            {isAuthenticated
              ? "You haven't created a trail yet. Pick two or three corners of your neighborhood and record your first story."
              : "Sign in to create and publish your own audio trails."}
          </p>
        ) : (
          <div className="mt-5 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {createdTrails.map((trail) => (
              <TrailCard key={trail.id} trail={trail} />
            ))}
          </div>
        )}
      </section>

      {/* Saved trails */}
      <section>
        <h2 className="inline-flex items-center gap-2 font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
          <Bookmark className="h-5 w-5 text-[#09090B]" aria-hidden="true" />
          Saved trails
        </h2>
        {effectiveSaved.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-solid border-[#09090B]/18 bg-[#FFFFFF] p-8 text-center text-sm text-[#52525B]">
            Bookmark any trail from its detail page to find it here later.
          </p>
        ) : (
          <div className="mt-5 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {effectiveSaved.map((trail) => (
              <TrailCard key={trail.id} trail={trail} />
            ))}
          </div>
        )}
      </section>

      {/* Completed trails */}
      <section>
        <h2 className="inline-flex items-center gap-2 font-sans font-semibold tracking-[-0.025em] text-2xl font-semibold text-[#09090B]">
          <CheckCircle2 className="h-5 w-5 text-[#09090B]" aria-hidden="true" />
          Completed trails
        </h2>
        {effectiveCompleted.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-solid border-[#09090B]/18 bg-[#FFFFFF] p-8 text-center text-sm text-[#52525B]">
            Finish every checkpoint on a trail to add it to your listening journal.
          </p>
        ) : (
          <div className="mt-5 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {effectiveCompleted.map((trail) => (
              <TrailCard key={trail.id} trail={trail} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
