import type { Metadata } from "next";
import { CommunitiesPage } from "@/components/pages/CommunitiesPage";

export const metadata: Metadata = {
  title: "Communities — DevMet",
};

export default function Communities() {
  return <CommunitiesPage />;
}
