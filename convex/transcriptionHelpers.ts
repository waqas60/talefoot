import { v } from "convex/values";
import { internalMutation, internalQuery } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { transcriptionStatusValidator } from "./schema";

export const getCheckpointForTranscription = internalQuery({
  args: { checkpointId: v.id("checkpoints") },
  handler: async (ctx, args) => {
    const cp = await ctx.db.get(args.checkpointId);
    if (!cp) return null;
    const trail = await ctx.db.get(cp.trailId);
    return {
      _id: cp._id,
      audioStorageId: cp.audioStorageId,
      trailCreatorId: trail?.creatorId ?? null,
    };
  },
});

export const isUserAdmin = internalQuery({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId as Id<"users">);
    return user?.role === "admin";
  },
});

export const setTranscriptionState = internalMutation({
  args: {
    checkpointId: v.id("checkpoints"),
    status: transcriptionStatusValidator,
    transcript: v.optional(v.string()),
    error: v.optional(v.string()),
    assemblyAiTranscriptId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.checkpointId, {
      transcriptionStatus: args.status,
      ...(args.transcript !== undefined ? { transcript: args.transcript } : {}),
      transcriptionError: args.error,
      ...(args.assemblyAiTranscriptId !== undefined
        ? { assemblyAiTranscriptId: args.assemblyAiTranscriptId }
        : {}),
    });
    return null;
  },
});
