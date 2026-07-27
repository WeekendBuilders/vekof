import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPage } from "@/components/pages/MapPage";

export const metadata: Metadata = {
  title: "Live meetup map — DevMet",
  description:
    "Pan and zoom an interactive map of developer meetups near you, filtered by topic, city and radius.",
  openGraph: {
    title: "Live meetup map — DevMet",
    description:
      "Discover developer meetups happening around you on an interactive map.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Map() {
  return (
    <Suspense>
      <MapPage />
    </Suspense>
  );
}
