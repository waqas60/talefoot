import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Talefoot — Audio Walking Trails & Local Stories",
    short_name: "Talefoot",
    description:
      "Every place has a story. Find yours. Discover location-based community audio stories and interactive walking trails.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#09090B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
