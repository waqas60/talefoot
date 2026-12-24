export const TRAIL_CATEGORIES = [
  "Hidden places",
  "Local stories",
  "Food and culture",
  "Nature",
  "History",
  "Personal memories",
  "Photography spots",
] as const;

export type TrailCategory = (typeof TRAIL_CATEGORIES)[number];

export const TRAIL_STATUSES = [
  "draft",
  "published",
  "under_review",
  "hidden",
] as const;

export type TrailStatus = (typeof TRAIL_STATUSES)[number];

export const TRANSCRIPTION_STATUSES = [
  "waiting",
  "uploading",
  "processing",
  "completed",
  "failed",
] as const;

export type TranscriptionStatus = (typeof TRANSCRIPTION_STATUSES)[number];

export const AUDIO_ORIGINS = [
  "human_recording",
  "uploaded_audio",
  "sample_narration",
] as const;

export type AudioOrigin = (typeof AUDIO_ORIGINS)[number];

export const DIFFICULTY_LEVELS = ["Easy stroll", "Moderate walk", "Hilly climb"] as const;
export type DifficultyLevel = (typeof DIFFICULTY_LEVELS)[number];

export interface TrailChallenge {
  prompt: string;
  hint?: string;
  kind: "observation" | "question";
  expectedKeyword?: string;
}

export interface CheckpointDTO {
  id: string;
  trailId: string;
  order: number;
  title: string;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  audioUrl?: string | null;
  audioStorageId?: string | null;
  audioDurationSeconds: number;
  audioOrigin: AudioOrigin;
  narrationScript: string;
  transcript?: string | null;
  transcriptionStatus: TranscriptionStatus;
  transcriptionError?: string | null;
  assemblyAiTranscriptId?: string | null;
  challenge?: TrailChallenge | null;
}

export interface TrailSummaryDTO {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: TrailCategory;
  locationName: string;
  country: string;
  coverImageUrl: string;
  coverAlt: string;
  estimatedMinutes: number;
  difficulty: DifficultyLevel;
  checkpointCount: number;
  status: TrailStatus;
  audioOrigin: AudioOrigin;
  creatorName: string;
  creatorRoleLabel: string;
  creatorId?: string | null;
  creatorAvatarUrl?: string | null;
  isDemoSeed: boolean;
  centerLat: number;
  centerLng: number;
  stickerColor: "coral" | "butter" | "lavender" | "pink" | "forest";
  reactionCount: number;
  bookmarkCount: number;
  createdAt: number;
  checkpointsPreview?: Array<{
    id: string;
    order: number;
    title: string;
    lat: number;
    lng: number;
  }>;
}

export interface TrailDetailDTO extends TrailSummaryDTO {
  checkpoints: CheckpointDTO[];
}

export const CATEGORY_STICKER_STYLES: Record<
  TrailCategory,
  { bg: string; text: string; border: string; emoji: string }
> = {
  "Hidden places": {
    bg: "bg-[#EAC6BD]",
    text: "text-[#202820]",
    border: "border-[#D97F66]/50",
    emoji: "✦",
  },
  "Local stories": {
    bg: "bg-[#E9D894]",
    text: "text-[#202820]",
    border: "border-[#B8A24A]/50",
    emoji: "◉",
  },
  "Food and culture": {
    bg: "bg-[#F2D5BE]",
    text: "text-[#202820]",
    border: "border-[#D97F66]/50",
    emoji: "❋",
  },
  Nature: {
    bg: "bg-[#D2DEC8]",
    text: "text-[#202820]",
    border: "border-[#435C46]/40",
    emoji: "✿",
  },
  History: {
    bg: "bg-[#C9C1D9]",
    text: "text-[#202820]",
    border: "border-[#7F7399]/50",
    emoji: "◈",
  },
  "Personal memories": {
    bg: "bg-[#F3DDE0]",
    text: "text-[#202820]",
    border: "border-[#C48D96]/50",
    emoji: "♥",
  },
  "Photography spots": {
    bg: "bg-[#E4DFC8]",
    text: "text-[#202820]",
    border: "border-[#7A7250]/40",
    emoji: "◎",
  },
};

export function audioOriginLabel(origin: AudioOrigin): string {
  switch (origin) {
    case "human_recording":
      return "Community recording";
    case "uploaded_audio":
      return "Uploaded audio";
    case "sample_narration":
      return "Sample narration preview";
  }
}

export function transcriptionStatusLabel(status: TranscriptionStatus): string {
  switch (status) {
    case "waiting":
      return "Waiting";
    case "uploading":
      return "Uploading";
    case "processing":
      return "Processing";
    case "completed":
      return "Completed";
    case "failed":
      return "Failed";
  }
}
