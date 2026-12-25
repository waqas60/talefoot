import React from "react";
import type { Metadata } from "next";
import { AuthPageLoader } from "@/components/pages/AuthPageLoader";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in or create a Talefoot account to publish trails and save bookmarks.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthPage() {
  return <AuthPageLoader />;
}
