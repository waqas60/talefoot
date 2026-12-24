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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202820]/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#202820]/15 bg-[#FAF7F0] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAC6BD] text-[#7A2D1D]">
              <Flag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="report-modal-title" className="font-serif text-lg font-semibold text-[#202820]">
                Report this trail
              </h2>
              <p className="text-xs text-[#525D50] line-clamp-1">{trailTitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#525D50] hover:bg-[#EDE7D9]"
            aria-label="Close report dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="report-reason" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
              Reason
            </label>
            <select
              id="report-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value as ReportReason)}
              className="mt-1.5 w-full rounded-xl border border-[#202820]/20 bg-[#F5F1E8] px-3 py-2.5 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
            >
              {(Object.entries(REPORT_REASON_LABELS) as [ReportReason, string][]).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="report-details" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
              Details for moderators
            </label>
            <textarea
              id="report-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Explain what feels unsafe, inaccurate, or needs review..."
              className="mt-1.5 w-full rounded-xl border border-[#202820]/20 bg-[#F5F1E8] px-3 py-2.5 text-sm text-[#202820] placeholder:text-[#6F786C] focus:border-[#435C46] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-[#EAC6BD]/65 px-3 py-2 text-xs text-[#7A2D1D]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#202820]/15 px-4 py-2 text-sm font-medium text-[#525D50] hover:bg-[#EDE7D9]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#202820] px-5 py-2 text-sm font-semibold text-[#FAF7F0] hover:bg-[#435C46] disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Submit report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
