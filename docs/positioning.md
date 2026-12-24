# Competitive Research & Positioning — Talefoot

This document summarizes factual research on existing location-based audio storytelling products and clarifies how **Talefoot** is positioned within the category. Talefoot does not claim to invent location-based audio stories or user-generated trails; prior products have explored both.

## Landscape Overview

| Product | Primary Focus | Authorship Model | Playback & Discovery |
| --- | --- | --- | --- |
| **WayWhisper** (`waywhisper.com`) | Reactive, free-wandering audio storytelling across cities, forests, and coasts | Tagged trust categories (*Verified Fact*, *Community Fact*, *Local Legend*, *Insider Tip*) | Automatic GPS-triggered playback that adapts narration depth to movement speed; offline city packs |
| **VoiceMap** (`voicemap.me`) | Self-guided walking tours produced by local journalists, authors, historians, and podcasters | Curated editorial/expert tour creators | Automatic GPS geofenced playback, offline downloads, and virtual home listening |
| **PlaceWhisper** (`digitalflapjack.com/projects/placewhisper/`) | Early (2010–2011) mobile location-tagged media platform (*Whispers* and *Trails*) | Non-technical users creating text, image, and audio spots via a companion site | Coordinate-tagged media trails with export options such as Google Earth formats |
| **Histories** (`histories.live`) | Hands-free historical and cultural audio narratives tied to landmarks | Curated historical/atmospheric storytelling | GPS-triggered ambient narration replacing static text guidebooks |
| **Talefoot** (this project) | Community audio trails framed as an interactive travel journal & illustrated map | Open community creators recording first-person local memories (synthetic demos clearly labelled) | User-initiated playback (no auto-play while moving), playful postcard/sticker discovery map, optional mini exploration challenges, server-side AssemblyAI transcripts |

## How Talefoot Differentiates

1. **Community-first, first-person trails:** Built around approachable neighborhood memories and personal perspectives rather than only professionally produced tours.
2. **Playful, editorial travel-journal UI:** Replaces utility map pins with an inviting postcard-and-sticker visual system and warm analog cartography.
3. **Interactive checkpoints with optional challenges:** Each stop pairs an audio story and transcript with a lightweight observation prompt (e.g., noticing a carved detail or sound) without turning exploration into a rigid quiz.
4. **Low-friction browser creator + real transcription:** Anyone can place checkpoints on a map, record directly in the browser or upload audio, store assets in Convex File Storage, and generate synced captions via AssemblyAI.
5. **Honesty and safety by default:**
   - Human recordings (`Community recording`) are visually distinct from synthetic/browser-read sample trails (`Sample narration preview`).
   - Playback is always user-initiated; there is no continuous background tracking or auto-play while crossing streets or driving.
   - Straight connector lines on the map are explicitly labelled as exploratory guides rather than verified walking directions.
