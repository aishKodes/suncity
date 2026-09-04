"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";
import { hotelFacts } from "@/content/hotel-facts";

const links = [
  { label: "Stay", href: "/rooms/" },
  { label: "Celebrate", href: "/our-services/banquet-hall-bhubaneswar/" },
  { label: "Meet", href: "/our-services/conference-hall-bhubaneswar/" },
  { label: "Dine", href: "/our-services/restaurant/" },
  { label: "Discover", href: "/near-by-tourists-attractions/" },
  { label: "The Hotel", href: "/about-us/" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled || open ? "is-solid" : ""}`}>
      <div className="site-header__inner container-wide">
        <Link href="/" className="site-header__brand" aria-label="Hotel The Suncity home" onClick={() => setOpen(false)}>
          <BrandMark priority />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.label} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <a
          className="header-phone desktop-contact"
          href={hotelFacts.phoneHref}
          data-track="call_click"
        >
          <small>Reservations</small>{hotelFacts.phone.value}
        </a>
        <a
          className="button button--gold desktop-book"
          href={hotelFacts.booking.url}
          target="_blank"
          rel="noreferrer"
          data-track="book_click"
          data-track-label="header"
        >
          Check availability
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="mobile-menu is-open">
          <nav aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{link.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__actions">
            <a href={hotelFacts.phoneHref} data-track="call_click">Call {hotelFacts.phone.value}</a>
            <a href={hotelFacts.booking.url} target="_blank" rel="noreferrer" data-track="book_click">Book your stay</a>
            <Link href="/contact-us/" onClick={() => setOpen(false)}>Contact the hotel</Link>
          </div>
        </div>
      )}
    </header>
  );
}
