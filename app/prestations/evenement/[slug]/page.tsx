import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDecorationPage } from "@/components/inner-pages";
import { DECORATION_EVENT_TYPES } from "@/data/prestations";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DECORATION_EVENT_TYPES.map((event) => ({ slug: event.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = DECORATION_EVENT_TYPES.find((item) => item.id === slug);
  if (!event) return { title: "Décoration | Nguenda Event" };
  return {
    title: `${event.title} — Décoration personnalisée | Nguenda Event`,
    description: event.intro,
  };
}

export default async function DecorationEventRoute({ params }: Props) {
  const { slug } = await params;
  const event = DECORATION_EVENT_TYPES.find((item) => item.id === slug);
  if (!event) notFound();
  return <EventDecorationPage event={event} />;
}
