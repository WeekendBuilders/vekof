"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/map", label: "Map" },
  { href: "/communities", label: "Communities" },
  { href: "/host", label: "Host Event" },
  { href: "/pricing", label: "Pricing" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl glass-strong px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-white text-black">
            <span className="text-xs font-bold">D</span>
          </div>
          <span className="text-sm font-semibold tracking-tight">DevMet</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-hover hover:text-white ${
                pathname === l.href ? "text-white bg-hover" : "text-secondary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden items-center gap-1.5 rounded-lg border border-[#222] bg-[#0a0a0a] px-2.5 py-1.5 text-xs text-muted transition-colors hover:bg-hover md:inline-flex">
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
          <Link
            href="/login"
            className="rounded-lg px-3 py-1.5 text-sm text-secondary hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/host"
            className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
