"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, Plus, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/create", label: "Create", icon: Plus },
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
    <header className="sticky top-0 z-30 border-b border-[#E4E4E7]/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          aria-label="Talefoot home"
        >
          <BrandMark />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-[13.5px] font-medium transition-colors",
                  active
                    ? "bg-[#F4F4F5] text-[#09090B]"
                    : "text-[#52525B] hover:bg-[#F4F4F5]/70 hover:text-[#09090B]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-3 py-1.5 text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] transition-colors"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#09090B] text-[10px] font-semibold text-white">
                {(userLabel ?? "T").charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[120px] truncate">{userLabel ?? "Account"}</span>
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#52525B] hover:text-[#09090B] transition-colors"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/explore"
            className="rounded-full bg-[#09090B] px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#27272A]"
          >
            Explore trails
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="border-t border-[#E4E4E7] bg-white px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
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
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#F4F4F5] text-[#09090B]"
                      : "text-[#52525B] hover:bg-[#FAFAFA] hover:text-[#09090B]"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E4E4E7] pt-3">
              <Link
                href={isAuthenticated ? "/profile" : "/auth"}
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-center text-sm font-medium text-[#09090B]"
              >
                {isAuthenticated ? userLabel ?? "Your account" : "Sign in / Register"}
              </Link>
              <Link
                href="/explore"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#09090B] px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                Explore trails
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
