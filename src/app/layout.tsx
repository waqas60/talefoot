import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#09090B] antialiased selection:bg-[#09090B] selection:text-white">
        <AppProviders>
          <div className="flex-1">{children}</div>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
