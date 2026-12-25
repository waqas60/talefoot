"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Original Talefoot cartoon mascots — bright, expressive, kawaii-modern
 * flat vector buddies with lifted sparkly eyes, joyful smiles, little shoes,
 * and lively spring physics.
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
      animate={{ y: [0, -9, 0], rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Ground shadow */}
      <ellipse cx="90" cy="160" rx="34" ry="7" fill="#09090B" opacity="0.08" />

      {/* Happy legs + sneakers */}
      <path d="M72 126C66 138 62 146 58 150" stroke="#1E3A8A" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="53" cy="152" rx="10" ry="6" fill="#FF6B4A" />
      <path d="M108 126C114 140 116 146 122 150" stroke="#1E3A8A" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="127" cy="152" rx="10" ry="6" fill="#FF6B4A" />

      {/* Waving arms + cute mittens */}
      <motion.g
        animate={{ rotate: [0, 18, -8, 0] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "44px 92px" }}
      >
        <path d="M44 92C28 80 22 64 24 50" stroke="#1D4ED8" strokeWidth="9" strokeLinecap="round" />
        <circle cx="24" cy="48" r="7" fill="#FFD23F" />
      </motion.g>
      <motion.g
        animate={{ rotate: [0, -10, 6, 0] }}
        transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        style={{ transformOrigin: "136px 94px" }}
      >
        <path d="M136 94C150 90 158 78 160 66" stroke="#1D4ED8" strokeWidth="9" strokeLinecap="round" />
        <circle cx="160" cy="64" r="6.5" fill="#FFD23F" />
      </motion.g>

      {/* Fluffy scalloped sky-blue body */}
      <rect x="44" y="42" width="92" height="90" rx="34" fill="#5CB8FF" />
      <circle cx="58" cy="56" r="20" fill="#5CB8FF" />
      <circle cx="122" cy="56" r="20" fill="#5CB8FF" />
      <circle cx="58" cy="116" r="20" fill="#5CB8FF" />
      <circle cx="122" cy="116" r="20" fill="#5CB8FF" />
      <circle cx="90" cy="48" r="22" fill="#5CB8FF" />
      <circle cx="90" cy="122" r="20" fill="#5CB8FF" />

      {/* Bright inner face panel */}
      <rect x="59" y="59" width="62" height="58" rx="20" fill="#90D4FF" />
      <ellipse cx="76" cy="66" rx="14" ry="5" fill="#FFFFFF" opacity="0.45" />

      {/* Headphones headband */}
      <path d="M46 76C46 36 134 36 134 76" stroke="#09090B" strokeWidth="6.5" strokeLinecap="round" />
      {/* Coral ear cups */}
      <rect x="33" y="68" width="18" height="31" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <rect x="129" y="68" width="18" height="31" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <circle cx="42" cy="83.5" r="3" fill="#FFF2EE" />
      <circle cx="138" cy="83.5" r="3" fill="#FFF2EE" />

      {/* Excited raised eyebrows */}
      <path d="M71 71C74 68 78 68 81 71" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M99 71C102 68 106 68 109 71" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Big sparkly lifted eyes */}
      <circle cx="76" cy="81" r="6.2" fill="#09090B" />
      <circle cx="104" cy="81" r="6.2" fill="#09090B" />
      <circle cx="78.2" cy="78.8" r="2.4" fill="#FFFFFF" />
      <circle cx="106.2" cy="78.8" r="2.4" fill="#FFFFFF" />
      <circle cx="74" cy="83.5" r="1.1" fill="#FFFFFF" />
      <circle cx="102" cy="83.5" r="1.1" fill="#FFFFFF" />

      {/* Rosy cheeks */}
      <ellipse cx="66" cy="91" rx="6" ry="3.6" fill="#FF7EA1" opacity="0.82" />
      <ellipse cx="114" cy="91" rx="6" ry="3.6" fill="#FF7EA1" opacity="0.82" />

      {/* Big joyful open grin + coral tongue */}
      <path d="M80 94C83 105 97 105 100 94Z" fill="#09090B" />
      <path d="M84 100C87 104 93 104 96 100C94 98 86 98 84 100Z" fill="#FF7EA1" />

      {/* Sparkles around head */}
      <motion.path
        d="M148 30L151 39L160 42L151 45L148 54L145 45L136 42L145 39L148 30Z"
        fill="#FFD23F"
        animate={{ scale: [0.85, 1.2, 0.85], rotate: [0, 15, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "148px 42px" }}
      />
      <circle cx="32" cy="34" r="4" fill="#4ADE80" />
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
      animate={{ y: [0, -7, 0], rotate: [2, -3, 2] }}
      transition={{ duration: 3.3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
    >
      <ellipse cx="70" cy="124" rx="22" ry="5" fill="#09090B" opacity="0.08" />
      <path d="M58 98C56 108 54 114 52 118" stroke="#166534" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="48" cy="119" rx="7.5" ry="4.5" fill="#FFD23F" />
      <path d="M82 98C86 108 88 114 92 118" stroke="#166534" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="95" cy="119" rx="7.5" ry="4.5" fill="#FFD23F" />

      <motion.path
        d="M36 72C22 64 18 52 22 42"
        stroke="#166534"
        strokeWidth="7"
        strokeLinecap="round"
        animate={{ rotate: [0, 14, -6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "36px 72px" }}
      />
      <path d="M104 72C118 66 122 54 118 46" stroke="#166534" strokeWidth="7" strokeLinecap="round" />

      {/* Plump green berry body */}
      <ellipse cx="70" cy="70" rx="38" ry="33" fill="#4ADE80" />
      <circle cx="48" cy="52" r="14" fill="#4ADE80" />
      <circle cx="92" cy="52" r="14" fill="#4ADE80" />
      <circle cx="70" cy="44" r="14" fill="#4ADE80" />
      <ellipse cx="56" cy="48" rx="9" ry="4" transform="rotate(-18 56 48)" fill="#BBF7D0" opacity="0.7" />

      {/* Bouncing music leaf stem */}
      <motion.g
        animate={{ rotate: [-6, 8, -6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "70px 32px" }}
      >
        <path d="M70 32C70 18 82 14 92 20" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="95" cy="22" rx="8" ry="5" transform="rotate(-18 95 22)" fill="#22C55E" />
      </motion.g>

      {/* Big happy lifted eyes */}
      <circle cx="57" cy="64" r="5.5" fill="#09090B" />
      <circle cx="83" cy="64" r="5.5" fill="#09090B" />
      <circle cx="59" cy="62" r="2.1" fill="#FFFFFF" />
      <circle cx="85" cy="62" r="2.1" fill="#FFFFFF" />
      <ellipse cx="47" cy="73" rx="5" ry="3" fill="#FF7EA1" opacity="0.78" />
      <ellipse cx="93" cy="73" rx="5" ry="3" fill="#FF7EA1" opacity="0.78" />

      {/* Big happy laugh smile */}
      <path d="M61 74C64 84 76 84 79 74Z" fill="#09090B" />
      <path d="M65 80C68 83 72 83 75 80Z" fill="#FF7EA1" />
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
      animate={{ y: [0, -10, 0], rotate: [-2.5, 3, -2.5] }}
      transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    >
      <ellipse cx="75" cy="126" rx="24" ry="5" fill="#09090B" opacity="0.08" />
      <path d="M62 98L56 120" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="52" cy="121" rx="8" ry="4.5" fill="#60B8FF" />
      <path d="M88 98L96 120" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="100" cy="121" rx="8" ry="4.5" fill="#60B8FF" />

      <path d="M36 72C24 62 24 50 32 42" stroke="#9A3412" strokeWidth="7" strokeLinecap="round" />
      <motion.path
        d="M114 70C128 62 132 48 126 38"
        stroke="#9A3412"
        strokeWidth="7"
        strokeLinecap="round"
        animate={{ rotate: [0, -16, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "114px 70px" }}
      />

      {/* Puffy coral body */}
      <circle cx="75" cy="68" r="34" fill="#FF6B4A" />
      <circle cx="48" cy="58" r="20" fill="#FF6B4A" />
      <circle cx="102" cy="58" r="20" fill="#FF6B4A" />
      <circle cx="54" cy="86" r="18" fill="#FF6B4A" />
      <circle cx="96" cy="86" r="18" fill="#FF6B4A" />
      <circle cx="75" cy="40" r="19" fill="#FF6B4A" />
      <ellipse cx="64" cy="42" rx="10" ry="4.5" transform="rotate(-14 64 42)" fill="#FFA08A" opacity="0.7" />

      {/* Cheerful winking eye + sparkly open eye */}
      <path d="M56 63C60 56 66 56 70 63" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="89" cy="62" r="5.6" fill="#09090B" />
      <circle cx="91" cy="59.8" r="2.2" fill="#FFFFFF" />
      <circle cx="87.2" cy="64" r="1" fill="#FFFFFF" />

      {/* Joyful smile + blush */}
      <ellipse cx="51" cy="71" rx="5.2" ry="3" fill="#FFD23F" opacity="0.8" />
      <ellipse cx="99" cy="71" rx="5.2" ry="3" fill="#FFD23F" opacity="0.8" />
      <path d="M66 73C70 83 80 83 84 73Z" fill="#09090B" />
      <path d="M70 79C73 82 77 82 80 79Z" fill="#FF8FAB" />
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
      animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
    >
      <path d="M52 94L46 112" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M78 94L84 112" stroke="#B45309" strokeWidth="6.5" strokeLinecap="round" />

      {/* Plump yellow pin silhouette */}
      <path
        d="M65 18C90 18 106 44 106 66C106 88 88 100 65 100C42 100 24 88 24 66C24 44 40 18 65 18Z"
        fill="#FFD23F"
      />
      <ellipse cx="52" cy="39" rx="9" ry="4.5" transform="rotate(-24 52 39)" fill="#FFF8D6" opacity="0.9" />

      {/* Lifted sparkly eyes + big grin */}
      <circle cx="52" cy="59" r="5" fill="#09090B" />
      <circle cx="78" cy="59" r="5" fill="#09090B" />
      <circle cx="53.8" cy="57.2" r="2" fill="#FFFFFF" />
      <circle cx="79.8" cy="57.2" r="2" fill="#FFFFFF" />
      <ellipse cx="43" cy="68" rx="5" ry="2.8" fill="#FF6B4A" opacity="0.65" />
      <ellipse cx="87" cy="68" rx="5" ry="2.8" fill="#FF6B4A" opacity="0.65" />
      <path d="M57 70C61 79 69 79 73 70Z" fill="#09090B" />
      <path d="M61 76C63.5 78 66.5 78 69 76Z" fill="#FF8FAB" />

      {/* Bouncing coral star crown */}
      <motion.path
        d="M65 2L68.5 11L78 13.5L68.5 16L65 25L61.5 16L52 13.5L61.5 11L65 2Z"
        fill="#FF6B4A"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "65px 14px" }}
      />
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
      transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Floating ground shadow */}
      <motion.ellipse
        cx="110"
        cy="196"
        rx="44"
        ry="8"
        fill="#09090B"
        opacity="0.1"
        animate={{ scaleX: [1, 0.85, 1], opacity: [0.1, 0.06, 0.1] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 196px" }}
      />

      {/* Orbiting privacy lock + verified check */}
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
      <rect x="60" y="56" width="100" height="98" rx="36" fill="#5CB8FF" />
      <circle cx="76" cy="70" r="22" fill="#5CB8FF" />
      <circle cx="144" cy="70" r="22" fill="#5CB8FF" />
      <circle cx="76" cy="134" r="20" fill="#5CB8FF" />
      <circle cx="144" cy="134" r="20" fill="#5CB8FF" />
      <circle cx="110" cy="58" r="24" fill="#5CB8FF" />

      {/* Soft inner face */}
      <rect x="78" y="76" width="64" height="60" rx="20" fill="#90D4FF" />

      {/* Happy arched closed eyes (smiling UP instead of drooping down!) */}
      <path d="M88 101C92 94 98 94 102 101" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M118 101C122 94 128 94 132 101" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="86" cy="109" rx="5.5" ry="3.2" fill="#FF7EA1" opacity="0.72" />
      <ellipse cx="134" cy="109" rx="5.5" ry="3.2" fill="#FF7EA1" opacity="0.72" />
      <path d="M102 113C107 119 113 119 118 113" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />

      {/* Headphones */}
      <path d="M62 88C62 46 158 46 158 88" stroke="#09090B" strokeWidth="6" strokeLinecap="round" />
      <rect x="50" y="80" width="18" height="32" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
      <rect x="152" y="80" width="18" height="32" rx="9" fill="#FF6B4A" stroke="#09090B" strokeWidth="3.5" />
    </motion.svg>
  );
}

/** Floating playful doodle accents */
export function FloatingHeart({ className }: { className?: string }) {
  return (
    <motion.svg
      width="38"
      height="36"
      viewBox="0 0 38 36"
      fill="none"
      className={cn("select-none", className)}
      aria-hidden="true"
      animate={{ y: [0, -6, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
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
      animate={{ y: [0, -8, 0], rotate: [-10, 10, -10] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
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
      animate={{ x: [0, 8, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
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
      transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
    >
      <circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="2" />
      <path d="M20 7L24 20L20 23L16 20L20 7Z" fill="#FF6B4A" />
      <path d="M20 33L16 20L20 17L24 20L20 33Z" fill="#5CB8FF" />
      <circle cx="20" cy="20" r="2.5" fill="#FFFFFF" />
    </motion.svg>
  );
}
