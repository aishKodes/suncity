"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandMark, SunMark } from "./BrandMark";
import { hotelFacts } from "@/content/hotel-facts";
import { containDialogFocus } from "./dialog-focus";

const links = [
  { label: "Stay", href: "/rooms/" },
  { label: "Gather", href: "/our-services/" },
  { label: "Dine", href: "/our-services/restaurant/" },
  { label: "Our story", href: "/about-us/" },
  { label: "Gallery", href: "/gallery/" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function close() {
    dialog.current?.close();
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="site-header__inner container-wide">
        <Link
          href="/"
          className="site-header__brand"
          aria-label="Hotel The Suncity Bhubaneswar home"
        >
          <BrandMark />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="header-contact" href="/contact-us/">
            Contact
          </Link>
          <a
            className="button button--dark header-book"
            href={hotelFacts.booking.url}
            target="_blank"
            rel="noreferrer"
            data-track="book_click"
            data-track-label="header"
          >
            Reserve a stay <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        id="site-navigation"
        ref={dialog}
        className="navigation-dialog"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onKeyDown={containDialogFocus}
        aria-label="Hotel navigation"
      >
        <div className="navigation-dialog__top">
          <BrandMark />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            autoFocus
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="navigation-dialog__content">
          <div>
            <p className="kicker">The art of arriving</p>
            <nav aria-label="Expanded navigation">
              {[
                ...links,
                {
                  label: "Discover the city",
                  href: "/near-by-tourists-attractions/",
                },
                { label: "Contact", href: "/contact-us/" },
              ].map((link, i) => (
                <Link key={link.href} href={link.href} onClick={close}>
                  <small>0{i + 1}</small>
                  <span>{link.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
          <div className="navigation-dialog__aside">
            <SunMark />
            <p>
              Stay a while.
              <br />
              <em>Feel the welcome.</em>
            </p>
            <a href={hotelFacts.phoneHref}>{hotelFacts.phone.value}</a>
            <span>
              Patrapada, Bhubaneswar
              <br />
              Odisha, India
            </span>
            <a
              className="button button--dark"
              href={hotelFacts.booking.url}
              target="_blank"
              rel="noreferrer"
            >
              Reserve your stay <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
