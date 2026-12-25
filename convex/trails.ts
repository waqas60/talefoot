import { ConvexError, v } from "convex/values";
import { mutation, query, type QueryCtx } from "./_generated/server";
import type { Doc, Id } from "./_generated/dataModel";
import {
  audioOriginValidator,
  difficultyValidator,
  stickerColorValidator,
  trailCategoryValidator,
  trailStatusValidator,
} from "./schema";
import { getOptionalUser, requireUser } from "./lib/permissions";

function makeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "trail"}-${suffix}`;
}

async function hydrateTrailWithCheckpoints(
  ctx: QueryCtx,
  trail: Doc<"trails">
) {
  const checkpoints = await ctx.db
    .query("checkpoints")
    .withIndex("by_trail", (q) => q.eq("trailId", trail._id))
    .collect();

  const sorted = [...checkpoints].sort((a, b) => a.order - b.order);
  const hydratedCheckpoints = await Promise.all(
    sorted.map(async (cp) => {
      const audioUrl = cp.audioStorageId
        ? await ctx.storage.getUrl(cp.audioStorageId)
        : trail.isDemoSeed
          ? `/audio/${trail.slug}-${cp.order}.mp3`
          : null;
      return {
        id: String(cp._id),
        trailId: String(cp.trailId),
        order: cp.order,
        title: cp.title,
        description: cp.description,
        locationLabel: cp.locationLabel,
        lat: cp.lat,
        lng: cp.lng,
        audioUrl,
        audioStorageId: cp.audioStorageId ? String(cp.audioStorageId) : null,
        audioDurationSeconds: cp.audioDurationSeconds,
        audioOrigin: cp.audioOrigin,
        narrationScript: cp.narrationScript,
        transcript: cp.transcript ?? null,
        transcriptionStatus: cp.transcriptionStatus,
        transcriptionError: cp.transcriptionError ?? null,
        assemblyAiTranscriptId: cp.assemblyAiTranscriptId ?? null,
        challenge: cp.challenge ?? null,
      };
    })
  );

  return {
    id: String(trail._id),
    slug: trail.slug,
    title: trail.title,
    subtitle: trail.subtitle,
    description: trail.description,
    category: trail.category,
    locationName: trail.locationName,
    country: trail.country,
    coverImageUrl: trail.coverImageUrl,
    coverAlt: trail.coverAlt,
    estimatedMinutes: trail.estimatedMinutes,
    difficulty: trail.difficulty,
    checkpointCount: hydratedCheckpoints.length || trail.checkpointCount,
    status: trail.status,
    audioOrigin: trail.audioOrigin,
    creatorId: trail.creatorId ? String(trail.creatorId) : null,
    creatorName: trail.creatorName,
    creatorRoleLabel: trail.creatorRoleLabel,
    isDemoSeed: trail.isDemoSeed,
    centerLat: trail.centerLat,
    centerLng: trail.centerLng,
    stickerColor: trail.stickerColor,
    reactionCount: trail.reactionCount,
    bookmarkCount: trail.bookmarkCount,
    createdAt: trail.createdAt,
    checkpointsPreview: hydratedCheckpoints.map((cp) => ({
      id: cp.id,
      order: cp.order,
      title: cp.title,
      lat: cp.lat,
      lng: cp.lng,
    })),
    checkpoints: hydratedCheckpoints,
  };
}

export const listPublished = query({
  args: {
    category: v.optional(trailCategoryValidator),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const qText = args.search?.trim();
    let trails: Doc<"trails">[];

    if (qText) {
      const searchQuery = ctx.db
        .query("trails")
        .withSearchIndex("search_trails", (q) => {
          const base = q.search("title", qText).eq("status", "published");
          return args.category ? base.eq("category", args.category) : base;
        });
      trails = await searchQuery.take(50);
    } else if (args.category) {
      trails = await ctx.db
        .query("trails")
        .withIndex("by_category_status", (q) =>
          q.eq("category", args.category!).eq("status", "published")
        )
        .take(50);
    } else {
      trails = await ctx.db
        .query("trails")
        .withIndex("by_status", (q) => q.eq("status", "published"))
        .take(50);
    }

    trails.sort((a, b) => b.createdAt - a.createdAt);
    return await Promise.all(
      trails.map((t) => hydrateTrailWithCheckpoints(ctx, t))
    );
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const trail = await ctx.db
      .query("trails")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (!trail) return null;

    if (trail.status !== "published") {
      const user = await getOptionalUser(ctx);
      const canSee =
        user &&
        (user.role === "admin" ||
          (trail.creatorId && trail.creatorId === user._id));
      if (!canSee) return null;
    }

    return await hydrateTrailWithCheckpoints(ctx, trail);
  },
});

export const listMine = query({
  args: {},
  handler: async (ctx) => {
    const user = await getOptionalUser(ctx);
    if (!user) return [];
    const trails = await ctx.db
      .query("trails")
      .withIndex("by_creator", (q) => q.eq("creatorId", user._id))
      .collect();
    trails.sort((a, b) => b.createdAt - a.createdAt);
    return await Promise.all(
      trails.map((t) => hydrateTrailWithCheckpoints(ctx, t))
    );
  },
});

export const generateAudioUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

const checkpointCreateArg = v.object({
  title: v.string(),
  description: v.string(),
  locationLabel: v.string(),
  lat: v.number(),
  lng: v.number(),
  audioStorageId: v.optional(v.id("_storage")),
  audioDurationSeconds: v.number(),
  audioOrigin: audioOriginValidator,
  narrationScript: v.string(),
  challenge: v.optional(
    v.object({
      kind: v.union(v.literal("observation"), v.literal("question")),
      prompt: v.string(),
      hint: v.optional(v.string()),
    })
  ),
});

export const createTrailWithCheckpoints = mutation({
  args: {
    title: v.string(),
    subtitle: v.string(),
    description: v.string(),
    category: trailCategoryValidator,
    locationName: v.string(),
    country: v.string(),
    coverImageUrl: v.string(),
    coverAlt: v.string(),
    estimatedMinutes: v.number(),
    difficulty: difficultyValidator,
    status: v.union(v.literal("draft"), v.literal("published")),
    stickerColor: v.optional(stickerColorValidator),
    checkpoints: v.array(checkpointCreateArg),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    if (args.checkpoints.length < 2) {
      throw new ConvexError("Add at least 2 checkpoints to create a trail.");
    }

    const now = Date.now();
    const hasHuman = args.checkpoints.some(
      (c) => c.audioOrigin === "human_recording"
    );
    const hasUpload = args.checkpoints.some(
      (c) => c.audioOrigin === "uploaded_audio"
    );

    const avgLat =
      args.checkpoints.reduce((acc, c) => acc + c.lat, 0) /
      args.checkpoints.length;
    const avgLng =
      args.checkpoints.reduce((acc, c) => acc + c.lng, 0) /
      args.checkpoints.length;

    const palette: Array<"coral" | "butter" | "lavender" | "pink" | "forest"> = [
      "coral",
      "butter",
      "lavender",
      "pink",
      "forest",
    ];
    const stickerColor =
      args.stickerColor ?? palette[Math.floor(now / 1000) % palette.length];

    const slug = makeSlug(args.title);

    const trailId = await ctx.db.insert("trails", {
      slug,
      title: args.title.trim(),
      subtitle: args.subtitle.trim(),
      description: args.description.trim(),
      category: args.category,
      locationName: args.locationName.trim(),
      country: args.country.trim(),
      coverImageUrl: args.coverImageUrl.trim(),
      coverAlt: args.coverAlt.trim(),
      estimatedMinutes: Math.max(5, Math.min(360, Math.round(args.estimatedMinutes))),
      difficulty: args.difficulty,
      status: args.status,
      audioOrigin: hasHuman
        ? "human_recording"
        : hasUpload
          ? "uploaded_audio"
          : "sample_narration",
      creatorId: user._id,
      creatorName: user.displayName || user.username || "Contributor",
      creatorRoleLabel: "Community contributor",
      isDemoSeed: false,
      centerLat: avgLat,
      centerLng: avgLng,
      checkpointCount: args.checkpoints.length,
      stickerColor,
      reactionCount: 0,
      bookmarkCount: 0,
      createdAt: now,
      updatedAt: now,
    });

    const createdCheckpointIds: Array<{ id: Id<"checkpoints">; hasAudio: boolean }> = [];

    for (let i = 0; i < args.checkpoints.length; i++) {
      const cp = args.checkpoints[i];
      const hasAudio = Boolean(cp.audioStorageId);
      const cpId = await ctx.db.insert("checkpoints", {
        trailId,
        order: i + 1,
        title: cp.title.trim(),
        description: cp.description.trim(),
        locationLabel: cp.locationLabel.trim(),
        lat: cp.lat,
        lng: cp.lng,
        audioStorageId: cp.audioStorageId,
        audioDurationSeconds: Math.max(0, Math.round(cp.audioDurationSeconds)),
        audioOrigin: cp.audioOrigin,
        narrationScript: cp.narrationScript.trim(),
        transcript: cp.narrationScript.trim() || undefined,
        transcriptionStatus: hasAudio ? "waiting" : "completed",
        challenge: cp.challenge,
        createdAt: now + i,
      });
      createdCheckpointIds.push({ id: cpId, hasAudio });
    }

    return { trailId, slug, checkpoints: createdCheckpointIds };
  },
});

export const updateTrailStatus = mutation({
  args: {
    trailId: v.id("trails"),
    status: trailStatusValidator,
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");

    const isOwner = trail.creatorId && trail.creatorId === user._id;
    const isAdmin = user.role === "admin";
    if (!isOwner && !isAdmin) {
      throw new ConvexError("You do not have permission to update this trail.");
    }
    if (!isAdmin && (args.status === "under_review" || args.status === "hidden") && !isOwner) {
      throw new ConvexError("Only moderators can apply review status.");
    }

    await ctx.db.patch(args.trailId, {
      status: args.status,
      updatedAt: Date.now(),
    });
    return args.status;
  },
});

export const deleteTrail = mutation({
  args: { trailId: v.id("trails") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");
    const isOwner = trail.creatorId && trail.creatorId === user._id;
    if (!isOwner && user.role !== "admin") {
      throw new ConvexError("You can only delete your own trails.");
    }

    const cps = await ctx.db
      .query("checkpoints")
      .withIndex("by_trail", (q) => q.eq("trailId", args.trailId))
      .collect();
    for (const cp of cps) {
      if (cp.audioStorageId) {
        await ctx.storage.delete(cp.audioStorageId);
      }
      await ctx.db.delete(cp._id);
    }
    await ctx.db.delete(args.trailId);
    return null;
  },
});
