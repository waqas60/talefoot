"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Clock, Loader2, RefreshCw, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { transcriptionStatusLabel, type TranscriptionStatus } from "@/lib/types";

export function TranscriptionStatusBadge({
  status,
  error,
  onRetry,
  retrying = false,
  className,
}: {
  status: TranscriptionStatus;
  error?: string | null;
  onRetry?: () => void;
  retrying?: boolean;
  className?: string;
}) {
  const styles: Record<TranscriptionStatus, string> = {
    waiting: "border-[#09090B]/15 bg-[#F4F4F5] text-[#52525B]",
    uploading: "border-[#7F7399]/35 bg-[#F4F4F5]/55 text-[#09090B]",
    processing: "border-[#D4D4D8]/45 bg-[#F4F4F5]/70 text-[#09090B]",
    completed: "border-[#09090B]/35 bg-[#F0FDF4]/75 text-[#09090B]",
    failed: "border-[#C93D1D]/40 bg-[#FFF2EE]/80 text-[#B91C1C]",
  };

  const Icon =
    status === "completed"
      ? CheckCircle2
      : status === "processing"
        ? Loader2
        : status === "uploading"
          ? UploadCloud
          : status === "failed"
            ? AlertCircle
            : Clock;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide",
          styles[status]
        )}
      >
        <Icon
          className={cn("h-3 w-3 shrink-0", status === "processing" && "animate-spin")}
          aria-hidden="true"
        />
        <span>Transcript: {transcriptionStatusLabel(status)}</span>
      </span>

      {status === "failed" && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="inline-flex items-center gap-1 rounded-full border border-[#09090B]/20 bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-semibold text-[#09090B] hover:bg-[#F4F4F5] disabled:opacity-50"
        >
          <RefreshCw className={cn("h-3 w-3", retrying && "animate-spin")} aria-hidden="true" />
          Retry
        </button>
      )}

      {error && (
        <p className="w-full text-xs leading-relaxed text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
}
