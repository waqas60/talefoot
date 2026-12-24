"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface RecordedAudioResult {
  blob: Blob;
  url: string;
  durationSeconds: number;
  mimeType: string;
}

export interface AudioRecorderState {
  status: "idle" | "requesting" | "recording" | "recorded" | "error";
  durationSeconds: number;
  recording: RecordedAudioResult | null;
  error: string | null;
  isSupported: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  resetRecording: () => void;
}

function chooseSupportedMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
    "audio/ogg",
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return "";
}

export function useAudioRecorder(): AudioRecorderState {
  const [status, setStatus] = useState<AudioRecorderState["status"]>("idle");
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [recording, setRecording] = useState<RecordedAudioResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const isSupported =
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia &&
    typeof MediaRecorder !== "undefined";

  const cleanupStream = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupStream();
      if (recording?.url) {
        URL.revokeObjectURL(recording.url);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetRecording = useCallback(() => {
    cleanupStream();
    setRecording((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    setDurationSeconds(0);
    setError(null);
    setStatus("idle");
  }, [cleanupStream]);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startRecording = useCallback(async () => {
    if (!isSupported) {
      setError("Audio recording is not supported in this browser. You can upload an audio file instead.");
      setStatus("error");
      return;
    }

    setError(null);
    setStatus("requesting");
    chunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = chooseSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      startTimeRef.current = Date.now();
      setDurationSeconds(0);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const finalType = recorder.mimeType || mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: finalType });
        const url = URL.createObjectURL(blob);
        const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));

        setRecording((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            blob,
            url,
            durationSeconds: elapsed,
            mimeType: finalType,
          };
        });
        setDurationSeconds(elapsed);
        setStatus("recorded");
        cleanupStream();
      };

      recorder.onerror = () => {
        setError("Recording stopped unexpectedly. Please try again or upload a file.");
        setStatus("error");
        cleanupStream();
      };

      recorder.start(250);
      setStatus("recording");
      timerRef.current = window.setInterval(() => {
        setDurationSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 250);
    } catch (err) {
      const message =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Microphone access was denied. Enable microphone permissions in your browser or upload an audio file."
          : err instanceof DOMException && err.name === "NotFoundError"
            ? "No microphone was detected on this device. You can upload an audio file instead."
            : "Could not start the microphone. You can still upload an existing audio recording.";
      setError(message);
      setStatus("error");
      cleanupStream();
    }
  }, [cleanupStream, isSupported]);

  return {
    status,
    durationSeconds,
    recording,
    error,
    isSupported,
    startRecording,
    stopRecording,
    resetRecording,
  };
}
