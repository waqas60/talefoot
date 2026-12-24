import type { AudioOrigin, DifficultyLevel, TrailCategory, TrailChallenge, TrailDetailDTO, TrailStatus, TranscriptionStatus } from "./types";

export interface SeedCheckpoint {
  order: number;
  title: string;
  description: string;
  locationLabel: string;
  lat: number;
  lng: number;
  audioDurationSeconds: number;
  narrationScript: string;
  transcript: string;
  audioOrigin: AudioOrigin;
  transcriptionStatus: TranscriptionStatus;
  challenge: TrailChallenge;
}

export interface SeedTrail {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: TrailCategory;
  locationName: string;
  country: string;
  coverImageUrl: string;
  coverAlt: string;
  estimatedMinutes: number;
  difficulty: DifficultyLevel;
  status: TrailStatus;
  audioOrigin: AudioOrigin;
  creatorName: string;
  creatorRoleLabel: string;
  isDemoSeed: boolean;
  centerLat: number;
  centerLng: number;
  stickerColor: "coral" | "butter" | "lavender" | "pink" | "forest";
  checkpoints: SeedCheckpoint[];
}

export const SEED_TRAILS: SeedTrail[] = [
  {
    slug: "alfama-morning-steps",
    title: "Before the Trams Wake in Alfama",
    subtitle: "Quiet stairways, laundry lines, and tiled corners above the Tagus.",
    description:
      "A gentle morning loop through Lisbon's oldest hillside lanes. Start before the rush fills the overlooks and listen for the small everyday rhythms that still echo between limestone facades — ceramic numerals, shutter hinges, and the sudden breeze at the belvedere wall.",
    category: "Hidden places",
    locationName: "Alfama, Lisbon",
    country: "Portugal",
    coverImageUrl: "/images/trail-lisbon.jpg",
    coverAlt: "Limestone steps in Lisbon Alfama lined with pastel ceramic tiles, terracotta pots, and pink bougainvillea in soft morning light",
    estimatedMinutes: 35,
    difficulty: "Hilly climb",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 38.7117,
    centerLng: -9.1303,
    stickerColor: "coral",
    checkpoints: [
      {
        order: 1,
        title: "Portas do Sol Morning Ledge",
        description:
          "Stop along the public terrace overlooking terracotta rooftops before the cafés open. Notice how the morning sun moves across the river estuary like a slow curtain.",
        locationLabel: "Miradouro de Santa Luzia & Portas do Sol",
        lat: 38.7118,
        lng: -9.1301,
        audioDurationSeconds: 58,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Pause for a second against the warm stone wall. Down below, the rooftops step down toward the Tagus like stacked pages of an old notebook. Before the yellow trams rattle up the grade, you can hear two things clearly: pigeons turning over the chimney pots, and the metallic tap of a café chair being set outside. This stop is a reminder that every neighborhood has a quieter first draft early in the day.",
        transcript:
          "Pause for a second against the warm stone wall. Down below, the rooftops step down toward the Tagus like stacked pages of an old notebook. Before the yellow trams rattle up the grade, you can hear two things clearly: pigeons turning over the chimney pots, and the metallic tap of a café chair being set outside. This stop is a reminder that every neighborhood has a quieter first draft early in the day.",
        challenge: {
          kind: "observation",
          prompt: "Count how many different shades of blue tile appear on the nearest wall panel without stepping into the road.",
          hint: "Look along the shaded archways near the terrace planters.",
        },
      },
      {
        order: 2,
        title: "Beco do Espírito Santo Echo",
        description:
          "Duck down the public stair passage where stone arches narrow the soundscape. Listen to how footsteps soften when terracotta pots line the doorway steps.",
        locationLabel: "Beco do Espírito Santo",
        lat: 38.7124,
        lng: -9.1288,
        audioDurationSeconds: 52,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "When a lane drops narrow enough that you can almost touch both walls, sound changes shape. Voices drift down from open shutters without feeling loud, and every footstep bounces softly off the limestone. People here turned narrow staircases into front porches with potted geraniums and basil. Stand to the side, give passersby room, and notice the coolness trapped in the shade.",
        transcript:
          "When a lane drops narrow enough that you can almost touch both walls, sound changes shape. Voices drift down from open shutters without feeling loud, and every footstep bounces softly off the limestone. People here turned narrow staircases into front porches with potted geraniums and basil. Stand to the side, give passersby room, and notice the coolness trapped in the shade.",
        challenge: {
          kind: "question",
          prompt: "Which scent or sound feels strongest in this narrow lane right now?",
          hint: "Write down one quick word to remember this stop.",
        },
      },
      {
        order: 3,
        title: "Escadinhas de São Miguel",
        description:
          "Catch your breath near the lower church square. The granite paving opens back up toward sky, laundry wires, and tiny neighborhood bakeries.",
        locationLabel: "Largo de São Miguel",
        lat: 38.7109,
        lng: -9.1296,
        audioDurationSeconds: 64,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Squares like this act as breathing rooms for a hillside maze. After winding through tight stone passages, the sky suddenly widens above the bell tower. Look upward at the cables and wrought-iron balconies — each one is slightly crooked, shaped by centuries of repairs rather than a single rigid blueprint. If you were leaving your own voice note here, what tiny detail would you tell a friend not to miss?",
        transcript:
          "Squares like this act as breathing rooms for a hillside maze. After winding through tight stone passages, the sky suddenly widens above the bell tower. Look upward at the cables and wrought-iron balconies — each one is slightly crooked, shaped by centuries of repairs rather than a single rigid blueprint. If you were leaving your own voice note here, what tiny detail would you tell a friend not to miss?",
        challenge: {
          kind: "observation",
          prompt: "Spot a hand-painted door number or ceramic plaque that looks older than the paint around it.",
          hint: "Check the wooden doorframes along the quieter edge of the square.",
        },
      },
    ],
  },
  {
    slug: "higashiyama-lantern-walk",
    title: "Cedar Doors & Morning Moss",
    subtitle: "A slow listening path through Kyoto's quiet eastern timber lanes.",
    description:
      "Follow public stone-paved alleys in Higashiyama just after sunrise. Rather than reciting dates, this sample trail invites you to notice craft details: lattice spacing, rain gutters carved into bamboo, and the way damp granite shifts color after mist.",
    category: "Local stories",
    locationName: "Higashiyama, Kyoto",
    country: "Japan",
    coverImageUrl: "/images/trail-kyoto.jpg",
    coverAlt: "Quiet Kyoto Higashiyama wooden street after sunrise with a softly glowing lantern, mossy flagstones, and maple trees",
    estimatedMinutes: 30,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 34.9985,
    centerLng: 135.7805,
    stickerColor: "butter",
    checkpoints: [
      {
        order: 1,
        title: "The First Unlit Lantern",
        description:
          "Begin at the top of the public Ninenzaka flagstones while the cedar shutters are still closed and morning light lands only on the upper eaves.",
        locationLabel: "Ninenzaka Public Lane",
        lat: 34.9989,
        lng: 135.7809,
        audioDurationSeconds: 56,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Early morning turns a famous lane back into an ordinary street. Before shop curtains come out, you can see the wood grain that years of mist and sunlight have darkened to deep chestnut. Notice the slim wooden lattice on the ground floor: it was built to let daylight filter inward while keeping the interior softly veiled from the street outside.",
        transcript:
          "Early morning turns a famous lane back into an ordinary street. Before shop curtains come out, you can see the wood grain that years of mist and sunlight have darkened to deep chestnut. Notice the slim wooden lattice on the ground floor: it was built to let daylight filter inward while keeping the interior softly veiled from the street outside.",
        challenge: {
          kind: "observation",
          prompt: "Find a rain chain or stone basin tucked beside a doorway eaves line.",
          hint: "Keep your eyes low along the dark wooden foundations.",
        },
      },
      {
        order: 2,
        title: "Pagoda Roofline Pause",
        description:
          "Step aside onto the wide public shoulder along Yasaka-dori to frame how low timber rooftops step gently toward the hillside pagoda.",
        locationLabel: "Yasaka-dori Viewpoint",
        lat: 34.9984,
        lng: 135.7793,
        audioDurationSeconds: 61,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Stand where the road tilts gently downward and pay attention to the rhythm of the curved gray roof tiles. Every roof sits just a little lower than its uphill neighbor, guiding your eye straight up without a single billboard or sign asking for attention. Even in a city millions of people visit, stillness lingers when you pause for thirty seconds instead of rushing past.",
        transcript:
          "Stand where the road tilts gently downward and pay attention to the rhythm of the curved gray roof tiles. Every roof sits just a little lower than its uphill neighbor, guiding your eye straight up without a single billboard or sign asking for attention. Even in a city millions of people visit, stillness lingers when you pause for thirty seconds instead of rushing past.",
        challenge: {
          kind: "question",
          prompt: "Take a mental postcard: which sound stands out most — footsteps, distant bells, or wind in the leaves?",
          hint: "Close your eyes for five quiet breaths only after stepping well aside.",
        },
      },
      {
        order: 3,
        title: "Stone Steps by the Maple Shade",
        description:
          "Finish beneath the canopy near the southern temple path where moss gathers along the mortar seams between uneven stones.",
        locationLabel: "Nene-no-Michi Garden Edge",
        lat: 35.0002,
        lng: 135.7801,
        audioDurationSeconds: 50,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Look at the edge where stone meets soil. Moss asks for almost nothing except shade and patience, softening hard corners into velvet green lines. This final checkpoint is designed to end your walk slowly. If you record a trail in your own neighborhood someday, start with the quiet spot people usually walk straight past.",
        transcript:
          "Look at the edge where stone meets soil. Moss asks for almost nothing except shade and patience, softening hard corners into velvet green lines. This final checkpoint is designed to end your walk slowly. If you record a trail in your own neighborhood someday, start with the quiet spot people usually walk straight past.",
        challenge: {
          kind: "observation",
          prompt: "Notice one tiny patch of green moss growing between two stones or along a low wall.",
          hint: "Look on the north-facing or shaded side of the curb.",
        },
      },
    ],
  },
  {
    slug: "coastal-fog-notes",
    title: "Cypress Wind & Foghorn Notes",
    subtitle: "Coastal overlooks where Pacific mist rolls under old timber pines.",
    description:
      "An outdoor listening guide along accessible public overlooks at the western edge of San Francisco. Designed for pausing safely at benches and railing views while tuning into foghorns, surf cadence, and twisted Monterey cypresses.",
    category: "Nature",
    locationName: "Lands End, San Francisco",
    country: "United States",
    coverImageUrl: "/images/hero-trail.jpg",
    coverAlt: "Warm golden-hour coastal hillside lane opening toward misty rooftops and distant water at sunrise",
    estimatedMinutes: 40,
    difficulty: "Moderate walk",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 37.7817,
    centerLng: -122.5078,
    stickerColor: "lavender",
    checkpoints: [
      {
        order: 1,
        title: "Sutro Overlook Bench",
        description:
          "Start at the wide paved terrace above the coastal bluffs. Pause away from the railing and listen to how the ocean noise deepens below the cliffs.",
        locationLabel: "Lands End Lookout Terrace",
        lat: 37.7809,
        lng: -122.5112,
        audioDurationSeconds: 55,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Stand still for ten seconds and separate the sounds in front of you. There is the high hiss of whitewater folding back from the rocks, the steady shuffle of gravel underfoot, and every minute or so, the low brass note of a foghorn echoing out of the strait. Coastal trails remind us that a place sounds completely different in July fog than it does on a clear October afternoon.",
        transcript:
          "Stand still for ten seconds and separate the sounds in front of you. There is the high hiss of whitewater folding back from the rocks, the steady shuffle of gravel underfoot, and every minute or so, the low brass note of a foghorn echoing out of the strait. Coastal trails remind us that a place sounds completely different in July fog than it does on a clear October afternoon.",
        challenge: {
          kind: "observation",
          prompt: "Spot a Monterey cypress trunk leaning away from the prevailing Pacific wind.",
          hint: "Notice which side of the canopy carries fewer branches.",
        },
      },
      {
        order: 2,
        title: "Wind-Carved Cypress Arch",
        description:
          "Along the public packed-dirt corridor, the trees close into a natural wooden tunnel where fog condenses and drips softly like light rain.",
        locationLabel: "Coastal Trail Cypress Grove",
        lat: 37.7826,
        lng: -122.5065,
        audioDurationSeconds: 50,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Even on a dry morning, this stretch of path can feel damp underfoot. The cypress needles comb moisture directly out of drifting marine fog and drop it quietly onto the dust. Walk softly here, stay on the marked public path, and listen to the contrast between open cliff wind and the hush beneath the branches.",
        transcript:
          "Even on a dry morning, this stretch of path can feel damp underfoot. The cypress needles comb moisture directly out of drifting marine fog and drop it quietly onto the dust. Walk softly here, stay on the marked public path, and listen to the contrast between open cliff wind and the hush beneath the branches.",
        challenge: {
          kind: "question",
          prompt: "How does the air temperature change once you step beneath the cypress canopy?",
          hint: "Pause on the side of the trail and compare the wind on your hands.",
        },
      },
      {
        order: 3,
        title: "Golden Gate Clearing",
        description:
          "Where the trees part at the northern bend, look out toward the channel mouth and notice the slow curve of passing cargo vessels.",
        locationLabel: "Mile Rock Overlook",
        lat: 37.7852,
        lng: -122.5038,
        audioDurationSeconds: 60,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Some days the bridge stands clear and sharp in morning gold. Other days it disappears completely behind a moving curtain of silver mist, leaving only a silhouette of towers above the strait. Either way, the view feels like a postcard written in pencil instead of ink. This is what makes community audio trails memorable: no two walks ever carry the exact same light.",
        transcript:
          "Some days the bridge stands clear and sharp in morning gold. Other days it disappears completely behind a moving curtain of silver mist, leaving only a silhouette of towers above the strait. Either way, the view feels like a postcard written in pencil instead of ink. This is what makes community audio trails memorable: no two walks ever carry the exact same light.",
        challenge: {
          kind: "observation",
          prompt: "Check whether the horizon line is sharp blue, softened by haze, or hidden inside fog today.",
          hint: "Look straight across the channel toward the Marin Headlands.",
        },
      },
    ],
  },
];

