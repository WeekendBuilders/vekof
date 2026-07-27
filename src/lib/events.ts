export type DevEvent = {
  slug: string;
  title: string;
  host: string;
  org: string;
  bio: string;
  tags: string[];
  category: string;
  format: "Offline" | "Online" | "Hybrid";
  city: string;
  venue: string;
  lat: number;
  lng: number;
  date: string; // ISO date
  time: string;
  duration: number;
  attendees: number;
  cap: number;
  price: number;
  description: string;
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const raw: Omit<DevEvent, "slug">[] = [
  { title: "React Server Components Deep Dive", host: "Ana Silva", org: "Vercel", bio: "Frontend architect focused on streaming UI and edge rendering.", tags: ["React", "Next.js"], category: "Frontend", format: "Offline", city: "San Francisco", venue: "GitHub HQ", lat: 37.7825, lng: -122.3937, date: "2026-08-06", time: "18:30", duration: 2, attendees: 84, cap: 120, price: 0, description: "A hands-on session unpacking how RSC changes data flow, caching and bundle size in real production apps." },
  { title: "Rust for Systems Engineers", host: "Kenji Ito", org: "Cloudflare", bio: "Systems engineer shipping edge proxies in Rust since 2018.", tags: ["Rust", "Systems"], category: "Backend", format: "Offline", city: "San Francisco", venue: "Cloudflare Loft", lat: 37.7690, lng: -122.4230, date: "2026-08-08", time: "10:00", duration: 3, attendees: 46, cap: 60, price: 15, description: "Ownership, lifetimes and zero-cost abstractions explained by porting a C service to Rust, live." },
  { title: "Building with LLM Agents", host: "Priya Rao", org: "Anthropic", bio: "Applied AI engineer building tool-using agents.", tags: ["AI", "Python"], category: "AI", format: "Hybrid", city: "San Francisco", venue: "Mission Bay Labs", lat: 37.7700, lng: -122.3900, date: "2026-08-09", time: "14:00", duration: 4, attendees: 132, cap: 150, price: 0, description: "Design patterns for reliable agents: tool schemas, evals, retries and human-in-the-loop checkpoints." },
  { title: "Go Concurrency Workshop", host: "Marco Bauer", org: "Uber", bio: "Distributed systems engineer, Go contributor.", tags: ["Go", "Backend"], category: "Backend", format: "Offline", city: "Berlin", venue: "Factory Görlitzer", lat: 52.4990, lng: 13.4390, date: "2026-08-11", time: "19:00", duration: 2, attendees: 28, cap: 40, price: 0, description: "Goroutines, channels and context, taught by debugging four real deadlocks." },
  { title: "Startup Founders Coffee", host: "Lena Park", org: "YC W25", bio: "Two-time founder, currently building dev tooling.", tags: ["Startup"], category: "Startup", format: "Offline", city: "Berlin", venue: "Bonanza Coffee", lat: 52.5290, lng: 13.4020, date: "2026-08-12", time: "08:30", duration: 1, attendees: 22, cap: 30, price: 0, description: "Informal morning meetup for technical founders. No pitches, just problems and fixes." },
  { title: "Flutter in Production", host: "Diego Alvarez", org: "Google", bio: "Mobile engineer maintaining a 10M-user Flutter app.", tags: ["Flutter", "Mobile"], category: "Mobile", format: "Offline", city: "Barcelona", venue: "Pier01", lat: 41.3800, lng: 2.1860, date: "2026-08-14", time: "17:00", duration: 2, attendees: 61, cap: 80, price: 10, description: "Performance budgets, native interop and release engineering for large Flutter codebases." },
  { title: "Kubernetes on the Edge", host: "Sofia Marin", org: "Fly.io", bio: "Platform engineer running clusters in 30 regions.", tags: ["Cloud", "DevOps"], category: "Cloud", format: "Online", city: "Remote", venue: "Online stream", lat: 51.5074, lng: -0.1278, date: "2026-08-15", time: "16:00", duration: 2, attendees: 210, cap: 500, price: 0, description: "Running low-latency workloads close to users without drowning in YAML." },
  { title: "Type-safe APIs with tRPC", host: "Tomás Reyes", org: "Linear", bio: "Product engineer obsessed with end-to-end types.", tags: ["TypeScript", "Web"], category: "Frontend", format: "Offline", city: "London", venue: "Second Home Spitalfields", lat: 51.5210, lng: -0.0750, date: "2026-08-17", time: "18:00", duration: 2, attendees: 55, cap: 70, price: 0, description: "Delete your API client. Build a fully typed data layer in one evening." },
  { title: "Wasm at Scale", host: "Nia Bello", org: "Shopify", bio: "Runtime engineer working on WebAssembly sandboxes.", tags: ["Wasm", "Systems"], category: "Backend", format: "Hybrid", city: "London", venue: "Shopify London", lat: 51.5155, lng: -0.1410, date: "2026-08-18", time: "19:00", duration: 2, attendees: 74, cap: 90, price: 12, description: "Sandboxing untrusted plugin code with WASI, and what it costs at p99." },
  { title: "Zero-trust for Startups", host: "Ravi Menon", org: "Tailscale", bio: "Security engineer, ex-incident responder.", tags: ["Security", "Cloud"], category: "Cybersecurity", format: "Offline", city: "Bangalore", venue: "Church Street Social", lat: 12.9750, lng: 77.6050, date: "2026-08-20", time: "18:30", duration: 2, attendees: 39, cap: 60, price: 0, description: "A pragmatic security baseline you can ship in a week, without an enterprise budget." },
  { title: "Design Engineering Jam", host: "Kim Yoo", org: "Framer", bio: "Design engineer bridging Figma and production code.", tags: ["Design", "Web"], category: "Frontend", format: "Offline", city: "Seoul", venue: "Maru180", lat: 37.4980, lng: 127.0350, date: "2026-08-21", time: "13:00", duration: 4, attendees: 48, cap: 50, price: 0, description: "Build one polished interaction from scratch: motion curves, states, and accessibility." },
  { title: "Postgres Internals", host: "Erik Sund", org: "Neon", bio: "Database engineer working on storage separation.", tags: ["SQL", "Backend"], category: "Backend", format: "Offline", city: "Stockholm", venue: "Epicenter", lat: 59.3330, lng: 18.0640, date: "2026-08-22", time: "18:00", duration: 3, attendees: 33, cap: 45, price: 20, description: "MVCC, the planner, and why your index isn't being used. Bring EXPLAIN output." },
  { title: "48h AI Hackathon", host: "Maya Cohen", org: "DevMet", bio: "Community lead running hackathons since 2016.", tags: ["AI", "Hackathon"], category: "AI", format: "Offline", city: "New York", venue: "Betaworks", lat: 40.7410, lng: -74.0080, date: "2026-08-23", time: "09:00", duration: 48, attendees: 180, cap: 200, price: 25, description: "Two days, one demo. Teams of four build and ship an AI product end to end." },
  { title: "Game Dev Physics Night", host: "Luca Rossi", org: "Unity", bio: "Engine programmer specialising in simulation.", tags: ["Game Dev", "C++"], category: "Game Dev", format: "Offline", city: "New York", venue: "Playcrafting Studio", lat: 40.7180, lng: -73.9950, date: "2026-08-25", time: "19:00", duration: 2, attendees: 42, cap: 55, price: 0, description: "Rigid bodies, solvers and the art of making wrong physics feel right." },
  { title: "Observability from Zero", host: "Hana Suzuki", org: "Grafana", bio: "SRE turned developer advocate.", tags: ["DevOps", "Cloud"], category: "Cloud", format: "Online", city: "Remote", venue: "Online stream", lat: 35.6762, lng: 139.6503, date: "2026-08-26", time: "11:00", duration: 2, attendees: 320, cap: 1000, price: 0, description: "Traces, metrics and logs that actually answer questions during an incident." },
  { title: "Swift Concurrency Clinic", host: "Owen Blake", org: "Apple Alumni", bio: "iOS engineer shipping apps since iOS 4.", tags: ["Swift", "Mobile"], category: "Mobile", format: "Offline", city: "Toronto", venue: "MaRS Discovery", lat: 43.6600, lng: -79.3890, date: "2026-08-27", time: "18:00", duration: 2, attendees: 36, cap: 40, price: 0, description: "Actors, sendable and structured concurrency, applied to a real app migration." },
  { title: "Open Source Maintainer Meetup", host: "Ines Duarte", org: "GitHub", bio: "Maintainer of three widely used OSS libraries.", tags: ["Open Source"], category: "Community", format: "Hybrid", city: "Lisbon", venue: "Second Home Mercado", lat: 38.7100, lng: -9.1450, date: "2026-08-28", time: "18:30", duration: 2, attendees: 58, cap: 75, price: 0, description: "Burnout, governance, funding and triage: an honest conversation between maintainers." },
  { title: "Edge Databases Roundtable", host: "Amir Haddad", org: "Turso", bio: "Distributed database engineer.", tags: ["SQL", "Cloud"], category: "Backend", format: "Offline", city: "Paris", venue: "Station F", lat: 48.8340, lng: 2.3720, date: "2026-08-29", time: "18:00", duration: 2, attendees: 51, cap: 65, price: 0, description: "Replication, consistency tradeoffs and read-your-writes at the edge." },
];

const firstNames = ["Alex", "Sam", "Jordan", "Mika", "Noor", "Ida", "Theo", "Rin", "Cleo", "Vik", "Juno", "Rae"];
const lastNames = ["Reed", "Novak", "Okafor", "Lindqvist", "Haruki", "Moreau", "Costa", "Singh", "Weber", "Kaya"];

export const events: DevEvent[] = raw.map((e) => ({ ...e, slug: slugify(e.title) }));

export const categories = Array.from(new Set(events.map((e) => e.category))).sort();
export const cities = Array.from(new Set(events.map((e) => e.city))).sort();

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function relatedEvents(event: DevEvent) {
  return events
    .filter((e) => e.slug !== event.slug && (e.category === event.category || e.city === event.city))
    .slice(0, 3);
}

/** Deterministic pseudo-attendee list so SSR and client match. */
export function attendeeList(event: DevEvent, count = 9) {
  const seed = event.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return Array.from({ length: Math.min(count, event.attendees) }, (_, i) => {
    const f = firstNames[(seed + i * 7) % firstNames.length];
    const l = lastNames[(seed + i * 5) % lastNames.length];
    const roles = ["Frontend Engineer", "Backend Engineer", "Founder", "SRE", "Student", "Designer", "ML Engineer"];
    return { name: `${f} ${l}`, role: roles[(seed + i * 3) % roles.length] };
  });
}

export function agendaFor(event: DevEvent) {
  const [h, m] = event.time.split(":").map(Number);
  const at = (offset: number) => {
    const total = h * 60 + m + offset;
    return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  };
  return [
    { time: at(0), title: "Doors open & networking", detail: "Coffee, name tags and intros." },
    { time: at(30), title: `Talk — ${event.title}`, detail: `${event.host} walks through the core material with live code.` },
    { time: at(90), title: "Hands-on lab", detail: "Work through exercises in pairs with the host circulating." },
    { time: at(event.duration * 60 - 20), title: "Q&A and wrap-up", detail: "Open floor, then drinks nearby for anyone staying." },
  ];
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
