# Talefoot — Engineering & Design Guidelines

## Product Identity
- **Name:** Talefoot
- **Tagline:** Every place has a story. Find yours.
- **Category:** Location-based community audio storytelling and interactive exploration.
- **Honesty rule:** Never present synthetic or browser-generated narration as a genuine human community recording. Clearly badge sample narration (`Sample narration preview`) versus uploaded or recorded human audio (`Community recording`).

## Design System
- Editorial travel journal + interactive illustrated map (inspired conceptually by *Unmapped* editorial storytelling and *My Bali Map* playful postcard/sticker maps — never copied).
- Palette tokens (defined in `src/app/globals.css`):
  - Paper cream background: `#F5F1E8`
  - Warm sand surface: `#EDE7D9`
  - Card linen: `#FAF7F0`
  - Primary ink: `#202820`
  - Forest green: `#435C46`
  - Muted coral: `#D97F66`
  - Soft pink: `#EAC6BD`
  - Lavender: `#C9C1D9`
  - Butter yellow: `#E9D894`
- Typography: Editorial serif (`Fraunces`) for headlines paired with clean sans (`Plus Jakarta Sans`) for body copy and `JetBrains Mono` for coordinates/timecodes.
- Respect `prefers-reduced-motion`. Use purposeful animation only (route drawing, sticker hover lift, waveform pulse, gentle reveals).
- No generic SaaS blue/purple gradients, fake stats, fake testimonials, or excessive rounded bento grids.

## Architecture
- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS v4, Framer Motion, Leaflet + OpenStreetMap (warm-toned CSS treatment).
- **Backend:** Convex (`convex/schema.ts`, queries, mutations, Node actions, file storage, `@convex-dev/auth`).
- **Transcription:** Official `assemblyai` SDK called server-side from `convex/transcription.ts` (`"use node"`). Never expose `ASSEMBLYAI_API_KEY` to client code.
- **Security & Ownership:** Enforce authentication, ownership, and admin moderation role checks inside Convex backend handlers — never rely solely on frontend guards.
- **Location Privacy:** Request geolocation only after explicit user interaction; never persist user GPS coordinates or run background tracking.
- **Safety:** Straight lines between checkpoints are exploratory guides, not verified walking directions. Never auto-play audio while walking or driving.

## Repository Rules
- Do NOT create a `README.md`.
- Maintain `hackathon.md` following `.agents/skills/buildbreak/SKILL.md` and `references/log-format.md`.
- Never commit `.env`, `.env.local`, API keys, secrets, or personal data.
- Keep commits chronological, genuine, and grouped by working milestone.
