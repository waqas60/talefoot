"use client";

import React from "react";
import { useMutation, useQuery } from "convex/react";
import { talefootApi } from "@/lib/convex-api";
import { useTalefootRuntime } from "@/components/AppProviders";
import { AdminClient, type AdminReportRow } from "@/components/AdminClient";

function ConnectedAdmin() {
  const user = useQuery(talefootApi.users.getCurrentUser) as
    | { role?: string }
    | null
    | undefined;
  const isAdmin = user?.role === "admin";
  const reports = useQuery(
    talefootApi.reports.listReportsForAdmin,
    isAdmin ? {} : "skip"
  ) as AdminReportRow[] | undefined;
  const resolveReport = useMutation(talefootApi.reports.resolveReport);

  return (
    <AdminClient
      convexReady
      isAdmin={isAdmin}
      reports={reports ?? []}
      onResolve={async (reportId, resolution, newTrailStatus) => {
        await resolveReport({ reportId, resolution, newTrailStatus });
      }}
    />
  );
}

export default function AdminPage() {
  const { convexReady } = useTalefootRuntime();
  if (!convexReady) {
    return <AdminClient convexReady={false} isAdmin={false} reports={[]} />;
  }
  return <ConnectedAdmin />;
}
