import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { hotelFacts } from "@/content/hotel-facts";

export function BookingBar() {
  return (
    <div className="booking-bar" aria-label="Plan your stay">
      <div>
        <small>Your next chapter</small>
        <p>A room in Bhubaneswar.</p>
      </div>
      <Link href="/rooms/">
        Explore the collection <ArrowUpRight aria-hidden="true" />
      </Link>
      <a
        href={hotelFacts.booking.url}
        target="_blank"
        rel="noreferrer"
        className="booking-bar__submit"
        data-track="book_click"
      >
        <span>
          Find your dates<small>Live rates & availability on SwiftBook</small>
        </span>
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
