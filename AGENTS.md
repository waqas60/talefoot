# Talefoot — Engineering & Design Guidelines

## Product Identity
- **Name:** Talefoot
- **Tagline:** Every place has a story. Find yours.
- **Category:** Location-based community audio storytelling and interactive exploration.
- **Honesty rule:** Never present synthetic or browser-generated narration as a genuine human community recording. Clearly badge sample narration (`Sample narration preview`) versus uploaded or recorded human audio (`Community recording`).

## Design System
- Crisp pure-white modern editorial showcase (`landings.dev`-inspired, minimalist Swiss grid + editorial serif accent).
- Palette tokens (defined in `src/app/globals.css`):
  - Page white background: `#FFFFFF`
  - Subtle surface: `#FAFAFA` / `#F4F4F5`
  - Hairline border: `#E4E4E7`
  - Primary obsidian ink: `#09090B`
  - Secondary slate ink: `#52525B` / `#71717A`
  - Signature vermilion accent: `#E14D2A`
- Typography: Crisp `Inter` for UI and tight-tracked display headlines, `Instrument Serif` italic for editorial contrast, and `JetBrains Mono` for coordinates/timecodes.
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

<!-- BEGIN:convex-agent-rules -->

## This is NOT the Convex you know

<!-- prettier-ignore -->
This version of Convex may differ from your training data: APIs, conventions and
recommended components may all have changed. Before writing any Convex code,
read `node_modules/convex/docs/what-to-use-when.md` first, then the relevant
guide in `node_modules/convex/docs/`. They match the installed version.

<!-- prettier-ignore -->
If your user has no Convex account, `npx convex dev` runs a backend on this
machine only. To put the app online without an account, follow
`node_modules/convex/docs/auth.md`.

`npx convex dev` adds this block back if it's removed, so commit it with your
work.

<!-- To turn this off, run npx convex ai-files disable. -->
<!-- END:convex-agent-rules -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
