import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/LandingPage";

export const metadata: Metadata = {
  title: "DevMet — Meet Developers. Build Together.",
  description:
    "Discover, host and join tech meetups, hackathons, workshops and developer communities happening around you.",
  openGraph: {
    title: "DevMet — Meet Developers. Build Together.",
    description:
      "The professional network for developer meetups and communities.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Home() {
  return <LandingPage />;
}
