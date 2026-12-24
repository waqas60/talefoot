"use client";

/**
 * Honest browser-based sample narration preview helper.
 * Used ONLY when a checkpoint has `audioOrigin === "sample_narration"` and no recorded audioUrl.
 * Never presented as a human community recording.
 */
export function isSpeechSynthesisAvailable(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}

export function stopSampleNarration(): void {
  if (!isSpeechSynthesisAvailable()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis cancel issues
  }
}

export interface SampleNarrationOptions {
  text: string;
  rate?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function playSampleNarration({
  text,
  rate = 0.96,
  volume = 0.9,
  onStart,
  onEnd,
  onError,
}: SampleNarrationOptions): boolean {
  if (!isSpeechSynthesisAvailable() || !text.trim()) {
    onError?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1.0;
    utterance.volume = Math.max(0, Math.min(1, volume));

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith("en") && /natural|samantha|daniel|karen|serena|aria|google/i.test(v.name)) ??
      voices.find((v) => v.lang.startsWith("en")) ??
      null;
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onError?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.();
    return false;
  }
}
