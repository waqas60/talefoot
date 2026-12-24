import { mutation } from "./_generated/server";
import { SEED_TRAILS } from "../src/lib/seed-data";

/**
 * Idempotently seeds Talefoot's 3 clearly labelled sample trails.
 * Creates NO fake user accounts, reviews, or activity metrics.
 */
export const seedDemoTrails = mutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    let inserted = 0;

    for (let i = 0; i < SEED_TRAILS.length; i++) {
      const seed = SEED_TRAILS[i];
      const existing = await ctx.db
        .query("trails")
        .withIndex("by_slug", (q) => q.eq("slug", seed.slug))
        .first();
      if (existing) continue;

      const trailId = await ctx.db.insert("trails", {
        slug: seed.slug,
        title: seed.title,
        subtitle: seed.subtitle,
        description: seed.description,
        category: seed.category,
        locationName: seed.locationName,
        country: seed.country,
        coverImageUrl: seed.coverImageUrl,
        coverAlt: seed.coverAlt,
        estimatedMinutes: seed.estimatedMinutes,
        difficulty: seed.difficulty,
        status: seed.status,
        audioOrigin: seed.audioOrigin,
        creatorName: seed.creatorName,
        creatorRoleLabel: seed.creatorRoleLabel,
        isDemoSeed: true,
        centerLat: seed.centerLat,
        centerLng: seed.centerLng,
        checkpointCount: seed.checkpoints.length,
        stickerColor: seed.stickerColor,
        reactionCount: 0,
        bookmarkCount: 0,
        createdAt: now - i * 86_400_000,
        updatedAt: now,
      });

      for (const cp of seed.checkpoints) {
        await ctx.db.insert("checkpoints", {
          trailId,
          order: cp.order,
          title: cp.title,
          description: cp.description,
          locationLabel: cp.locationLabel,
          lat: cp.lat,
          lng: cp.lng,
          audioDurationSeconds: cp.audioDurationSeconds,
          audioOrigin: cp.audioOrigin,
          narrationScript: cp.narrationScript,
          transcript: cp.transcript,
          transcriptionStatus: cp.transcriptionStatus,
          challenge: cp.challenge,
          createdAt: now,
        });
      }
      inserted++;
    }

    return { inserted, totalSeedTrails: SEED_TRAILS.length };
  },
});
