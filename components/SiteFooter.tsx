import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms, services } from "@/content/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container-wide site-footer__grid">
        <div className="site-footer__identity">
          <BrandMark />
          <p>{hotelFacts.address.value}</p>
          <p>24×7 landline · {hotelFacts.reception.value}</p>
          <a href={hotelFacts.phoneHref}>
            24×7 mobile · {hotelFacts.phone.value}
          </a>
          <a href={hotelFacts.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp enquiries
          </a>
          {hotelFacts.emails.map((email, i) => (
            <a key={email.value} href={"mailto:" + email.value}>
              <span className="footer-contact-label">
                {i === 0 ? "Reservations" : "Group General Manager"}
              </span>
              {email.value}
            </a>
          ))}
          <div className="footer-socials">
            <a
              href={hotelFacts.social.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a href={hotelFacts.social.x} target="_blank" rel="noreferrer">
              X
            </a>
            <a
              href={hotelFacts.social.youtube}
              target="_blank"
              rel="noreferrer"
            >
              YouTube
            </a>
          </div>
        </div>
        <div>
          <p className="footer-title">Stay</p>
          <Link href="/rooms/">All rooms</Link>
          <Link href="/#offers">Seasonal offers</Link>
          {rooms.map((room) => (
            <Link key={room.slug} href={room.href}>
              {room.name}
            </Link>
          ))}
          <a href={hotelFacts.booking.url} target="_blank" rel="noreferrer">
            Book your stay
          </a>
        </div>
        <div>
          <p className="footer-title">Gather & dine</p>
          <Link href="/our-services/">All services</Link>
          {services.map((service) => (
            <Link key={service.slug} href={service.href}>
              {service.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="footer-title">Explore</p>
          <Link href="/about-us/">About the hotel</Link>
          <Link href="/gallery/">Gallery</Link>
          <Link href="/guest-reviews/">Guest reviews</Link>
          <Link href="/sightseeing-tours/">
            Sightseeing &amp; tour packages
          </Link>
          <Link href="/near-by-tourists-attractions/">Bhubaneswar guide</Link>
          <Link href="/hotels-in-patrapada-bhubaneswar/">
            Stay in Patrapada
          </Link>
          <Link href="/business-hotel-in-bhubaneswar/">Business stays</Link>
          <Link href="/family-hotel-in-bhubaneswar/">Family stays</Link>
          <Link href="/wedding-venue-in-bhubaneswar/">Wedding venue</Link>
          <Link href="/news/">Journal</Link>
          <Link href="/contact-us/">Contact</Link>
          <a href={hotelFacts.directionsUrl} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
      </div>
      <div className="container-wide site-footer__wordmark" aria-hidden="true">
        SUNCITY
      </div>
      <div className="container-wide site-footer__legal">
        <p>© {new Date().getFullYear()} Hotel The Suncity</p>
        <div>
          <Link href="/privacy-policy/">Privacy</Link>
          <Link href="/terms-conditions/">Terms</Link>
          <Link href="/cancellation-policy/">Cancellation</Link>
        </div>
      </div>
    </footer>
  );
}
