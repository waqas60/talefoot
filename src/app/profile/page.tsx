import React from "react";
import type { Metadata } from "next";
import { ProfilePageLoader } from "@/components/pages/ProfilePageLoader";

export const metadata: Metadata = {
  title: "Explorer Passport & Saved Trails",
  description: "View your saved, created, and completed Talefoot audio walking trails.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProfilePage() {
  return <ProfilePageLoader />;
}
