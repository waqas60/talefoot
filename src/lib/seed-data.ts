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
  {
    slug: "marrakech-spice-courtyards",
    title: "Spice Smoke & Courtyard Music",
    subtitle: "Warm keyhole arches, mint tea steam, and quiet pauses off the souk.",
    description:
      "A sensory sample trail weaving between bustling public market lanes and tucked-away shade in Marrakech's Old Medina. Pause beside tiled fountains to hear how sound drops from lively chatter to gentle water in ten steps.",
    category: "Food and culture",
    locationName: "Old Medina, Marrakech",
    country: "Morocco",
    coverImageUrl: "/images/postcard-market.svg",
    coverAlt: "Vintage illustrated travel postcard of a warm terracotta archway, brass lantern, striped awnings, and spice cones in Marrakech",
    estimatedMinutes: 35,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 31.6295,
    centerLng: -7.9811,
    stickerColor: "pink",
    checkpoints: [
      {
        order: 1,
        title: "Rahba Kedima Spice Square",
        description:
          "Stand near the outer edge of the sunlit spice square where woven baskets hold turmeric, saffron threads, and dried rosebuds.",
        locationLabel: "Rahba Kedima Public Square",
        lat: 31.6305,
        lng: -7.9873,
        audioDurationSeconds: 54,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Take a slow breath before you look down at the colors. Warm cumin hits first, then orange blossom and crushed mint leaves rising out of a wicker basket nearby. Above the square, woven reed slats filter the desert glare into amber stripes across the lime-plastered walls.",
        transcript:
          "Take a slow breath before you look down at the colors. Warm cumin hits first, then orange blossom and crushed mint leaves rising out of a wicker basket nearby. Above the square, woven reed slats filter the desert glare into amber stripes across the lime-plastered walls.",
        challenge: {
          kind: "observation",
          prompt: "Notice three distinct warm colors piled into cone shapes on a single stall without blocking the walkway.",
          hint: "Look for ochre, terracotta, and soft petal pink side by side.",
        },
      },
      {
        order: 2,
        title: "The Cedar Canopy Turn",
        description:
          "Pause where the public lane dips beneath wooden lattice shading and notice the sudden drop in both temperature and street echo.",
        locationLabel: "Souk Semmarine Edge",
        lat: 31.6292,
        lng: -7.9854,
        audioDurationSeconds: 48,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Cities built for afternoon sun understand sound and shade as one material. Stepping beneath slatted timber softens the light into moving ribbons and turns urgent market footsteps into a rhythmic hush. Notice the tiny brass lanterns dangling above eye level, waiting for dusk to turn them into stars.",
        transcript:
          "Cities built for afternoon sun understand sound and shade as one material. Stepping beneath slatted timber softens the light into moving ribbons and turns urgent market footsteps into a rhythmic hush. Notice the tiny brass lanterns dangling above eye level, waiting for dusk to turn them into stars.",
        challenge: {
          kind: "question",
          prompt: "Which sounds fade first when you step under the shaded canopy?",
          hint: "Listen to open-air echoes versus close handcraft tapping.",
        },
      },
      {
        order: 3,
        title: "Mint Tea Lantern Corner",
        description:
          "Close the trail at a public square edge where late afternoon light hits coral walls and tea glasses clink softly against hammered trays.",
        locationLabel: "Place des Épices Terrace",
        lat: 31.6301,
        lng: -7.9866,
        audioDurationSeconds: 51,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Listen for the high arc of hot tea hitting glass — a small everyday performance that turns a quick break into an invitation to linger. The best audio stories aren't speeches about history; they are tiny reminders to sit down and notice where you actually are.",
        transcript:
          "Listen for the high arc of hot tea hitting glass — a small everyday performance that turns a quick break into an invitation to linger. The best audio stories aren't speeches about history; they are tiny reminders to sit down and notice where you actually are.",
        challenge: {
          kind: "observation",
          prompt: "Spot a painted geometric tile border tucked beneath a doorway or fountain rim.",
          hint: "Check the lower walls near quieter corners off the main path.",
        },
      },
    ],
  },
  {
    slug: "bryggen-painted-wharf",
    title: "Tide Pools & Painted Boathouses",
    subtitle: "Pine planks, harbor salt, and pastel timber gables along the fjord.",
    description:
      "A crisp coastal sample walk along the public wooden wharf in Bergen. Listen to how rain-darkened pine creaks gently underfoot while painted merchant fronts mirror back in shifting fjord water.",
    category: "History",
    locationName: "Bryggen Wharf, Bergen",
    country: "Norway",
    coverImageUrl: "/images/postcard-harbor.svg",
    coverAlt: "Vintage illustrated travel postcard of colorful Nordic gabled boathouses along a calm fjord wharf with a wooden sailboat",
    estimatedMinutes: 25,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 60.3971,
    centerLng: 5.3245,
    stickerColor: "forest",
    checkpoints: [
      {
        order: 1,
        title: "Timber Gables by the Quay",
        description:
          "Stand safely back from the open harbor edge where coral, butter-yellow, and cream facades lean slightly together against coastal winds.",
        locationLabel: "Bryggen Public Promenade",
        lat: 60.3972,
        lng: 5.3239,
        audioDurationSeconds: 52,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Look closely at the rooflines along the quay — almost none of them sit perfectly straight anymore. Centuries of sea air, rain, and soft harbor timber have let each building settle into its own quiet posture. Notice how the colors feel brighter precisely because Nordic clouds soften every shadow.",
        transcript:
          "Look closely at the rooflines along the quay — almost none of them sit perfectly straight anymore. Centuries of sea air, rain, and soft harbor timber have let each building settle into its own quiet posture. Notice how the colors feel brighter precisely because Nordic clouds soften every shadow.",
        challenge: {
          kind: "observation",
          prompt: "Count how many different painted gable colors line your view across the wharf.",
          hint: "Include cream, coral, butter yellow, and muted green.",
        },
      },
      {
        order: 2,
        title: "The Creaking Plank Alley",
        description:
          "Step into the public wooden passageway between timber houses where footsteps resonate like soft drums above old stone drainage lines.",
        locationLabel: "Bryggen Timber Passage",
        lat: 60.3976,
        lng: 5.3248,
        audioDurationSeconds: 47,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Walk slowly and listen to the wood beneath your shoes. Each plank carries a faint smell of tar, cedar, and cool damp air blowing off the mountain behind the wharf. Imagine sailors and merchants carrying rope and crates through these exact corridors when wooden hulls crowded the harbor.",
        transcript:
          "Walk slowly and listen to the wood beneath your shoes. Each plank carries a faint smell of tar, cedar, and cool damp air blowing off the mountain behind the wharf. Imagine sailors and merchants carrying rope and crates through these exact corridors when wooden hulls crowded the harbor.",
        challenge: {
          kind: "question",
          prompt: "Does this wooden passage feel warmer, quieter, or windier than the open quay?",
          hint: "Pause for a breath inside the sheltered courtyard edge.",
        },
      },
      {
        order: 3,
        title: "Fjord Mirror Overlook",
        description:
          "Return to the sunny southern bench along the harbor basin to watch small boats ripple the reflections of the painted gables.",
        locationLabel: "Vågen Harbor Edge",
        lat: 60.3959,
        lng: 5.3256,
        audioDurationSeconds: 49,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "When wind drops for a minute, the harbor doubles every building in pastel ribbons across the dark water. Even on drizzly afternoons, the reflection turns gray ripples into a moving watercolor painting. That contrast — salt water below, warm timber beside you — is what lingers longest after you leave.",
        transcript:
          "When wind drops for a minute, the harbor doubles every building in pastel ribbons across the dark water. Even on drizzly afternoons, the reflection turns gray ripples into a moving watercolor painting. That contrast — salt water below, warm timber beside you — is what lingers longest after you leave.",
        challenge: {
          kind: "observation",
          prompt: "Watch the water for ten seconds: are the gable reflections sharp ribbons or drifting ripples?",
          hint: "Look just beside the nearest moored boat hull.",
        },
      },
    ],
  },
  {
    slug: "retiro-golden-arches",
    title: "Golden Hour Under the Arches",
    subtitle: "Rowboats, lime colonnades, and warm late-afternoon light in Madrid.",
    description:
      "A relaxed sample photography walk circling public lakeside paths in El Retiro Park. Built for pausing along shaded stone steps as rowboats drift across sunlit water turning lavender toward dusk.",
    category: "Photography spots",
    locationName: "El Retiro Park, Madrid",
    country: "Spain",
    coverImageUrl: "/images/postcard-park.svg",
    coverAlt: "Vintage illustrated travel postcard of curved sunlit park colonnade arches overlooking a lavender reflecting pond with two rowboats",
    estimatedMinutes: 30,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 40.4153,
    centerLng: -3.6844,
    stickerColor: "lavender",
    checkpoints: [
      {
        order: 1,
        title: "Colonnade Arch Shadows",
        description:
          "Begin along the wide public promenade facing the curved limestone arches as late sun stretches pale shadows across the steps.",
        locationLabel: "Estanque Grande Promenade",
        lat: 40.4173,
        lng: -3.6836,
        audioDurationSeconds: 50,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Arrive an hour before sunset and watch how the stone shifts from crisp white to warm honey. Between each column, triangles of shade frame glimpses of people leaning on railings, laughing from rowboats, or quietly sketching in spiral notebooks. Great travel frames rarely need crowds cleared — the gentle life inside them tells the real story.",
        transcript:
          "Arrive an hour before sunset and watch how the stone shifts from crisp white to warm honey. Between each column, triangles of shade frame glimpses of people leaning on railings, laughing from rowboats, or quietly sketching in spiral notebooks. Great travel frames rarely need crowds cleared — the gentle life inside them tells the real story.",
        challenge: {
          kind: "observation",
          prompt: "Line up two repeating shadows or arches from where you stand to create natural depth.",
          hint: "Step a little off center from the main staircase.",
        },
      },
      {
        order: 2,
        title: "Oar Splash & Plane Trees",
        description:
          "Wander under the canopy on the western public bank where dappled leaves cool the path and wooden oars dip in steady cadence.",
        locationLabel: "Western Lakeside Walk",
        lat: 40.417,
        lng: -3.6852,
        audioDurationSeconds: 45,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Across the water, voices travel farther and softer than they do on city avenues. Listen for the muffled hollow clack of an oar against a wooden gunwale, followed by quiet birdsong circling the tops of the plane trees. It feels like the whole city exhales right around this pond.",
        transcript:
          "Across the water, voices travel farther and softer than they do on city avenues. Listen for the muffled hollow clack of an oar against a wooden gunwale, followed by quiet birdsong circling the tops of the plane trees. It feels like the whole city exhales right around this pond.",
        challenge: {
          kind: "question",
          prompt: "If you named this exact hour as a color, what would you call it?",
          hint: "Compare the sunlit stone against the lavender tint on the pond.",
        },
      },
      {
        order: 3,
        title: "Southern Steps Dusk Mirror",
        description:
          "Wrap up along the broad public shoreline steps as golden sky reflects straight across the pool beside moored boats.",
        locationLabel: "Southern Pond Steps",
        lat: 40.4161,
        lng: -3.6844,
        audioDurationSeconds: 48,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Pause on the wide upper step and wait sixty seconds as the sky softens from butter gold to dusty coral. Even without taking a single photo, this kind of ending stays tucked in memory like a warm postcard. When you head home, think about which neighborhood corner deserves its own golden-hour voice note.",
        transcript:
          "Pause on the wide upper step and wait sixty seconds as the sky softens from butter gold to dusty coral. Even without taking a single photo, this kind of ending stays tucked in memory like a warm postcard. When you head home, think about which neighborhood corner deserves its own golden-hour voice note.",
        challenge: {
          kind: "observation",
          prompt: "Find the brightest reflection ripple touching a moored boat or staircase edge.",
          hint: "Look low across the water directly opposite the western sky.",
        },
      },
    ],
  },
  {
    slug: "lahore-walled-city-chai",
    title: "Brass Bells & Courtyard Chai",
    subtitle: "Tile-glazed gateways, spice alleys, and rooftop dusk calls inside Lahore.",
    description:
      "A vivid sample walking trail entering the historic public route from Delhi Gate past Shahi Hammam to the courtyard outside Wazir Khan Mosque. Pause safely aside to take in turquoise tilework, copper hammering, and cardamom tea rising into late-afternoon light.",
    category: "Food and culture",
    locationName: "Walled City, Lahore",
    country: "Pakistan",
    coverImageUrl: "/images/postcard-lahore.svg",
    coverAlt: "Vintage illustrated travel postcard of Lahore Walled City Mughal domes, turquoise kashi-kari tile band, carved wooden jharoka balconies, and a warm brass lantern",
    estimatedMinutes: 35,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 31.5829,
    centerLng: 74.3235,
    stickerColor: "coral",
    checkpoints: [
      {
        order: 1,
        title: "Delhi Gate Morning Threshold",
        description:
          "Step safely onto the pedestrian side inside the restored public gateway. Notice how the soundscape shifts from avenue traffic into bells, spices, and greeting voices.",
        locationLabel: "Delhi Gate Plaza, Lahore",
        lat: 31.5825,
        lng: 74.3263,
        audioDurationSeconds: 50,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Crossing under Delhi Gate feels like turning a page inside a living storybook. Behind you, modern boulevards move quickly; ahead, rickshaw bells mingle with the warm smell of freshly baked kulcha and roasted cardamom. Take your time along the pedestrian edge and look upward at the carved cedar balconies leaning gently into the morning sun.",
        transcript:
          "Crossing under Delhi Gate feels like turning a page inside a living storybook. Behind you, modern boulevards move quickly; ahead, rickshaw bells mingle with the warm smell of freshly baked kulcha and roasted cardamom. Take your time along the pedestrian edge and look upward at the carved cedar balconies leaning gently into the morning sun.",
        challenge: {
          kind: "observation",
          prompt: "Spot a carved wooden balcony window resting above a colorful shopfront awning.",
          hint: "Look up along the second story on the shaded side of the lane.",
        },
      },
      {
        order: 2,
        title: "Shahi Hammam Brick Arch",
        description:
          "Pause on the wide public walkway beside the centuries-old bathhouse facade where slender brickwork frames cool interior domes.",
        locationLabel: "Shahi Hammam Courtyard",
        lat: 31.5828,
        lng: 74.3254,
        audioDurationSeconds: 48,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Even from outside, notice how clever old builders were with sunlight and air. Thick brick walls soften the summer heat into calm shade, while painted floral panels wait just inside the arched entrance. Stand back from the doorway, listen to footsteps echo across the bricks, and picture travelers pausing here after dusty journeys east.",
        transcript:
          "Even from outside, notice how clever old builders were with sunlight and air. Thick brick walls soften the summer heat into calm shade, while painted floral panels wait just inside the arched entrance. Stand back from the doorway, listen to footsteps echo across the bricks, and picture travelers pausing here after dusty journeys east.",
        challenge: {
          kind: "question",
          prompt: "Which sound feels loudest in this courtyard right now: voices, birds, or distant city hum?",
          hint: "Pause quietly for ten seconds near the outer wall.",
        },
      },
      {
        order: 3,
        title: "Wazir Khan Tile Courtyard",
        description:
          "End at the open public square outside the mosque gate where turquoise, ochre, and cobalt glazed mosaics glow against evening light.",
        locationLabel: "Wazir Khan Chowk",
        lat: 31.5831,
        lng: 74.3231,
        audioDurationSeconds: 52,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Stand still and let your eyes travel across the facade like a slow melody. Every tiny tile holds cobalt blue, saffron yellow, and emerald green set by hand into floral vines that still catch the sky four centuries later. Around the square, tea cups clink softly as evening settles over the rooftops. This corner is pure Lahore: loud with life, generous with warmth, and unforgettable after a single visit.",
        transcript:
          "Stand still and let your eyes travel across the facade like a slow melody. Every tiny tile holds cobalt blue, saffron yellow, and emerald green set by hand into floral vines that still catch the sky four centuries later. Around the square, tea cups clink softly as evening settles over the rooftops. This corner is pure Lahore: loud with life, generous with warmth, and unforgettable after a single visit.",
        challenge: {
          kind: "observation",
          prompt: "Find three colors woven together in a single glazed tile flower near the main gateway.",
          hint: "Look for bright yellow, deep turquoise, and crisp white side by side.",
        },
      },
    ],
  },
  {
    slug: "hunza-apricot-lanes",
    title: "Apricot Blossoms & Mountain Air",
    subtitle: "Glacial wind, stone orchard walls, and Karakoram peaks above Karimabad.",
    description:
      "A peaceful high-altitude sample trail tracing public stone paths past Baltit Fort overlooks and terraced apricot orchards in Hunza Valley. Designed for unhurried listening with wide sky horizons and rushing glacial stream echoes.",
    category: "Nature",
    locationName: "Karimabad, Hunza Valley",
    country: "Pakistan",
    coverImageUrl: "/images/postcard-hunza.svg",
    coverAlt: "Vintage illustrated travel postcard of snow-capped Karakoram peaks above white Baltit Fort, pink blossoming apricot trees, and a turquoise Hunza river",
    estimatedMinutes: 40,
    difficulty: "Moderate walk",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 36.3228,
    centerLng: 74.6694,
    stickerColor: "forest",
    checkpoints: [
      {
        order: 1,
        title: "Stone Orchard Channel",
        description:
          "Start beside the clear mountain water channel curving along the public path between dry-stacked slate walls and tall poplar trees.",
        locationLabel: "Karimabad Upper Path",
        lat: 36.3221,
        lng: 74.6682,
        audioDurationSeconds: 49,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Listen downward first before lifting your eyes to the mountains. The steady silver rush beside your feet is meltwater guided along hand-laid stone channels for generations, turning high rocky slopes into green apricot orchards. Even a gentle breeze through the poplar leaves sounds crisp and cool up at this elevation.",
        transcript:
          "Listen downward first before lifting your eyes to the mountains. The steady silver rush beside your feet is meltwater guided along hand-laid stone channels for generations, turning high rocky slopes into green apricot orchards. Even a gentle breeze through the poplar leaves sounds crisp and cool up at this elevation.",
        challenge: {
          kind: "observation",
          prompt: "Notice how the sunlight shifts across the clear running meltwater channel beside the wall.",
          hint: "Pause safely off the footpath and watch small ripples catch the sky.",
        },
      },
      {
        order: 2,
        title: "Baltit Terrace Overlook",
        description:
          "Reach the public viewing edge beneath the whitewashed timber-and-stone fort where terraced fields drop straight toward the river bend.",
        locationLabel: "Baltit Fort Public Terrace",
        lat: 36.3243,
        lng: 74.6701,
        audioDurationSeconds: 53,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Across the valley floor, snow peaks climb so sharply that clouds seem to rest right against their shoulders. In spring, pink apricot blossoms paint the lower terraces like soft confetti; in autumn, the same slopes burn amber and gold. Take a deep breath — high valleys teach you how quiet big landscapes really are.",
        transcript:
          "Across the valley floor, snow peaks climb so sharply that clouds seem to rest right against their shoulders. In spring, pink apricot blossoms paint the lower terraces like soft confetti; in autumn, the same slopes burn amber and gold. Take a deep breath — high valleys teach you how quiet big landscapes really are.",
        challenge: {
          kind: "question",
          prompt: "How many distinct shades of color can you spot between the valley floor and the highest ridge?",
          hint: "Count green terraces, slate rock, drifting cloud, and white snow.",
        },
      },
      {
        order: 3,
        title: "Golden Ridge Pause",
        description:
          "Wrap up along the broad public lookout shoulder as late light turns distant ice faces soft rose pink above the winding gorge.",
        locationLabel: "Karimabad Valley Rim",
        lat: 36.3256,
        lng: 74.6716,
        audioDurationSeconds: 46,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "When evening sun slips behind the western ridge, the valley drops into cool shadow while the highest snow summits stay glowing warm coral for a few unforgettable minutes. There is no rush to leave. Let this quiet mountain breeze be the last voice you remember from Hunza.",
        transcript:
          "When evening sun slips behind the western ridge, the valley drops into cool shadow while the highest snow summits stay glowing warm coral for a few unforgettable minutes. There is no rush to leave. Let this quiet mountain breeze be the last voice you remember from Hunza.",
        challenge: {
          kind: "observation",
          prompt: "Watch the very tip of the tallest peak to catch the last warm band of light.",
          hint: "Wait one quiet minute if sunset is near.",
        },
      },
    ],
  },
  {
    slug: "istanbul-ferry-horns",
    title: "Ferry Horns & Galata Steps",
    subtitle: "Gull cries, toasted simit, and Bosphorus wakes between two continents.",
    description:
      "A lively waterfront sample stroll climbing from Karaköy ferry quay past hillside coffee corners toward the public square beside Galata Tower.",
    category: "Local stories",
    locationName: "Karaköy, Istanbul",
    country: "Turkey",
    coverImageUrl: "/images/postcard-istanbul.svg",
    coverAlt: "Vintage illustrated travel postcard of Galata Tower overlooking the blue Bosphorus strait, a white ferry boat, and soaring seagulls at dusk",
    estimatedMinutes: 30,
    difficulty: "Moderate walk",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 41.0238,
    centerLng: 28.9741,
    stickerColor: "butter",
    checkpoints: [
      {
        order: 1,
        title: "Karaköy Ferry Landing",
        description:
          "Pause near the wide public waterfront rail where classic white ferries glide past leaving bright turquoise wakes across the strait.",
        locationLabel: "Karaköy Pier Promenade",
        lat: 41.0219,
        lng: 28.9747,
        audioDurationSeconds: 47,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Few city commutes feel as poetic as crossing water between Europe and Asia with a warm sesame simit in your hand. Listen to the deep brass horn of a departing ferry answered instantly by circling seagulls dipping for crumbs along the stern wake.",
        transcript:
          "Few city commutes feel as poetic as crossing water between Europe and Asia with a warm sesame simit in your hand. Listen to the deep brass horn of a departing ferry answered instantly by circling seagulls dipping for crumbs along the stern wake.",
        challenge: {
          kind: "observation",
          prompt: "Spot a passenger ferry pulling away and listen for the change in pitch of its wake and horn.",
          hint: "Stand well back behind the harbor railing.",
        },
      },
      {
        order: 2,
        title: "Kamondo Curved Stairs",
        description:
          "Stop beside the graceful public stone stair curves designed to catch footsteps safely on the steep climb from the docks.",
        locationLabel: "Kamondo Staircase",
        lat: 41.0239,
        lng: 28.9736,
        audioDurationSeconds: 45,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Look at how the steps fold left and right like ribbons poured in stone. Built to keep bankers and schoolchildren steady climbing off the hillside, the staircase turns an ordinary shortcut into a quiet pause between waterfront bustle and hilltop lanes.",
        transcript:
          "Look at how the steps fold left and right like ribbons poured in stone. Built to keep bankers and schoolchildren steady climbing off the hillside, the staircase turns an ordinary shortcut into a quiet pause between waterfront bustle and hilltop lanes.",
        challenge: {
          kind: "question",
          prompt: "Does the curving shape make this climb feel quicker or slower than a straight staircase?",
          hint: "Pause on the middle landing to glance back toward the water.",
        },
      },
      {
        order: 3,
        title: "Galata Tower Square",
        description:
          "Finish in the breezy pedestrian circle at the base of the stone tower as warm café lanterns flicker on across the sloping roofs.",
        locationLabel: "Galata Square",
        lat: 41.0256,
        lng: 28.9741,
        audioDurationSeconds: 49,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Every lane radiating from this square leads toward a different chapter of the city — quiet bookshops, tiny vinyl counters, and steep alleys plunging back to the Golden Horn. Stand at the edge, let the tower anchor your compass, and remember the layered hum of voices rising around you.",
        transcript:
          "Every lane radiating from this square leads toward a different chapter of the city — quiet bookshops, tiny vinyl counters, and steep alleys plunging back to the Golden Horn. Stand at the edge, let the tower anchor your compass, and remember the layered hum of voices rising around you.",
        challenge: {
          kind: "observation",
          prompt: "Notice which side of the square catches the warmest evening light across the stone balconies.",
          hint: "Look halfway up the conical roofline.",
        },
      },
    ],
  },
  {
    slug: "oaxaca-evening-marigolds",
    title: "Papel Picado & Evening Marigolds",
    subtitle: "Green-stone courtyards, fluttering banners, and warm cocoa drifting at dusk.",
    description:
      "A gentle sample stroll along Oaxaca's car-free Alcalá corridor into the wide sunlit plaza outside Santo Domingo, celebrating handmade color and community evening gatherings.",
    category: "Personal memories",
    locationName: "Centro, Oaxaca",
    country: "Mexico",
    coverImageUrl: "/images/postcard-oaxaca.svg",
    coverAlt: "Vintage illustrated travel postcard of Oaxaca green-cantera stone church facade, colorful papel picado banners, agave plants, and bright marigolds",
    estimatedMinutes: 25,
    difficulty: "Easy stroll",
    status: "published",
    audioOrigin: "sample_narration",
    creatorName: "Talefoot Demo Guide",
    creatorRoleLabel: "Sample trail · editorial preview",
    isDemoSeed: true,
    centerLat: 17.0654,
    centerLng: -96.7236,
    stickerColor: "pink",
    checkpoints: [
      {
        order: 1,
        title: "Macedonio Alcalá Walkway",
        description:
          "Begin along the wide pedestrian cobbles lined with brightly painted walls and overhead papel picado strings.",
        locationLabel: "Andador Turístico Alcalá",
        lat: 17.0631,
        lng: -96.7244,
        audioDurationSeconds: 44,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Look straight up before checking any storefront. Hand-cut paper flags ripple softly across the twilight sky, turning a simple evening breeze into drifting ribbons of coral, saffron, and turquoise. Down at street level, roasted cocoa and toasted corn drift steadily from open doorways.",
        transcript:
          "Look straight up before checking any storefront. Hand-cut paper flags ripple softly across the twilight sky, turning a simple evening breeze into drifting ribbons of coral, saffron, and turquoise. Down at street level, roasted cocoa and toasted corn drift steadily from open doorways.",
        challenge: {
          kind: "observation",
          prompt: "Pick out one bright papel picado color overhead that matches a wall painted right beside you.",
          hint: "Check coral, yellow, and teal doorways.",
        },
      },
      {
        order: 2,
        title: "Green-Stone Plaza Bench",
        description:
          "Step out into the generous open square where families, students, and musicians gather as pale green cantera stone turns honey-gold.",
        locationLabel: "Plaza de Santo Domingo",
        lat: 17.0656,
        lng: -96.7235,
        audioDurationSeconds: 48,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "This plaza feels like a living room shared by the whole city. Children chase paper pinwheels across flat stone, grandparents trade stories under low laurel shade, and distant brass notes drift lazily down from a passing street procession. Good neighborhoods always keep space to simply sit together.",
        transcript:
          "This plaza feels like a living room shared by the whole city. Children chase paper pinwheels across flat stone, grandparents trade stories under low laurel shade, and distant brass notes drift lazily down from a passing street procession. Good neighborhoods always keep space to simply sit together.",
        challenge: {
          kind: "question",
          prompt: "If you recorded a favorite memory here, what evening sound would sit in the background?",
          hint: "Listen for laughter, footsteps, or guitar chords.",
        },
      },
      {
        order: 3,
        title: "Garden Wall Marigolds",
        description:
          "End along the quiet outer stone edge bordering tall agave silhouettes where warm dusk air cools off slowly.",
        locationLabel: "Ethnobotanical Garden Edge",
        lat: 17.0666,
        lng: -96.7228,
        audioDurationSeconds: 46,
        audioOrigin: "sample_narration",
        transcriptionStatus: "completed",
        narrationScript:
          "Notice how sharp blue agave leaves frame the warm stone against a violet dusk sky. Moments like this are why we built Talefoot — not to hurry people from pin to pin, but to save the small feelings that make a place stick with you for years.",
        transcript:
          "Notice how sharp blue agave leaves frame the warm stone against a violet dusk sky. Moments like this are why we built Talefoot — not to hurry people from pin to pin, but to save the small feelings that make a place stick with you for years.",
        challenge: {
          kind: "observation",
          prompt: "Spot a plant silhouette or bright marigold cluster glowing against the dusk wall.",
          hint: "Look along the raised garden borders.",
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
        audioUrl: `/audio/${trail.slug}-${cp.order}.mp3`,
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
