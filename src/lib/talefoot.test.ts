import { describe, expect, it } from "vitest";
import {
  formatDistance,
  haversineDistanceMeters,
  isWithinCheckpointRadius,
  totalRouteDistanceMeters,
} from "./geo";
import { formatAudioTime, formatDurationMinutes, slugify } from "./utils";
import { createTrailSchema, reportInputSchema } from "./validation";
import { buildSeedTrailDTOs } from "./seed-data";

describe("geo utilities", () => {
  it("calculates realistic distance between Alfama checkpoints", () => {
    const a = { lat: 38.7118, lng: -9.1301 };
    const b = { lat: 38.7124, lng: -9.1288 };
    const meters = haversineDistanceMeters(a, b);
    expect(meters).toBeGreaterThan(100);
    expect(meters).toBeLessThan(200);
  });

  it("checks checkpoint arrival radius accurately", () => {
    const cp = { lat: 37.7809, lng: -122.5112 };
    const nearby = { lat: 37.7811, lng: -122.5110 };
    const far = { lat: 37.7890, lng: -122.5000 };
    expect(isWithinCheckpointRadius(nearby, cp, 85)).toBe(true);
    expect(isWithinCheckpointRadius(far, cp, 85)).toBe(false);
  });

  it("sums total route distance across ordered checkpoints", () => {
    const pts = [
      { lat: 34.9989, lng: 135.7809 },
      { lat: 34.9984, lng: 135.7793 },
      { lat: 35.0002, lng: 135.7801 },
    ];
    const total = totalRouteDistanceMeters(pts);
    expect(total).toBeGreaterThan(300);
    expect(formatDistance(total)).toMatch(/m$/);
    expect(formatDistance(1450)).toBe("1.5 km");
  });
});

describe("formatting utilities", () => {
  it("slugifies trail titles cleanly", () => {
    expect(slugify("Before the Trams Wake in Alfama!")).toBe("before-the-trams-wake-in-alfama");
  });

  it("formats durations and audio timestamps", () => {
    expect(formatDurationMinutes(35)).toBe("35 min");
    expect(formatDurationMinutes(90)).toBe("1h 30m");
    expect(formatAudioTime(65)).toBe("1:05");
    expect(formatAudioTime(-4)).toBe("0:00");
  });
});

describe("validation schemas", () => {
  it("accepts a valid trail submission with 2 checkpoints", () => {
    const res = createTrailSchema.safeParse({
      title: "Morning Walk by the Pier",
      subtitle: "Salt air, seagulls, and old ferry pilings.",
      description: "A calm waterfront listening path through public boardwalk overlooks.",
      category: "Hidden places",
      locationName: "Harbor District",
      country: "United States",
      estimatedMinutes: 25,
      difficulty: "Easy stroll",
      coverImageUrl: "/images/hero-trail.jpg",
      coverAlt: "Warm sunlit cobblestone lane near the coast",
      status: "published",
      checkpoints: [
        {
          title: "North Pier Steps",
          description: "Stand along the wide wooden steps facing the bay.",
          locationLabel: "North Pier",
          lat: 37.808,
          lng: -122.417,
        },
        {
          title: "Bell Buoy Overlook",
          description: "Listen for the rhythmic clang carried by morning tide.",
          locationLabel: "Harbor Overlook",
          lat: 37.809,
          lng: -122.415,
        },
      ],
    });
    expect(res.success).toBe(true);
  });

  it("rejects trails with fewer than 2 checkpoints", () => {
    const res = createTrailSchema.safeParse({
      title: "Solo Spot",
      subtitle: "Not enough stops yet.",
      description: "Only one spot provided so validation should stop publish.",
      category: "Local stories",
      locationName: "Downtown",
      country: "Portugal",
      estimatedMinutes: 15,
      difficulty: "Easy stroll",
      coverImageUrl: "/images/trail-lisbon.jpg",
      coverAlt: "Lisbon steps",
      checkpoints: [
        {
          title: "Stop 1",
          description: "A single stop on a hillside staircase.",
          locationLabel: "Alfama",
          lat: 38.711,
          lng: -9.13,
        },
      ],
    });
    expect(res.success).toBe(false);
  });

  it("validates moderation reports", () => {
    expect(
      reportInputSchema.safeParse({
        reason: "unsafe_location",
        details: "This pin sits on an active road crossing with no sidewalk.",
      }).success
    ).toBe(true);
    expect(
      reportInputSchema.safeParse({
        reason: "unsafe_location",
        details: "bad",
      }).success
    ).toBe(false);
  });
});

describe("seed demo trails integrity", () => {
  it("provides 10 clearly labelled sample trails with zero fake stats", () => {
    const trails = buildSeedTrailDTOs();
    expect(trails.length).toBe(10);
    for (const trail of trails) {
      expect(trail.isDemoSeed).toBe(true);
      expect(trail.audioOrigin).toBe("sample_narration");
      expect(trail.reactionCount).toBe(0);
      expect(trail.bookmarkCount).toBe(0);
      expect(trail.checkpoints.length).toBeGreaterThanOrEqual(3);
    }
  });
});
