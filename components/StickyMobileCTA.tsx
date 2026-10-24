import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

export function StickyMobileCTA({
  eventMode = false,
}: {
  eventMode?: boolean;
}) {
  return (
    <nav className="mobile-cta" aria-label="Quick contact actions">
      <a href={hotelFacts.phoneHref} data-track="call_click">
        <Phone aria-hidden="true" />
        Call
      </a>
      {hotelFacts.whatsapp.verified && (
        <a
          href={hotelFacts.whatsappHref}
          target="_blank"
          rel="noreferrer"
          data-track="whatsapp_click"
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
      )}
      <a
        href={eventMode ? "#enquire" : hotelFacts.booking.url}
        target={eventMode ? undefined : "_blank"}
        rel={eventMode ? undefined : "noreferrer"}
        data-track={eventMode ? "venue_enquiry_start" : "book_click"}
      >
        <CalendarCheck aria-hidden="true" />
        {eventMode ? "Plan your event" : "Reserve a stay"}
      </a>
    </nav>
  );
}