export function buildSeedTrailDTOs(): TrailDetailDTO[] {
  const baseTime = Date.UTC(2026, 11, 20, 9, 0, 0);
  return SEED_TRAILS.map((trail, trailIndex) => {
    const id = `seed:${trail.slug}`;
    return {
      id,
      slug: trail.slug,
      title: trail.title,
      subtitle: trail.subtitle,
      description: trail.description,
      category: trail.category,
      locationName: trail.locationName,
      country: trail.country,
      coverImageUrl: trail.coverImageUrl,
      coverAlt: trail.coverAlt,
      estimatedMinutes: trail.estimatedMinutes,
      difficulty: trail.difficulty,
      checkpointCount: trail.checkpoints.length,
      status: trail.status,
      audioOrigin: trail.audioOrigin,
      creatorName: trail.creatorName,
      creatorRoleLabel: trail.creatorRoleLabel,
      creatorId: null,
      creatorAvatarUrl: null,
      isDemoSeed: true,
      centerLat: trail.centerLat,
      centerLng: trail.centerLng,
      stickerColor: trail.stickerColor,
      reactionCount: 0,
      bookmarkCount: 0,
      createdAt: baseTime - trailIndex * 86_400_000,
      checkpointsPreview: trail.checkpoints.map((cp) => ({
        id: `${id}:cp:${cp.order}`,
        order: cp.order,
        title: cp.title,
        lat: cp.lat,
        lng: cp.lng,
      })),
      checkpoints: trail.checkpoints.map((cp) => ({
        id: `${id}:cp:${cp.order}`,
        trailId: id,
        order: cp.order,
        title: cp.title,
        description: cp.description,
        lat: cp.lat,
        lng: cp.lng,
        locationLabel: cp.locationLabel,
        audioUrl: null,
        audioStorageId: null,
        audioDurationSeconds: cp.audioDurationSeconds,
        audioOrigin: cp.audioOrigin,
        narrationScript: cp.narrationScript,
        transcript: cp.transcript,
        transcriptionStatus: cp.transcriptionStatus,
        transcriptionError: null,
        assemblyAiTranscriptId: null,
        challenge: cp.challenge,
      })),
    };
  });
}
