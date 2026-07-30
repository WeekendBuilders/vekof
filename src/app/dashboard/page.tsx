import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardPage } from "@/components/pages/DashboardPage";

export const metadata: Metadata = {
  title: "Organizer Dashboard — DevMet",
  description:
    "Manage your events, track registrations, view attendee check-ins and analytics.",
  openGraph: {
    title: "Organizer Dashboard — DevMet",
    description: "Your organizer hub for events, attendees and analytics.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Dashboard() {
  return (
    <Suspense>
      <DashboardPage />
    </Suspense>
  );
}
