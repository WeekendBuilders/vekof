import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { events } from "@/lib/events";

export default function EventNotFound() {
  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Event not found
        </h1>
        <p className="mt-2 text-secondary">
          This event may have ended or the link is wrong.
        </p>
        <Link
          href="/explore"
          className="mt-6 inline-block rounded-xl bg-white px-4 py-2 text-sm font-medium text-black"
        >
          Browse {events.length} upcoming events
        </Link>
      </div>
      <Footer />
    </div>
  );
}
