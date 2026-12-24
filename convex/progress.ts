import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getOptionalUser, requireUser } from "./lib/permissions";

export const getMyInteractionsForTrail = query({
  args: { trailId: v.id("trails") },
  handler: async (ctx, args) => {
    const user = await getOptionalUser(ctx);
    if (!user) {
      return { bookmarked: false, reacted: false, progress: null };
    }

    const bookmark = await ctx.db
      .query("bookmarks")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    const reaction = await ctx.db
      .query("reactions")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    const progress = await ctx.db
      .query("trailProgress")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    return {
      bookmarked: Boolean(bookmark),
      reacted: Boolean(reaction),
      progress: progress
        ? {
            completedCheckpointIds: progress.completedCheckpointIds.map(String),
            unlockedCheckpointIds: progress.unlockedCheckpointIds.map(String),
            challengeNotes: Object.fromEntries(
              progress.challengeNotes.map((n) => [String(n.checkpointId), n.note])
            ),
            currentCheckpointIndex: progress.currentCheckpointIndex,
            completedAt: progress.completedAt ?? null,
          }
        : null,
    };
  },
});

export const toggleBookmark = mutation({
  args: { trailId: v.id("trails") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");

    const existing = await ctx.db
      .query("bookmarks")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    if (existing) {
      await ctx.db.delete(existing._id);
      await ctx.db.patch(trail._id, {
        bookmarkCount: Math.max(0, trail.bookmarkCount - 1),
      });
      return { bookmarked: false };
    }

    await ctx.db.insert("bookmarks", {
      userId: user._id,
      trailId: args.trailId,
      createdAt: Date.now(),
    });
    await ctx.db.patch(trail._id, {
      bookmarkCount: trail.bookmarkCount + 1,
    });
    return { bookmarked: true };
  },
});

export const toggleReaction = mutation({
  args: { trailId: v.id("trails") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");

    const existing = await ctx.db
      .query("reactions")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    if (existing) {
      await ctx.db.delete(existing._id);
      await ctx.db.patch(trail._id, {
        reactionCount: Math.max(0, trail.reactionCount - 1),
      });
      return { reacted: false };
    }

    await ctx.db.insert("reactions", {
      userId: user._id,
      trailId: args.trailId,
      createdAt: Date.now(),
    });
    await ctx.db.patch(trail._id, {
      reactionCount: trail.reactionCount + 1,
    });
    return { reacted: true };
  },
});

export const markCheckpointCompleted = mutation({
  args: {
    trailId: v.id("trails"),
    checkpointId: v.id("checkpoints"),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");

    const checkpoints = await ctx.db
      .query("checkpoints")
      .withIndex("by_trail", (q) => q.eq("trailId", args.trailId))
      .collect();

    const existing = await ctx.db
      .query("trailProgress")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    const now = Date.now();
    if (!existing) {
      const completed = [args.checkpointId];
      const allDone = checkpoints.length > 0 && completed.length >= checkpoints.length;
      await ctx.db.insert("trailProgress", {
        userId: user._id,
        trailId: args.trailId,
        completedCheckpointIds: completed,
        unlockedCheckpointIds: [args.checkpointId],
        challengeNotes: [],
        currentCheckpointIndex: 0,
        completedAt: allDone ? now : undefined,
        updatedAt: now,
      });
      return { completedCount: 1, finished: allDone };
    }

    const set = new Set(existing.completedCheckpointIds);
    set.add(args.checkpointId);
    const completed = Array.from(set);
    const allDone = checkpoints.length > 0 && completed.length >= checkpoints.length;

    await ctx.db.patch(existing._id, {
      completedCheckpointIds: completed,
      completedAt: allDone ? existing.completedAt ?? now : undefined,
      updatedAt: now,
    });
    return { completedCount: completed.length, finished: allDone };
  },
});

export const saveChallengeNote = mutation({
  args: {
    trailId: v.id("trails"),
    checkpointId: v.id("checkpoints"),
    note: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trimmed = args.note.trim().slice(0, 400);
    const existing = await ctx.db
      .query("trailProgress")
      .withIndex("by_user_trail", (q) =>
        q.eq("userId", user._id).eq("trailId", args.trailId)
      )
      .first();

    const now = Date.now();
    if (!existing) {
      await ctx.db.insert("trailProgress", {
        userId: user._id,
        trailId: args.trailId,
        completedCheckpointIds: [],
        unlockedCheckpointIds: [args.checkpointId],
        challengeNotes: [{ checkpointId: args.checkpointId, note: trimmed }],
        currentCheckpointIndex: 0,
        updatedAt: now,
      });
      return null;
    }

    const filtered = existing.challengeNotes.filter(
      (n) => n.checkpointId !== args.checkpointId
    );
    if (trimmed) {
      filtered.push({ checkpointId: args.checkpointId, note: trimmed });
    }
    await ctx.db.patch(existing._id, {
      challengeNotes: filtered,
      updatedAt: now,
    });
    return null;
  },
});

export const listMySavedAndCompleted = query({
  args: {},
  handler: async (ctx) => {
    const user = await getOptionalUser(ctx);
    if (!user) return { savedTrailSlugs: [] as string[], completedTrailSlugs: [] as string[] };

    const bookmarks = await ctx.db
      .query("bookmarks")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
    const savedSlugs: string[] = [];
    for (const bm of bookmarks) {
      const t = await ctx.db.get(bm.trailId);
      if (t) savedSlugs.push(t.slug);
    }

    const progresses = await ctx.db
      .query("trailProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
    const completedSlugs: string[] = [];
    for (const p of progresses) {
      if (p.completedAt) {
        const t = await ctx.db.get(p.trailId);
        if (t) completedSlugs.push(t.slug);
      }
    }

    return { savedTrailSlugs: savedSlugs, completedTrailSlugs: completedSlugs };
  },
});
