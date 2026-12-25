import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const trailCategoryValidator = v.union(
  v.literal("Hidden places"),
  v.literal("Local stories"),
  v.literal("Food and culture"),
  v.literal("Nature"),
  v.literal("History"),
  v.literal("Personal memories"),
  v.literal("Photography spots")
);

export const trailStatusValidator = v.union(
  v.literal("draft"),
  v.literal("published"),
  v.literal("under_review"),
  v.literal("hidden")
);

export const difficultyValidator = v.union(
  v.literal("Easy stroll"),
  v.literal("Moderate walk"),
  v.literal("Hilly climb")
);

export const audioOriginValidator = v.union(
  v.literal("human_recording"),
  v.literal("uploaded_audio"),
  v.literal("sample_narration")
);

export const transcriptionStatusValidator = v.union(
  v.literal("waiting"),
  v.literal("uploading"),
  v.literal("processing"),
  v.literal("completed"),
  v.literal("failed")
);

export const stickerColorValidator = v.union(
  v.literal("coral"),
  v.literal("butter"),
  v.literal("lavender"),
  v.literal("pink"),
  v.literal("forest")
);

export const reportReasonValidator = v.union(
  v.literal("unsafe_location"),
  v.literal("inaccurate_story"),
  v.literal("harassment_or_hate"),
  v.literal("copyright_or_privacy"),
  v.literal("spam_or_fake_claim"),
  v.literal("other")
);

export default defineSchema({
  users: defineTable({
    username: v.optional(v.string()),
    displayName: v.string(),
    bio: v.string(),
    avatarUrl: v.optional(v.string()),
    role: v.union(v.literal("member"), v.literal("admin")),
    createdAt: v.number(),
  }).index("by_username", ["username"]),

  trails: defineTable({
    slug: v.string(),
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
    status: trailStatusValidator,
    audioOrigin: audioOriginValidator,
    creatorId: v.optional(v.id("users")),
    creatorName: v.string(),
    creatorRoleLabel: v.string(),
    isDemoSeed: v.boolean(),
    centerLat: v.number(),
    centerLng: v.number(),
    checkpointCount: v.number(),
    stickerColor: stickerColorValidator,
    reactionCount: v.number(),
    bookmarkCount: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_category_status", ["category", "status"])
    .index("by_creator", ["creatorId"])
    .searchIndex("search_trails", {
      searchField: "title",
      filterFields: ["status", "category"],
    }),

  checkpoints: defineTable({
    trailId: v.id("trails"),
    order: v.number(),
    title: v.string(),
    description: v.string(),
    locationLabel: v.string(),
    lat: v.number(),
    lng: v.number(),
    audioStorageId: v.optional(v.id("_storage")),
    audioDurationSeconds: v.number(),
    audioOrigin: audioOriginValidator,
    narrationScript: v.string(),
    transcript: v.optional(v.string()),
    transcriptionStatus: transcriptionStatusValidator,
    transcriptionError: v.optional(v.string()),
    assemblyAiTranscriptId: v.optional(v.string()),
    challenge: v.optional(
      v.object({
        kind: v.union(v.literal("observation"), v.literal("question")),
        prompt: v.string(),
        hint: v.optional(v.string()),
        expectedKeyword: v.optional(v.string()),
      })
    ),
    createdAt: v.number(),
  })
    .index("by_trail", ["trailId", "order"])
    .index("by_audio_storage", ["audioStorageId"]),

  trailProgress: defineTable({
    userId: v.id("users"),
    trailId: v.id("trails"),
    completedCheckpointIds: v.array(v.id("checkpoints")),
    unlockedCheckpointIds: v.array(v.id("checkpoints")),
    challengeNotes: v.array(
      v.object({
        checkpointId: v.id("checkpoints"),
        note: v.string(),
      })
    ),
    currentCheckpointIndex: v.number(),
    completedAt: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_trail", ["userId", "trailId"]),

  bookmarks: defineTable({
    userId: v.id("users"),
    trailId: v.id("trails"),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_trail", ["userId", "trailId"]),

  reactions: defineTable({
    userId: v.id("users"),
    trailId: v.id("trails"),
    createdAt: v.number(),
  })
    .index("by_user_trail", ["userId", "trailId"])
    .index("by_trail", ["trailId"]),

  reports: defineTable({
    trailId: v.id("trails"),
    reporterId: v.id("users"),
    reason: reportReasonValidator,
    details: v.string(),
    status: v.union(
      v.literal("open"),
      v.literal("reviewed"),
      v.literal("dismissed")
    ),
    reviewedBy: v.optional(v.id("users")),
    createdAt: v.number(),
    resolvedAt: v.optional(v.number()),
  })
    .index("by_status", ["status"])
    .index("by_trail", ["trailId"]),

  siteMetrics: defineTable({
    key: v.string(),
    count: v.number(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),
});
