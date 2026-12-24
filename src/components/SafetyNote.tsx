import React from "react";
import { Compass, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function SafetyNote({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border border-[#435C46]/20 bg-[#EDE7D9]/75 text-[#202820]",
        compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm",
        className
      )}
    >
      {compact ? (
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#435C46]" aria-hidden="true" />
      ) : (
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#435C46]" aria-hidden="true" />
      )}
      <p className="leading-relaxed text-[#3E493C]">
        {compact ? (
          <>
            Lines show approximate checkpoint order, not verified walking directions. Stay aware of traffic and pause safely before looking at your screen.
          </>
        ) : (
          <>
            <strong className="font-semibold text-[#202820]">Exploratory guide, not navigation:</strong>{" "}
            Straight lines between pins show story sequence only. Please stick to public, accessible footpaths, keep your phone away while crossing roads or driving, and initiate audio manually when you are safely stopped.
          </>
        )}
      </p>
    </div>
  );
}
