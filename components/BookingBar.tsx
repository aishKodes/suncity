"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  UsersRound,
  X,
  ChevronDown,
  Mail,
  MessageCircle,
} from "lucide-react";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";
import { containDialogFocus } from "./dialog-focus";

import { useHotelDate } from "./useHotelDate";

function nextDay(value: string) {
  const date = new Date(value + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}
function prettyDate(value: string) {
  return value
    ? new Date(value + "T00:00:00Z").toLocaleDateString("en-GB", {
        timeZone: "UTC",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Select date";
}
export function BookingBar() {
  const today = useHotelDate();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [summary, setSummary] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message =
      "Hello Hotel The Suncity, could you confirm availability and the total tariff including taxes?\nRoom preference: " +
      data.get("category") +
      "\nCheck-in: " +
      prettyDate(arrival) +
      "\nCheck-out: " +
      prettyDate(departure) +
      "\nGuests: " +
      data.get("guests");
    setSummary(message);
    window.dispatchEvent(new Event("suncity:gallery-open"));
    dialog.current?.showModal();
  }
  return (
    <>
      <form
        id="rates"
        className="stay-request"
        aria-label="Request a room tariff"
        onSubmit={prepare}
      >
        <label>
          <BedDouble aria-hidden="true" />
          <span>Room type</span>
          <select name="category" aria-label="Room type">
            <option>Any room</option>
            {rooms.map((room) => (
              <option key={room.slug}>{room.name}</option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
        {(["Check-in", "Check-out"] as const).map((label, i) => {
          const value = i ? departure : arrival;
          return (
            <label key={label} className="date-field">
              <CalendarDays aria-hidden="true" />
              <span>{label}</span>
              <strong aria-hidden="true">{prettyDate(value)}</strong>
              <input
                type="date"
                aria-label={label}
                required
                value={value}
                onClick={(event) => {
                  try {
                    event.currentTarget.showPicker?.();
                  } catch {
                    /* The native iOS picker opens on tap. */
                  }
                }}
                min={
                  i && (arrival || today) ? nextDay(arrival || today) : today
                }
                onChange={(event) => {
                  const value = event.target.value;
                  if (i) setDeparture(value);
                  else {
                    setArrival(value);
                    if (departure <= value) setDeparture("");
                  }
                }}
              />
              <ChevronDown aria-hidden="true" />
            </label>
          );
        })}
        <label>
          <UsersRound aria-hidden="true" />
          <span>Guests</span>
          <select name="guests" aria-label="Guests" defaultValue="2">
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} {i === 0 ? "guest" : "guests"}
              </option>
            ))}
            <option value="Group of 11 or more">11+ guests</option>
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
        <button className="button button--dark">
          Request rates <ArrowUpRight aria-hidden="true" />
        </button>
      </form>
      <dialog
        ref={dialog}
        className="rate-dialog"
        aria-labelledby="rate-title"
        onKeyDown={containDialogFocus}
      >
        <button
          className="dialog-close"
          aria-label="Close rate request"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <p className="kicker">Hotel reservations</p>
        <h2 id="rate-title">Request a tariff</h2>
        <p className="stay-summary">{summary}</p>
        <p>
          Choose an app and send your message to the hotel. Reservations will
          reply with the rate and availability.
        </p>
        <div className="action-pair">
          <a
            className="button button--dark"
            href={whatsappLink(summary)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </a>
          <a
            className="text-link"
            href={
              "mailto:" +
              hotelFacts.emails[0].value +
              "?subject=Room%20tariff%20enquiry&body=" +
              encodeURIComponent(summary)
            }
          >
            <Mail aria-hidden="true" />
            Email
          </a>
        </div>
      </dialog>
    </>
  );
}
