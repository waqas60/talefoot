# Hackathon log

- **Project:** Talefoot
- **Event:** Build Break
- **What it does:** Location-based community audio storytelling and interactive trail exploration built with an editorial travel-journal UI, interactive Leaflet maps, browser recording, Convex backend/storage, and server-side AssemblyAI transcription.
- **Live app:** not deployed
- **Repo:** https://github.com/waqas60/talefoot
- **Frontend:** not deployed
- **Convex deployment:** https://gallant-shepherd-434.convex.cloud
- **Components:** @convex-dev/auth
- **Partner stack:** convex, assemblyai
- **Convex features:** schema, tables, indexes, full-text search, queries, mutations, actions, file storage, realtime queries, registered component
- **Auth:** Convex Auth
- **AI models:** assemblyai-tts-1-1 (sample preview voice generation)
- **Started:** 2026-12-24T15:51:44Z
- **Last updated:** 2026-12-25T14:40:20Z

## Partner evidence

- **Convex:** schema, indexes, full-text search, queries, mutations, Node actions, file storage, realtime queries, and Convex Auth v2 component registration (`convex/schema.ts`, `convex/convex.config.ts`, `convex/auth.config.ts`, `convex/auth.ts`, `convex/trails.ts`, `convex/progress.ts`, `convex/reports.ts`, `convex/users.ts`, `convex/seed.ts`, `convex/analytics.ts`, `src/components/AppProviders.tsx`, `src/components/Footer.tsx`)
- **AssemblyAI:** official `assemblyai` SDK for server-side audio transcription (`convex/transcription.ts`, `convex/transcriptionHelpers.ts`) and `assemblyai-tts-1-1` voice preview generation (`scripts/generate-sample-audio.mjs`, `public/audio/`, `package.json`, `.env.example`)

## Log

### 2026-12-24 - 0f73cea
Initialized the Talefoot Next.js 16 + React 19 + Tailwind CSS v4 project with the editorial travel-journal design system (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), bespoke photography assets, Leaflet map wrapper, postcard trail cards, MediaRecorder audio panel, honest sample narration preview player, competitive positioning notes (`docs/positioning.md`), unit tests (`src/lib/talefoot.test.ts`), and SEO assets (`src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/icon.svg`).

### 2026-12-24 - b9d7988
Added the Convex backend with normalized tables (`users`, `trails`, `checkpoints`, `trailProgress`, `bookmarks`, `reactions`, `reports`), indexes, full-text trail search (`search_trails`), Convex Auth v2 (`@convex-dev/auth` with `auth`, `authPassword`, and `authUsername` components), backend ownership/admin permission guards (`convex/lib/permissions.ts`), file storage upload URLs, idempotent demo seeding (`convex/seed.ts`), and server-side AssemblyAI transcription (`convex/transcription.ts`, `convex/transcriptionHelpers.ts`). Convex features: schema, tables, indexes, full-text search, queries, mutations, actions, file storage, registered component.

### 2026-12-24 - 7480655
Connected all App Router pages (`/`, `/explore`, `/trails/[slug]`, `/trails/[slug]/play`, `/create`, `/profile`, `/auth`, `/admin`) to Convex via `makeFunctionReference` (`src/lib/convex-api.ts`) and `AppProviders` (`src/components/AppProviders.tsx`), with read-only sample preview fallback when `NEXT_PUBLIC_CONVEX_URL` is unconfigured. Updated `next.config.ts` and `src/lib/geo.ts` rounding to pass TypeScript, Vitest (9/9), and Next.js production build.

### 2026-12-24 - 8659886
Migrated ESLint to native flat config (`eslint.config.mjs`), resolved React 19 hook rules across interactive components, and fixed browser-QA issues: hero sticker overlap, premature `speechSynthesis` end events during sample preview playback, initial Leaflet pin rendering via explicit `mapReady` state, tablet postcard badge overlap, mobile hero grid width clipping, and replaced a Unicode glyph in `src/app/opengraph-image.tsx` with pure CSS geometry.

### 2026-12-24 - 94870d6
Upgraded the landing page with `Caveat` handwritten annotations, scroll-linked parallax and self-drawing SVG route animations, a butter-yellow destination marquee, a `"Surprise me"` random preview shuffle, interactive category filtering on the homepage, sage-mist and blush color-blocked chapters, and expanded sample data from 3 to 6 clearly labelled trails by adding Marrakech Medina, Bryggen Wharf (Bergen), and El Retiro Park (Madrid) with bespoke vintage postcard SVGs (`public/images/postcard-market.svg`, `public/images/postcard-harbor.svg`, `public/images/postcard-park.svg`, `src/lib/seed-data.ts`, `src/components/LandingPageClient.tsx`).

