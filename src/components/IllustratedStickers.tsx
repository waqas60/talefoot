import React from "react";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn style compass rose sticker inspired by analog travel maps.
 */
export function CompassSticker({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      className={cn("h-16 w-16", className)}
      aria-hidden="true"
    >
      <circle cx="44" cy="44" r="39" fill="#FAF7F0" stroke="#202820" strokeWidth="2" />
      <circle cx="44" cy="44" r="33" stroke="#435C46" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M44 14L49 39L44 44L39 39L44 14Z" fill="#D97F66" stroke="#202820" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M44 74L39 49L44 44L49 49L44 74Z" fill="#435C46" stroke="#202820" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M14 44L39 39L44 44L39 49L14 44Z" fill="#E9D894" stroke="#202820" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M74 44L49 49L44 44L49 39L74 44Z" fill="#E9D894" stroke="#202820" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="44" cy="44" r="4" fill="#FAF7F0" stroke="#202820" strokeWidth="1.6" />
      <text x="44" y="12" textAnchor="middle" fill="#202820" fontSize="8" fontWeight="700" fontFamily="monospace">N</text>
    </svg>
  );
}

/**
 * Vintage postal stamp badge for section markers & trail cards.
 */
export function PostageStamp({
  label,
  sublabel,
  className,
  tone = "butter",
}: {
  label: string;
  sublabel?: string;
  className?: string;
  tone?: "butter" | "pink" | "lavender" | "forest";
}) {
  const palette = {
    butter: "bg-[#E9D894] text-[#202820] border-[#202820]/20",
    pink: "bg-[#EAC6BD] text-[#202820] border-[#202820]/20",
    lavender: "bg-[#C9C1D9] text-[#202820] border-[#202820]/20",
    forest: "bg-[#435C46] text-[#FAF7F0] border-[#FAF7F0]/30",
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex flex-col items-center justify-center rounded-sm border border-dashed px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] shadow-sm",
        palette,
        className
      )}
    >
      <span className="font-bold leading-tight">{label}</span>
      {sublabel && <span className="text-[9px] opacity-75 leading-tight">{sublabel}</span>}
    </span>
  );
}

/**
 * Hand-drawn dotted curved path divider for editorial storytelling.
 */
export function RouteSquiggle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 44"
      fill="none"
      className={cn("w-full max-w-xs text-[#435C46]", className)}
      aria-hidden="true"
    >
      <path
        d="M8 32C58 6 112 42 162 20C212 -2 260 36 312 14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 8"
      />
      <circle cx="8" cy="32" r="5" fill="#D97F66" stroke="#FAF7F0" strokeWidth="2" />
      <circle cx="162" cy="20" r="4.5" fill="#E9D894" stroke="#202820" strokeWidth="1.5" />
      <circle cx="312" cy="14" r="5" fill="#435C46" stroke="#FAF7F0" strokeWidth="2" />
    </svg>
  );
}

/**
 * Botanical leaf doodle accent.
 */
export function LeafDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn("h-10 w-10 text-[#435C46]", className)}
      aria-hidden="true"
    >
      <path
        d="M12 52C20 34 36 20 54 12C50 32 34 46 12 52Z"
        fill="#D2DEC8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 52L46 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 38L24 28M34 31L42 32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
