import fs from "node:fs";
import path from "node:path";
import { AssemblyAI } from "assemblyai";

const apiKey = process.env.ASSEMBLYAI_API_KEY;
if (!apiKey) {
  console.error("Missing ASSEMBLYAI_API_KEY environment variable.");
  process.exit(1);
}

const seedSource = fs.readFileSync(
  path.join(process.cwd(), "src/lib/seed-data.ts"),
  "utf8"
);

// Extract trail slugs and checkpoint narration scripts directly from seed-data.ts
const slugRegex = /slug:\s*"([^"]+)"/g;
const slugs = [...seedSource.matchAll(slugRegex)].map((m) => m[1]);
const scriptRegex = /narrationScript:\s*\n\s*"([^"]+)"/g;
const scripts = [...seedSource.matchAll(scriptRegex)].map((m) => m[1]);

if (slugs.length === 0 || scripts.length !== slugs.length * 3) {
  console.error(`Unexpected seed structure: ${slugs.length} slugs, ${scripts.length} scripts`);
  process.exit(1);
}

const VOICE_BY_TRAIL = {
  "alfama-morning-steps": "aai-montgomery",
  "higashiyama-lantern-walk": "aai-michael",
  "coastal-fog-notes": "aai-montgomery",
  "marrakech-spice-courtyards": "aai-michael",
  "bryggen-painted-wharf": "aai-montgomery",
  "retiro-golden-arches": "aai-michael",
  "lahore-walled-city-chai": "aai-montgomery",
  "hunza-apricot-lanes": "aai-michael",
  "istanbul-ferry-horns": "aai-montgomery",
  "oaxaca-evening-marigolds": "aai-michael",
};

const outDir = path.join(process.cwd(), "public/audio");
fs.mkdirSync(outDir, { recursive: true });

const client = new AssemblyAI({ apiKey });

async function generateClip(slug, order, text, voiceId) {
  const outPath = path.join(outDir, `${slug}-${order}.mp3`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 5000) {
    console.log(`skip (exists): ${slug}-${order}.mp3`);
    return;
  }

  let res;
  try {
    res = await client.tts.synthesize({
      text,
      voice_id: voiceId,
      model_id: "assemblyai-tts-1-1",
      language: "english",
      encoding: "mp3",
      sample_rate: 44100,
    });
  } catch (err) {
    console.warn(`Voice ${voiceId} failed (${err?.message ?? err}), retrying default voice...`);
    res = await client.tts.synthesize({
      text,
      model_id: "assemblyai-tts-1-1",
      language: "english",
      encoding: "mp3",
      sample_rate: 44100,
    });
  }

  fs.writeFileSync(outPath, Buffer.from(res.audio));
  const kb = Math.round(Buffer.byteLength(res.audio) / 1024);
  console.log(`ok: ${slug}-${order}.mp3 (${kb} KB)`);
}

async function main() {
  let idx = 0;
  for (const slug of slugs) {
    const voiceId = VOICE_BY_TRAIL[slug] ?? "aai-montgomery";
    for (let order = 1; order <= 3; order++) {
      await generateClip(slug, order, scripts[idx++], voiceId);
    }
  }
  console.log("All sample preview audio files generated in public/audio/");
}

main().catch((err) => {
  console.error("TTS generation failed:", err);
  process.exit(1);
});
