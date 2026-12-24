"use client";

import React, { useRef, useState } from "react";
import { Mic, RotateCcw, Square, Upload, Volume2 } from "lucide-react";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import { formatAudioTime } from "@/lib/utils";
import type { AudioOrigin } from "@/lib/types";
import { WaveformBars } from "./WaveformBars";

export interface SelectedAudioAsset {
  blob: Blob;
  previewUrl: string;
  durationSeconds: number;
  origin: AudioOrigin;
  fileName: string;
  mimeType: string;
}

export function AudioRecorderPanel({
  value,
  onChange,
  disabled = false,
}: {
  value: SelectedAudioAsset | null;
  onChange: (asset: SelectedAudioAsset | null) => void;
  disabled?: boolean;
}) {
  const recorder = useAudioRecorder();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUseRecording = () => {
    if (!recorder.recording) return;
    onChange({
      blob: recorder.recording.blob,
      previewUrl: recorder.recording.url,
      durationSeconds: recorder.recording.durationSeconds,
      origin: "human_recording",
      fileName: `talefoot-recording-${Date.now()}.webm`,
      mimeType: recorder.recording.mimeType,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      setUploadError("Please choose an audio file (MP3, WAV, M4A, WebM, or OGG).");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setUploadError("Please keep audio files under 25 MB.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const tempAudio = new Audio(previewUrl);
    tempAudio.addEventListener("loadedmetadata", () => {
      onChange({
        blob: file,
        previewUrl,
        durationSeconds: Number.isFinite(tempAudio.duration)
          ? Math.max(1, Math.round(tempAudio.duration))
          : 60,
        origin: "uploaded_audio",
        fileName: file.name,
        mimeType: file.type || "audio/mpeg",
      });
    });
    tempAudio.addEventListener("error", () => {
      onChange({
        blob: file,
        previewUrl,
        durationSeconds: 60,
        origin: "uploaded_audio",
        fileName: file.name,
        mimeType: file.type || "audio/mpeg",
      });
    });
  };

  const activeError = recorder.error || uploadError;

  return (
    <div className="rounded-xl border border-[#09090B]/14 bg-[#FAFAFA] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-[#09090B]">Story audio</p>
          <p className="text-xs text-[#52525B]">
            Record with your microphone or upload a clip. Stored via Convex File Storage and queued for AssemblyAI transcription when configured.
          </p>
        </div>
        {recorder.status === "recording" && (
          <div className="flex items-center gap-2 rounded-full bg-[#FFF2EE] px-3 py-1 text-xs font-semibold text-[#B91C1C]">
            <span className="h-2 w-2 rounded-full bg-[#C93D1D] animate-pulse" />
            <span className="font-mono">{formatAudioTime(recorder.durationSeconds)}</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        {recorder.status !== "recording" ? (
          <button
            type="button"
            disabled={disabled || recorder.status === "requesting"}
            onClick={() => recorder.startRecording()}
            className="inline-flex items-center gap-2 rounded-full bg-[#E14D2A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-sm hover:bg-[#C93D1D] disabled:opacity-50 transition-colors"
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            {recorder.status === "requesting" ? "Requesting mic…" : "Record story"}
          </button>
        ) : (
          <button
            type="button"
            onClick={recorder.stopRecording}
            className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] transition-colors"
          >
            <Square className="h-3 w-3 fill-current" aria-hidden="true" />
            Stop recording
          </button>
        )}

        <button
          type="button"
          disabled={disabled}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-full border border-[#09090B]/20 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5] disabled:opacity-50 transition-colors"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          Upload audio file
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {recorder.status === "recording" && (
          <WaveformBars playing count={8} className="ml-auto" />
        )}
      </div>

      {/* Just-recorded preview waiting confirmation */}
      {recorder.status === "recorded" && recorder.recording && (
        <div className="rounded-lg border border-[#09090B]/25 bg-[#FFFFFF] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#09090B]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Volume2 className="h-3.5 w-3.5 text-[#09090B]" aria-hidden="true" />
              New take ready ({formatAudioTime(recorder.recording.durationSeconds)})
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#09090B]">
              Human recording
            </span>
          </div>
          <audio controls src={recorder.recording.url} className="h-9 w-full" />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleUseRecording}
              className="rounded-full bg-[#09090B] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A]"
            >
              Attach to checkpoint
            </button>
            <button
              type="button"
              onClick={recorder.resetRecording}
              className="inline-flex items-center gap-1 rounded-full border border-[#09090B]/15 px-3 py-1.5 text-xs font-medium text-[#52525B] hover:bg-[#F4F4F5]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Re-record
            </button>
          </div>
        </div>
      )}

      {/* Attached asset display */}
      {value && (
        <div className="rounded-lg border border-[#09090B]/30 bg-[#F0FDF4]/35 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#09090B] truncate">
              Attached: {value.fileName}
            </span>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="shrink-0 font-medium text-[#B91C1C] underline hover:no-underline"
            >
              Remove
            </button>
          </div>
          <audio controls src={value.previewUrl} className="h-9 w-full" />
          <p className="text-[11px] text-[#52525B]">
            Duration: {formatAudioTime(value.durationSeconds)} · Origin:{" "}
            <strong>
              {value.origin === "human_recording" ? "Community recording" : "Uploaded audio"}
            </strong>
          </p>
        </div>
      )}

      {activeError && (
        <p role="alert" className="rounded-lg border border-[#C93D1D]/35 bg-[#FFF2EE]/55 px-3 py-2 text-xs text-[#B91C1C]">
          {activeError}
        </p>
      )}
    </div>
  );
}
