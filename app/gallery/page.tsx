import { PropertyAtlas } from "@/components/PropertyAtlas";
import { BookingCTA } from "@/components/BookingCTA";
import { PhotoRail } from "@/components/PhotoRail";
import { photoById } from "@/content/photography";
import { GalleryExplorer } from "@/components/GalleryExplorer";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Hotel Gallery",
  description:
    "Explore rooms, reception, hotel details, banquet halls and meeting spaces at Hotel The Suncity, Bhubaneswar.",
  path: "/gallery/",
  image: "/images/collection/room-turned-down.webp",
});

export default function GalleryPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="A closer look"
        title="The Suncity"
        italic="in pictures."
        description="Explore our rooms, reception, banquet hall and meeting spaces."
        image="/images/collection/room-turned-down.webp"
        compact
      />
      <section className="gallery-exhibition section">
        <div className="container chapter-heading">
          <div>
            <p className="kicker">Around the hotel</p>
            <h2>
              A closer look
              <br />
              <em>at the details.</em>
            </h2>
          </div>
          <p>
            Swipe through the collection.
            <br />
            Open a photograph to see it full screen.
          </p>
        </div>
        <PhotoRail
          items={[
            "premium-restored",
            "exterior-portrait",
            "banquet-at-the-table",
            "corridor-light",
            "reception-window-seating",
            "superior-restored",
          ].map(photoById)}
          depth
        />
      </section>
      <section id="photographs" className="gallery-page section">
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
      <section className="atlas-chapter section" id="atlas">
        <div className="container">
          <h2>
            Hotel <em>photo atlas</em>
          </h2>
          <PropertyAtlas />
        </div>
      </section>
      <BookingCTA />
    </main>
  );
}
