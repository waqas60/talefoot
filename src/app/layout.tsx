import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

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

import { getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Talefoot",
  title: {
    default: "Talefoot — Every place has a story. Find yours.",
    template: "%s · Talefoot",
  },
  description:
    "Discover location-based community audio stories across 9 countries including Pakistan, Portugal, Japan, Turkey, and Mexico. Follow interactive walking trails with subtitles or record your own.",
  keywords: [
    "audio walking trails",
    "location-based audio stories",
    "discover stories near me",
    "community audio guides",
    "interactive walking experiences",
    "self-guided audio tour",
    "Lahore walking audio guide",
    "Hunza Valley audio trail",
    "Kyoto walking trail",
    "Lisbon audio guide",
    "Istanbul ferry stories",
    "Oaxaca walking tour",
    "Talefoot",
  ],
  authors: [{ name: "Talefoot" }],
  creator: "Talefoot",
  publisher: "Talefoot",
  category: "travel",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Talefoot",
    title: "Talefoot — Every place has a story. Find yours.",
    description:
      "Discover voices, memories, and mini challenges hidden across real-world trails in 9 countries, or record your own.",
    url: siteUrl,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Talefoot — Every place has a story. Find yours.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talefoot — Every place has a story. Find yours.",
    description:
      "Location-based community audio storytelling and interactive walking trails across 9 countries.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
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
        <Analytics />
      </body>
    </html>
  );
}
