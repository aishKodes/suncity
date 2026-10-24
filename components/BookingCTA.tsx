import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { hotelFacts } from "@/content/hotel-facts";
import { SolarSculpture } from "./SolarSculpture";

export function BookingCTA({ event = false }: { event?: boolean }) {
  return (
    <section className="closing-cta">
      <div className="container closing-cta__inner">
        <div>
          <p className="kicker">
            {event
              ? "Every occasion begins somewhere"
              : "Your invitation to arrive"}
          </p>
          <h2>
            {event ? (
              <>
                Bring your people.
                <br />
                <em>We’ll make room.</em>
              </>
            ) : (
              <>
                Stay a while.
                <br />
                <em>Feel the welcome.</em>
              </>
            )}
          </h2>
          <div className="closing-cta__actions">
            {event ? (
              <Link
                className="button button--gold"
                href="/our-services/banquet-hall-bhubaneswar/#enquire"
                data-track="venue_enquiry_start"
              >
                Request a venue quote <ArrowUpRight aria-hidden="true" />
              </Link>
            ) : (
              <a
                className="button button--gold"
                href={hotelFacts.booking.url}
                target="_blank"
                rel="noreferrer"
                data-track="book_click"
              >
                Check live availability <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            <a
              className="text-link"
              href={hotelFacts.phoneHref}
              data-track="call_click"
            >
              Speak with us <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <SolarSculpture />
      </div>
    </section>
  );
}
