# Talefoot — Local Setup & Deployment Guide

## Prerequisites

- **Node.js** 20+ (tested on Node 26)
- **npm** 10+
- A **Convex** account (free tier works): [dashboard.convex.dev](https://dashboard.convex.dev)
- An **AssemblyAI** API key for real audio transcription: [assemblyai.com](https://www.assemblyai.com) (optional — recording and playback still work without it, and the UI clearly reports when transcription is unconfigured)
- A **Vercel** account for frontend hosting (optional for local development)

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Public frontend variables (`.env.local`):

- `NEXT_PUBLIC_CONVEX_URL` — Your Convex deployment URL (`https://<name>.convex.cloud`)
- `NEXT_PUBLIC_SITE_URL` — Canonical URL (`http://localhost:3000` locally, your production domain when deployed)

Server-only Convex variables (set via Convex Dashboard or CLI — never commit them):

```bash
npx convex env set ASSEMBLYAI_API_KEY your_assemblyai_api_key
npx convex env set ADMIN_USERNAMES your_admin_username
```

## 3. Start & Seed Convex Backend

Authenticate and push schema/functions to your dev deployment:

```bash
npx convex dev
```

This creates/updates `CONVEX_DEPLOYMENT` and `NEXT_PUBLIC_CONVEX_URL` in `.env.local` and generates `convex/_generated/`.

To populate the three clearly labelled sample trails (no fake user accounts, reviews, or stats):

```bash
npx convex run seed:seedDemoTrails
```

## 4. Run Locally

In a second terminal:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

> **Note:** Even before linking Convex, Talefoot runs cleanly in read-only demo preview mode using the three built-in sample trails, local progress saving, and browser speech narration previews.

## 5. Verification Commands

```bash
npm run typecheck
npm run test
npm run lint
npm run build
```

## 6. Production Deployment

### Convex Production Backend

```bash
npx convex deploy
npx convex env set --prod ASSEMBLYAI_API_KEY your_assemblyai_api_key
npx convex env set --prod ADMIN_USERNAMES your_admin_username
npx convex run --prod seed:seedDemoTrails
```

### Vercel Frontend

```bash
vercel env add NEXT_PUBLIC_CONVEX_URL production
vercel env add NEXT_PUBLIC_SITE_URL production
vercel --prod
```

## 7. Security & Privacy Notes

- `ASSEMBLYAI_API_KEY` is read exclusively inside the Convex Node action (`convex/transcription.ts`) and never exposed to client bundles.
- Authentication (`@convex-dev/auth` v2) and ownership/admin role checks are enforced in Convex backend handlers (`convex/lib/permissions.ts`).
- Geolocation is requested only on explicit user action (`Near me` or `Check arrival near pin`) and current GPS coordinates are never persisted or tracked in the background.
- Map lines show approximate checkpoint order, not verified walking directions. Playback is always user-initiated.
