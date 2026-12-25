"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Original Talefoot cartoon mascots — pure flat vector buddies in a joyful
 * rounded geometric style inspired by playful consumer product illustrations.
 * Colors harmonize cleanly on a pure #FFFFFF canvas.
 */

/** 1. Pin-Pal: Sky-blue scalloped map-pin buddy wearing coral headphones */
export function PinPalMascot({
  className,
  size = 150,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      className={cn("select-none overflow-visible", className)}
      aria-hidden="true"
      animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Shadow */}
      <ellipse cx="90" cy="158" rx="34" ry="7" fill="#09090B" opacity="0.08" />

      {/* Little legs */}
      <path d="M72 126C66 138 60 146 56 150" stroke="#1E3A8A" strokeWidth="9" strokeLinecap="round" />
      <path d="M108 126C114 140 116 146 122 150" stroke="#1E3A8A" strokeWidth="9" strokeLinecap="round" />

      {/* Waving arms */}
      <motion.path
        d="M44 90C30 82 22 68 22 56"
        stroke="#1D4ED8"
        strokeWidth="9"
        strokeLinecap="round"
        animate={{ rotate: [0, 14, -6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "44px 90px" }}
      />
      <path d="M136 92C150 96 156 106 158 118" stroke="#1D4ED8" strokeWidth="9" strokeLinecap="round" />

      {/* Fluffy scalloped sky-blue body */}
      <rect x="44" y="42" width="92" height="90" rx="34" fill="#60B8FF" />
      <circle cx="58" cy="56" r="20" fill="#60B8FF" />
      <circle cx="122" cy="56" r="20" fill="#60B8FF" />
      <circle cx="58" cy="116" r="20" fill="#60B8FF" />
      <circle cx="122" cy="116" r="20" fill="#60B8FF" />
      <circle cx="90" cy="48" r="22" fill="#60B8FF" />
      <circle cx="90" cy="122" r="20" fill="#60B8FF" />

      {/* Inner lighter tummy/screen face */}
      <rect x="59" y="59" width="62" height="58" rx="18" fill="#8CD0FF" />
      <rect x="65" y="65" width="50" height="46" rx="14" fill="#A6DCFF" opacity="0.7" />

      {/* Headphones headband */}
      <path d="M46 76C46 38 134 38 134 76" stroke="#09090B" strokeWidth="6.5" strokeLinecap="round" />
      {/* Ear cups */}
      <rect x="34" y="69" width="18" height="30" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <rect x="128" y="69" width="18" height="30" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <circle cx="43" cy="84" r="3" fill="#FFF2EE" />
      <circle cx="137" cy="84" r="3" fill="#FFF2EE" />

      {/* Cute blinking eyes */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.45, 0.48, 0.52, 1] }}
        style={{ transformOrigin: "90px 84px" }}
      >
        <ellipse cx="77" cy="84" rx="4.5" ry="5.5" fill="#09090B" />
        <ellipse cx="103" cy="84" rx="4.5" ry="5.5" fill="#09090B" />
        <circle cx="78.5" cy="82" r="1.5" fill="#FFFFFF" />
        <circle cx="104.5" cy="82" r="1.5" fill="#FFFFFF" />
      </motion.g>

      {/* Rosy cheeks */}
      <ellipse cx="68" cy="95" rx="5.5" ry="3.2" fill="#FF8FAB" opacity="0.75" />
      <ellipse cx="112" cy="95" rx="5.5" ry="3.2" fill="#FF8FAB" opacity="0.75" />

      {/* Happy smile */}
      <path d="M81 97C85 103 95 103 99 97" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />

      {/* Tiny sparkle above head */}
      <path d="M148 34L151 42L159 45L151 48L148 56L145 48L137 45L145 42L148 34Z" fill="#FFD23F" />
    </motion.svg>
  );
}

