"use client";

import React from "react";
import { cn } from "@/lib/utils";

const BAR_HEIGHTS = [0.35, 0.72, 0.5, 0.95, 0.62, 0.85, 0.44, 0.76, 0.58, 0.9, 0.48, 0.68];

export function WaveformBars({
  playing,
  className,
  barClassName,
  count = 10,
}: {
  playing: boolean;
  className?: string;
  barClassName?: string;
  count?: number;
}) {
  return (
    <div
      className={cn("flex h-6 items-end gap-[3px]", className)}
      aria-hidden="true"
    >
      {BAR_HEIGHTS.slice(0, count).map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2.5px] rounded-full bg-[#E14D2A] transition-transform duration-300",
            playing && "wave-bar",
            barClassName
          )}
          style={{
            height: `${Math.round(h * 100)}%`,
            animationDelay: `${i * 90}ms`,
            opacity: playing ? 1 : 0.45,
            transform: playing ? undefined : "scaleY(0.55)",
          }}
        />
      ))}
    </div>
  );
}