### 2026-12-24 - 75b0ee0
Redesigned the entire visual system around a crisp pure-white (`#FFFFFF`), obsidian (`#09090B`), hairline-bordered (`#E4E4E7`), and vermilion-accented (`#E14D2A`) `landings.dev`-inspired layout using `Inter`, `Instrument Serif`, and `JetBrains Mono`, replacing tilted/taped scrapbook elements with a full-width interactive destination showcase, gliding `layoutId` pills, grayscale architectural Leaflet map styling, and unified inner pages (`src/app/layout.tsx`, `src/app/globals.css`, `src/components/LandingPageClient.tsx`, `src/components/TrailCard.tsx`, `src/components/InteractiveMap.tsx`).

### 2026-12-25 - live Convex dev setup
Connected the app to the live Convex development deployment (`gallant-shepherd-434`), pushed `convex/schema.ts` with 16 indexes (including `search_trails`), installed `@convex-dev/auth` v2 components (`auth`, `authPassword`, `authPassword/rateLimiter`, `authUsername`), configured server-only `ASSEMBLYAI_API_KEY` on Convex env (never committed), seeded all 6 sample trails (18 checkpoints) via `seed:seedDemoTrails`, and verified `trails:listPublished` returns all 6 trails live alongside green `typecheck`, `test` (`9/9`), `lint`, and `next build` checks.

### 2026-12-25 - ef65f98
Built a custom animated SVG cartoon mascot crew (`src/components/TalefootCartoons.tsx` — Pin-Pal headphones buddy, Leaf-Note, Mic-Cloud, Sun-Pin, meditating Zen-Pin, and floating doodles) and restructured the pure-white landing page (`src/components/LandingPageClient.tsx`) with cartoon-framed hero, 6-tile bento showcase, 3-up device frames, alternating 50/50 split chapters, live map + audio switcher, meditating Privacy & Safety showcase, interactive FAQ accordion, and closing waving mascot banner. Verified responsive across `1440×900`, `768×1024`, and `390×844` with zero console errors.

### 2026-12-25 - AssemblyAI-TTS-1.1 natural preview voices
Generated 18 natural 44.1 kHz MP3 preview clips across all 6 sample trails using `assemblyai-tts-1-1` (`aai-montgomery` and `aai-michael`) via `scripts/generate-sample-audio.mjs` (reads `ASSEMBLYAI_API_KEY` from env only), wired `convex/trails.ts` and `src/lib/seed-data.ts` to serve `/audio/<slug>-<order>.mp3` for demo checkpoints, and kept all sample clips clearly badged as `Sample preview` (`AssemblyAI-TTS-1.1 preview voice`).

### 2026-12-25 - UI polish, shadow footer, and public GitHub publish
Polished the floating pill navbar, hero copy, cartoon mascots (`src/components/TalefootCartoons.tsx`), streamlined landing page (`src/components/LandingPageClient.tsx`), upgraded `/explore` and `/profile`, simplified redundant chrome, added the borderless footer with giant fading `"talefoot"` shadow wordmark (`src/components/Footer.tsx`), created public repository `https://github.com/waqas60/talefoot`, and pushed all commits on `main`.

### 2026-12-25 - Pakistan & global trails and live visit counter
Expanded Talefoot from 6 to 10 sample trails across 9 countries by adding two Pakistan trails (`lahore-walled-city-chai`, `hunza-apricot-lanes`) plus Turkey (`istanbul-ferry-horns`) and Mexico (`oaxaca-evening-marigolds`) with bespoke vintage SVG travel postcards (`public/images/postcard-lahore.svg`, `public/images/postcard-hunza.svg`, `public/images/postcard-istanbul.svg`, `public/images/postcard-oaxaca.svg`), 12 new `assemblyai-tts-1-1` MP3 preview clips (30 total in `public/audio/`), a country filter dropdown on `/explore` (`src/components/ExploreClient.tsx`), updated landing/create cover options, and a real Convex-backed footer visit counter (`convex/schema.ts`, `convex/analytics.ts`, `src/components/Footer.tsx`, `src/lib/convex-api.ts`) guarded per browser session via `sessionStorage`. Pushed schema index `siteMetrics.by_key` and seeded all 10 trails on live Convex dev deployment (`gallant-shepherd-434`). Convex features: schema, tables, indexes, queries, mutations, realtime queries.
