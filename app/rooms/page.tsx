import { RoomsIndex } from "@/components/RoomsIndex";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Rooms in Patrapada, Bhubaneswar",
  description:
    "Compare Premium AC, Executive AC, Superior AC and Standard Non-AC rooms at Hotel The Suncity in Patrapada, Bhubaneswar.",
  path: "/rooms/",
  image: "/images/property/executive.jpg",
});

export default function RoomsPage() {
  return <RoomsIndex />;
}
