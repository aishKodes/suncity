"use client";

import { ArrowUpRight, CalendarDays, Users } from "lucide-react";
import { FormEvent, useState } from "react";
import { hotelFacts } from "@/content/hotel-facts";

export function BookingBar() {
  const [departing, setDeparting] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDeparting(true);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "booking_start", provider: hotelFacts.booking.provider });
    window.open(hotelFacts.booking.url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setDeparting(false), 1200);
  };

  return (
    <form className="booking-bar" onSubmit={submit} aria-label="Start a room booking">
      <label>
        <span><CalendarDays size={15} aria-hidden="true" /> Check in</span>
        <input type="date" name="checkIn" aria-label="Check-in date" />
      </label>
      <label>
        <span><CalendarDays size={15} aria-hidden="true" /> Check out</span>
        <input type="date" name="checkOut" aria-label="Check-out date" />
      </label>
      <label>
        <span><Users size={15} aria-hidden="true" /> Guests</span>
        <select name="guests" defaultValue="2" aria-label="Number of guests">
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
        </select>
      </label>
      <button type="submit" className="booking-bar__submit" disabled={departing}>
        <span>{departing ? "Opening booking" : "Check availability"}</span>
        <ArrowUpRight aria-hidden="true" />
      </button>
      <p className="booking-bar__note">Dates are confirmed securely on SwiftBook.</p>
    </form>
  );
}
