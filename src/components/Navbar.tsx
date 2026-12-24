"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, Plus, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/create", label: "Create a trail", icon: Plus },
  { href: "/profile", label: "Profile", icon: User },
];

export function Navbar({
  userLabel,
  isAuthenticated,
}: {
  userLabel?: string | null;
  isAuthenticated?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#202820]/10 bg-[#F5F1E8]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#435C46] rounded-lg"
          aria-label="Talefoot home"
        >
          <BrandMark />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#202820] text-[#FAF7F0]"
                    : "text-[#3E493C] hover:bg-[#EDE7D9] hover:text-[#202820]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-full border border-[#202820]/18 bg-[#FAF7F0] px-3.5 py-1.5 text-sm font-medium text-[#202820] hover:bg-[#EDE7D9] transition-colors"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#435C46] text-[11px] font-semibold text-[#FAF7F0]">
                {(userLabel ?? "T").charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[120px] truncate">{userLabel ?? "Account"}</span>
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full border border-[#202820]/20 bg-[#FAF7F0] px-4 py-1.5 text-sm font-medium text-[#202820] hover:bg-[#EDE7D9] transition-colors"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/explore"
            className="rounded-full bg-[#D97F66] px-4 py-1.5 text-sm font-semibold text-[#FAF7F0] shadow-sm hover:bg-[#b95f47] transition-colors"
          >
            Find stories
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#202820]/15 bg-[#FAF7F0] text-[#202820] md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="border-t border-[#202820]/10 bg-[#FAF7F0] px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#202820] text-[#FAF7F0]"
                      : "text-[#202820] hover:bg-[#EDE7D9]"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 flex flex-col gap-2 border-t border-dashed border-[#202820]/15 pt-3">
              <Link
                href={isAuthenticated ? "/profile" : "/auth"}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[#202820]/20 bg-[#F5F1E8] px-4 py-2.5 text-center text-sm font-medium text-[#202820]"
              >
                {isAuthenticated ? userLabel ?? "Your account" : "Sign in / Register"}
              </Link>
              <Link
                href="/explore"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#D97F66] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF7F0]"
              >
                Find stories
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
