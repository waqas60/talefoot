import React from "react";
import type { Metadata } from "next";
import { AdminPageLoader } from "@/components/pages/AdminPageLoader";

export const metadata: Metadata = {
  title: "Moderation",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPageLoader />;
}
