import { RoomsIndex } from "@/components/RoomsIndex";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Rooms in Patrapada, Bhubaneswar",
  description:
    "Explore Double Executive, Double Premium, Double Superior and Non-AC rooms at Hotel The Suncity in Patrapada, Bhubaneswar.",
  path: "/rooms/",
  image: "/images/property/executive.jpg",
});

export default function RoomsPage() {
  return <RoomsIndex />;
}
