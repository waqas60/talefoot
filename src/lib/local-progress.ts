"use client";

export interface LocalTrailProgress {
  trailSlug: string;
  completedCheckpointIds: string[];
  challengeNotes: Record<string, string>;
  unlockedCheckpointIds: string[];
  currentCheckpointIndex: number;
  updatedAt: number;
  completedAt?: number;
}

const PROGRESS_PREFIX = "talefoot:progress:";
const BOOKMARKS_KEY = "talefoot:bookmarks";
const REACTIONS_KEY = "talefoot:reactions";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadLocalProgress(trailSlug: string): LocalTrailProgress {
  const empty: LocalTrailProgress = {
    trailSlug,
    completedCheckpointIds: [],
    challengeNotes: {},
    unlockedCheckpointIds: [],
    currentCheckpointIndex: 0,
    updatedAt: Date.now(),
  };
  if (!isBrowser()) return empty;
  try {
    const raw = window.localStorage.getItem(`${PROGRESS_PREFIX}${trailSlug}`);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<LocalTrailProgress>;
    return {
      trailSlug,
      completedCheckpointIds: Array.isArray(parsed.completedCheckpointIds)
        ? parsed.completedCheckpointIds
        : [],
      challengeNotes:
        parsed.challengeNotes && typeof parsed.challengeNotes === "object"
          ? parsed.challengeNotes
          : {},
      unlockedCheckpointIds: Array.isArray(parsed.unlockedCheckpointIds)
        ? parsed.unlockedCheckpointIds
        : [],
      currentCheckpointIndex:
        typeof parsed.currentCheckpointIndex === "number"
          ? parsed.currentCheckpointIndex
          : 0,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      completedAt: parsed.completedAt,
    };
  } catch {
    return empty;
  }
}

export function saveLocalProgress(progress: LocalTrailProgress): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(
      `${PROGRESS_PREFIX}${progress.trailSlug}`,
      JSON.stringify({ ...progress, updatedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota issues
  }
}

export function loadLocalBookmarks(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleLocalBookmark(trailSlug: string): string[] {
  const current = new Set(loadLocalBookmarks());
  if (current.has(trailSlug)) {
    current.delete(trailSlug);
  } else {
    current.add(trailSlug);
  }
  const next = Array.from(current);
  if (isBrowser()) {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function loadLocalReactions(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(REACTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleLocalReaction(trailSlug: string): string[] {
  const current = new Set(loadLocalReactions());
  if (current.has(trailSlug)) {
    current.delete(trailSlug);
  } else {
    current.add(trailSlug);
  }
  const next = Array.from(current);
  if (isBrowser()) {
    try {
      window.localStorage.setItem(REACTIONS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}
