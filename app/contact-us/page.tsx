import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { hotelFacts } from "@/content/hotel-facts";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Contact Hotel The Suncity",
  description:
    "Call, email, message or get directions to Hotel The Suncity in Patrapada, Bhubaneswar.",
  path: "/contact-us/",
  image: "/images/originals/reception/reception-wide.jpg",
});

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Here when you need us"
        title="Let’s start with"
        italic="a conversation."
        description="For room bookings, events, dining and practical stay questions, contact the hotel directly."
        image="/images/originals/reception/reception-wide.jpg"
        compact
        cta={{ label: "Call the hotel", href: hotelFacts.phoneHref }}
      />
      <section className="contact-page section">
        <div className="container contact-page__grid">
          <div className="contact-page__details">
            <p className="kicker">
              <span />
              Contact The Suncity
            </p>
            <h2>
              Everything you need
              <br />
              <em>to reach us.</em>
            </h2>
            <div className="contact-methods">
              <a href={hotelFacts.phoneHref} data-track="call_click">
                <Phone aria-hidden="true" />
                <span>
                  <small>Call reservations</small>
                  {hotelFacts.phone.value}
                </span>
              </a>
              <a href={`mailto:${hotelFacts.emails[0].value}`}>
                <Mail aria-hidden="true" />
                <span>
                  <small>Email</small>
                  {hotelFacts.emails[0].value}
                </span>
              </a>
              <a
                href={hotelFacts.directionsUrl}
                target="_blank"
                rel="noreferrer"
                data-track="get_directions"
              >
                <MapPin aria-hidden="true" />
                <span>
                  <small>Find us</small>
                  {hotelFacts.address.value}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div>
            <InquiryForm />
            <p className="form-fallback">
              For time-sensitive requests, please call or email the hotel
              directly. An enquiry is not a confirmed reservation.
            </p>
          </div>
        </div>
      </section>
      <section className="contact-map">
        <iframe
          src={hotelFacts.mapEmbedUrl}
          title="Map showing Hotel The Suncity, Patrapada"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}
