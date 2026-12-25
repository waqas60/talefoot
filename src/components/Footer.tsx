import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-1.5">
          <Link href="/" className="inline-flex focus:outline-none">
            <BrandMark />
          </Link>
          <p className="text-xs text-[#71717A]">
            Every place has a story. Find yours.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-sm text-[#52525B]" aria-label="Footer navigation">
          <Link href="/explore" className="hover:text-[#09090B] transition-colors">
            Explore
          </Link>
          <Link href="/create" className="hover:text-[#09090B] transition-colors">
            Create
          </Link>
          <Link href="/profile" className="hover:text-[#09090B] transition-colors">
            Profile
          </Link>
          <Link href="/auth" className="hover:text-[#09090B] transition-colors">
            Sign in
          </Link>
        </nav>

        <p className="text-[11px] text-[#A1A1AA]">
          Maps © OpenStreetMap
        </p>
      </div>
    </footer>
  );
}
