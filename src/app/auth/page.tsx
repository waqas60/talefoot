"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation } from "convex/react";
import {
  useSignInWithUsernamePassword,
  useSignUpWithUsernamePassword,
} from "@convex-dev/auth/methods/username-password/react";
import { talefootApi } from "@/lib/convex-api";
import { useTalefootRuntime } from "@/components/AppProviders";
import { AuthClient } from "@/components/AuthClient";

function formatAuthError(code: string): string {
  switch (code) {
    case "USERNAME_TAKEN":
      return "That username is already taken. Try signing in or picking another.";
    case "USER_NOT_FOUND":
      return "No account found with that username.";
    case "INVALID_CREDENTIALS":
      return "Incorrect password. Please try again.";
    case "PASSWORD_TOO_SHORT":
      return "Use a slightly longer password (at least 8 characters).";
    case "PASSWORD_TOO_COMMON":
      return "Choose a less common password.";
    case "USERNAME_TOO_SHORT":
      return "Username is too short.";
    case "USERNAME_HAS_INVALID_CHARACTERS":
      return "Use letters, numbers, underscores, or hyphens in your username.";
    case "RATE_LIMITED":
      return "Too many attempts. Please wait a moment and try again.";
    default:
      return "Authentication failed. Please double-check your details.";
  }
}

function ConnectedAuth() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/profile";
  const { signIn } = useSignInWithUsernamePassword({
    signInWithUsernamePassword: talefootApi.auth.signInWithUsernamePassword,
  });
  const { signUp } = useSignUpWithUsernamePassword({
    signUpWithUsernamePassword: talefootApi.auth.signUpWithUsernamePassword,
  });
  const syncUsername = useMutation(talefootApi.users.syncUsernameAndRole);

  return (
    <AuthClient
      convexReady
      nextPath={nextPath}
      onAuthenticate={async ({ mode, username, password, displayName }) => {
        const res =
          mode === "signUp"
            ? await signUp({ username, password })
            : await signIn({ username, password });

        if (res.status !== "complete") {
          throw new Error(formatAuthError(res.userError.error));
        }

        // Persist profile username & evaluate server-side ADMIN_USERNAMES role
        await syncUsername({ username, displayName });
      }}
    />
  );
}

export default function AuthPage() {
  const { convexReady } = useTalefootRuntime();
  if (!convexReady) {
    return <AuthClient convexReady={false} />;
  }
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-[#525D50]">Loading sign-in…</div>}>
      <ConnectedAuth />
    </Suspense>
  );
}
