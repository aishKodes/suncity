import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { hotelFacts } from "@/content/hotel-facts";

export function BookingCTA({ event = false }: { event?: boolean }) {
  return (
    <section className="closing-cta">
      <div className="container closing-cta__inner">
        <p className="kicker kicker--light"><span />{event ? "Plan with The Suncity" : "Make Bhubaneswar yours"}</p>
        <h2>{event ? <>A memorable gathering<br /><em>starts with a conversation.</em></> : <>Come for the city.<br /><em>Stay for the welcome.</em></>}</h2>
        <div className="closing-cta__actions">
          {event ? (
            <Link className="button button--gold" href="/our-services/banquet-hall-bhubaneswar/#enquire" data-track="venue_enquiry_start">Request a venue quote <ArrowUpRight aria-hidden="true" /></Link>
          ) : (
            <a className="button button--gold" href={hotelFacts.booking.url} target="_blank" rel="noreferrer" data-track="book_click">Check live availability <ArrowUpRight aria-hidden="true" /></a>
          )}
          <a className="button button--ghost" href={hotelFacts.whatsappHref} target="_blank" rel="noreferrer" data-track="whatsapp_click"><MessageCircle aria-hidden="true" /> WhatsApp the hotel</a>
        </div>
      </div>
    </section>
  );
}
