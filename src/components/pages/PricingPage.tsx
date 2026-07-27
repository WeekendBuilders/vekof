"use client";

import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const tiers = [
  {
    name: "Community",
    price: "$0",
    desc: "For developers exploring meetups.",
    features: [
      "Discover events",
      "Join communities",
      "Bookmark & follow",
      "Basic notifications",
    ],
  },
  {
    name: "Host",
    price: "$0",
    featured: true,
    desc: "For organizers running free meetups.",
    features: [
      "Unlimited events",
      "Custom event pages",
      "Attendee messaging",
      "Analytics dashboard",
    ],
  },
  {
    name: "Company",
    price: "$49",
    desc: "For teams and companies at scale.",
    features: [
      "Team accounts",
      "Branded event pages",
      "SSO & roles",
      "Priority support",
    ],
  },
];

export function PricingPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <div className="text-xs font-medium uppercase tracking-widest text-muted">
            Pricing
          </div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-6xl">
            Simple, developer-first pricing.
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-secondary">
            Free forever for developers and community organizers.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`rounded-2xl border p-7 ${t.featured ? "border-white/30 bg-elevated ring-glow" : "border-[#222] bg-[#0a0a0a]"}`}
            >
              <div className="text-sm text-secondary">{t.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-semibold">{t.price}</span>
                <span className="text-sm text-muted">/mo</span>
              </div>
              <p className="mt-2 text-sm text-muted">{t.desc}</p>
              <button
                className={`mt-6 w-full rounded-xl py-2.5 text-sm font-medium ${t.featured ? "bg-white text-black" : "border border-[#222] bg-black text-white hover:bg-hover"}`}
              >
                Get started
              </button>
              <ul className="mt-6 space-y-2 text-sm text-secondary">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-white" />{" "}
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
