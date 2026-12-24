"use node";

import { AssemblyAI } from "assemblyai";
import { v } from "convex/values";
import { action } from "./_generated/server";
import { internal } from "./_generated/api";
import { getAuthUserId } from "@convex-dev/auth/server";

/**
 * Genuine server-side AssemblyAI transcription action.
 * Reads ASSEMBLYAI_API_KEY exclusively on the Convex Node runtime.
 * Never exposes credentials to client code.
 */
export const transcribeCheckpointAudio = action({
  args: {
    checkpointId: v.id("checkpoints"),
  },
  handler: async (ctx, args): Promise<{ status: "completed" | "failed"; transcript?: string; error?: string }> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Authentication required to request transcription.");
    }

    const checkpoint = await ctx.runQuery(
      internal.transcriptionHelpers.getCheckpointForTranscription,
      { checkpointId: args.checkpointId }
    );
    if (!checkpoint) {
      throw new Error("Checkpoint not found.");
    }

    const isOwner = checkpoint.trailCreatorId === userId;
    const isAdmin = await ctx.runQuery(internal.transcriptionHelpers.isUserAdmin, {
      userId,
    });
    if (!isOwner && !isAdmin) {
      throw new Error("Only the trail creator or an admin can run transcription.");
    }

    if (!checkpoint.audioStorageId) {
      await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
        checkpointId: args.checkpointId,
        status: "failed",
        error: "No audio file is attached to this checkpoint.",
      });
      return { status: "failed", error: "No audio file is attached to this checkpoint." };
    }

    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey || apiKey === "your_assemblyai_api_key") {
      const msg =
        "AssemblyAI is not configured yet. Add ASSEMBLYAI_API_KEY to your Convex environment variables to transcribe uploaded audio.";
      await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
        checkpointId: args.checkpointId,
        status: "failed",
        error: msg,
      });
      return { status: "failed", error: msg };
    }

    await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
      checkpointId: args.checkpointId,
      status: "uploading",
    });

    const audioUrl = await ctx.storage.getUrl(checkpoint.audioStorageId);
    if (!audioUrl) {
      const msg = "Could not obtain a signed URL for the stored audio asset.";
      await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
        checkpointId: args.checkpointId,
        status: "failed",
        error: msg,
      });
      return { status: "failed", error: msg };
    }

    await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
      checkpointId: args.checkpointId,
      status: "processing",
    });

    try {
      const client = new AssemblyAI({ apiKey });
      const transcript = await client.transcripts.transcribe({
        audio: audioUrl,
      });

      if (transcript.status === "error") {
        const msg = transcript.error || "AssemblyAI could not process this recording.";
        await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
          checkpointId: args.checkpointId,
          status: "failed",
          error: msg,
          assemblyAiTranscriptId: transcript.id,
        });
        return { status: "failed", error: msg };
      }

      const text = (transcript.text ?? "").trim();
      await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
        checkpointId: args.checkpointId,
        status: "completed",
        transcript: text || "No speech detected in this recording.",
        assemblyAiTranscriptId: transcript.id,
      });

      return { status: "completed", transcript: text };
    } catch (err) {
      const msg =
        err instanceof Error
          ? `Transcription failed: ${err.message}`
          : "Unexpected error while calling AssemblyAI.";
      await ctx.runMutation(internal.transcriptionHelpers.setTranscriptionState, {
        checkpointId: args.checkpointId,
        status: "failed",
        error: msg,
      });
      return { status: "failed", error: msg };
    }
  },
});
