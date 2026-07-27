import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEvent, formatDate, events } from "@/lib/events";
import { EventDetailPage } from "@/components/pages/EventDetailPage";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) {
    return { title: "Event not found — DevMet", robots: "noindex" };
  }
  const desc = `${formatDate(event.date)} · ${event.venue}, ${event.city}. Hosted by ${event.host}. ${event.description}`.slice(
    0,
    155,
  );
  return {
    title: `${event.title} — DevMet`,
    description: desc,
    openGraph: {
      title: `${event.title} — DevMet`,
      description: desc,
      type: "article",
    },
    twitter: { card: "summary_large_image" },
  };
}

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();
  return <EventDetailPage event={event} />;
}
