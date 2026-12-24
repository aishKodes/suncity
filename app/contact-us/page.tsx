import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { hotelFacts } from "@/content/hotel-facts";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Contact Hotel The Suncity",
  description:
    "Call, email, message or get directions to Hotel The Suncity in Patrapada, Bhubaneswar.",
  path: "/contact-us/",
  image: "/images/property/reception-arrival.jpg",
});

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Here when you need us"
        title="Contact"
        italic="the hotel"
        description="For room rates, sightseeing, dining or an event, speak to our team in Patrapada."
        image="/images/property/reception-arrival.jpg"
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
              Get in <em>touch</em>
            </h2>
            <div className="contact-methods">
              <a href={hotelFacts.phoneHref} data-track="call_click">
                <Phone aria-hidden="true" />
                <span>
                  <small>Call reservations</small>
                  {hotelFacts.phone.value}
                </span>
              </a>
              <a href={hotelFacts.reception.href}>
                <Phone aria-hidden="true" />
                <span>
                  <small>Reception</small>
                  {hotelFacts.reception.value}
                </span>
              </a>
              <a href={hotelFacts.alternate.href}>
                <Phone aria-hidden="true" />
                <span>
                  <small>Alternate mobile</small>
                  {hotelFacts.alternate.value}
                </span>
              </a>
              <a
                href={hotelFacts.whatsappHref}
                target="_blank"
                rel="noreferrer"
                data-track="whatsapp_click"
              >
                <MessageCircle aria-hidden="true" />
                <span>
                  <small>Message the hotel</small>WhatsApp enquiries
                </span>
              </a>
              <a href={"mailto:" + hotelFacts.emails[1].value}>
                <Mail aria-hidden="true" />
                <span>
                  <small>Management &amp; guest feedback</small>
                  {hotelFacts.emails[1].value}
                </span>
              </a>
              <a href={`mailto:${hotelFacts.emails[0].value}`}>
                <Mail aria-hidden="true" />
                <span>
                  <small>Reservations</small>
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
          <div id="enquiry">
            <InquiryForm />
            <p className="form-fallback">
              For time-sensitive requests, please call or email the hotel
              directly. An enquiry is not a confirmed reservation.
            </p>
          </div>
        </div>
      </section>
      <section className="contact-map">
        <div className="container">
          <h2>
            Getting <em>here</em>
          </h2>
          <p>
            Look for the hotel beside HDFC Bank, opposite Sani Mandir in
            Patrapada.
          </p>
          <a
            className="text-link"
            href={hotelFacts.directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight aria-hidden="true" />
          </a>
          <details>
            <summary>
              <MapPin aria-hidden="true" />
              View the hotel on a map
            </summary>
            <iframe
              src={hotelFacts.mapEmbedUrl}
              title="Map showing Hotel The Suncity, Patrapada"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </details>
        </div>
      </section>
    </main>
  );
}
