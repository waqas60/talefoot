"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn, formatAudioTime } from "@/lib/utils";
import type { AudioOrigin } from "@/lib/types";
import { isSpeechSynthesisAvailable, playSampleNarration, stopSampleNarration } from "@/lib/audio-preview";
import { AudioOriginBadge } from "./AudioOriginBadge";
import { WaveformBars } from "./WaveformBars";

export function AudioStoryPlayer({
  title,
  subtitle,
  audioUrl,
  audioOrigin,
  narrationScript,
  durationSeconds,
  compact = false,
  className,
  onEnded,
}: {
  title: string;
  subtitle?: string;
  audioUrl?: string | null;
  audioOrigin: AudioOrigin;
  narrationScript: string;
  durationSeconds: number;
  compact?: boolean;
  className?: string;
  onEnded?: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(Math.max(1, durationSeconds || 45));
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const hasRealAudio = Boolean(audioUrl);

  // Stop playback when story changes
  useEffect(() => {
    stopSampleNarration();
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const id = window.setTimeout(() => {
      setPlaying(false);
      setCurrentTime(0);
      setTotalDuration(Math.max(1, durationSeconds || 45));
      setNotice(null);
    }, 0);
    return () => {
      window.clearTimeout(id);
      stopSampleNarration();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [title, narrationScript, audioUrl, durationSeconds]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const startSimulatedTimer = (fromSecond = 0) => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    const startMs = Date.now() - fromSecond * 1000;
    timerRef.current = window.setInterval(() => {
      const next = (Date.now() - startMs) / 1000;
      if (next >= totalDuration) {
        setCurrentTime(totalDuration);
        setPlaying(false);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        onEnded?.();
      } else {
        setCurrentTime(next);
      }
    }, 200);
  };

  const togglePlay = () => {
    setNotice(null);
    if (hasRealAudio && audioRef.current) {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setPlaying(true))
          .catch(() => {
            setNotice("Audio could not start automatically. Click play again or check your browser sound settings.");
          });
      }
      return;
    }

    // Clearly labelled sample narration preview mode
    if (playing) {
      stopSampleNarration();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setPlaying(false);
      return;
    }

    setPlaying(true);
    const startedAt = Date.now();
    const usedSpeech = isSpeechSynthesisAvailable()
      ? playSampleNarration({
          text: narrationScript,
          volume: muted ? 0 : volume,
          onEnd: () => {
            // Some browsers without voices fire onEnd immediately (< 600ms).
            // Only finish playback early if natural narration genuinely played.
            if (Date.now() - startedAt < 600) {
              setNotice("Browser voice unavailable here — following timed sample reading mode.");
              return;
            }
            setPlaying(false);
            setCurrentTime(totalDuration);
            if (timerRef.current !== null) {
              window.clearInterval(timerRef.current);
              timerRef.current = null;
            }
            onEnded?.();
          },
          onError: () => {
            setNotice("Browser voice preview isn't available here — following timed reading mode.");
          },
        })
      : false;

    if (!usedSpeech) {
      setNotice("Browser speech preview unavailable — playing guided transcript timer.");
    }
    startSimulatedTimer(currentTime >= totalDuration ? 0 : currentTime);
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
    if (hasRealAudio && audioRef.current) {
      audioRef.current.currentTime = value;
    } else if (playing) {
      startSimulatedTimer(value);
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_8px_28px_-14px_rgba(9,9,11,0.12)]",
        compact ? "p-3.5" : "p-5",
        className
      )}
    >
      {hasRealAudio && (
        <audio
          ref={audioRef}
          src={audioUrl ?? undefined}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setTotalDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setPlaying(false);
            setCurrentTime(totalDuration);
            onEnded?.();
          }}
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            className={cn(
              "flex shrink-0 items-center justify-center rounded-full bg-[#09090B] text-white shadow-sm transition-transform hover:scale-[1.04] hover:bg-[#E14D2A] active:scale-[0.97]",
              compact ? "h-10 w-10" : "h-12 w-12"
            )}
          >
            {playing ? (
              <Pause className={compact ? "h-4 w-4" : "h-5 w-5"} />
            ) : (
              <Play className={cn("translate-x-[1px]", compact ? "h-4 w-4" : "h-5 w-5")} />
            )}
          </button>

          <div className="min-w-0">
            <p className={cn("font-semibold tracking-[-0.015em] text-[#09090B] truncate", compact ? "text-sm" : "text-base")}>
              {title}
            </p>
            {subtitle && (
              <p className="text-xs text-[#71717A] truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <WaveformBars playing={playing} count={compact ? 7 : 10} className="shrink-0 mt-1" />
      </div>

      {/* Scrubber & volume */}
      <div className={cn("flex min-w-0 items-center gap-2.5 sm:gap-3", compact ? "mt-3" : "mt-4")}>
        <span className="font-mono text-[11px] text-[#525D50] w-9 shrink-0 tabular-nums">
          {formatAudioTime(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={totalDuration}
          step={0.5}
          value={Math.min(currentTime, totalDuration)}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label="Audio playback progress"
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[#E4E4E7] accent-[#E14D2A]"
        />
        <span className="font-mono text-[11px] text-[#525D50] w-9 shrink-0 text-right tabular-nums">
          {formatAudioTime(totalDuration)}
        </span>

        {!compact && (
          <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#202820]/10">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="rounded-full p-1 text-[#525D50] hover:bg-[#EDE7D9]"
              aria-label={muted ? "Unmute audio" : "Mute audio"}
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                setMuted(false);
                setVolume(Number(e.target.value));
              }}
              aria-label="Audio volume"
              className="h-1.5 w-16 cursor-pointer appearance-none rounded-full bg-[#EDE7D9] accent-[#435C46]"
            />
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <AudioOriginBadge origin={audioOrigin} compact={compact} />
        {audioOrigin === "sample_narration" && (
          <span className="text-[11px] text-[#71717A]">
            {hasRealAudio
              ? "AssemblyAI-TTS-1.1 preview voice"
              : "Browser speech preview · human recordings play directly"}
          </span>
        )}
      </div>

      {notice && (
        <p className="mt-2 rounded-lg bg-[#F4F4F5] px-2.5 py-1.5 text-[11px] text-[#52525B]">
          {notice}
        </p>
      )}
    </div>
  );
}
