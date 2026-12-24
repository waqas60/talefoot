import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex focus:outline-none">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-xs text-[15px] font-medium tracking-[-0.01em] text-[#09090B]">
              Every place has a story. Find yours.
            </p>
            <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#71717A]">
              Community audio trails for curious walkers, local storytellers, and quiet places worth pausing in.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#09090B]">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li>
                <Link href="/explore" className="hover:text-[#09090B] transition-colors">
                  Explore map &amp; trails
                </Link>
              </li>
              <li>
                <Link href="/create" className="hover:text-[#09090B] transition-colors">
                  Create a trail
                </Link>
              </li>
              <li>
                <Link href="/trails/alfama-morning-steps" className="hover:text-[#09090B] transition-colors">
                  Alfama preview trail
                </Link>
              </li>
              <li>
                <Link href="/trails/higashiyama-lantern-walk" className="hover:text-[#09090B] transition-colors">
                  Higashiyama preview trail
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#09090B]">
              Account &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li>
                <Link href="/profile" className="hover:text-[#09090B] transition-colors">
                  Profile &amp; saved trails
                </Link>
              </li>
              <li>
                <Link href="/auth" className="hover:text-[#09090B] transition-colors">
                  Sign in / Register
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#09090B] transition-colors">
                  Moderation queue
                </Link>
              </li>
              <li className="pt-1 text-xs text-[#A1A1AA]">
                Map tiles © OpenStreetMap contributors.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4E4E7] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Sample trails are clearly labelled as editorial previews, never as human recordings.
          </p>
          <p className="font-mono text-[11px] text-[#71717A]">
            Build Break · Convex + AssemblyAI
          </p>
        </div>
      </div>
    </footer>
  );
}
