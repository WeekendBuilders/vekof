import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorePage } from "@/components/pages/ExplorePage";

export const metadata: Metadata = {
  title: "Explore developer events — DevMet",
  description:
    "Search and filter upcoming developer meetups, hackathons and workshops by topic, format and date.",
  openGraph: {
    title: "Explore developer events — DevMet",
    description:
      "Filter hundreds of developer meetups by topic, format and city.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Explore() {
  return (
    <Suspense>
      <ExplorePage />
    </Suspense>
  );
}
