import React from "react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className,
  showWordmark = true,
  inverted = false,
}: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={inverted ? "#FAF7F0" : "#435C46"}
        />
        <path
          d="M16 46C22 36 29 34 33 27"
          stroke={inverted ? "#D97F66" : "#E9D894"}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="1 7"
        />
        <path
          d="M33 12C26.925 12 22 16.925 22 23C22 31.25 33 42 33 42C33 42 44 31.25 44 23C44 16.925 39.075 12 33 12Z"
          fill="#D97F66"
          stroke={inverted ? "#435C46" : "#FAF7F0"}
          strokeWidth="2.5"
        />
        <circle cx="33" cy="23" r="4.5" fill="#FAF7F0" />
        <circle
          cx="15"
          cy="47"
          r="4"
          fill={inverted ? "#435C46" : "#E9D894"}
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-serif text-xl font-semibold tracking-tight leading-none",
            inverted ? "text-[#FAF7F0]" : "text-[#202820]"
          )}
        >
          talefoot
        </span>
      )}
    </span>
  );
}
