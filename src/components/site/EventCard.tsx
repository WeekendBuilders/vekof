"use client";

import Link from "next/link";
import { Calendar, MapPin, Users, Bookmark, Check } from "lucide-react";
import { formatDate, attendeeList, type DevEvent } from "@/lib/events";
import { getBannerGradient } from "@/lib/constants";
import { categoryColors, defaultCategoryColor } from "@/lib/constants";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useRsvps } from "@/hooks/use-rsvps";

type EventCardVariant = "default" | "compact" | "horizontal";

interface EventCardProps {
  event: DevEvent;
  variant?: EventCardVariant;
  showBookmark?: boolean;
  index?: number; // for staggered animation
}

function buildPosterImage(event: DevEvent) {
  const hue = (event.slug.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 360) + 20;
  const from = `hsl(${hue} 80% 56%)`;
  const to = `hsl(${(hue + 40) % 360} 72% 34%)`;
  const accent = `hsl(${(hue + 120) % 360} 78% 68%)`;
  const title = event.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const category = event.category.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const city = event.city.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="poster-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${from}" />
          <stop offset="100%" stop-color="${to}" />
        </linearGradient>
        <radialGradient id="poster-glow" cx="30%" cy="20%" r="60%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.95" />
          <stop offset="100%" stop-color="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#poster-bg)" />
      <rect width="1200" height="675" fill="url(#poster-glow)" />
      <circle cx="980" cy="160" r="220" fill="rgba(255,255,255,0.12)" />
      <path d="M0 495C155 430 280 420 420 500C590 590 710 600 900 495C1030 425 1115 415 1200 440V675H0Z" fill="rgba(5,8,20,0.34)" />
      <rect x="70" y="84" width="360" height="4" rx="2" fill="rgba(255,255,255,0.75)" />
      <rect x="70" y="102" width="220" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
      <text x="70" y="230" fill="white" font-family="Inter, Arial, sans-serif" font-size="50" font-weight="700">${title}</text>
      <text x="70" y="292" fill="rgba(255,255,255,0.82)" font-family="Inter, Arial, sans-serif" font-size="28">${category}</text>
      <text x="70" y="338" fill="rgba(255,255,255,0.74)" font-family="Inter, Arial, sans-serif" font-size="24">${city}</text>
      <rect x="70" y="386" width="180" height="46" rx="23" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.34)" />
      <text x="100" y="417" fill="white" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="600">See event</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function EventCard({
  event,
  variant = "default",
  showBookmark = true,
  index = 0,
}: EventCardProps) {
  const { has: isBookmarked, toggle: toggleBookmark } = useBookmarks();
  const { has: isGoing, toggle: toggleRsvp } = useRsvps();
  const pct = Math.round((event.attendees / event.cap) * 100);
  const seatsLeft = event.cap - event.attendees;
  const going = isGoing(event.slug);
  const bookmarked = isBookmarked(event.slug);
  const colors = categoryColors[event.category] ?? defaultCategoryColor;
  const attendees = attendeeList(event, 4);
  const posterImage = buildPosterImage(event);

  if (variant === "horizontal") {
    return (
      <div
        className="group relative flex rounded-2xl border border-[#222] bg-[#0a0a0a] transition-all hover:-translate-y-0.5 hover:border-[#333] card-glow animate-fade-in"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        {/* Banner */}
        <div className="relative hidden w-48 shrink-0 overflow-hidden rounded-l-2xl sm:block">
          <img
            src={posterImage}
            alt={`${event.title} poster`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/45" />
          <div className="absolute inset-0 grid-bg opacity-20" />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-2">
            <Link href={`/events/${event.slug}`} className="block flex-1">
              <div className="text-[15px] font-medium leading-snug group-hover:text-white">
                {event.title}
              </div>
            </Link>
            {showBookmark && (
              <BookmarkButton
                bookmarked={bookmarked}
                onToggle={() => toggleBookmark(event.slug)}
              />
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formatDate(event.date)} ·{" "}
              {event.time}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {event.city}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <CategoryBadge category={event.category} colors={colors} />
            <span className="text-xs text-muted">
              {event.price === 0 ? "Free" : `$${event.price}`}
            </span>
          </div>
          <div className="mt-auto pt-3">
            <div className="flex items-center justify-between">
              <AvatarStack attendees={attendees} total={event.attendees} />
              <RsvpButton
                going={going}
                seatsLeft={seatsLeft}
                onToggle={() => toggleRsvp(event.slug)}
                compact
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/events/${event.slug}`}
        className="group block rounded-2xl border border-[#222] bg-[#0a0a0a] p-4 transition-all hover:-translate-y-0.5 hover:border-[#333] card-glow animate-fade-in"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <div className="flex items-center gap-3">
          <img
            src={posterImage}
            alt={`${event.title} poster`}
            className="h-10 w-10 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{event.title}</div>
            <div className="mt-0.5 text-xs text-muted">
              {formatDate(event.date)} · {event.city}
            </div>
          </div>
          <CategoryBadge category={event.category} colors={colors} small />
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <div
      className="group relative rounded-2xl border border-[#222] bg-[#0a0a0a] transition-all hover:-translate-y-0.5 hover:border-[#333] card-glow animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Bookmark button */}
      {showBookmark && (
        <BookmarkButton
          bookmarked={bookmarked}
          onToggle={() => toggleBookmark(event.slug)}
          absolute
        />
      )}

      <Link href={`/events/${event.slug}`} className="block">
        {/* Banner */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
          <img
            src={posterImage}
            alt={`${event.title} poster`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/45" />
          <div className="absolute inset-0 grid-bg opacity-20" />
          {/* Format badge */}
          <div className="absolute right-3 top-3 rounded-md border border-white/10 bg-black/60 px-2 py-0.5 text-[11px] text-secondary backdrop-blur">
            {event.format}
          </div>
          {/* Category badge */}
          <div className="absolute bottom-3 left-3">
            <CategoryBadge category={event.category} colors={colors} />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Date & time */}
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formatDate(event.date)} ·{" "}
              {event.time}
            </span>
            <span>{event.price === 0 ? "Free" : `$${event.price}`}</span>
          </div>

          {/* Title */}
          <div className="mt-2 text-[15px] font-medium leading-snug">
            {event.title}
          </div>

          {/* Location */}
          <div className="mt-1.5 flex items-center gap-1 text-xs text-secondary">
            <MapPin className="h-3 w-3" /> {event.venue}, {event.city}
          </div>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {event.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[#222] bg-black px-2 py-0.5 text-[11px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Footer: Avatars + Registration */}
          <div className="mt-4 flex items-center justify-between border-t border-[#222] pt-3">
            <AvatarStack attendees={attendees} total={event.attendees} />
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted">
                {seatsLeft > 0
                  ? `${seatsLeft} seats left`
                  : "Sold out"}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#171717]">
            <div
              className="h-full rounded-full bg-white/80 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </Link>

      {/* RSVP Button */}
      <div className="px-5 pb-5">
        <RsvpButton
          going={going}
          seatsLeft={seatsLeft}
          onToggle={() => toggleRsvp(event.slug)}
        />
      </div>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function BookmarkButton({
  bookmarked,
  onToggle,
  absolute,
}: {
  bookmarked: boolean;
  onToggle: () => void;
  absolute?: boolean;
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-label={bookmarked ? "Remove bookmark" : "Bookmark event"}
      className={`z-10 rounded-lg border border-[#222] p-1.5 transition-all duration-200 ${absolute ? "absolute right-3 top-3" : ""
        } ${bookmarked
          ? "bg-white text-black hover:bg-white/90"
          : "bg-black/60 text-secondary backdrop-blur hover:text-white"
        }`}
    >
      <Bookmark
        className={`h-3.5 w-3.5 transition-transform duration-200 ${bookmarked ? "scale-110 fill-current" : ""
          }`}
      />
    </button>
  );
}

function CategoryBadge({
  category,
  colors,
  small,
}: {
  category: string;
  colors: { from: string; to: string; accent: string };
  small?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border font-medium ${small ? "px-1.5 py-0 text-[10px]" : "px-2 py-0.5 text-[11px]"
        }`}
      style={{
        borderColor: colors.from + "40",
        background: colors.accent,
        color: colors.from,
      }}
    >
      {category}
    </span>
  );
}

function AvatarStack({
  attendees,
  total,
}: {
  attendees: { name: string; role: string }[];
  total: number;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="avatar-stack">
        {attendees.slice(0, 4).map((a, i) => (
          <div
            key={i}
            className="grid h-6 w-6 place-items-center bg-[#1a1a1a] text-[9px] font-medium text-secondary"
            title={a.name}
          >
            {a.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
        ))}
      </div>
      {total > 4 && (
        <span className="text-[11px] text-muted">
          <Users className="mr-0.5 inline h-3 w-3" />
          {total}
        </span>
      )}
    </div>
  );
}

function RsvpButton({
  going,
  seatsLeft,
  onToggle,
  compact,
}: {
  going: boolean;
  seatsLeft: number;
  onToggle: () => void;
  compact?: boolean;
}) {
  const soldOut = seatsLeft <= 0 && !going;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      disabled={soldOut}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.01] ${compact ? "px-3 py-1.5 text-xs" : "w-full px-4 py-2.5"
        } ${going
          ? "border border-[#222] bg-black text-white"
          : soldOut
            ? "cursor-not-allowed border border-[#222] bg-[#0a0a0a] text-muted"
            : "bg-white text-black hover:bg-white/90"
        }`}
    >
      {going ? (
        <>
          <Check className="h-3.5 w-3.5" /> Going
        </>
      ) : soldOut ? (
        "Sold out"
      ) : (
        "Register"
      )}
    </button>
  );
}

/* ---------- Skeleton ---------- */

export function EventCardSkeleton({ variant = "default" }: { variant?: EventCardVariant }) {
  if (variant === "horizontal") {
    return (
      <div className="flex rounded-2xl border border-[#222] bg-[#0a0a0a]">
        <div className="hidden h-36 w-48 shrink-0 rounded-l-2xl animate-shimmer sm:block" />
        <div className="flex-1 p-5 space-y-3">
          <div className="h-4 w-3/4 rounded animate-shimmer" />
          <div className="h-3 w-1/2 rounded animate-shimmer" />
          <div className="h-3 w-1/3 rounded animate-shimmer" />
          <div className="mt-auto flex items-center justify-between pt-2">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 w-6 rounded-full animate-shimmer" />
              ))}
            </div>
            <div className="h-7 w-16 rounded-lg animate-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#222] bg-[#0a0a0a]">
      <div className="aspect-[16/9] rounded-t-2xl animate-shimmer" />
      <div className="space-y-3 p-5">
        <div className="flex justify-between">
          <div className="h-3 w-1/3 rounded animate-shimmer" />
          <div className="h-3 w-8 rounded animate-shimmer" />
        </div>
        <div className="h-4 w-4/5 rounded animate-shimmer" />
        <div className="h-3 w-1/2 rounded animate-shimmer" />
        <div className="flex gap-1.5">
          <div className="h-5 w-12 rounded animate-shimmer" />
          <div className="h-5 w-14 rounded animate-shimmer" />
        </div>
        <div className="border-t border-[#222] pt-3">
          <div className="flex justify-between items-center">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 w-6 rounded-full animate-shimmer" />
              ))}
            </div>
            <div className="h-3 w-20 rounded animate-shimmer" />
          </div>
          <div className="mt-2 h-1 w-full rounded-full animate-shimmer" />
        </div>
      </div>
      <div className="px-5 pb-5">
        <div className="h-10 w-full rounded-xl animate-shimmer" />
      </div>
    </div>
  );
}
