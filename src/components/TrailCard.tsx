import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import { CATEGORY_STICKER_STYLES, type TrailSummaryDTO } from "@/lib/types";
import { AudioOriginBadge } from "./AudioOriginBadge";

const ACCENT_TAPE = {
  coral: "bg-[#EAC6BD]/85",
  butter: "bg-[#E9D894]/85",
  lavender: "bg-[#C9C1D9]/85",
  pink: "bg-[#F3DDE0]/85",
  forest: "bg-[#D2DEC8]/85",
} as const;

export function TrailCard({
  trail,
  tilt = "none",
  className,
}: {
  trail: TrailSummaryDTO;
  tilt?: "left" | "right" | "none";
  className?: string;
}) {
  const catStyle = CATEGORY_STICKER_STYLES[trail.category];
  const tiltClass =
    tilt === "left"
      ? "md:-rotate-[0.9deg] hover:rotate-0"
      : tilt === "right"
        ? "md:rotate-[0.9deg] hover:rotate-0"
        : "";

  return (
    <Link
      href={`/trails/${trail.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-visible rounded-2xl bg-[#FAF7F0] p-3.5 border border-[#202820]/14 shadow-[0_14px_34px_-16px_rgba(32,40,32,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_42px_-16px_rgba(32,40,32,0.28)]",
        tiltClass,
        className
      )}
    >
      {/* Subtle masking tape accent */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-[2px] border border-[#202820]/10 shadow-sm",
          ACCENT_TAPE[trail.stickerColor]
        )}
      />

      {/* Photo frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EDE7D9]">
        <img
          src={trail.coverImageUrl}
          alt={trail.coverAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202820]/50 via-transparent to-transparent" />

        {/* Category sticker */}
        <span
          className={cn(
            "sticker-badge absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide",
            catStyle.bg,
            catStyle.text
          )}
        >
          <span aria-hidden="true">{catStyle.emoji}</span>
          {trail.category}
        </span>

        {/* Location pin tag on photo */}
        <span className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-96px)] items-center gap-1 rounded-full bg-[#FAF7F0]/92 px-2.5 py-1 text-xs font-medium text-[#202820] backdrop-blur-sm">
          <MapPin className="h-3 w-3 shrink-0 text-[#D97F66]" aria-hidden="true" />
          <span className="truncate">{trail.locationName}</span>
        </span>

        {/* Stops stamp */}
        <span className="absolute bottom-3 right-3 rounded-lg border border-dashed border-[#FAF7F0]/60 bg-[#202820]/75 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F0]">
          {trail.checkpointCount} stops
        </span>
      </div>

      {/* Postcard content */}
      <div className="flex flex-1 flex-col pt-4 px-1 pb-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-[21px] font-semibold leading-snug text-[#202820] group-hover:text-[#435C46] transition-colors">
            {trail.title}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-[#525D50] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D97F66]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525D50]">
          {trail.subtitle}
        </p>

        <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#202820]/15">
          <div className="flex items-center gap-3 text-xs text-[#525D50]">
            <span className="inline-flex items-center gap-1 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#435C46]" aria-hidden="true" />
              {formatDurationMinutes(trail.estimatedMinutes)}
            </span>
            <span className="text-[#202820]/25">•</span>
            <span className="truncate max-w-[140px]">{trail.creatorName}</span>
          </div>
          <AudioOriginBadge origin={trail.audioOrigin} compact />
        </div>
      </div>
    </Link>
  );
}
