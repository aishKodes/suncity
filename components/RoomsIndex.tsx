import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { RoomCard } from "@/components/RoomCard";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";

export function RoomsIndex() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Stay at The Suncity"
        title="Rooms with warmth"
        italic="built in."
        description="Four established room categories, a welcoming Patrapada address and direct access to live availability."
        image="/images/latest/room-lifestyle.webp"
        cta={{ label: "Check live rates", href: hotelFacts.booking.url, external: true }}
        note="Lifestyle image supplied for the new website. Individual room pages include current hotel photography and image notes."
      />
      <section className="index-intro section">
        <div className="container index-intro__grid">
          <div>
            <p className="kicker"><span />Find your room</p>
            <h2>Uncomplicated comfort,<br /><em>chosen your way.</em></h2>
          </div>
          <div className="prose-block">
            <p>Whether Bhubaneswar brings you here for business, a family visit, healthcare, a celebration or time in the city, The Suncity offers an easy place to return to.</p>
            <p>Live prices, current availability, room configuration and occupancy are confirmed on SwiftBook before payment.</p>
          </div>
        </div>
      </section>
      <section className="room-index section section--cream">
        <div className="container room-index__grid">
          {rooms.map((room, index) => <RoomCard key={room.slug} room={room} index={index} />)}
        </div>
      </section>
      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
