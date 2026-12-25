"use client";

import React, { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 transition-all duration-300",
        scrolled ? "pt-3 pb-1 px-4 sm:px-6" : "py-3 px-4 sm:px-6"
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full px-3.5 sm:px-4 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_10px_32px_-12px_rgba(9,9,11,0.16)] ring-1 ring-black/[0.06]"
            : "bg-white/75 backdrop-blur-md"
        )}
      >
        <Link
          href="/"
          className="rounded-full pl-1 pr-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          aria-label="Talefoot home"
        >
          <BrandMark />
        </Link>

        {/* Centered floating pill navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full bg-[#F4F4F5]/90 p-1 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] font-medium transition-all",
                  active
                    ? "bg-white text-[#09090B] shadow-sm"
                    : "text-[#52525B] hover:text-[#09090B]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          {isAuthenticated ? (
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-3 py-1.5 text-[13px] font-medium text-[#09090B] hover:bg-[#E4E4E7]/80 transition-colors"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#09090B] text-[10px] font-semibold text-white">
                {(userLabel ?? "T").charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[110px] truncate">{userLabel ?? "Account"}</span>
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#09090B] transition-colors"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/explore"
            className="rounded-full bg-[#09090B] px-4 py-1.5 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-[#E14D2A] hover:scale-[1.03]"
          >
            Start exploring
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F5] text-[#09090B] transition-colors hover:bg-[#E4E4E7] md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Floating mobile drawer */}
      {open && (
        <nav
          className="mx-auto mt-2 max-w-5xl rounded-2xl bg-white p-3 shadow-[0_18px_40px_-14px_rgba(9,9,11,0.2)] ring-1 ring-black/[0.06] md:hidden"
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
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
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
            <div className="mt-2 flex flex-col gap-2 pt-2 border-t border-[#F4F4F5]">
              <Link
                href={isAuthenticated ? "/profile" : "/auth"}
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#F4F4F5] px-4 py-2.5 text-center text-sm font-medium text-[#09090B]"
              >
                {isAuthenticated ? userLabel ?? "Your account" : "Sign in / Register"}
              </Link>
              <Link
                href="/explore"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#09090B] px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                Start exploring
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
