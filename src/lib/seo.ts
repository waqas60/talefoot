import type { TrailDetailDTO } from "./types";
import { SEED_TRAILS } from "./seed-data";

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://talefoot.vercel.app"
  );
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Talefoot",
    url: siteUrl,
    logo: absoluteUrl("/icon.svg"),
    description:
      "Location-based community audio storytelling and interactive walking trails across 9 countries including Pakistan, Portugal, Japan, Turkey, and Mexico.",
    sameAs: ["https://github.com/waqas60/talefoot"],
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Talefoot",
    alternateName: "Talefoot Audio Trails",
    url: siteUrl,
    description:
      "Every place has a story. Find yours. Explore community audio walking trails, listen with subtitles, and record your own local stories.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/explore?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildHomeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do I need an account to explore Talefoot?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Anyone can browse the map, filter trails, listen to all sample audio previews, read subtitles, and try optional discovery challenges without signing in. You only need an account to create trails, upload recordings, or save bookmarks across devices.",
        },
      },
      {
        "@type": "Question",
        name: "Are the sample trails real human recordings?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No — we keep labels strictly honest. Built-in demo trails use clearly badged sample preview voices. Real voice recordings captured or uploaded by contributors are stored securely and badged as Community recordings.",
        },
      },
      {
        "@type": "Question",
        name: "Does Talefoot track my GPS location?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Never in the background, and never saved to our database. Location access is requested only when you explicitly check proximity near a checkpoint, and playback is always user-initiated for your safety.",
        },
      },
      {
        "@type": "Question",
        name: "How do subtitles work when I upload a story?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When a creator records or uploads audio, our backend generates clean readable subtitles automatically using AssemblyAI. Status updates appear right on the checkpoint with a simple retry option if needed.",
        },
      },
    ],
  };
}

export function buildTrailListJsonLd(trails?: Array<{ slug: string; title: string; locationName: string; country: string; coverImageUrl: string }>) {
  const source = trails && trails.length > 0 ? trails : SEED_TRAILS;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured Talefoot Audio Walking Trails",
    itemListElement: source.map((trail, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/trails/${trail.slug}`),
      name: `${trail.title} — ${trail.locationName}, ${trail.country}`,
      image: absoluteUrl(trail.coverImageUrl),
    })),
  };
}

export function buildTrailDetailJsonLd(trail: TrailDetailDTO) {
  const url = absoluteUrl(`/trails/${trail.slug}`);
  const firstCp = trail.checkpoints[0];
  return [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: trail.title,
      description: trail.description,
      url,
      image: absoluteUrl(trail.coverImageUrl),
      touristType: trail.category,
      itinerary: {
        "@type": "ItemList",
        numberOfItems: trail.checkpoints.length,
        itemListElement: trail.checkpoints.map((cp) => ({
          "@type": "ListItem",
          position: cp.order,
          item: {
            "@type": "TouristAttraction",
            name: cp.title,
            description: cp.description,
            geo: {
              "@type": "GeoCoordinates",
              latitude: cp.lat,
              longitude: cp.lng,
            },
          },
        })),
      },
      provider: {
        "@type": "Organization",
        name: "Talefoot",
        url: getSiteUrl(),
      },
      ...(firstCp
        ? {
            contentLocation: {
              "@type": "Place",
              name: `${trail.locationName}, ${trail.country}`,
              geo: {
                "@type": "GeoCoordinates",
                latitude: firstCp.lat,
                longitude: firstCp.lng,
              },
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: getSiteUrl() },
        { "@type": "ListItem", position: 2, name: "Explore Trails", item: absoluteUrl("/explore") },
        { "@type": "ListItem", position: 3, name: trail.title, item: url },
      ],
    },
  ];
}
