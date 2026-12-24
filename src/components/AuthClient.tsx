"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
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
    email: string;
    password: string;
    name?: string;
  }) => Promise<void>;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Enter both your email and password.");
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
      await onAuthenticate({ mode, email: email.trim(), password, name: name.trim() || undefined });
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
          <h1 className="mt-5 font-serif text-3xl font-semibold text-[#202820]">
            {mode === "signIn" ? "Welcome back" : "Start sharing stories"}
          </h1>
          <p className="mt-2 text-sm text-[#525D50]">
            Sign in to create trails, record audio, save favorites, and track your exploration progress across devices.
          </p>
        </div>

        {!convexReady && (
          <div className="mt-5 rounded-xl border border-[#B8A24A]/45 bg-[#E9D894]/45 px-4 py-3 text-xs text-[#202820]">
            Convex is not connected yet in this environment. You can still{" "}
            <Link href="/explore" className="font-semibold underline">
              explore demo trails without signing in
            </Link>
            .
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "signUp" && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
                Display name
              </label>
              <div className="relative mt-1">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F786C]" aria-hidden="true" />
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="How you'll be credited on trails"
                  className="w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] py-2.5 pl-10 pr-4 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
              Email
            </label>
            <div className="relative mt-1">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F786C]" aria-hidden="true" />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] py-2.5 pl-10 pr-4 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-semibold uppercase tracking-wider text-[#435C46]">
              Password
            </label>
            <div className="relative mt-1">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F786C]" aria-hidden="true" />
              <input
                id="auth-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signUp" ? "At least 8 characters" : "Your password"}
                className="w-full rounded-xl border border-[#202820]/18 bg-[#F5F1E8] py-2.5 pl-10 pr-4 text-sm text-[#202820] focus:border-[#435C46] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-[#EAC6BD]/70 px-3.5 py-2.5 text-xs text-[#7A2D1D]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#202820] py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#435C46] disabled:opacity-50 transition-colors"
          >
            {loading
              ? "Please wait…"
              : mode === "signIn"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-[#525D50]">
          {mode === "signIn" ? (
            <>
              New to Talefoot?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signUp");
                  setError(null);
                }}
                className="font-semibold text-[#435C46] underline underline-offset-2"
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
                className="font-semibold text-[#435C46] underline underline-offset-2"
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
