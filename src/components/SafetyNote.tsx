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
        "flex items-start gap-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B]",
        compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm",
        className
      )}
    >
      {compact ? (
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
      ) : (
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B]" aria-hidden="true" />
      )}
      <p className="leading-relaxed">
        {compact ? (
          <>
            Lines show approximate checkpoint order, not verified walking directions. Stay aware of traffic and pause safely before looking at your screen.
          </>
        ) : (
          <>
            <strong className="font-medium text-[#09090B]">Exploratory guide, not navigation:</strong>{" "}
            Straight lines between pins show story sequence only. Please stick to public, accessible footpaths, keep your phone away while crossing roads or driving, and initiate audio manually when you are safely stopped.
          </>
        )}
      </p>
    </div>
  );
}
