import { BookingCTA } from "@/components/BookingCTA";
import { GalleryExplorer } from "@/components/GalleryExplorer";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Hotel Gallery",
  description:
    "Explore rooms, reception, hotel details, wedding settings, meeting spaces and dining at Hotel The Suncity, Bhubaneswar.",
  path: "/gallery/",
  image: "/images/originals/architecture/corridor-wide.jpg",
});

export default function GalleryPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="A closer look"
        title="The Suncity"
        italic="in pictures."
        description="Rooms, gatherings, shared tables and the warm details in between."
        image="/images/originals/architecture/corridor-wide.jpg"
        compact
      />
      <section className="gallery-page section">
        <div className="container">
          <div className="gallery-page__intro">
            <p>
              A collection of original hotel photographs. Explore the rooms,
              gathering spaces and small details, then open any photograph for a
              closer look.
            </p>
          </div>
          <GalleryExplorer />
        </div>
      </section>
      <BookingCTA />
    </main>
  );
}
