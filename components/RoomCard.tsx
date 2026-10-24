import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Room } from "@/content/site-content";

export function RoomCard({ room, index }: { room: Room; index: number }) {
  return (
    <article className="room-card">
      <Link
        className="room-card__image"
        href={room.href}
        aria-label={`Explore ${room.name}`}
      >
        <Image
          src={room.image}
          alt={`${room.name} at Hotel The Suncity`}
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
        />
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </Link>
      <div className="room-card__body">
        <p className="kicker">{room.eyebrow}</p>
        <h3>
          <Link href={room.href}>{room.name}</Link>
        </h3>
        <p>{room.summary}</p>
        <Link className="text-link" href={room.href}>
          Explore the room <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
