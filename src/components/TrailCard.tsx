import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { cn, formatDurationMinutes } from "@/lib/utils";
import type { TrailSummaryDTO } from "@/lib/types";
import { AudioOriginBadge } from "./AudioOriginBadge";

export function TrailCard({
  trail,
  className,
}: {
  trail: TrailSummaryDTO;
  tilt?: "left" | "right" | "none";
  className?: string;
}) {
  return (
    <Link
      href={`/trails/${trail.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-all duration-300 hover:border-[#09090B]/25 hover:shadow-[0_18px_40px_-22px_rgba(9,9,11,0.2)]",
        className
      )}
    >
      {/* Crisp un-tilted gallery image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F5]">
        <img
          src={trail.coverImageUrl}
          alt={trail.coverAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80" />

        {/* Clean top category pill */}
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#09090B] shadow-sm backdrop-blur-sm">
          {trail.category}
        </span>

        {/* Bottom overlay row */}
        <span className="absolute bottom-3.5 left-3.5 inline-flex max-w-[calc(100%-96px)] items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#09090B] backdrop-blur-sm">
          <MapPin className="h-3 w-3 shrink-0 text-[#E14D2A]" aria-hidden="true" />
          <span className="truncate">{trail.locationName}</span>
        </span>

        <span className="absolute bottom-3.5 right-3.5 rounded-full bg-[#09090B]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
          {trail.checkpointCount} stops
        </span>
      </div>

      {/* Crisp minimal card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[18px] font-semibold tracking-[-0.02em] leading-snug text-[#09090B] transition-colors group-hover:text-[#E14D2A]">
            {trail.title}
          </h3>
          <ArrowUpRight
            className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#52525B]">
          {trail.subtitle}
        </p>

        <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F4F5]">
          <div className="flex items-center gap-2 text-xs text-[#71717A]">
            <span className="inline-flex items-center gap-1 font-medium text-[#52525B]">
              <Clock className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
              {formatDurationMinutes(trail.estimatedMinutes)}
            </span>
            <span className="text-[#D4D4D8]">·</span>
            <span className="truncate max-w-[130px]">{trail.creatorName}</span>
          </div>
          <AudioOriginBadge origin={trail.audioOrigin} compact />
        </div>
      </div>
    </Link>
  );
}
