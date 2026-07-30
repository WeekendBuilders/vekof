"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  Users,
  Eye,
  Bookmark,
  CheckCircle2,
  BarChart3,
  Plus,
  Search,
  Download,
  MoreHorizontal,
  ChevronDown,
  TrendingUp,
  Copy,
  XCircle,
  CheckCheck,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { EventCard } from "@/components/site/EventCard";
import {
  events,
  formatDate,
  analyticsFor,
  attendeeList,
  type DevEvent,
} from "@/lib/events";
import { getBannerGradient, categoryColors, defaultCategoryColor } from "@/lib/constants";

const tabs = [
  { id: "events", label: "My Events", icon: Calendar },
  { id: "registrations", label: "Registrations", icon: Users },
  { id: "attendees", label: "Attendees", icon: CheckCircle2 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

// Demo: treat all events as owned by the organizer
const myEvents = events;

const statusMap: Record<string, { label: string; color: string }> = {
  live: { label: "Live", color: "#10b981" },
  draft: { label: "Draft", color: "#6b7280" },
  completed: { label: "Completed", color: "#3b82f6" },
  cancelled: { label: "Cancelled", color: "#ef4444" },
};

function getEventStatus(event: DevEvent): string {
  const d = new Date(event.date + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (d < today) return "completed";
  if (event.attendees / event.cap > 0.95) return "live";
  return "live";
}

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState("events");

  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-muted">
              Dashboard
            </div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
              Organizer Hub
            </h1>
            <p className="mt-2 text-secondary">
              Manage your events, track registrations, and view analytics.
            </p>
          </div>
          <Link
            href="/host"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
          >
            <Plus className="h-4 w-4" /> Create Event
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 overflow-x-auto rounded-xl border border-[#222] bg-[#0a0a0a] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                activeTab === tab.id
                  ? "bg-white text-black font-medium"
                  : "text-secondary hover:bg-hover hover:text-white"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-6">
          {activeTab === "events" && <MyEventsTab />}
          {activeTab === "registrations" && <RegistrationsTab />}
          {activeTab === "attendees" && <AttendeesTab />}
          {activeTab === "analytics" && <AnalyticsTab />}
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* ====================================================================
   Tab 1: My Events
   ==================================================================== */

function MyEventsTab() {
  const [filter, setFilter] = useState("all");

  const filtered = myEvents.filter((e) => {
    if (filter === "all") return true;
    return getEventStatus(e) === filter;
  });

  return (
    <div className="animate-fade-in">
      {/* Status filter chips */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: "all", label: `All (${myEvents.length})` },
          { id: "live", label: "Live" },
          { id: "completed", label: "Completed" },
          { id: "draft", label: "Drafts" },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              filter === f.id
                ? "border-white bg-white text-black"
                : "border-[#222] bg-[#0a0a0a] text-secondary hover:bg-hover"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Create event CTA card */}
      <Link
        href="/host"
        className="mb-4 flex items-center gap-4 rounded-2xl border border-dashed border-[#333] bg-[#0a0a0a] p-6 transition-all hover:border-white/20 hover:bg-elevated"
      >
        <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#222] bg-black">
          <Plus className="h-5 w-5 text-secondary" />
        </div>
        <div>
          <div className="text-sm font-medium">Create a new event</div>
          <div className="text-xs text-muted">
            Takes about 90 seconds. Free forever for organizers.
          </div>
        </div>
      </Link>

      {/* Event list */}
      <div className="grid gap-4">
        {filtered.map((event) => {
          const status = getEventStatus(event);
          const statusInfo = statusMap[status];
          const analytics = analyticsFor(event);

          return (
            <div
              key={event.slug}
              className="group flex flex-col rounded-2xl border border-[#222] bg-[#0a0a0a] transition-all hover:border-[#333] sm:flex-row"
            >
              {/* Mini banner */}
              <div className="relative hidden w-44 shrink-0 overflow-hidden rounded-l-2xl sm:block">
                <div
                  className="absolute inset-0"
                  style={{ background: getBannerGradient(event.slug) }}
                />
                <div className="absolute inset-0 grid-bg opacity-20" />
                <div className="absolute left-3 top-3">
                  <span
                    className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      background: statusInfo.color + "22",
                      color: statusInfo.color,
                      border: `1px solid ${statusInfo.color}40`,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: statusInfo.color }}
                    />
                    {statusInfo.label}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/events/${event.slug}`}
                      className="text-[15px] font-medium hover:underline"
                    >
                      {event.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(event.date)}
                      </span>
                      <span>{event.city}</span>
                      <span>
                        {event.attendees}/{event.cap} attending
                      </span>
                    </div>
                  </div>
                  {/* Quick actions */}
                  <div className="flex items-center gap-1">
                    <button className="rounded-lg border border-[#222] bg-black p-1.5 text-muted hover:text-white" title="Duplicate">
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded-lg border border-[#222] bg-black p-1.5 text-muted hover:text-white" title="More">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Mini stats */}
                <div className="mt-3 flex flex-wrap gap-4 text-xs">
                  <span className="inline-flex items-center gap-1 text-secondary">
                    <Eye className="h-3 w-3" /> {analytics.views} views
                  </span>
                  <span className="inline-flex items-center gap-1 text-secondary">
                    <Bookmark className="h-3 w-3" /> {analytics.bookmarks} bookmarks
                  </span>
                  <span className="inline-flex items-center gap-1 text-secondary">
                    <CheckCircle2 className="h-3 w-3" /> {analytics.checkIns} check-ins
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ====================================================================
   Tab 2: Registrations
   ==================================================================== */

function RegistrationsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("all");

  // Generate registrations from all events
  const registrations = useMemo(() => {
    return myEvents.flatMap((event) => {
      const attendees = attendeeList(event, 6);
      return attendees.map((a, i) => ({
        id: `${event.slug}-${i}`,
        eventTitle: event.title,
        eventSlug: event.slug,
        name: a.name,
        role: a.role,
        date: event.date,
        status: i < 4 ? "confirmed" : i < 5 ? "pending" : "cancelled",
      }));
    });
  }, []);

  const filtered = registrations.filter((r) => {
    const matchSearch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.eventTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchEvent = selectedEvent === "all" || r.eventSlug === selectedEvent;
    return matchSearch && matchEvent;
  });

  const confirmedCount = registrations.filter((r) => r.status === "confirmed").length;
  const pendingCount = registrations.filter((r) => r.status === "pending").length;

  return (
    <div className="animate-fade-in">
      {/* Summary cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Registrations"
          value={registrations.length.toString()}
          icon={Users}
        />
        <StatCard
          label="Confirmed"
          value={confirmedCount.toString()}
          icon={CheckCircle2}
          color="#10b981"
        />
        <StatCard
          label="Pending"
          value={pendingCount.toString()}
          icon={Sparkles}
          color="#f59e0b"
        />
      </div>

      {/* Search & Filter */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search registrations…"
            className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-[#333]"
          />
        </div>
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          className="rounded-xl border border-[#222] bg-[#0a0a0a] px-3 py-2.5 text-sm outline-none focus:border-[#333]"
        >
          <option value="all">All events</option>
          {myEvents.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.title}
            </option>
          ))}
        </select>
        <button className="inline-flex items-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] px-4 py-2.5 text-sm text-secondary hover:bg-hover hover:text-white">
          <Download className="h-4 w-4" /> Export
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#222]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#222] bg-[#0a0a0a] text-left text-xs text-muted">
                <th className="px-4 py-3 font-medium">Attendee</th>
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map((reg) => (
                <tr
                  key={reg.id}
                  className="border-b border-[#222] transition-colors hover:bg-[#0a0a0a]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#222] bg-black text-xs">
                        {reg.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium">{reg.name}</div>
                        <div className="text-xs text-muted">{reg.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-secondary">
                    {reg.eventTitle}
                  </td>
                  <td className="hidden px-4 py-3 text-muted sm:table-cell">
                    {formatDate(reg.date)}
                  </td>
                  <td className="px-4 py-3">
                    <RegistrationStatusBadge status={reg.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button className="rounded-lg border border-[#222] bg-black p-1.5 text-muted hover:text-white" title="Confirm">
                        <CheckCheck className="h-3.5 w-3.5" />
                      </button>
                      <button className="rounded-lg border border-[#222] bg-black p-1.5 text-muted hover:text-white" title="Cancel">
                        <XCircle className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > 20 && (
          <div className="border-t border-[#222] bg-[#0a0a0a] px-4 py-3 text-center text-xs text-muted">
            Showing 20 of {filtered.length} registrations
          </div>
        )}
      </div>
    </div>
  );
}

/* ====================================================================
   Tab 3: Attendee Management
   ==================================================================== */

function AttendeesTab() {
  const [selectedEvent, setSelectedEvent] = useState(myEvents[0]?.slug ?? "");
  const event = myEvents.find((e) => e.slug === selectedEvent) ?? myEvents[0];
  const [checkedIn, setCheckedIn] = useState<Set<string>>(new Set());

  const attendees = useMemo(() => {
    if (!event) return [];
    return attendeeList(event, 12);
  }, [event]);

  const toggleCheckIn = (name: string) => {
    setCheckedIn((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  if (!event) return null;

  const checkedInCount = checkedIn.size;
  const totalAttendees = attendees.length;

  return (
    <div className="animate-fade-in">
      {/* Event selector */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <select
            value={selectedEvent}
            onChange={(e) => {
              setSelectedEvent(e.target.value);
              setCheckedIn(new Set());
            }}
            className="rounded-xl border border-[#222] bg-[#0a0a0a] px-3 py-2.5 text-sm outline-none focus:border-[#333]"
          >
            {myEvents.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-secondary">
            <CheckCircle2 className="mr-1 inline h-4 w-4 text-green-400" />
            {checkedInCount}/{totalAttendees} checked in
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] px-3 py-2 text-xs text-secondary hover:bg-hover hover:text-white">
            <Download className="h-3.5 w-3.5" /> Export list
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6 rounded-xl border border-[#222] bg-[#0a0a0a] p-4">
        <div className="flex items-center justify-between text-xs text-secondary">
          <span>Check-in progress</span>
          <span>
            {totalAttendees > 0
              ? Math.round((checkedInCount / totalAttendees) * 100)
              : 0}
            %
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#171717]">
          <div
            className="h-full rounded-full bg-green-400 transition-all duration-500"
            style={{
              width: `${totalAttendees > 0 ? (checkedInCount / totalAttendees) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      {/* Attendee grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {attendees.map((attendee) => {
          const isChecked = checkedIn.has(attendee.name);
          return (
            <div
              key={attendee.name}
              className={`flex items-center gap-3 rounded-xl border p-4 transition-all ${
                isChecked
                  ? "border-green-400/30 bg-green-400/5"
                  : "border-[#222] bg-[#0a0a0a] hover:border-[#333]"
              }`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#222] bg-black text-xs font-medium">
                {attendee.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{attendee.name}</div>
                <div className="text-xs text-muted">{attendee.role}</div>
              </div>
              <button
                onClick={() => toggleCheckIn(attendee.name)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  isChecked
                    ? "border border-green-400/30 bg-green-400/10 text-green-400"
                    : "border border-[#222] bg-black text-secondary hover:bg-hover hover:text-white"
                }`}
              >
                {isChecked ? (
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Checked in
                  </span>
                ) : (
                  "Check in"
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ====================================================================
   Tab 4: Analytics
   ==================================================================== */

const CHART_COLORS = ["#ffffff", "#a1a1aa", "#6b7280", "#3f3f46"];

function AnalyticsTab() {
  // Aggregate analytics across all events
  const aggregated = useMemo(() => {
    let totalViews = 0;
    let totalBookmarks = 0;
    let totalCheckIns = 0;
    let totalAttendees = 0;
    let totalCap = 0;

    const perEvent = myEvents.map((event) => {
      const a = analyticsFor(event);
      totalViews += a.views;
      totalBookmarks += a.bookmarks;
      totalCheckIns += a.checkIns;
      totalAttendees += event.attendees;
      totalCap += event.cap;
      return {
        ...event,
        analytics: a,
        fillRate: Math.round((event.attendees / event.cap) * 100),
      };
    });

    // Aggregate views over time
    const viewsOverTime = Array.from({ length: 7 }, (_, i) => ({
      day: `Day ${i + 1}`,
      views: perEvent.reduce((sum, e) => sum + e.analytics.viewsOverTime[i].views, 0),
    }));

    // Category breakdown for pie chart
    const categoryData: Record<string, number> = {};
    for (const e of perEvent) {
      categoryData[e.category] = (categoryData[e.category] ?? 0) + e.analytics.views;
    }
    const categoryBreakdown = Object.entries(categoryData)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Bookmarks per event for bar chart
    const bookmarksPerEvent = perEvent
      .sort((a, b) => b.analytics.bookmarks - a.analytics.bookmarks)
      .slice(0, 8)
      .map((e) => ({
        name: e.title.length > 20 ? e.title.slice(0, 20) + "…" : e.title,
        bookmarks: e.analytics.bookmarks,
      }));

    return {
      totalViews,
      totalBookmarks,
      totalCheckIns,
      avgAttendanceRate: totalCap > 0 ? Math.round((totalAttendees / totalCap) * 100) : 0,
      viewsOverTime,
      categoryBreakdown,
      bookmarksPerEvent,
      perEvent,
    };
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Overview stat cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Views"
          value={aggregated.totalViews.toLocaleString()}
          icon={Eye}
          trend="+12%"
        />
        <StatCard
          label="Total Bookmarks"
          value={aggregated.totalBookmarks.toLocaleString()}
          icon={Bookmark}
          trend="+8%"
          color="#f59e0b"
        />
        <StatCard
          label="Total Check-ins"
          value={aggregated.totalCheckIns.toLocaleString()}
          icon={CheckCircle2}
          trend="+15%"
          color="#10b981"
        />
        <StatCard
          label="Avg. Attendance"
          value={`${aggregated.avgAttendanceRate}%`}
          icon={TrendingUp}
          color="#6366f1"
        />
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Views over time */}
        <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
          <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
            Views over time
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aggregated.viewsOverTime}>
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1a1a1a" strokeDasharray="3 3" />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0a0a0a",
                    border: "1px solid #222",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="#ffffff"
                  strokeWidth={2}
                  fill="url(#viewsGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bookmarks per event */}
        <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
          <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
            Bookmarks by event
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aggregated.bookmarksPerEvent} layout="vertical">
                <CartesianGrid stroke="#1a1a1a" strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{ fontSize: 10, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0a0a0a",
                    border: "1px solid #222",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#fff",
                  }}
                />
                <Bar dataKey="bookmarks" fill="#ffffff" radius={[0, 4, 4, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category breakdown + Per-event table */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[320px_1fr]">
        {/* Donut chart */}
        <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
          <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
            Views by category
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={aggregated.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {aggregated.categoryBreakdown.map((entry, i) => {
                    const color =
                      categoryColors[entry.name]?.from ??
                      defaultCategoryColor.from;
                    return <Cell key={entry.name} fill={color} />;
                  })}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#0a0a0a",
                    border: "1px solid #222",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5">
            {aggregated.categoryBreakdown.slice(0, 5).map((cat) => {
              const color =
                categoryColors[cat.name]?.from ?? defaultCategoryColor.from;
              return (
                <div key={cat.name} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: color }}
                    />
                    <span className="text-secondary">{cat.name}</span>
                  </span>
                  <span className="text-muted">{cat.value.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Per-event breakdown table */}
        <div className="overflow-hidden rounded-2xl border border-[#222]">
          <div className="border-b border-[#222] bg-[#0a0a0a] px-4 py-3 text-xs font-medium uppercase tracking-widest text-muted">
            Per-event breakdown
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#222] text-left text-xs text-muted">
                  <th className="px-4 py-3 font-medium">Event</th>
                  <th className="px-4 py-3 font-medium text-right">Views</th>
                  <th className="hidden px-4 py-3 font-medium text-right sm:table-cell">Bookmarks</th>
                  <th className="hidden px-4 py-3 font-medium text-right md:table-cell">Check-ins</th>
                  <th className="px-4 py-3 font-medium text-right">Fill Rate</th>
                </tr>
              </thead>
              <tbody>
                {aggregated.perEvent.slice(0, 10).map((e) => (
                  <tr
                    key={e.slug}
                    className="border-b border-[#222] transition-colors hover:bg-[#0a0a0a]"
                  >
                    <td className="max-w-[200px] truncate px-4 py-3 font-medium">
                      {e.title}
                    </td>
                    <td className="px-4 py-3 text-right text-secondary">
                      {e.analytics.views.toLocaleString()}
                    </td>
                    <td className="hidden px-4 py-3 text-right text-secondary sm:table-cell">
                      {e.analytics.bookmarks}
                    </td>
                    <td className="hidden px-4 py-3 text-right text-secondary md:table-cell">
                      {e.analytics.checkIns}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#171717]">
                          <div
                            className="h-full rounded-full bg-white/60"
                            style={{ width: `${e.fillRate}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted">{e.fillRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================
   Shared sub-components
   ==================================================================== */

function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  color,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  trend?: string;
  color?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-5">
      <div className="flex items-center justify-between">
        <div
          className="grid h-9 w-9 place-items-center rounded-xl"
          style={{ background: (color ?? "#ffffff") + "15" }}
        >
          <span style={{ color: color ?? "#ffffff" }}>
            <Icon className="h-4 w-4" />
          </span>
        </div>
        {trend && (
          <span className="inline-flex items-center gap-0.5 rounded-md bg-green-400/10 px-1.5 py-0.5 text-[10px] font-medium text-green-400">
            <TrendingUp className="h-2.5 w-2.5" /> {trend}
          </span>
        )}
      </div>
      <div className="mt-3 text-2xl font-semibold tabular-nums">{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  );
}

function RegistrationStatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; text: string; dot: string }> = {
    confirmed: {
      bg: "rgba(16,185,129,0.1)",
      text: "#10b981",
      dot: "#10b981",
    },
    pending: {
      bg: "rgba(245,158,11,0.1)",
      text: "#f59e0b",
      dot: "#f59e0b",
    },
    cancelled: {
      bg: "rgba(239,68,68,0.1)",
      text: "#ef4444",
      dot: "#ef4444",
    },
  };
  const s = styles[status] ?? styles.pending;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
      style={{
        background: s.bg,
        color: s.text,
        border: `1px solid ${s.text}30`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: s.dot }}
      />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
