"use client";

import React, { useState } from "react";
import { Flag, X } from "lucide-react";
import { REPORT_REASON_LABELS, reportInputSchema, type ReportReason } from "@/lib/validation";

export function ReportModal({
  trailTitle,
  open,
  onClose,
  onSubmit,
}: {
  trailTitle: string;
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: { reason: ReportReason; details: string }) => Promise<void>;
}) {
  const [reason, setReason] = useState<ReportReason>("unsafe_location");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = reportInputSchema.safeParse({ reason, details });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please complete the report form.");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(parsed.data);
      setDetails("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#09090B]/15 bg-[#FFFFFF] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF2EE] text-[#B91C1C]">
              <Flag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="report-modal-title" className="font-sans font-semibold tracking-[-0.025em] text-lg font-semibold text-[#09090B]">
                Report this trail
              </h2>
              <p className="text-xs text-[#52525B] line-clamp-1">{trailTitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#52525B] hover:bg-[#F4F4F5]"
            aria-label="Close report dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="report-reason" className="block text-xs font-semibold uppercase tracking-wider text-[#09090B]">
              Reason
            </label>
            <select
              id="report-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value as ReportReason)}
              className="mt-1.5 w-full rounded-xl border border-[#09090B]/20 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
            >
              {(Object.entries(REPORT_REASON_LABELS) as [ReportReason, string][]).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="report-details" className="block text-xs font-semibold uppercase tracking-wider text-[#09090B]">
              Details for moderators
            </label>
            <textarea
              id="report-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Explain what feels unsafe, inaccurate, or needs review..."
              className="mt-1.5 w-full rounded-xl border border-[#09090B]/20 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#09090B] placeholder:text-[#71717A] focus:border-[#09090B] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-[#FFF2EE]/65 px-3 py-2 text-xs text-[#B91C1C]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#09090B]/15 px-4 py-2 text-sm font-medium text-[#52525B] hover:bg-[#F4F4F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#09090B] px-5 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#09090B] disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Submit report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
