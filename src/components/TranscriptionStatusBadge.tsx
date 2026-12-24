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
    waiting: "border-[#202820]/15 bg-[#EDE7D9] text-[#525D50]",
    uploading: "border-[#7F7399]/35 bg-[#C9C1D9]/55 text-[#202820]",
    processing: "border-[#B8A24A]/45 bg-[#E9D894]/70 text-[#202820]",
    completed: "border-[#435C46]/35 bg-[#D2DEC8]/75 text-[#202820]",
    failed: "border-[#B95F47]/40 bg-[#EAC6BD]/80 text-[#7A2D1D]",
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
          className="inline-flex items-center gap-1 rounded-full border border-[#202820]/20 bg-[#FAF7F0] px-2.5 py-1 text-[11px] font-semibold text-[#202820] hover:bg-[#EDE7D9] disabled:opacity-50"
        >
          <RefreshCw className={cn("h-3 w-3", retrying && "animate-spin")} aria-hidden="true" />
          Retry
        </button>
      )}

      {error && (
        <p className="w-full text-xs leading-relaxed text-[#7A2D1D]">
          {error}
        </p>
      )}
    </div>
  );
}
