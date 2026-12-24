"use client";

import React, { useMemo } from "react";
import { useMutation, useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { talefootApi } from "@/lib/convex-api";
import { buildSeedTrailDTOs } from "@/lib/seed-data";
import type { TrailDetailDTO } from "@/lib/types";
import { useTalefootRuntime } from "@/components/AppProviders";
import { ProfileClient } from "@/components/ProfileClient";

function ConnectedProfile() {
  const user = useQuery(talefootApi.users.getCurrentUser) as
    | { displayName?: string; username?: string; bio?: string; role?: string }
    | null
    | undefined;
  const published = useQuery(talefootApi.trails.listPublished, {}) as
    | TrailDetailDTO[]
    | undefined;
  const mine = useQuery(talefootApi.trails.listMine, {}) as
    | TrailDetailDTO[]
    | undefined;
  const interactions = useQuery(talefootApi.progress.listMySavedAndCompleted, {}) as
    | { savedTrailSlugs: string[]; completedTrailSlugs: string[] }
    | undefined;
  const updateProfile = useMutation(talefootApi.users.updateProfile);
  const { signOut } = useAuthActions();

  const fallback = useMemo(() => buildSeedTrailDTOs(), []);
  const allTrails = published && published.length > 0 ? published : fallback;
  const savedSet = new Set(interactions?.savedTrailSlugs ?? []);
  const savedTrails = allTrails.filter((t) => savedSet.has(t.slug));

  return (
    <ProfileClient
      isAuthenticated={Boolean(user)}
      userName={user?.displayName || user?.username}
      userBio={user?.bio}
      userRole={user?.role}
      allTrails={allTrails}
      createdTrails={mine ?? []}
      savedTrails={savedTrails}
      completedSlugs={interactions?.completedTrailSlugs ?? []}
      onUpdateBio={async (name, bio) => {
        await updateProfile({ displayName: name, bio });
      }}
      onSignOut={async () => {
        await signOut();
      }}
    />
  );
}

export default function ProfilePage() {
  const { convexReady } = useTalefootRuntime();
  const fallback = useMemo(() => buildSeedTrailDTOs(), []);
  if (!convexReady) {
    return (
      <ProfileClient
        isAuthenticated={false}
        allTrails={fallback}
        createdTrails={[]}
        savedTrails={[]}
        completedSlugs={[]}
      />
    );
  }
  return <ConnectedProfile />;
}
