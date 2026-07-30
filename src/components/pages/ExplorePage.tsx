"use client";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { EventCard, EventCardSkeleton } from "@/components/site/EventCard";
import {
  Calendar,
  MapPin,
  Search,
  Users,
  Bookmark,
  X,
  SlidersHorizontal,
  LayoutGrid,
  LayoutList,
  Clock,
  Tag,
  User,
  Globe2,
  SearchX,
} from "lucide-react";
import {
  events,
  categories,
  cities,
  formatDate,
  searchSuggestions,
} from "@/lib/events";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useDebounce } from "@/hooks/use-debounce";
import { useRecentSearches } from "@/hooks/use-recent-searches";

const formats = ["All", "Offline", "Online", "Hybrid"];
const sorts = [
  { id: "date", label: "Soonest" },
  { id: "popular", label: "Most popular" },
  { id: "seats", label: "Seats left" },
];
const priceFilters = [
  { id: "all", label: "Any price" },
  { id: "free", label: "Free only" },
  { id: "under20", label: "Under $20" },
  { id: "paid", label: "Paid only" },
];
const dateFilters = [
  { id: "all", label: "Any date" },
  { id: "today", label: "Today" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

export function ExplorePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { slugs: bookmarkSlugs } = useBookmarks();
  const { searches: recentSearches, add: addSearch, remove: removeSearch, clear: clearSearches } = useRecentSearches();

  // URL-synced state
  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("cat") ?? "All";
  const format = searchParams.get("format") ?? "All";
  const sort = searchParams.get("sort") ?? "date";
  const saved = searchParams.get("saved") === "true";
  const price = searchParams.get("price") ?? "all";
  const dateRange = searchParams.get("date") ?? "all";
  const city = searchParams.get("city") ?? "All";
  const view = searchParams.get("view") ?? "grid";

  // Local input state (for debounce)
  const [inputValue, setInputValue] = useState(q);
  const debouncedQ = useDebounce(inputValue, 300);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Sync debounced value to URL
  useEffect(() => {
    if (debouncedQ !== q) {
      set({ q: debouncedQ });
      if (debouncedQ.trim().length >= 2) {
        addSearch(debouncedQ);
      }
    }
    setIsSearching(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ]);

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const set = useCallback(
    (patch: Record<string, string | boolean>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (
          value === "" ||
          value === false ||
          value === "All" ||
          value === "all" ||
          (key === "sort" && value === "date") ||
          (key === "view" && value === "grid")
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

  // Suggestions
  const suggestions = inputValue.trim().length >= 2
    ? searchSuggestions(inputValue)
    : [];

  // Filter events
  const term = (debouncedQ ?? "").trim().toLowerCase().slice(0, 100);
  let list = events.filter((e) => {
    const matchQ =
      !term ||
      [e.title, e.host, e.org, e.city, e.venue, ...e.tags]
        .join(" ")
        .toLowerCase()
        .includes(term);
    const matchCat = cat === "All" || e.category === cat;
    const matchFormat = format === "All" || e.format === format;
    const matchSaved = !saved || bookmarkSlugs.includes(e.slug);
    const matchCity = city === "All" || e.city === city;

    // Price filter
    let matchPrice = true;
    if (price === "free") matchPrice = e.price === 0;
    else if (price === "under20") matchPrice = e.price < 20;
    else if (price === "paid") matchPrice = e.price > 0;

    // Date filter (relative to today)
    let matchDate = true;
    if (dateRange !== "all") {
      const eventDate = new Date(e.date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dateRange === "today") {
        matchDate = eventDate.toDateString() === today.toDateString();
      } else if (dateRange === "week") {
        const weekEnd = new Date(today);
        weekEnd.setDate(weekEnd.getDate() + 7);
        matchDate = eventDate >= today && eventDate <= weekEnd;
      } else if (dateRange === "month") {
        const monthEnd = new Date(today);
        monthEnd.setDate(monthEnd.getDate() + 30);
        matchDate = eventDate >= today && eventDate <= monthEnd;
      }
    }

    return matchQ && matchCat && matchFormat && matchSaved && matchCity && matchPrice && matchDate;
  });

  list = [...list].sort((a, b) => {
    if (sort === "popular") return b.attendees - a.attendees;
    if (sort === "seats")
      return b.cap - b.attendees - (a.cap - a.attendees);
    return a.date.localeCompare(b.date);
  });

  const hasFilters =
    Boolean(term) || cat !== "All" || format !== "All" || saved || price !== "all" || dateRange !== "all" || city !== "All";

  // Count active filters
  const activeFilterCount = [
    cat !== "All",
    format !== "All",
    saved,
    price !== "all",
    dateRange !== "all",
    city !== "All",
  ].filter(Boolean).length;

  // Show skeleton during debounce
  const showSkeletons = isSearching && inputValue !== debouncedQ;

  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Header */}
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

        {/* Search + Controls */}
        <div className="mt-8 flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            {/* Search with autocomplete */}
            <div className="relative flex-1" ref={searchRef}>
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setIsSearching(true);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search events, hosts, cities…"
                className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 pl-9 pr-9 text-sm outline-none placeholder:text-muted focus:border-[#333]"
              />
              {inputValue && (
                <button
                  onClick={() => {
                    setInputValue("");
                    set({ q: "" });
                    setShowSuggestions(false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {/* Autocomplete dropdown */}
              {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 rounded-xl border border-[#222] bg-[#0a0a0a] py-2 shadow-xl animate-scale-in">
                  {/* Suggestions */}
                  {suggestions.length > 0 && (
                    <div>
                      <div className="px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-muted">
                        Suggestions
                      </div>
                      {suggestions.map((s) => (
                        <button
                          key={`${s.type}-${s.value}`}
                          onClick={() => {
                            if (s.slug) {
                              router.push(`/events/${s.slug}`);
                            } else {
                              setInputValue(s.value);
                              set({ q: s.value });
                              addSearch(s.value);
                            }
                            setShowSuggestions(false);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-hover"
                        >
                          <SuggestionIcon type={s.type} />
                          <span className="flex-1 truncate">{s.value}</span>
                          <span className="text-[10px] text-muted">{s.type}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Recent searches */}
                  {suggestions.length === 0 && recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between px-3 py-1">
                        <span className="text-[10px] font-medium uppercase tracking-widest text-muted">
                          Recent searches
                        </span>
                        <button
                          onClick={() => clearSearches()}
                          className="text-[10px] text-muted hover:text-white"
                        >
                          Clear all
                        </button>
                      </div>
                      {recentSearches.map((s) => (
                        <div
                          key={s}
                          className="flex items-center gap-2 px-3 py-1.5 hover:bg-hover"
                        >
                          <Clock className="h-3 w-3 text-muted" />
                          <button
                            onClick={() => {
                              setInputValue(s);
                              set({ q: s });
                              setShowSuggestions(false);
                            }}
                            className="flex-1 truncate text-left text-sm"
                          >
                            {s}
                          </button>
                          <button
                            onClick={() => removeSearch(s)}
                            className="text-muted hover:text-white"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sort */}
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

            {/* View toggle */}
            <div className="hidden items-center gap-0.5 rounded-xl border border-[#222] bg-[#0a0a0a] p-0.5 md:flex">
              <button
                onClick={() => set({ view: "grid" })}
                className={`rounded-lg p-2 ${view === "grid" ? "bg-hover text-white" : "text-muted hover:text-white"}`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => set({ view: "list" })}
                className={`rounded-lg p-2 ${view === "list" ? "bg-hover text-white" : "text-muted hover:text-white"}`}
              >
                <LayoutList className="h-4 w-4" />
              </button>
            </div>

            {/* Advanced filters toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${showFilters || activeFilterCount > 0
                  ? "border-white bg-white text-black"
                  : "border-[#222] bg-[#0a0a0a] text-secondary hover:bg-hover"
                }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className={`grid h-4 w-4 place-items-center rounded-full text-[10px] font-bold ${showFilters || activeFilterCount > 0 ? "bg-black text-white" : "bg-white text-black"
                  }`}>
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Saved toggle */}
            <button
              onClick={() => set({ saved: !saved })}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${saved ? "border-white bg-white text-black" : "border-[#222] bg-[#0a0a0a] text-secondary hover:bg-hover"}`}
            >
              <Bookmark className="h-4 w-4" /> Saved ({bookmarkSlugs.length})
            </button>
          </div>

          {/* Category & Format chips */}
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
                onClick={() => {
                  setInputValue("");
                  set({
                    q: "",
                    cat: "All",
                    format: "All",
                    saved: false,
                    price: "all",
                    date: "all",
                    city: "All",
                  });
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#222] px-2.5 py-1 text-xs text-muted hover:text-white"
              >
                <X className="h-3 w-3" /> Clear all
              </button>
            )}
          </div>

          {/* Advanced filters panel */}
          {showFilters && (
            <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5 animate-scale-in">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {/* Date filter */}
                <div>
                  <div className="mb-2 text-xs font-medium text-secondary">Date range</div>
                  <div className="flex flex-wrap gap-1.5">
                    {dateFilters.map((d) => (
                      <Chip
                        key={d.id}
                        active={dateRange === d.id}
                        onClick={() => set({ date: d.id })}
                      >
                        {d.label}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Price filter */}
                <div>
                  <div className="mb-2 text-xs font-medium text-secondary">Price</div>
                  <div className="flex flex-wrap gap-1.5">
                    {priceFilters.map((p) => (
                      <Chip
                        key={p.id}
                        active={price === p.id}
                        onClick={() => set({ price: p.id })}
                      >
                        {p.label}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* City filter */}
                <div>
                  <div className="mb-2 text-xs font-medium text-secondary">City</div>
                  <select
                    value={city}
                    onChange={(e) => set({ city: e.target.value })}
                    className="w-full rounded-lg border border-[#222] bg-black px-2.5 py-1.5 text-xs outline-none focus:border-[#333]"
                  >
                    <option value="All">All cities</option>
                    {cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Capacity */}
                <div>
                  <div className="mb-2 text-xs font-medium text-secondary">Availability</div>
                  <div className="text-xs text-muted">
                    Showing events with open seats by default.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results summary bar */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-xs text-muted">
            {showSkeletons ? (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-white" />
                Searching…
              </span>
            ) : (
              <>
                {list.length} event{list.length === 1 ? "" : "s"} found
                {hasFilters && (
                  <span className="ml-2 text-secondary">
                    · {activeFilterCount} filter{activeFilterCount === 1 ? "" : "s"} active
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Skeleton loaders */}
        {showSkeletons && (
          <div className={`mt-4 ${view === "list" ? "grid gap-4 md:grid-cols-1" : "grid gap-4 md:grid-cols-2 lg:grid-cols-3"}`}>
            {Array.from({ length: 6 }).map((_, i) => (
              <EventCardSkeleton key={i} variant={view === "list" ? "horizontal" : "default"} />
            ))}
          </div>
        )}

        {/* Event grid / list */}
        {!showSkeletons && list.length > 0 && (
          <div
            className={`mt-4 ${view === "list"
                ? "grid gap-4 md:grid-cols-1"
                : "grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              }`}
          >
            {list.map((e, i) => (
              <EventCard
                key={e.slug}
                event={e}
                variant={view === "list" ? "horizontal" : "default"}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!showSkeletons && list.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-[#222] p-12 text-center animate-fade-in">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl border border-[#222] bg-[#0a0a0a]">
              <SearchX className="h-7 w-7 text-muted" />
            </div>
            <div className="text-base font-medium">No events found</div>
            <div className="mt-1 text-sm text-secondary">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setInputValue("");
                  set({
                    q: "",
                    cat: "All",
                    format: "All",
                    saved: false,
                    price: "all",
                    date: "all",
                    city: "All",
                  });
                }}
                className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black"
              >
                Reset all filters
              </button>
              <Link
                href="/host"
                className="rounded-xl border border-[#222] bg-[#0a0a0a] px-4 py-2 text-sm text-secondary hover:text-white"
              >
                Host your own event →
              </Link>
            </div>
            {/* Suggested categories */}
            <div className="mt-8 border-t border-[#222] pt-6">
              <div className="text-xs text-muted mb-3">Try browsing by category</div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {categories.slice(0, 6).map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setInputValue("");
                      set({ q: "", cat: c, format: "All", saved: false, price: "all", date: "all", city: "All" });
                    }}
                    className="rounded-full border border-[#222] bg-[#0a0a0a] px-3 py-1 text-xs text-secondary hover:bg-hover hover:text-white"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

/* ---------- Helpers ---------- */

function SuggestionIcon({ type }: { type: string }) {
  switch (type) {
    case "event":
      return <Calendar className="h-3.5 w-3.5 shrink-0 text-muted" />;
    case "host":
      return <User className="h-3.5 w-3.5 shrink-0 text-muted" />;
    case "city":
      return <Globe2 className="h-3.5 w-3.5 shrink-0 text-muted" />;
    case "tag":
      return <Tag className="h-3.5 w-3.5 shrink-0 text-muted" />;
    default:
      return <Search className="h-3.5 w-3.5 shrink-0 text-muted" />;
  }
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
