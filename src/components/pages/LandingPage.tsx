"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Sparkles,
  Command,
  Zap,
  Globe2,
  Radio,
  Bookmark,
  Flame,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { HeroBackground } from "@/components/site/HeroBackground";
import { EventCard } from "@/components/site/EventCard";
import {
  featuredEvents,
  trendingEvents,
  upcomingEvents,
  categorySummary,
  formatDate,
  type DevEvent,
} from "@/lib/events";
import {
  categoryIcons,
  categoryColors,
  defaultCategoryColor,
} from "@/lib/constants";

const featured = featuredEvents(6);
const trending = trendingEvents(8);
const upcoming = upcomingEvents(6);
const categoryList = categorySummary();

const communities = [
  { name: "AI Developers", members: "12.4k", events: 34 },
  { name: "Flutter Community", members: "8.9k", events: 21 },
  { name: "Open Source", members: "24.1k", events: 58 },
  { name: "Game Developers", members: "6.2k", events: 17 },
  { name: "Cybersecurity", members: "9.7k", events: 26 },
  { name: "Cloud Engineers", members: "11.3k", events: 31 },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="px-4">
        <Nav />
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <HeroBackground />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 md:pt-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#222] bg-[#0a0a0a] px-3 py-1 text-xs text-secondary">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
              </span>
              Now live in 42 cities
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-gradient md:text-7xl">
              Meet Developers.
              <br />
              Build Together.
            </h1>
            <p className="mt-6 max-w-xl text-base text-secondary md:text-lg">
              Find coding meetups, startup gatherings, workshops, hackathons and
              developer communities happening around you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/host"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
              >
                Host Meeting{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-hover"
              >
                <MapPin className="h-4 w-4" /> Explore Map
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-muted">
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> 128k developers
              </div>
              <div className="h-3 w-px bg-[#222]" />
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> 2.4k events / month
              </div>
              <div className="hidden h-3 w-px bg-[#222] md:block" />
              <div className="hidden items-center gap-1.5 md:flex">
                <Globe2 className="h-3.5 w-3.5" /> 42 cities
              </div>
            </div>
          </div>

          {/* Map preview panel */}
          <div className="relative mx-auto mt-16 max-w-5xl">
            <div className="ring-glow overflow-hidden rounded-3xl border border-[#222] bg-[#0a0a0a]">
              <div className="flex items-center justify-between border-b border-[#222] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#222]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#222]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#222]" />
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-[#222] bg-black px-2.5 py-1 text-xs text-muted">
                  <Radio className="h-3 w-3" /> devmet.io/map
                </div>
                <div className="w-16" />
              </div>
              <MapPreview />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeader
          eyebrow="Featured"
          title="Events happening near you"
          subtitle="Curated meetups from the DevMet community, updated in real time."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((e, i) => (
            <EventCard key={e.slug} event={e} index={i} />
          ))}
        </div>
      </section>

      {/* TRENDING EVENTS — Carousel */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <SectionHeader
          eyebrow="Trending"
          title="Filling up fast"
          subtitle="The hottest events right now, sorted by fill rate."
          icon={<Flame className="h-3.5 w-3.5 text-orange-400" />}
          href="/explore?sort=popular"
        />
        <TrendingCarousel events={trending} />
      </section>

      {/* UPCOMING EVENTS — Staggered grid */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <SectionHeader
          eyebrow="Upcoming"
          title="Coming up next"
          subtitle="Don't miss out — the next wave of developer meetups is here."
          href="/explore?sort=date"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {upcoming.map((e, i) => (
            <EventCard key={e.slug} event={e} variant="horizontal" index={i} />
          ))}
        </div>
      </section>

      {/* CATEGORY BROWSER */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <SectionHeader
          eyebrow="Categories"
          title="Browse by topic"
          subtitle="Explore events in the technologies and communities you care about."
          href="/explore"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryList.map((cat, i) => (
            <CategoryCard key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* MAP FEATURE */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#222] bg-[#0a0a0a] px-2.5 py-1 text-xs text-secondary">
              <Sparkles className="h-3 w-3" /> The map
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Discover the developer
              <br />
              world around you.
            </h2>
            <p className="mt-4 max-w-md text-secondary">
              Filter by technology, radius or date. Switch to heatmap mode and
              see which cities are alive with builders tonight.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-secondary">
              {[
                "Radius filter — 5 / 10 / 20 / 50 km",
                "Live activity heatmap across cities",
                "Rich pin previews with seats remaining",
                "Save events, follow hosts, get notified",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <div className="mt-1.5 h-1 w-1 rounded-full bg-white" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] px-4 py-2.5 text-sm hover:bg-hover"
              >
                Open the map <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="ring-glow overflow-hidden rounded-3xl border border-[#222] bg-[#0a0a0a]">
            <MapPreview compact />
          </div>
        </div>
      </section>

      {/* COMMUNITIES */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <SectionHeader
          eyebrow="Communities"
          title="Find your people"
          subtitle="Join focused groups of developers building in the same space."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((c) => (
            <div
              key={c.name}
              className="group cursor-pointer rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition-all hover:-translate-y-0.5 hover:border-[#333] hover:bg-elevated"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#222] bg-black text-sm font-semibold">
                  {c.name.slice(0, 1)}
                </div>
                <button className="rounded-lg border border-[#222] bg-black px-3 py-1 text-xs text-secondary transition-colors hover:bg-hover hover:text-white">
                  Join
                </button>
              </div>
              <div className="mt-5 text-base font-medium">{c.name}</div>
              <div className="mt-1 text-sm text-muted">
                {c.members} members · {c.events} upcoming events
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES ROW */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Command,
              title: "Command palette",
              body: "⌘K anywhere. Jump to any event, city or community in a keystroke.",
            },
            {
              icon: Zap,
              title: "Real-time",
              body: "Live attendee counts, seat updates and chat powered by websockets.",
            },
            {
              icon: Bookmark,
              title: "Personal",
              body: "Bookmark events, follow hosts and build your developer calendar.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-6"
            >
              <f.icon className="h-4 w-4 text-secondary" />
              <div className="mt-4 text-base font-medium">{f.title}</div>
              <div className="mt-1 text-sm text-muted">{f.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#222] bg-[#0a0a0a] p-12 md:p-16">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Ready to host your first meetup?
            </h3>
            <p className="mt-3 text-secondary">
              It takes 90 seconds. Free forever for organizers.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/host"
                className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black"
              >
                Host an event
              </Link>
              <Link
                href="/explore"
                className="rounded-xl border border-[#222] bg-black px-5 py-3 text-sm"
              >
                Browse events
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ====================================================================
   Sub-components
   ==================================================================== */

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  icon,
  href = "/explore",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  href?: string;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
      <div>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
          {icon}
          {eyebrow}
        </div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h2>
        <p className="mt-2 max-w-lg text-sm text-secondary">{subtitle}</p>
      </div>
      <Link href={href} className="text-sm text-secondary hover:text-white">
        View all →
      </Link>
    </div>
  );
}

function TrendingCarousel({ events }: { events: DevEvent[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative mt-10">
      {/* Nav buttons */}
      <div className="absolute -top-14 right-0 flex gap-2 md:-top-12">
        <button
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
          className="grid h-8 w-8 place-items-center rounded-lg border border-[#222] bg-[#0a0a0a] text-secondary transition-colors hover:bg-hover hover:text-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          className="grid h-8 w-8 place-items-center rounded-lg border border-[#222] bg-[#0a0a0a] text-secondary transition-colors hover:bg-hover hover:text-white disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {events.map((e, i) => (
            <div
              key={e.slug}
              className="min-w-0 flex-none"
              style={{ width: "min(340px, 85vw)" }}
            >
              <EventCard event={e} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: { name: string; count: number };
  index: number;
}) {
  const colors =
    categoryColors[category.name] ?? defaultCategoryColor;
  const Icon = categoryIcons[category.name] ?? Sparkles;

  return (
    <Link
      href={`/explore?cat=${encodeURIComponent(category.name)}`}
      className="group relative overflow-hidden rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition-all hover:-translate-y-0.5 hover:border-[#333] card-glow animate-fade-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Gradient accent */}
      <div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
        style={{
          background: `radial-gradient(circle, ${colors.from}, transparent)`,
        }}
      />
      <div className="relative">
        <div
          className="grid h-10 w-10 place-items-center rounded-xl"
          style={{ background: colors.accent }}
        >
          <Icon className="h-5 w-5" style={{ color: colors.from }} />
        </div>
        <div className="mt-4 text-base font-medium">{category.name}</div>
        <div className="mt-1 flex items-center justify-between text-sm text-muted">
          <span>
            {category.count} event{category.count === 1 ? "" : "s"}
          </span>
          <ArrowUpRight className="h-4 w-4 text-secondary opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </div>
    </Link>
  );
}

function MapPreview({ compact = false }: { compact?: boolean }) {
  const pins = [
    { x: 22, y: 38, size: 3 },
    { x: 34, y: 52, size: 5 },
    { x: 46, y: 30, size: 4 },
    { x: 58, y: 60, size: 6 },
    { x: 68, y: 42, size: 3 },
    { x: 76, y: 55, size: 4 },
    { x: 40, y: 72, size: 3 },
    { x: 82, y: 30, size: 4 },
    { x: 28, y: 68, size: 3 },
  ];
  return (
    <div
      className={`relative ${compact ? "h-[420px]" : "h-[520px]"} w-full overflow-hidden bg-[#0a0a0a]`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="g"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 6 0 L 0 0 0 6"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#g)" />
        {[15, 32, 50, 68, 85].map((y) => (
          <path
            key={y}
            d={`M 0 ${y} Q 30 ${y - 3}, 55 ${y} T 100 ${y - 1}`}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.15"
            fill="none"
          />
        ))}
        {[20, 42, 65, 80].map((x) => (
          <path
            key={x}
            d={`M ${x} 0 Q ${x + 3} 30, ${x} 55 T ${x - 1} 100`}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.15"
            fill="none"
          />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-3xl" />
      {pins.map((p, i) => (
        <div
          key={i}
          className="absolute animate-float-slow"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          <div className="relative">
            <div
              className="absolute inset-0 animate-pulse-soft rounded-full bg-white/40 blur-md"
              style={{
                width: p.size * 6,
                height: p.size * 6,
                left: -p.size * 2,
                top: -p.size * 2,
              }}
            />
            <div
              className="rounded-full border border-white/40 bg-white"
              style={{ width: p.size * 2, height: p.size * 2 }}
            />
          </div>
        </div>
      ))}
      <div className="absolute left-[46%] top-[22%] rounded-xl glass-strong px-3 py-2 text-xs">
        <div className="font-medium">React Server Components</div>
        <div className="mt-0.5 text-muted">
          Ana Silva · 1.2 km · 36 seats left
        </div>
      </div>
      <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
        {["Today", "AI", "Web", "5 km"].map((c) => (
          <span
            key={c}
            className="rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[11px] text-secondary backdrop-blur"
          >
            {c}
          </span>
        ))}
      </div>
      <div className="absolute bottom-4 right-4 rounded-xl glass px-3 py-2 text-[11px] text-muted">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-white" /> Meetup
        </div>
        <div className="mt-1 flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-white/70" /> Hackathon
        </div>
      </div>
    </div>
  );
}
