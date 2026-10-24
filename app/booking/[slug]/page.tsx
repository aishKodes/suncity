import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomDetail } from "@/components/RoomDetail";
import { pageMetadata } from "@/content/metadata";
import { rooms } from "@/content/site-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms
    .filter((room) => room.slug !== "suite-room")
    .map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return {};
  return pageMetadata({
    title: `${room.name} in Bhubaneswar`,
    description: room.summary,
    path: room.href,
    image: room.image,
  });
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  if (!room) notFound();
  return <RoomDetail room={room} />;
}
