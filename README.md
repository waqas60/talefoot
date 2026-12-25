# Talefoot

**Every place has a story. Find yours.**

Talefoot is a location-based community audio storytelling app where you can explore interactive walking trails, listen to place-based stories with subtitles, try optional mini discovery challenges, and record your own trails.

## Features

- **Explore:** Browse 10 sample trails across 9 countries (including Pakistan, Portugal, Japan, Turkey, Mexico, Morocco, Norway, Spain, and the USA) on an interactive map or grid, search by city/keyword, filter by category or country, and sort with a one-time location check.
- **Play:** Listen to checkpoints with user-initiated audio playback, readable subtitles, route overview, optional discovery challenges, and progress tracking.
- **Create:** Place stops on the map, reorder them, record audio in the browser or upload files, and generate subtitles server-side with AssemblyAI.
- **Passport Profile:** Save trails, view created and completed trails, and unlock explorer stamps from real activity.
- **Honest Labels:** Sample preview audio (`AssemblyAI-TTS-1.1`) is clearly badged separately from human community recordings.
- **Live Visit Counter:** The footer tracks real per-session visits in Convex (`siteMetrics` via `analytics:getVisitCount` and `analytics:recordVisit`) with zero inflated numbers.

## Tech Stack

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS v4, Framer Motion, Leaflet + OpenStreetMap
- **Backend:** Convex (schema, indexes, full-text search, queries, mutations, Node actions, file storage, `@convex-dev/auth` v2)
- **Audio & AI:** Browser `MediaRecorder` API and official `assemblyai` SDK (transcription + sample preview TTS)

## Quick Start

```bash
npm install
cp .env.example .env.local
npx convex dev
npx convex env set ASSEMBLYAI_API_KEY your_assemblyai_api_key
npx convex run seed:seedDemoTrails
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev        # Start local dev server
npm run build      # Production build
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run test       # Run Vitest unit tests
```

## Docs

- [`SETUP.md`](./SETUP.md) — Detailed local setup and deployment steps
- [`hackathon.md`](./hackathon.md) — Evidence-based Build Break build log
- [`docs/positioning.md`](./docs/positioning.md) — Competitive research and product positioning
