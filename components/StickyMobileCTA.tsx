import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

export function StickyMobileCTA({
  eventMode = false,
  rateMode = false,
}: {
  eventMode?: boolean;
  rateMode?: boolean;
}) {
  return (
    <nav className="mobile-cta" aria-label="Quick contact actions">
      <a href={hotelFacts.phoneHref} data-track="call_click">
        <Phone aria-hidden="true" />
        Call
      </a>

      <a
        href={hotelFacts.whatsappHref}
        target="_blank"
        rel="noreferrer"
        data-track="whatsapp_click"
      >
        <MessageCircle aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href={
          eventMode ? "#enquire" : rateMode ? "#rates" : hotelFacts.booking.url
        }
        target={eventMode || rateMode ? undefined : "_blank"}
        rel={eventMode || rateMode ? undefined : "noreferrer"}
        data-track={
          eventMode
            ? "venue_enquiry_start"
            : rateMode
              ? "rate_request_start"
              : "book_click"
        }
      >
        <CalendarCheck aria-hidden="true" />
        {eventMode ? "Enquire" : rateMode ? "Rates" : "Book now"}
      </a>
    </nav>
  );
}
