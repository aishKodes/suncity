import { RoomDetail } from "@/components/RoomDetail";
import { pageMetadata } from "@/content/metadata";
import { rooms } from "@/content/site-content";

const room = rooms.find((item) => item.slug === "suite-room")!;

export const metadata = pageMetadata({
  title: "Double Executive Room in Bhubaneswar",
  description: room.summary,
  path: room.href,
  image: room.image,
});

export default function ExecutiveRoomPage() {
  return <RoomDetail room={room} />;
}
