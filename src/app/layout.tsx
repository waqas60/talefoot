import type { Metadata } from "next";
import {
  Fraunces,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://talefoot.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Talefoot — Every place has a story. Find yours.",
    template: "%s · Talefoot",
  },
  description:
    "Discover location-based community audio stories, follow interactive walking trails with optional discovery challenges, and record your own local memories.",
  keywords: [
    "audio walking trails",
    "location-based audio stories",
    "discover stories near me",
    "community audio guides",
    "interactive walking experiences",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Talefoot",
    title: "Talefoot — Every place has a story. Find yours.",
    description:
      "Discover the voices, memories, and little discoveries hidden in the places around you.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Talefoot — Every place has a story. Find yours.",
    description:
      "Location-based community audio storytelling and interactive walking trails.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="paper-grain min-h-screen flex flex-col antialiased selection:bg-[#E9D894] selection:text-[#202820]">
        <AppProviders>
          <div className="flex-1">{children}</div>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
