import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { FAQSection } from "@/components/FAQSection";
import { PageHero } from "@/components/PageHero";
import { hotelFacts } from "@/content/hotel-facts";
import { localPages } from "@/content/site-content";

type LocalPage = (typeof localPages)[keyof typeof localPages];

export function LocalHotelPage({ page }: { page: LocalPage }) {
  return (
    <main id="main-content">
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={page.image}
        cta={{
          label: "Check availability",
          href: hotelFacts.booking.url,
          external: true,
        }}
        note="Travel times depend on current traffic and route; use live maps before departure."
      />
      <section className="local-page section">
        <div className="container local-page__grid">
          <div>
            <p className="kicker">
              <span />
              Stay in Patrapada
            </p>
            <h2>
              A comfortable place
              <br />
              <em>to come back to.</em>
            </h2>
          </div>
          <div className="prose-block">
            <p>
              Hotel The Suncity combines established room categories with direct
              booking support, hotel dining and spaces for family or business
              gatherings.
            </p>
            <p>
              For journeys towards {page.intent}, check the route on the day you
              travel. The hotel team can help with practical directions, while
              live maps remain the best source for current distance and time.
            </p>
            <div className="local-page__actions">
              <Link className="text-link" href="/rooms/">
                Explore rooms <ArrowUpRight aria-hidden="true" />
              </Link>
              <a
                className="text-link"
                href={hotelFacts.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                View live map <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <FAQSection
        items={[
          {
            question: `How far is the hotel from ${page.intent}?`,
            answer:
              "Travel distance and time can change with route and traffic. Use the live map link on this page for a current journey estimate rather than relying on an old fixed-time claim.",
          },
          {
            question: "What room options are available?",
            answer:
              "The hotel website lists Double Executive, Double Premium, Double Superior and Non-AC room categories. Current availability and configuration appear through SwiftBook.",
          },
          {
            question: "Can I call before booking?",
            answer: `Yes. Contact the hotel on ${hotelFacts.phone.value} for a practical stay question before you reserve.`,
          },
        ]}
      />
      <BookingCTA />
    </main>
  );
}
