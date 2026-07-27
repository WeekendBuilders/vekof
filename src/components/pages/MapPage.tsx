"use client";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ClientOnly } from "@/components/site/ClientOnly";
import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { Search, MapPin, Locate, Users, Calendar, X } from "lucide-react";
import { categories, cities, distanceKm, events, formatDate } from "@/lib/events";

const EventMap = lazy(() => import("@/components/site/EventMap"));

export function MapPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("cat") ?? "All";
  const city = searchParams.get("city") ?? "San Francisco";
  const radius = Number(searchParams.get("radius")) || 25;
  const event = searchParams.get("event") ?? "";

  const set = useCallback(
    (patch: Record<string, string | number>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (
          value === "" ||
          (key === "cat" && value === "All") ||
          (key === "city" && value === "San Francisco") ||
          (key === "radius" && value === 25)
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

  const [geo, setGeo] = useState<{ lat: number; lng: number } | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  const cityCenters: Record<string, { lat: number; lng: number }> = useMemo(
    () =>
      Object.fromEntries(
        cities.map((c) => {
          const e = events.find((ev) => ev.city === c)!;
          return [c, { lat: e.lat, lng: e.lng }];
        }),
      ),
    [],
  );

  const center = geo ?? cityCenters[city] ?? cityCenters[cities[0]];
  const clampedRadius = Math.max(1, Math.min(20000, radius));
  const term = q.trim().toLowerCase().slice(0, 100);

  const list = useMemo(() => {
    return events
      .map((e) => ({ ...e, distance: distanceKm(center, e) }))
      .filter((e) => {
        const matchQ =
          !term ||
          [e.title, e.host, e.org, e.city, ...e.tags]
            .join(" ")
            .toLowerCase()
            .includes(term);
        const matchCat = cat === "All" || e.category === cat;
        return matchQ && matchCat && e.distance <= clampedRadius;
      })
      .sort((a, b) => a.distance - b.distance);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term, cat, clampedRadius, center.lat, center.lng]);

  const selected = list.find((e) => e.slug === event) ?? null;

  const locate = () => {
    if (!navigator.geolocation)
      return setGeoError("Geolocation is unavailable in this browser.");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoError(null);
        setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => setGeoError("Location permission denied."),
    );
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto mt-6 grid max-w-[1400px] gap-4 px-4 pb-16 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-6 rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => set({ q: e.target.value })}
              placeholder="Find React meetup…"
              className="w-full rounded-xl border border-[#222] bg-black py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-[#333]"
            />
          </div>

          <Group title="City">
            <select
              value={city}
              onChange={(e) => {
                setGeo(null);
                set({ city: e.target.value });
              }}
              className="w-full rounded-xl border border-[#222] bg-black px-3 py-2.5 text-sm outline-none focus:border-[#333]"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Group>

          <Group title="Technology">
            <div className="flex flex-wrap gap-1.5">
              {["All", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => set({ cat: c })}
                  className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${cat === c ? "border-white bg-white text-black" : "border-[#222] bg-black text-secondary hover:bg-hover"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Group>

          <Group title={`Radius · ${clampedRadius} km`}>
            <input
              type="range"
              min={1}
              max={2000}
              step={1}
              value={clampedRadius}
              onChange={(e) => set({ radius: Number(e.target.value) })}
              className="w-full accent-white"
            />
            <div className="mt-2 flex gap-1.5">
              {[10, 50, 500, 20000].map((r) => (
                <button
                  key={r}
                  onClick={() => set({ radius: r })}
                  className="rounded-full border border-[#222] bg-black px-2.5 py-1 text-xs text-secondary hover:bg-hover"
                >
                  {r >= 20000 ? "Worldwide" : `${r} km`}
                </button>
              ))}
            </div>
          </Group>

          <button
            onClick={locate}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#222] bg-black py-2.5 text-sm hover:bg-hover"
          >
            <Locate className="h-4 w-4" />{" "}
            {geo ? "Using your location" : "Use current location"}
          </button>
          {geoError && (
            <div className="text-xs text-muted">{geoError}</div>
          )}

          <div className="border-t border-[#222] pt-4">
            <div className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">
              {list.length} results
            </div>
            <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
              {list.map((e) => (
                <button
                  key={e.slug}
                  onClick={() => set({ event: e.slug })}
                  className={`w-full rounded-xl border p-3 text-left transition-colors ${event === e.slug ? "border-white bg-white/5" : "border-[#222] bg-black hover:bg-hover"}`}
                >
                  <div className="text-sm font-medium">{e.title}</div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />{" "}
                      {e.distance < 1 ? "<1" : e.distance.toFixed(0)} km
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" /> {e.attendees}
                    </span>
                  </div>
                </button>
              ))}
              {list.length === 0 && (
                <div className="rounded-xl border border-dashed border-[#222] p-6 text-center text-xs text-muted">
                  Nothing within {clampedRadius} km. Widen the radius.
                </div>
              )}
            </div>
          </div>
        </aside>

        <div className="relative overflow-hidden rounded-2xl border border-[#222] bg-[#0a0a0a]">
          <div className="h-[calc(100vh-180px)] min-h-[560px] w-full">
            <ClientOnly
              fallback={
                <div className="grid h-full w-full place-items-center text-xs text-muted">
                  Loading map…
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="grid h-full w-full place-items-center text-xs text-muted">
                    Loading map…
                  </div>
                }
              >
                <EventMap
                  events={list}
                  center={
                    selected
                      ? { lat: selected.lat, lng: selected.lng }
                      : center
                  }
                  radiusKm={
                    clampedRadius <= 500 ? clampedRadius : undefined
                  }
                  selected={event || null}
                  onSelect={(slug) => set({ event: slug })}
                  zoom={
                    selected
                      ? 13
                      : clampedRadius > 500
                        ? 3
                        : clampedRadius > 100
                          ? 7
                          : 11
                  }
                />
              </Suspense>
            </ClientOnly>
          </div>

          {selected && (
            <div className="absolute bottom-4 left-4 z-[500] w-[min(340px,calc(100%-2rem))] rounded-2xl glass-strong p-4">
              <button
                onClick={() => set({ event: "" })}
                className="absolute right-3 top-3 text-muted hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="text-xs text-muted">
                {selected.venue}, {selected.city}
              </div>
              <div className="mt-1 pr-6 text-sm font-medium">
                {selected.title}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-secondary">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />{" "}
                  {formatDate(selected.date)} · {selected.time}
                </span>
                <span>{selected.cap - selected.attendees} seats left</span>
              </div>
              <Link
                href={`/events/${selected.slug}`}
                className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-black"
              >
                Open details →
              </Link>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">
        {title}
      </div>
      {children}
    </div>
  );
}
