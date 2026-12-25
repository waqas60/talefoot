"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white pt-14 pb-0">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Clean borderless top row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="inline-flex focus:outline-none">
              <BrandMark />
            </Link>
            <p className="mt-2 text-xs text-[#71717A]">
              Every place has a story. Find yours.
            </p>
          </div>

          <nav
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#F4F4F5]/90 p-1 self-start sm:self-auto"
            aria-label="Footer navigation"
          >
            {[
              { href: "/explore", label: "Explore" },
              { href: "/create", label: "Create" },
              { href: "/profile", label: "Profile" },
              { href: "/auth", label: "Sign in" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-xs font-medium text-[#52525B] transition-all hover:bg-white hover:text-[#09090B] hover:shadow-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="text-[11px] text-[#A1A1AA]">
            Maps © OpenStreetMap contributors
          </p>
        </div>
      </div>

      {/* Giant stylized fading shadow "talefoot" wordmark at the very bottom */}
      <div
        className="pointer-events-none relative mt-8 sm:mt-10 select-none overflow-hidden"
        aria-hidden="true"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-sans text-[clamp(4.6rem,20vw,15.5rem)] font-bold lowercase leading-[0.78] tracking-[-0.06em] text-transparent bg-clip-text bg-gradient-to-b from-[#09090B]/16 via-[#09090B]/7 to-transparent drop-shadow-[0_14px_24px_rgba(9,9,11,0.08)]"
          style={{ paddingBottom: "0.08em" }}
        >
          talefoot
        </motion.p>
      </div>
    </footer>
  );
}
