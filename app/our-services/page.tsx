import { ServicesIndex } from "@/components/ServicesIndex";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Hotel Services, Event Spaces & Restaurant",
  description:
    "Explore Hotel The Suncity's banquet hall, marriage mandap, conference hall, party hall, meeting rooms, restaurant and guest services.",
  path: "/our-services/",
  image: "/images/property-archive/banquet-hall-perspective.jpg",
});

export default function ServicesPage() {
  return <ServicesIndex />;
}
