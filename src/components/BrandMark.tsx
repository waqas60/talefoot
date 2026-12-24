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
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={inverted ? "#FFFFFF" : "#09090B"}
        />
        <circle cx="16" cy="13" r="4.5" fill="#E14D2A" />
        <path
          d="M16 17.5V23.5"
          stroke={inverted ? "#09090B" : "#FFFFFF"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle
          cx="16"
          cy="24"
          r="1.6"
          fill={inverted ? "#09090B" : "#FFFFFF"}
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-sans text-[17px] font-semibold tracking-[-0.03em] leading-none",
            inverted ? "text-white" : "text-[#09090B]"
          )}
        >
          talefoot
        </span>
      )}
    </span>
  );
}
