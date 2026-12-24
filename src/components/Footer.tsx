import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[#202820]/12 bg-[#EDE7D9]/80">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex focus:outline-none">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-sm font-serif text-lg leading-relaxed text-[#202820]">
              Every place has a story. Find yours.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#525D50]">
              Community audio storytelling trails built for curious walkers, local memory-keepers, and quiet corners worth lingering in.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#435C46]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3E493C]">
              <li>
                <Link href="/explore" className="hover:text-[#D97F66] transition-colors">
                  Browse trails &amp; map
                </Link>
              </li>
              <li>
                <Link href="/create" className="hover:text-[#D97F66] transition-colors">
                  Create a trail
                </Link>
              </li>
              <li>
                <Link href="/trails/alfama-morning-steps" className="hover:text-[#D97F66] transition-colors">
                  Alfama sample trail
                </Link>
              </li>
              <li>
                <Link href="/trails/higashiyama-lantern-walk" className="hover:text-[#D97F66] transition-colors">
                  Higashiyama sample trail
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#435C46]">
              Account &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3E493C]">
              <li>
                <Link href="/profile" className="hover:text-[#D97F66] transition-colors">
                  Your profile &amp; saved
                </Link>
              </li>
              <li>
                <Link href="/auth" className="hover:text-[#D97F66] transition-colors">
                  Sign in / Register
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#D97F66] transition-colors">
                  Moderation queue
                </Link>
              </li>
              <li className="pt-1 text-xs text-[#6F786C]">
                Maps © OpenStreetMap contributors.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-dashed border-[#202820]/15 pt-6 text-xs text-[#525D50] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Sample trails are clearly labelled as editorial previews, never as human recordings.
          </p>
          <p className="font-mono">
            Built for Build Break · Convex + AssemblyAI
          </p>
        </div>
      </div>
    </footer>
  );
}
