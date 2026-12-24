import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { reportReasonValidator, trailStatusValidator } from "./schema";
import { requireAdmin, requireUser } from "./lib/permissions";

export const submitReport = mutation({
  args: {
    trailId: v.id("trails"),
    reason: reportReasonValidator,
    details: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const trail = await ctx.db.get(args.trailId);
    if (!trail) throw new ConvexError("Trail not found.");

    const details = args.details.trim();
    if (details.length < 10) {
      throw new ConvexError("Please provide at least 10 characters describing the issue.");
    }

    return await ctx.db.insert("reports", {
      trailId: args.trailId,
      reporterId: user._id,
      reason: args.reason,
      details: details.slice(0, 800),
      status: "open",
      createdAt: Date.now(),
    });
  },
});

export const listReportsForAdmin = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const reports = await ctx.db.query("reports").order("desc").take(100);
    return await Promise.all(
      reports.map(async (r) => {
        const trail = await ctx.db.get(r.trailId);
        return {
          id: String(r._id),
          trailId: String(r.trailId),
          trailTitle: trail?.title ?? "Deleted trail",
          trailSlug: trail?.slug ?? "",
          trailStatus: trail?.status ?? "hidden",
          reason: r.reason,
          details: r.details,
          status: r.status,
          createdAt: r.createdAt,
        };
      })
    );
  },
});

export const resolveReport = mutation({
  args: {
    reportId: v.id("reports"),
    resolution: v.union(v.literal("reviewed"), v.literal("dismissed")),
    newTrailStatus: v.optional(trailStatusValidator),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const report = await ctx.db.get(args.reportId);
    if (!report) throw new ConvexError("Report not found.");

    await ctx.db.patch(args.reportId, {
      status: args.resolution,
      reviewedBy: admin._id,
      resolvedAt: Date.now(),
    });

    if (args.newTrailStatus) {
      const trail = await ctx.db.get(report.trailId);
      if (trail) {
        await ctx.db.patch(trail._id, {
          status: args.newTrailStatus,
          updatedAt: Date.now(),
        });
      }
    }
    return null;
  },
});