/** 2. Leaf-Note: Cheerful emerald green music-note berry buddy */
export function LeafNoteMascot({
  className,
  size = 112,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      className={cn("select-none overflow-visible", className)}
      aria-hidden="true"
      animate={{ y: [0, -6, 0], rotate: [2, -3, 2] }}
      transition={{ duration: 3.7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
    >
      <ellipse cx="70" cy="124" rx="22" ry="5" fill="#09090B" opacity="0.08" />
      <path d="M58 98C56 108 54 114 52 118" stroke="#166534" strokeWidth="7" strokeLinecap="round" />
      <path d="M82 98C86 108 88 114 92 118" stroke="#166534" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 74C24 68 20 56 22 48" stroke="#166534" strokeWidth="7" strokeLinecap="round" />
      <path d="M104 74C116 70 120 60 118 52" stroke="#166534" strokeWidth="7" strokeLinecap="round" />

      {/* Plump body */}
      <ellipse cx="70" cy="70" rx="38" ry="33" fill="#4ADE80" />
      <circle cx="48" cy="52" r="14" fill="#4ADE80" />
      <circle cx="92" cy="52" r="14" fill="#4ADE80" />
      <circle cx="70" cy="44" r="14" fill="#4ADE80" />

      {/* Antenna music leaf */}
      <path d="M70 32C70 20 82 16 90 22" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="93" cy="24" rx="7" ry="4.5" transform="rotate(-18 93 24)" fill="#22C55E" />

      {/* Happy eyes & mouth */}
      <circle cx="58" cy="68" r="4" fill="#09090B" />
      <circle cx="82" cy="68" r="4" fill="#09090B" />
      <circle cx="59.2" cy="66.5" r="1.2" fill="#FFFFFF" />
      <circle cx="83.2" cy="66.5" r="1.2" fill="#FFFFFF" />
      <ellipse cx="49" cy="76" rx="4.5" ry="2.6" fill="#FF8FAB" opacity="0.7" />
      <ellipse cx="91" cy="76" rx="4.5" ry="2.6" fill="#FF8FAB" opacity="0.7" />
      <path d="M62 77C66 84 74 84 78 77" fill="#09090B" />
    </motion.svg>
  );
}

/** 3. Mic-Cloud: Joyful coral-red puffy storyteller buddy */
export function MicCloudMascot({
  className,
  size = 120,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 150 140"
      fill="none"
      className={cn("select-none overflow-visible", className)}
      aria-hidden="true"
      animate={{ y: [0, -9, 0], rotate: [-2, 2.5, -2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    >
      <ellipse cx="75" cy="126" rx="24" ry="5" fill="#09090B" opacity="0.08" />
      <path d="M62 98L56 120" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <path d="M88 98L96 120" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 72C26 64 26 52 34 44" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <path d="M114 72C126 66 128 54 122 46" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />

      {/* Puffy coral star-cloud body */}
      <circle cx="75" cy="68" r="34" fill="#FF6B4A" />
      <circle cx="48" cy="58" r="20" fill="#FF6B4A" />
      <circle cx="102" cy="58" r="20" fill="#FF6B4A" />
      <circle cx="54" cy="86" r="18" fill="#FF6B4A" />
      <circle cx="96" cy="86" r="18" fill="#FF6B4A" />
      <circle cx="75" cy="40" r="19" fill="#FF6B4A" />

      {/* Cheerful winking face */}
      <path d="M58 67C61 62 66 62 69 67" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="88" cy="66" r="4" fill="#09090B" />
      <circle cx="89.2" cy="64.6" r="1.3" fill="#FFFFFF" />
      <path d="M67 77C72 82 78 82 83 77" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="52" cy="76" rx="4.5" ry="2.5" fill="#FFD23F" opacity="0.65" />
      <ellipse cx="98" cy="76" rx="4.5" ry="2.5" fill="#FFD23F" opacity="0.65" />
    </motion.svg>
  );
}

/** 4. Sun-Pin: Warm yellow little trail-challenge buddy */
export function SunPinMascot({
  className,
  size = 104,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 130 130"
      fill="none"
      className={cn("select-none overflow-visible", className)}
      aria-hidden="true"
      animate={{ y: [0, -7, 0], rotate: [-4, 3, -4] }}
      transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
    >
      <path d="M52 94L46 112" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M78 94L84 112" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />

      {/* Teardrop / pin silhouette */}
      <path
        d="M65 18C90 18 106 44 106 66C106 88 88 100 65 100C42 100 24 88 24 66C24 44 40 18 65 18Z"
        fill="#FFD23F"
      />
      {/* Cute inner forehead glint */}
      <ellipse cx="52" cy="40" rx="8" ry="4" transform="rotate(-24 52 40)" fill="#FFF8D6" opacity="0.85" />
      {/* Eyes + smile */}
      <circle cx="53" cy="64" r="3.8" fill="#09090B" />
      <circle cx="77" cy="64" r="3.8" fill="#09090B" />
      <ellipse cx="44" cy="72" rx="4.5" ry="2.6" fill="#FF6B4A" opacity="0.55" />
      <ellipse cx="86" cy="72" rx="4.5" ry="2.6" fill="#FF6B4A" opacity="0.55" />
      <path d="M58 75C62 80 68 80 72 75" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
      {/* Little gold star hat */}
      <path d="M65 4L68 12L76 14L68 16L65 24L62 16L54 14L62 12L65 4Z" fill="#FF6B4A" />
    </motion.svg>
  );
}

/** 5. Zen-Pin: Calm meditating sky-blue mascot for Privacy & Safety chapter */
export function ZenPinMascot({
  className,
  size = 220,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      className={cn("select-none overflow-visible", className)}
      aria-hidden="true"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Floating ground shadow */}
      <motion.ellipse
        cx="110"
        cy="196"
        rx="44"
        ry="8"
        fill="#09090B"
        opacity="0.1"
        animate={{ scaleX: [1, 0.86, 1], opacity: [0.1, 0.06, 0.1] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 196px" }}
      />

      {/* Orbiting tiny privacy shield / heart / audio bubbles */}
      <motion.g
        animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="20" y="96" width="28" height="24" rx="8" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
        <path d="M29 108V105A5 5 0 0 1 39 105V108" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="27" y="108" width="14" height="9" rx="2.5" fill="#0284C7" />
      </motion.g>

      <motion.g
        animate={{ y: [0, 7, 0], rotate: [5, -4, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <circle cx="186" cy="78" r="14" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="2" />
        <path d="M180 78L184 82L192 73" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      <circle cx="176" cy="146" r="6" fill="#BAE6FD" />
      <circle cx="38" cy="64" r="5" fill="#FFD23F" />

      {/* Crossed meditation legs */}
      <path d="M78 148C60 156 58 168 78 168C94 168 104 160 110 154" stroke="#1D4ED8" strokeWidth="11" strokeLinecap="round" />
      <path d="M142 148C160 156 162 168 142 168C126 168 116 160 110 154" stroke="#1D4ED8" strokeWidth="11" strokeLinecap="round" />

      {/* Relaxed arms resting outward */}
      <path d="M58 114C42 122 36 136 42 146" stroke="#1D4ED8" strokeWidth="10" strokeLinecap="round" />
      <path d="M162 114C178 122 184 136 178 146" stroke="#1D4ED8" strokeWidth="10" strokeLinecap="round" />

      {/* Scalloped calm blue body */}
      <rect x="60" y="56" width="100" height="98" rx="36" fill="#60B8FF" />
      <circle cx="76" cy="70" r="22" fill="#60B8FF" />
      <circle cx="144" cy="70" r="22" fill="#60B8FF" />
      <circle cx="76" cy="134" r="20" fill="#60B8FF" />
      <circle cx="144" cy="134" r="20" fill="#60B8FF" />
      <circle cx="110" cy="58" r="24" fill="#60B8FF" />

      {/* Soft inner face */}
      <rect x="78" y="76" width="64" height="60" rx="18" fill="#8FD3FF" />

      {/* Peaceful closed smiling eyes */}
      <path d="M89 102C92 107 98 107 101 102" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M119 102C122 107 128 107 131 102" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="86" cy="113" rx="5" ry="3" fill="#FF8FAB" opacity="0.65" />
      <ellipse cx="134" cy="113" rx="5" ry="3" fill="#FF8FAB" opacity="0.65" />
      <path d="M103 116C107 120 113 120 117 116" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />

      {/* Headphones resting neatly */}
      <path d="M62 88C62 46 158 46 158 88" stroke="#09090B" strokeWidth="6" strokeLinecap="round" />
      <rect x="50" y="80" width="18" height="32" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <rect x="152" y="80" width="18" height="32" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
    </motion.svg>
  );
}

/** Tiny floating playful doodle accents (hearts, notes, clouds, sparkles) */
export function FloatingHeart({ className }: { className?: string }) {
  return (
    <motion.svg
      width="38"
      height="36"
      viewBox="0 0 38 36"
      fill="none"
      className={cn("select-none", className)}
      aria-hidden="true"
      animate={{ y: [0, -6, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M19 32C19 32 4 22.8 4 12.2C4 6.8 8.2 3 13 3C16 3 18.2 4.8 19 6.6C19.8 4.8 22 3 25 3C29.8 3 34 6.8 34 12.2C34 22.8 19 32 19 32Z"
        fill="#FF5C39"
      />
    </motion.svg>
  );
}

export function FloatingMusicNote({
  className,
  color = "#4ADE80",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <motion.svg
      width="32"
      height="36"
      viewBox="0 0 32 36"
      fill="none"
      className={cn("select-none", className)}
      aria-hidden="true"
      animate={{ y: [0, -7, 0], rotate: [-8, 8, -8] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
    >
      <path d="M13 26V8L27 4V22" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="27" r="5" fill={color} />
      <circle cx="23.5" cy="23" r="5" fill={color} />
    </motion.svg>
  );
}

export function FloatingCloud({ className }: { className?: string }) {
  return (
    <motion.svg
      width="56"
      height="32"
      viewBox="0 0 56 32"
      fill="none"
      className={cn("select-none", className)}
      aria-hidden="true"
      animate={{ x: [0, 7, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M14 28H44C49 28 53 24 53 19C53 14.5 49.6 10.8 45.2 10.1C43.5 4.8 38.6 1 32.8 1C26.4 1 21 5.6 20 11.7C14 12.2 9 17 9 22.8C9 25.8 11.2 28 14 28Z"
        fill="#BAE6FD"
      />
    </motion.svg>
  );
}

export function FloatingCompassDot({ className }: { className?: string }) {
  return (
    <motion.svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      className={cn("select-none", className)}
      aria-hidden="true"
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    >
      <circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="2" />
      <path d="M20 7L24 20L20 23L16 20L20 7Z" fill="#FF6B4A" />
      <path d="M20 33L16 20L20 17L24 20L20 33Z" fill="#60B8FF" />
      <circle cx="20" cy="20" r="2.5" fill="#FFFFFF" />
    </motion.svg>
  );
}
