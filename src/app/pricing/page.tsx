import type { Metadata } from "next";
import { PricingPage } from "@/components/pages/PricingPage";

export const metadata: Metadata = {
  title: "Pricing — DevMet",
};

export default function Pricing() {
  return <PricingPage />;
}
