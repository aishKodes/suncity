import { BookingCTA } from "@/components/BookingCTA";
import { GalleryExplorer } from "@/components/GalleryExplorer";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({ title: "Hotel Gallery", description: "Explore rooms, reception, hotel details, wedding settings, meeting spaces and dining at Hotel The Suncity, Bhubaneswar.", path: "/gallery/", image: "/images/latest/buddha-stairwell.webp" });

export default function GalleryPage() {
  return <main id="main-content"><PageHero eyebrow="A closer look" title="The Suncity" italic="in pictures." description="Rooms, gatherings, shared tables and the warm details in between." image="/images/latest/buddha-stairwell.webp" compact />
    <section className="gallery-page section"><div className="container"><div className="gallery-page__intro"><p>Current hotel photographs appear alongside supplied campaign imagery. Each image is labelled so guests can distinguish a photographed space from a styled marketing scene.</p></div><GalleryExplorer /></div></section><BookingCTA /></main>;
}
