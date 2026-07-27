"use client";

import Link from "next/link";
import { ClientOnly } from "@/components/site/ClientOnly";
import { lazy, Suspense, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Check,
  Share2,
  Ticket,
  ArrowLeft,
} from "lucide-react";
import {
  agendaFor,
  attendeeList,
  formatDate,
  relatedEvents,
} from "@/lib/events";
import type { DevEvent } from "@/lib/events";
import { useRsvps } from "@/hooks/use-rsvps";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const EventMap = lazy(() => import("@/components/site/EventMap"));

export function EventDetailPage({ event }: { event: DevEvent }) {
  const { has, toggle } = useRsvps();
  const [copied, setCopied] = useState(false);
  const going = has(event.slug);
  const attendees = attendeeList(event);
  const seats = event.cap - event.attendees - (going ? 1 : 0);
  const pct = Math.min(
    100,
    Math.round(((event.attendees + (going ? 1 : 0)) / event.cap) * 100),
  );

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to explore
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="relative aspect-[16/7] overflow-hidden rounded-2xl border border-[#222] bg-gradient-to-br from-[#171717] to-black">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute bottom-5 left-6 flex flex-wrap gap-1.5">
                {event.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#222] bg-black/70 px-2 py-0.5 text-[11px] text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">
              {event.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" /> {formatDate(event.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {event.time} · {event.duration}h
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {event.venue}, {event.city}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Ticket className="h-4 w-4" />{" "}
                {event.price === 0 ? "Free" : `$${event.price}`}
              </span>
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-secondary">
              {event.description}
            </p>

            <Section title="Agenda">
              <ol className="space-y-3">
                {agendaFor(event).map((a) => (
                  <li
                    key={a.time}
                    className="flex gap-4 rounded-xl border border-[#222] bg-[#0a0a0a] p-4"
                  >
                    <div className="w-14 shrink-0 text-sm tabular-nums text-white">
                      {a.time}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{a.title}</div>
                      <div className="mt-0.5 text-sm text-muted">
                        {a.detail}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Host">
              <div className="flex items-start gap-4 rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-base font-semibold text-black">
                  {event.host
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-medium">{event.host}</div>
                  <div className="text-xs text-muted">{event.org}</div>
                  <p className="mt-2 text-sm text-secondary">{event.bio}</p>
                </div>
              </div>
            </Section>

            <Section
              title={`Attendees · ${event.attendees + (going ? 1 : 0)}`}
            >
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {going && <PersonCard name="You" role="Going" highlight />}
                {attendees.map((a) => (
                  <PersonCard key={a.name} name={a.name} role={a.role} />
                ))}
              </div>
              <div className="mt-3 text-xs text-muted">
                +{Math.max(0, event.attendees - attendees.length)} more
                developers going
              </div>
            </Section>

            <Section title="Location">
              <div className="h-72 overflow-hidden rounded-2xl border border-[#222]">
                <ClientOnly
                  fallback={<div className="h-full w-full bg-[#0a0a0a]" />}
                >
                  <Suspense
                    fallback={
                      <div className="h-full w-full bg-[#0a0a0a]" />
                    }
                  >
                    <EventMap
                      events={[event]}
                      center={{ lat: event.lat, lng: event.lng }}
                      selected={event.slug}
                      zoom={14}
                    />
                  </Suspense>
                </ClientOnly>
              </div>
            </Section>
          </div>

          {/* Sticky RSVP */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-semibold">
                  {event.price === 0 ? "Free" : `$${event.price}`}
                </div>
                <div className="text-xs text-muted">
                  {Math.max(0, seats)} seats left
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#1a1a1a]">
                <div
                  className="h-full rounded-full bg-white transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <button
                onClick={() => toggle(event.slug)}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-transform hover:scale-[1.01] ${going ? "border border-[#222] bg-black text-white" : "bg-white text-black"}`}
              >
                {going ? (
                  <>
                    <Check className="h-4 w-4" /> You&apos;re going
                  </>
                ) : (
                  "Reserve a seat"
                )}
              </button>
              <button
                onClick={share}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#222] bg-black px-4 py-2.5 text-sm text-secondary hover:bg-hover hover:text-white"
              >
                <Share2 className="h-4 w-4" />{" "}
                {copied ? "Link copied" : "Share event"}
              </button>
              <dl className="mt-5 space-y-2 border-t border-[#222] pt-4 text-sm">
                <Row label="Format" value={event.format} />
                <Row label="Category" value={event.category} />
                <Row label="Capacity" value={`${event.cap} people`} />
                <Row
                  label="Going"
                  value={`${event.attendees + (going ? 1 : 0)}`}
                />
              </dl>
            </div>

            <div className="mt-4 rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
              <div className="text-xs font-medium uppercase tracking-widest text-muted">
                Related
              </div>
              <div className="mt-3 space-y-3">
                {relatedEvents(event).map((r) => (
                  <Link
                    key={r.slug}
                    href={`/events/${r.slug}`}
                    className="block rounded-xl border border-[#222] bg-black p-3 hover:bg-hover"
                  >
                    <div className="text-sm font-medium">{r.title}</div>
                    <div className="mt-0.5 text-xs text-muted">
                      {formatDate(r.date)} · {r.city}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}

function PersonCard({
  name,
  role,
  highlight,
}: {
  name: string;
  role: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border p-3 ${highlight ? "border-white bg-white/5" : "border-[#222] bg-[#0a0a0a]"}`}
    >
      <div className="grid h-8 w-8 place-items-center rounded-lg border border-[#222] bg-black text-xs">
        {name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>
      <div>
        <div className="text-sm">{name}</div>
        <div className="text-xs text-muted">{role}</div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
