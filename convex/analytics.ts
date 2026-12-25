import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const VISITS_KEY = "talefoot_visits";

/**
 * Returns the real visit count stored in Convex.
 * Never fabricates or inflates numbers.
 */
export const getVisitCount = query({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const row = await ctx.db
      .query("siteMetrics")
      .withIndex("by_key", (q) => q.eq("key", VISITS_KEY))
      .first();
    return row?.count ?? 0;
  },
});

/**
 * Records a genuine browser-session visit atomically in Convex.
 * Clients guard calls with sessionStorage so reloads in the same tab do not double count.
 */
export const recordVisit = mutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const now = Date.now();
    const row = await ctx.db
      .query("siteMetrics")
      .withIndex("by_key", (q) => q.eq("key", VISITS_KEY))
      .first();

    if (!row) {
      await ctx.db.insert("siteMetrics", {
        key: VISITS_KEY,
        count: 1,
        updatedAt: now,
      });
      return 1;
    }

    const next = row.count + 1;
    await ctx.db.patch(row._id, {
      count: next,
      updatedAt: now,
    });
    return next;
  },
});
