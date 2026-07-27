import type { Metadata } from "next";
import { HostPage } from "@/components/pages/HostPage";

export const metadata: Metadata = {
  title: "Host an event — DevMet",
};

export default function Host() {
  return <HostPage />;
}
