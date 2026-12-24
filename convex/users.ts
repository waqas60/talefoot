import { v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import {
  getOptionalUser,
  isAdminUsernameConfigured,
  requireUser,
} from "./lib/permissions";

export const createUserFromAuth = internalMutation({
  args: {
    method: v.object({
      name: v.literal("usernamePassword"),
      profile: v.object({}),
    }),
  },
  returns: v.id("users"),
  handler: async (ctx) => {
    return await ctx.db.insert("users", {
      displayName: "Storyteller",
      bio: "",
      role: "member",
      createdAt: Date.now(),
    });
  },
});

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    return await getOptionalUser(ctx);
  },
});

export const syncUsernameAndRole = mutation({
  args: {
    username: v.string(),
    displayName: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const cleanedUsername = args.username.trim().slice(0, 48);
    const cleanedName = (args.displayName ?? user.displayName ?? cleanedUsername)
      .trim()
      .slice(0, 64);

    // Promote to admin ONLY if username matches server-side ADMIN_USERNAMES env list
    const shouldBeAdmin = isAdminUsernameConfigured(cleanedUsername);

    await ctx.db.patch(user._id, {
      username: cleanedUsername || user.username,
      displayName: cleanedName === "Storyteller" && cleanedUsername ? cleanedUsername : cleanedName,
      role: shouldBeAdmin ? "admin" : user.role,
    });
    return await ctx.db.get(user._id);
  },
});

export const updateProfile = mutation({
  args: {
    displayName: v.string(),
    bio: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const displayName = args.displayName.trim().slice(0, 64);
    const bio = args.bio.trim().slice(0, 300);
    if (displayName.length < 2) {
      throw new Error("Display name must be at least 2 characters.");
    }
    await ctx.db.patch(user._id, { displayName, bio });
    return await ctx.db.get(user._id);
  },
});
