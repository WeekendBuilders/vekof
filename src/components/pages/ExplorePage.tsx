"use client";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Calendar, MapPin, Search, Users, Bookmark, X } from "lucide-react";
import { events, categories, formatDate } from "@/lib/events";
import { useRsvps } from "@/hooks/use-rsvps";
import { useCallback } from "react";

const formats = ["All", "Offline", "Online", "Hybrid"];
const sorts = [
  { id: "date", label: "Soonest" },
  { id: "popular", label: "Most popular" },
  { id: "seats", label: "Seats left" },
];

export function ExplorePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { slugs, toggle, has } = useRsvps();

  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("cat") ?? "All";
  const format = searchParams.get("format") ?? "All";
  const sort = searchParams.get("sort") ?? "date";
  const saved = searchParams.get("saved") === "true";

  const set = useCallback(
    (patch: Record<string, string | boolean>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (
          value === "" ||
          value === false ||
          value === "All" ||
          (key === "sort" && value === "date")
        ) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname],
  );

  const term = q.trim().toLowerCase().slice(0, 100);
  let list = events.filter((e) => {
    const matchQ =
      !term ||
      [e.title, e.host, e.org, e.city, e.venue, ...e.tags]
        .join(" ")
        .toLowerCase()
        .includes(term);
    const matchCat = cat === "All" || e.category === cat;
    const matchFormat = format === "All" || e.format === format;
    const matchSaved = !saved || slugs.includes(e.slug);
    return matchQ && matchCat && matchFormat && matchSaved;
  });

  list = [...list].sort((a, b) => {
    if (sort === "popular") return b.attendees - a.attendees;
    if (sort === "seats")
      return b.cap - b.attendees - (a.cap - a.attendees);
    return a.date.localeCompare(b.date);
  });

  const hasFilters =
    Boolean(term) || cat !== "All" || format !== "All" || saved;

  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-xs font-medium uppercase tracking-widest text-muted">
          Explore
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
          Upcoming events
        </h1>
        <p className="mt-2 max-w-lg text-secondary">
          Search by topic, host, city or technology. Filters update the URL,
          so you can share any view.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(e) => set({ q: e.target.value })}
                placeholder="Search events, hosts, cities…"
                className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-[#333]"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => set({ sort: e.target.value })}
              className="rounded-xl border border-[#222] bg-[#0a0a0a] px-3 py-2.5 text-sm outline-none focus:border-[#333]"
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => set({ saved: !saved })}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${saved ? "border-white bg-white text-black" : "border-[#222] bg-[#0a0a0a] text-secondary hover:bg-hover"}`}
            >
              <Bookmark className="h-4 w-4" /> Saved ({slugs.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["All", ...categories].map((c) => (
              <Chip key={c} active={cat === c} onClick={() => set({ cat: c })}>
                {c}
              </Chip>
            ))}
            <span className="mx-1 h-6 w-px bg-[#222]" />
            {formats.map((f) => (
              <Chip
                key={f}
                active={format === f}
                onClick={() => set({ format: f })}
              >
                {f}
              </Chip>
            ))}
            {hasFilters && (
              <button
                onClick={() =>
                  set({ q: "", cat: "All", format: "All", saved: false })
                }
                className="inline-flex items-center gap-1 rounded-full border border-[#222] px-2.5 py-1 text-xs text-muted hover:text-white"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 text-xs text-muted">
          {list.length} event{list.length === 1 ? "" : "s"} found
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <div
              key={e.slug}
              className="group relative rounded-2xl border border-[#222] bg-[#0a0a0a] p-5 transition-all hover:-translate-y-0.5 hover:border-[#333] hover:bg-elevated"
            >
              <button
                onClick={() => toggle(e.slug)}
                aria-label={has(e.slug) ? "Remove from saved" : "Save event"}
                className={`absolute right-4 top-4 z-10 rounded-lg border border-[#222] p-1.5 ${has(e.slug) ? "bg-white text-black" : "bg-black text-secondary hover:text-white"}`}
              >
                <Bookmark className="h-3.5 w-3.5" />
              </button>
              <Link href={`/events/${e.slug}`} className="block">
                <div className="aspect-[16/9] rounded-xl border border-[#222] bg-gradient-to-br from-[#171717] to-black" />
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {formatDate(e.date)} ·{" "}
                    {e.time}
                  </span>
                  <span className="rounded-md border border-[#222] bg-black px-2 py-0.5 text-[11px] text-secondary">
                    {e.format}
                  </span>
                </div>
                <div className="mt-2 text-[15px] font-medium">{e.title}</div>
                <div className="mt-1 flex items-center gap-3 text-xs text-secondary">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {e.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3 w-3" /> {e.attendees}/{e.cap}
                  </span>
                  <span>{e.price === 0 ? "Free" : `$${e.price}`}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#222] bg-black px-2 py-0.5 text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </div>
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-[#222] p-12 text-center">
            <div className="text-sm text-secondary">
              No events match these filters.
            </div>
            <button
              onClick={() =>
                set({ q: "", cat: "All", format: "All", saved: false })
              }
              className="mt-3 rounded-xl bg-white px-4 py-2 text-sm font-medium text-black"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${active ? "border-white bg-white text-black" : "border-[#222] bg-[#0a0a0a] text-secondary hover:bg-hover"}`}
    >
      {children}
    </button>
  );
}
