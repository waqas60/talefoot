import { z } from "zod";
import { DIFFICULTY_LEVELS, TRAIL_CATEGORIES, TRAIL_STATUSES } from "./types";

export const checkpointInputSchema = z.object({
  title: z.string().trim().min(2, "Add a checkpoint title").max(100),
  description: z.string().trim().min(10, "Write a short description (10+ characters)").max(1200),
  locationLabel: z.string().trim().min(2, "Add a place name").max(120),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  narrationScript: z.string().trim().max(4000).default(""),
  audioDurationSeconds: z.number().min(0).max(3600).default(0),
  challengePrompt: z.string().trim().max(260).optional(),
  challengeHint: z.string().trim().max(200).optional(),
  challengeKind: z.enum(["observation", "question"]).optional(),
});

export const createTrailSchema = z.object({
  title: z.string().trim().min(3, "Give your trail a title").max(90),
  subtitle: z.string().trim().min(6, "Add a short tagline for the postcard").max(160),
  description: z.string().trim().min(20, "Describe what explorers will discover").max(2000),
  category: z.enum(TRAIL_CATEGORIES),
  locationName: z.string().trim().min(2, "Specify a city or neighborhood").max(100),
  country: z.string().trim().min(2, "Specify a country").max(80),
  estimatedMinutes: z.number().int().min(5).max(360),
  difficulty: z.enum(DIFFICULTY_LEVELS),
  coverImageUrl: z.string().trim().min(1, "Add a cover image URL or upload one"),
  coverAlt: z.string().trim().min(4, "Describe the cover image for accessibility").max(200),
  status: z.enum(TRAIL_STATUSES).default("draft"),
  checkpoints: z.array(checkpointInputSchema).min(2, "Add at least 2 checkpoints to form a trail").max(15),
});

export const reportInputSchema = z.object({
  reason: z.enum([
    "unsafe_location",
    "inaccurate_story",
    "harassment_or_hate",
    "copyright_or_privacy",
    "spam_or_fake_claim",
    "other",
  ]),
  details: z.string().trim().min(10, "Share a brief note so reviewers can check").max(800),
});

export type ReportReason = z.infer<typeof reportInputSchema>["reason"];

export const REPORT_REASON_LABELS: Record<ReportReason, string> = {
  unsafe_location: "Unsafe or inaccessible location",
  inaccurate_story: "Misleading or inaccurate story",
  harassment_or_hate: "Harassment or hateful content",
  copyright_or_privacy: "Privacy or copyright concern",
  spam_or_fake_claim: "Spam or unlabelled synthetic audio",
  other: "Other issue",
};
