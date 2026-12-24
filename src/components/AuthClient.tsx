"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function AuthClient({
  convexReady,
  nextPath = "/profile",
  onAuthenticate,
}: {
  convexReady: boolean;
  nextPath?: string;
  onAuthenticate?: (payload: {
    mode: "signIn" | "signUp";
    username: string;
    password: string;
    displayName?: string;
  }) => Promise<void>;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanedUser = username.trim();
    if (cleanedUser.length < 3) {
      setError("Use a username with at least 3 characters (letters, numbers, underscores, or hyphens).");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    if (mode === "signUp" && password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (!convexReady || !onAuthenticate) {
      setError("Authentication requires a connected Convex deployment (NEXT_PUBLIC_CONVEX_URL).");
      return;
    }

    setLoading(true);
    try {
      await onAuthenticate({
        mode,
        username: cleanedUser,
        password,
        displayName: displayName.trim() || cleanedUser,
      });
      router.push(nextPath);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not authenticate. Check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex max-w-md flex-col px-5 py-14 sm:py-20">
      <div className="postcard rounded-3xl p-7 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <BrandMark />
          <h1 className="mt-5 font-sans font-semibold tracking-[-0.025em] text-3xl font-semibold text-[#09090B]">
            {mode === "signIn" ? "Welcome back" : "Start sharing stories"}
          </h1>
          <p className="mt-2 text-sm text-[#52525B]">
            Sign in with Convex Auth to create trails, record audio, save favorites, and sync your exploration progress.
          </p>
        </div>

        {!convexReady && (
          <div className="mt-5 rounded-xl border border-[#D4D4D8]/45 bg-[#F4F4F5]/45 px-4 py-3 text-xs text-[#09090B]">
            Convex is not connected yet in this environment. You can still{" "}
            <Link href="/explore" className="font-semibold underline">
              explore demo trails without signing in
            </Link>
            .
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="auth-username" className="block text-xs font-semibold uppercase tracking-wider text-[#09090B]">
              Username
            </label>
            <div className="relative mt-1">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" aria-hidden="true" />
              <input
                id="auth-username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., maya_walks"
                className="w-full rounded-xl border border-[#09090B]/18 bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
              />
            </div>
          </div>

          {mode === "signUp" && (
            <div>
              <label htmlFor="auth-display-name" className="block text-xs font-semibold uppercase tracking-wider text-[#09090B]">
                Display name (optional)
              </label>
              <input
                id="auth-display-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="How you'll be credited on trails"
                className="mt-1 w-full rounded-xl border border-[#09090B]/18 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-password" className="block text-xs font-semibold uppercase tracking-wider text-[#09090B]">
              Password
            </label>
            <div className="relative mt-1">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" aria-hidden="true" />
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={mode === "signIn" ? "current-password" : "new-password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signUp" ? "At least 8 characters" : "Your password"}
                className="w-full rounded-xl border border-[#09090B]/18 bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#09090B] focus:border-[#09090B] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-[#FFF2EE]/70 px-3.5 py-2.5 text-xs text-[#B91C1C]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#09090B] py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#09090B] disabled:opacity-50 transition-colors"
          >
            {loading
              ? "Please wait…"
              : mode === "signIn"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-[#52525B]">
          {mode === "signIn" ? (
            <>
              New to Talefoot?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signUp");
                  setError(null);
                }}
                className="font-semibold text-[#09090B] underline underline-offset-2"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signIn");
                  setError(null);
                }}
                className="font-semibold text-[#09090B] underline underline-offset-2"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
