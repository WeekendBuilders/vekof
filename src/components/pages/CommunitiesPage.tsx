"use client";

import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Search } from "lucide-react";

const communities = [
  {
    name: "AI Developers",
    members: "12.4k",
    events: 34,
    desc: "Researchers and engineers building with LLMs, agents and ML.",
  },
  {
    name: "Flutter Community",
    members: "8.9k",
    events: 21,
    desc: "Cross-platform mobile developers shipping with Flutter.",
  },
  {
    name: "Open Source",
    members: "24.1k",
    events: 58,
    desc: "Maintainers and contributors of open source software.",
  },
  {
    name: "Game Developers",
    members: "6.2k",
    events: 17,
    desc: "Indies, engine hackers, and studio devs.",
  },
  {
    name: "Cybersecurity",
    members: "9.7k",
    events: 26,
    desc: "Offense, defense, DFIR and applied crypto.",
  },
  {
    name: "Cloud Engineers",
    members: "11.3k",
    events: 31,
    desc: "AWS, GCP, Azure and everything platform.",
  },
  {
    name: "Backend Developers",
    members: "18.6k",
    events: 42,
    desc: "APIs, distributed systems, and databases.",
  },
  {
    name: "Frontend Engineers",
    members: "21.0k",
    events: 47,
    desc: "React, design systems, performance and DX.",
  },
];

export function CommunitiesPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-xs font-medium uppercase tracking-widest text-muted">
          Communities
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
          Find your people.
        </h1>
        <p className="mt-2 max-w-lg text-secondary">
          Focused groups of developers building in the same space.
        </p>

        <div className="relative mt-8 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            placeholder="Search communities"
            className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-[#333]"
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((c) => (
            <div
              key={c.name}
              className="group rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition-all hover:-translate-y-0.5 hover:border-[#333] hover:bg-elevated"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#222] bg-black text-base font-semibold">
                  {c.name.slice(0, 1)}
                </div>
                <button className="rounded-lg border border-[#222] bg-black px-3 py-1.5 text-xs text-secondary hover:bg-hover hover:text-white">
                  Join
                </button>
              </div>
              <div className="mt-5 text-base font-medium">{c.name}</div>
              <div className="mt-1 text-sm text-muted">
                {c.members} members · {c.events} events
              </div>
              <p className="mt-3 text-sm text-secondary">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
