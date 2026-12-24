import React from "react";
import { Mic, Radio, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { audioOriginLabel, type AudioOrigin } from "@/lib/types";

export function AudioOriginBadge({
  origin,
  compact = false,
  className,
}: {
  origin: AudioOrigin;
  compact?: boolean;
  className?: string;
}) {
  const isHuman = origin === "human_recording";
  const isUpload = origin === "uploaded_audio";

  const Icon = isHuman ? Mic : isUpload ? Upload : Radio;
  const label = compact
    ? isHuman
      ? "Human audio"
      : isUpload
        ? "Uploaded audio"
        : "Sample preview"
    : audioOriginLabel(origin);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
        isHuman
          ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
          : isUpload
            ? "border-[#E4E4E7] bg-[#F4F4F5] text-[#18181B]"
            : "border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B]",
        className
      )}
      title={
        isHuman
          ? "Recorded directly by a contributor"
          : isUpload
            ? "Uploaded audio recording"
            : "Clearly labelled browser-read sample narration preview — not a human community recording"
      }
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
