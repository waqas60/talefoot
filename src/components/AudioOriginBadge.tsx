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
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
        isHuman
          ? "border-[#435C46]/30 bg-[#D2DEC8]/70 text-[#202820]"
          : isUpload
            ? "border-[#7F7399]/35 bg-[#C9C1D9]/65 text-[#202820]"
            : "border-[#B8A24A]/45 bg-[#E9D894]/70 text-[#202820]",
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
