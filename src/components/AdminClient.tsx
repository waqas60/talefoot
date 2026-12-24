"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { REPORT_REASON_LABELS, type ReportReason } from "@/lib/validation";
import type { TrailStatus } from "@/lib/types";
import { formatDateShort } from "@/lib/utils";

export interface AdminReportRow {
  id: string;
  trailId: string;
  trailTitle: string;
  trailSlug: string;
  trailStatus: TrailStatus;
  reason: ReportReason;
  details: string;
  status: "open" | "reviewed" | "dismissed";
  createdAt: number;
}

export function AdminClient({
  isAdmin,
  convexReady,
  reports,
  onResolve,
}: {
  isAdmin: boolean;
  convexReady: boolean;
  reports: AdminReportRow[];
  onResolve?: (
    reportId: string,
    resolution: "reviewed" | "dismissed",
    newTrailStatus?: TrailStatus
  ) => Promise<void>;
}) {
  if (!convexReady || !isAdmin) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F4F5] text-[#09090B]">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-sans font-semibold tracking-[-0.025em] text-3xl font-semibold text-[#09090B]">
          Moderation queue is restricted
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
          {!convexReady
            ? "Connect Convex and configure ADMIN_EMAILS in your server environment to enable administrator moderation."
            : "Administrative actions are enforced strictly on the Convex backend and are only available to authorized moderators."}
        </p>
        <Link
          href="/explore"
          className="mt-6 inline-block rounded-full bg-[#09090B] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          Back to explore
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#09090B] text-[#FFFFFF]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#09090B]">
            Admin only
          </p>
          <h1 className="font-sans font-semibold tracking-[-0.025em] text-3xl font-semibold text-[#09090B]">
            Content moderation
          </h1>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-solid border-[#09090B]/18 bg-[#FFFFFF] p-12 text-center">
          <p className="font-sans font-semibold tracking-[-0.025em] text-xl text-[#09090B]">Queue is clear</p>
          <p className="mt-1 text-sm text-[#52525B]">No community reports are waiting for review.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="postcard rounded-2xl p-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FFF2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                    {REPORT_REASON_LABELS[report.reason]}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    {formatDateShort(report.createdAt)} · Report: {report.status} · Trail: {report.trailStatus}
                  </span>
                </div>
                <Link
                  href={`/trails/${report.trailSlug}`}
                  className="block font-sans font-semibold tracking-[-0.025em] text-xl font-semibold text-[#09090B] underline-offset-4 hover:underline"
                >
                  {report.trailTitle}
                </Link>
                <p className="text-sm text-[#3F3F46]">{report.details}</p>
              </div>

              {onResolve && report.status === "open" && (
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onResolve(report.id, "reviewed", "under_review")}
                    className="rounded-full border border-[#D4D4D8]/50 bg-[#F4F4F5]/70 px-3.5 py-1.5 text-xs font-semibold text-[#09090B]"
                  >
                    Under review
                  </button>
                  <button
                    type="button"
                    onClick={() => onResolve(report.id, "reviewed", "hidden")}
                    className="rounded-full bg-[#B91C1C] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF]"
                  >
                    Hide trail
                  </button>
                  <button
                    type="button"
                    onClick={() => onResolve(report.id, "dismissed", "published")}
                    className="rounded-full border border-[#09090B]/20 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#09090B]"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
